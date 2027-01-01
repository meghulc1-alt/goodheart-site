import { liveRegions } from "@/lib/regions.ts";

/** Where we sell today. Becomes a country chooser when a second country goes live in lib/regions.ts. */
export function Region() {
  return (
    <div className="max-w-[17rem] text-ivory/80">
      <p className="font-medium text-ivory">{liveRegions.map((r) => `${r.name}, ${r.currency}`).join(" / ")}</p>
      <p className="small mt-1">Free delivery across India. We don’t sell to other countries yet.</p>
    </div>
  );
}
