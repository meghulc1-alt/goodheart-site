"use client";
import { useState } from "react";
import { regions } from "@/lib/regions.ts";

/** Country and currency. Shown now, but it changes nothing until a country is marked live in lib/regions.ts. */
export function Region() {
  const [code, setCode] = useState(regions[0].code);
  const r = regions.find((x) => x.code === code)!;
  return (
    <div className="max-w-[19rem]">
      <label htmlFor="region" className="block font-medium">Country and currency</label>
      <select id="region" value={code} onChange={(e) => setCode(e.target.value)} className="mt-3 h-12 w-full border border-salt/50 bg-night px-3 text-salt">
        {regions.map((x) => <option key={x.code} value={x.code}>{x.name}, {x.currency}</option>)}
      </select>
      <p className="small mt-3 text-salt/75" role="status">{r.live ? `We deliver to ${r.name}.` : `Not active yet. Prices and delivery for ${r.name} are still to be confirmed.`}</p>
    </div>
  );
}
