"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Uncovers each headline marked `up` the first time it is reached, then lets go of it. One observer for the whole page. */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The window is stretched upwards, so a headline flicked past in one go still counts as reached.
    const seen = new IntersectionObserver((all) => all.forEach((e) => {
      const el = e.target as HTMLElement;
      if (!e.isIntersecting) { if (!el.dataset.met) el.dataset.wait = ""; el.dataset.met = ""; return; }
      seen.unobserve(el);
      if (!("wait" in el.dataset)) { el.dataset.done = ""; return; }
      delete el.dataset.wait;
      setTimeout(() => { el.dataset.done = ""; }, 1000);
    }), { rootMargin: "100000px 0px -14%" });
    document.querySelectorAll<HTMLElement>(".up").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [path]);
  return null;
}
