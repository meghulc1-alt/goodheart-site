/** The Longwave line: half circles, alternately up and down, each `k` times longer than the one before. */
export const GROWTH = 1.62;

export function arcs(x: number, y: number, r: number, n: number, up = true, k = GROWTH): string {
  let d = "";
  for (let i = 0; i < n; i++) {
    const R = r * k ** i;
    x += 2 * R;
    d += `A${R.toFixed(2)} ${R.toFixed(2)} 0 0 ${(i % 2 === 0) === up ? 1 : 0} ${x.toFixed(2)} ${y}`;
  }
  return d;
}

/** Height of the line above (+) or below (-) its base at a point `u`, 0 to 1, along `n` growing arcs. In units of the first radius. */
export function arcHeight(u: number, n = 3, k = GROWTH): number {
  const total = Array.from({ length: n }, (_, i) => 2 * k ** i).reduce((a, b) => a + b);
  let x = u * total;
  for (let i = 0; i < n; i++) {
    const R = k ** i;
    if (x <= 2 * R || i === n - 1) return (i % 2 ? -1 : 1) * Math.sqrt(Math.max(0, R * R - (x - R) ** 2));
    x -= 2 * R;
  }
  return 0;
}
