/**
 * One scroll listener for the whole site. Everything that follows the scroll asks here, so it is read once per frame,
 * before anything is written, and nobody measures the page while it is moving.
 */
type Job = (y: number) => void;
const scrolls = new Set<Job>(), sizes = new Set<() => void>();
let frame = 0, watch: ResizeObserver | null = null;
const run = () => { frame = 0; const y = window.scrollY; scrolls.forEach((f) => f(y)); };
const ask = () => { frame ||= requestAnimationFrame(run); };
const sized = () => { sizes.forEach((f) => f()); ask(); };

/** Runs at most once a frame, and only while the page is scrolling or has changed size. */
export function onScroll(job: Job) {
  if (!scrolls.size) addEventListener("scroll", ask, { passive: true });
  scrolls.add(job);
  ask();
  return () => { scrolls.delete(job); if (!scrolls.size) { removeEventListener("scroll", ask); cancelAnimationFrame(frame); frame = 0; } };
}

/** Runs when the page or the window changes size: the only time to measure where things are. */
export function onSize(job: () => void) {
  if (!sizes.size) { watch = new ResizeObserver(sized); watch.observe(document.body); addEventListener("resize", sized, { passive: true }); }
  sizes.add(job);
  return () => { sizes.delete(job); if (!sizes.size) { watch?.disconnect(); removeEventListener("resize", sized); } };
}
