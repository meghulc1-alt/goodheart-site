/**
 * The veil between two products: a slow fold of milk light, drawn by the graphics chip on one flat canvas.
 * It has no clock. Everything in it follows four numbers taken from the scroll, so it only moves when the reader does.
 */
const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 R;   // size
uniform float A;  // leading edge, 0 to 1
uniform float B;  // trailing edge, 0 to 1
uniform float C;  // calm: folds soften so words can be read
uniform float T;  // flow
out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float cloud(vec2 p) { return noise(p) * .62 + noise(p * 2.03 + 7.1) * .27 + noise(p * 4.1 + 3.7) * .11; }
void main() {
  float m = min(R.x, R.y);
  vec2 p = gl_FragCoord.xy / m, d = normalize(vec2(.5, 1.));
  float s = dot(p, d) / dot(R / m, d), c = dot(p, vec2(-d.y, d.x));   // along the flow, and across it
  vec2 q = vec2(s * 1.5 - T * .55, c * .95);
  vec2 w = vec2(cloud(q + 1.7), cloud(q + vec2(5.2, 1.3) + T * .12));
  float r = cloud(q * 1.15 + w * 1.5);

  // Two sheets. A thin one goes ahead, and the full one follows it.
  float near = s + r * .36 + .05 * sin(c * 1.9 + T * 1.4);
  float far = s + w.y * .46 + .06 * sin(c * 1.3 - T);
  float front = mix(-.42, 2.1, A);
  float body = smoothstep(0., .2, front - near);
  float thin = smoothstep(0., .34, front + .2 - far);
  float gone = smoothstep(-.02, .24, mix(-.55, 2.1, B) - near);
  float goneThin = smoothstep(-.02, .36, mix(-.55, 2.1, B) - .16 - far);

  // Cloth-like folds, lit from the upper left.
  float fold = c * 2.3 + w.x * 2.7 + r * 1.5 + s * .9 - T * .45;
  float deep = fold * 3.1, fine = fold * 7.3 + w.y * 5.;
  // A drape is round on one side and falls away quickly on the other.
  float lit = .5 + .5 * sin(deep + .75 * sin(deep)), small = .5 + .5 * sin(fine + .6 * sin(fine));
  lit = mix(lit, small, .24 * smoothstep(.15, .7, w.y));
  float crease = pow(1. - lit, 5.);
  float relief = mix(1., .13, C);
  vec3 milk = mix(vec3(.985, .972, .948), vec3(.735, .695, .64), (1. - lit) * .74 * relief);
  milk -= crease * .13 * relief;
  milk += pow(lit, 6.) * .035 * relief;
  float rim = body * (1. - body) * 4.;
  milk = mix(milk, vec3(.87, .69, .47), rim * .2);                     // thin milk lets a little warmth through

  float sheer = thin * (.1 + .3 * lit);
  float a = mix(sheer * (1. - goneThin), 1., body * (1. - gone));
  a += (hash(gl_FragCoord.xy) - .5) / 160.;                            // keeps long gradients from banding
  a = clamp(a, 0., 1.);
  o = vec4(clamp(milk, 0., 1.) * a, a);
}`;

export type Veil = { draw: (a: number, b: number, calm: number, flow: number) => void; size: () => void; free: () => void };

/** Hands the work to the graphics driver and returns straight away. `done` is called when it is ready, with nothing if it can't be. */
export function makeVeil(canvas: HTMLCanvasElement, done: (veil: Veil | null) => void) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return done(null);
  const side = gl.getExtension("KHR_parallel_shader_compile"), prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  let tries = 0;
  const look = () => {
    // Asking too early would make the page wait for the answer.
    if (side && !gl.isContextLost() && !gl.getProgramParameter(prog, side.COMPLETION_STATUS_KHR) && tries++ < 200) return void setTimeout(look, 30);
    done(!gl.isContextLost() && gl.getProgramParameter(prog, gl.LINK_STATUS) ? ready(gl, prog, canvas) : null);
  };
  setTimeout(look, side ? 30 : 400);
}

function ready(gl: WebGL2RenderingContext, prog: WebGLProgram, canvas: HTMLCanvasElement): Veil {
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(["R", "A", "B", "C", "T"].map((k) => [k, gl.getUniformLocation(prog, k)]));
  return {
    // The folds are soft, so a small canvas stretched to fit looks the same and costs a fraction.
    size() {
      const cw = canvas.clientWidth, ch = canvas.clientHeight, k = Math.min(1, (cw < 900 ? 480 : 640) / Math.max(cw, ch, 1));
      const w = Math.max(1, Math.round(cw * k)), h = Math.max(1, Math.round(ch * k));
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(a, b, calm, flow) {
      gl.uniform2f(u.R, canvas.width, canvas.height); gl.uniform1f(u.A, a); gl.uniform1f(u.B, b); gl.uniform1f(u.C, calm); gl.uniform1f(u.T, flow);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    free() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
