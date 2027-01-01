"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { answerKey, checkSafety, rupees, totals, type Answers } from "@/lib/cart.ts";
import { emptyCustomer, fullPhone, phoneDigits, validateCustomer, type Customer, type SavedOrder } from "@/lib/customer.ts";
import { getProduct } from "@/lib/products/index.ts";
import { getRegion, regions } from "@/lib/regions.ts";
import { site } from "@/lib/site.ts";
import { CartLines, Totals, useCart } from "./cart";

const CUSTOMER = "lw-customer";
const ORDERS = "lw-orders";
function load<T>(key: string, fallback: T): T {
  try { return (JSON.parse(localStorage.getItem(key) ?? "null") as T) ?? fallback; } catch { return fallback; }
}
function store(key: string, v: unknown) {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* nothing saved in private mode */ }
}
const loadOrders = () => { const o = load<SavedOrder[]>(ORDERS, []); return Array.isArray(o) ? o : []; };

export function CartPage() {
  const { ready, lines } = useCart();
  if (!ready) return <div className="min-h-[50vh]" />;
  if (!lines.length)
    return <div className="wrap min-h-[50vh] pb-24"><p className="lead">Nothing in here yet.</p><Link href="/shop" className="btn btn-night mt-7">Shop products</Link></div>;
  return (
    <div className="wrap grid gap-12 pb-24 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
      <div className="border-y border-night/15"><CartLines /></div>
      <aside className="self-start bg-sand p-7 md:p-10 lg:sticky lg:top-28">
        <h2 className="d3 mb-5">Summary</h2>
        <Totals lines={lines} full />
        <Link href="/checkout" className="btn btn-night mt-6 w-full">Check out</Link>
        <p className="small mt-4">Next, we ask a few short health questions. Some products aren’t safe for everyone.</p>
      </aside>
    </div>
  );
}

function Field({ label, error, hint, children, id, wide }: { label: string; error?: string; hint?: string; children: ReactNode; id: string; wide?: boolean }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block font-medium">{label}</label>
      {children}
      {hint && !error && <p className="small mt-1.5" id={`${id}-note`}>{hint}</p>}
      {error && <p className="small mt-1.5 font-medium text-alert" id={`${id}-note`}>{error}</p>}
    </div>
  );
}

export function CustomerFields({ c, set, errors }: { c: Customer; set: (c: Customer) => void; errors: Partial<Record<keyof Customer, string>> }) {
  const r = getRegion(c.country);
  const input = (k: keyof Customer, auto: string, type = "text", mode?: "numeric" | "tel" | "email") => (
    <input id={k} name={k} type={type} autoComplete={auto} inputMode={mode} value={c[k]} onChange={(e) => set({ ...c, [k]: e.target.value })} className="field" aria-invalid={!!errors[k]} aria-describedby={errors[k] || k === "phone" ? `${k}-note` : undefined} />
  );
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field id="country" label="Country" error={errors.country} hint={r.live ? undefined : `We don’t deliver to ${r.name} yet. You can still try a practice order.`} wide>
        <select id="country" name="country" autoComplete="country" value={c.country} onChange={(e) => set({ ...c, country: e.target.value, state: "", pin: "" })} className="field" aria-describedby="country-note">{regions.map((x) => <option key={x.code} value={x.code}>{x.name}</option>)}</select>
      </Field>
      <Field id="name" label="Full name" error={errors.name} wide>{input("name", "name")}</Field>
      <Field id="email" label="Email" error={errors.email}>{input("email", "email", "email", "email")}</Field>
      <Field id="phone" label={`Mobile number (+${r.phone.dial})`} error={errors.phone} hint={`${r.phone.hint}. Only used about your order.`}>{input("phone", "tel-national", "tel", "tel")}</Field>
      <Field id="address" label="Address" error={errors.address} wide>
        <textarea id="address" name="address" rows={2} autoComplete="street-address" value={c.address} onChange={(e) => set({ ...c, address: e.target.value })} className="field" aria-invalid={!!errors.address} aria-describedby={errors.address ? "address-note" : undefined} />
      </Field>
      <Field id="city" label="Town or city" error={errors.city}>{input("city", "address-level2")}</Field>
      {r.post.label && <Field id="pin" label={r.post.label} error={errors.pin}>{input("pin", "postal-code", "text", r.post.digits ? "numeric" : undefined)}</Field>}
      {r.area.label && (
        <Field id="state" label={r.area.label} error={errors.state} wide={!!r.post.label}>
          {r.area.options ? (
            <select id="state" name="state" autoComplete="address-level1" value={c.state} onChange={(e) => set({ ...c, state: e.target.value })} className="field" aria-invalid={!!errors.state} aria-describedby={errors.state ? "state-note" : undefined}>
              <option value="">Choose</option>{r.area.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : input("state", "address-level1")}
        </Field>
      )}
    </div>
  );
}

const STEPS = ["Delivery", "Health questions", "Payment"];
type Razorpay = new (o: Record<string, unknown>) => { open: () => void; on: (e: string, f: () => void) => void };

export function Checkout({ live }: { live: boolean }) {
  const { ready, lines, items, set, clear } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [c, setC] = useState<Customer>(emptyCustomer);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [answers, setAnswers] = useState<Answers>({});
  const [missing, setMissing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  const [leaving, setLeaving] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);

  useEffect(() => { setC({ ...emptyCustomer, ...load(CUSTOMER, {}) }); }, []);
  const safety = checkSafety(lines, answers);
  const go = (n: number) => { setStep(n); setFail(""); requestAnimationFrame(() => { head.current?.focus({ preventScroll: true }); scrollTo({ top: 0 }); }); };

  if (!ready || leaving) return <div className="min-h-[60vh]" />;
  if (!lines.length)
    return <div className="wrap min-h-[50vh] py-16"><h1 className="d2">Checkout</h1><p className="lead mt-6">Your bag is empty.</p><Link href="/shop" className="btn btn-night mt-7">Shop products</Link></div>;

  const submitDetails = (e: FormEvent) => {
    e.preventDefault();
    const bad = validateCustomer(c);
    setErrors(bad);
    const first = (["country", "name", "email", "phone", "address", "city", "pin", "state"] as const).find((k) => bad[k]);
    if (first) return document.getElementById(first)?.focus();
    store(CUSTOMER, { ...c, phone: phoneDigits(c.phone, c.country) });
    go(1);
  };
  const submitAnswers = (e: FormEvent) => {
    e.preventDefault();
    if (safety.open.length) { setMissing(true); document.getElementById(`${safety.open[0]}-yes`)?.focus(); return; }
    if (safety.stopped.length) return;
    go(2);
  };
  const finish = (ref: string, status: SavedOrder["status"]) => {
    const order: SavedOrder = { ref, status, placedAt: new Date().toISOString(), items, totalPaise: totals(lines, site.delivery.feePaise.value).total };
    store(ORDERS, [order, ...loadOrders()].slice(0, 20));
    setLeaving(true);
    clear();
    router.push(`/checkout/done?ref=${ref}`);
  };

  const pay = async () => {
    if (!live) return finish(`PREVIEW-${Date.now().toString(36).toUpperCase().slice(-6)}`, "preview");
    setBusy(true);
    setFail("");
    try {
      const res = await fetch("/api/checkout/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, customer: c, answers }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      await new Promise<void>((ok, no) => {
        if ((window as { Razorpay?: Razorpay }).Razorpay) return ok();
        const s = document.createElement("script");
        s.src = "https://checkout.razorpay.com/v1/checkout.js";
        s.onload = () => ok();
        s.onerror = () => no(new Error("The payment window didn’t load. Check your connection and try again."));
        document.head.append(s);
      });
      const rz = new (window as unknown as { Razorpay: Razorpay }).Razorpay({
        key: data.keyId, order_id: data.orderId, amount: data.amount, currency: "INR", name: site.name, description: data.ref,
        prefill: { name: c.name, email: c.email, contact: fullPhone(c).replace(" ", "") }, theme: { color: "#15171C" },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (r: unknown) => {
          const v = await fetch("/api/checkout/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
          if (v.ok) finish(data.ref, "paid");
          else { setBusy(false); setFail(`We couldn’t confirm the payment. Don’t pay again. Contact us with order ${data.ref}.`); }
        },
      });
      rz.open();
    } catch (e) {
      setBusy(false);
      setFail(e instanceof Error && e.message ? e.message : "Something went wrong. Nothing was charged. Please try again.");
    }
  };

  const total = totals(lines, site.delivery.feePaise.value).total;
  return (
    <div className="wrap grid gap-12 pt-14 pb-28 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
      <div>
        <ol className="flex flex-wrap gap-x-7 gap-y-1" aria-label="Checkout steps">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined}>
              {i < step ? <button onClick={() => go(i)} className="link min-h-11">{s}</button> : <span className={`flex min-h-11 items-center ${i === step ? "font-medium" : "opacity-65"}`}>{s}</span>}
            </li>
          ))}
        </ol>
        <h1 ref={head} tabIndex={-1} className="d2 mt-6 mb-12 outline-none">{["Where should it go?", "Read first", "Payment"][step]}</h1>

        {step === 0 && (
          <form onSubmit={submitDetails} noValidate>
            <CustomerFields c={c} set={setC} errors={errors} />
            <p className="small mt-5">Saved on this device only, so you don’t have to type it again.</p>
            <button className="btn btn-night mt-6 w-full sm:w-auto">Continue to health questions</button>
          </form>
        )}

        {step === 1 && (
          <form onSubmit={submitAnswers}>
            <p className="lead mb-8 max-w-[38rem]">Answer for the person who will take it. We don’t store your answers{live ? ", though we check them once more before payment" : ""}.</p>
            {lines.map(({ product: p }) => {
              const stop = safety.stopped.filter((s) => s.slug === p.slug);
              return (
                <section key={p.slug} className="mb-12">
                  <h2 className="d3">{p.fullName}</h2>
                  <div className="rows mt-4">
                    {p.safetyQuestions.map((q) => {
                      const k = answerKey(p, q), a = answers[k];
                      return (
                        <fieldset key={k} className="py-4">
                          <div className="grid items-center gap-x-8 gap-y-3 sm:grid-cols-[1fr_auto]">
                            <legend className="float-left max-w-[32rem]">{q.question}</legend>
                            <div className="flex">
                              {(["yes", "no"] as const).map((v) => (
                                <label key={v} className="grid min-h-12 min-w-20 cursor-pointer place-items-center border border-[#9c9a8e] font-medium has-checked:bg-night has-checked:text-salt has-focus-visible:outline-3 has-focus-visible:outline-offset-3 [&+&]:border-l-0">
                                  <input type="radio" id={`${k}-${v}`} name={k} value={v} checked={a === v} onChange={() => { setAnswers({ ...answers, [k]: v }); setMissing(false); }} className="sr-only" />{v === "yes" ? "Yes" : "No"}
                                </label>
                              ))}
                            </div>
                          </div>
                          {a === "yes" && <p role="alert" className={`mt-4 border bg-white px-4 py-3 ${q.ifYes === "stop" ? "border-alert" : "border-night"}`}>{q.message}</p>}
                          {missing && !a && <p className="small mt-2 font-medium text-alert">Choose yes or no.</p>}
                        </fieldset>
                      );
                    })}
                  </div>
                  {stop.length > 0 && <button type="button" onClick={() => set(p.slug, 0)} className="btn btn-line mt-5">Remove {p.fullName}</button>}
                </section>
              );
            })}
            {safety.stopped.length > 0
              ? <p className="font-medium">Remove the product above to continue, or change an answer if you made a mistake.</p>
              : <button className="btn btn-night w-full sm:w-auto">Continue to payment</button>}
          </form>
        )}

        {step === 2 && (
          <div>
            {live ? (
              <p className="lead max-w-[36rem]">Pay by UPI, card or net banking. Razorpay handles the payment, and we never see your card details.</p>
            ) : (
              <div className="border border-night/15 bg-white p-5 md:p-7">
                <h2 className="d3">Payment isn’t connected yet</h2>
                <p className="mt-2 max-w-[36rem]">This is where the payment methods for your country will appear. You can place a practice order to see the rest of the flow. Nothing is charged, and nothing is sent.</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">{["Cards", "UPI, in India", "Local methods"].map((m) => <li key={m} className="border border-dashed border-[#9c9a8e] px-4 py-3"><span className="block font-medium">{m}</span><span className="small">Not connected</span></li>)}</ul>
              </div>
            )}
            <dl className="rows mt-8">
              <div className="grid gap-x-6 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-medium">Deliver to</dt><dd>{[c.name, c.address, c.city, c.state, c.pin, getRegion(c.country).name].filter(Boolean).join(", ")} <button onClick={() => go(0)} className="link ml-1">Change</button></dd></div>
              <div className="grid gap-x-6 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-medium">Contact</dt><dd>{c.email}, {fullPhone(c)}</dd></div>
            </dl>
            {fail && <p role="alert" className="mt-6 border border-alert bg-white px-4 py-3">{fail}</p>}
            <button onClick={pay} disabled={busy} className="btn btn-night mt-7 w-full sm:w-auto">{live ? (busy ? "Opening payment…" : `Pay ${total !== null ? rupees(total) : ""}`) : "Place practice order"}</button>
            <p className="small mt-4">By ordering you agree to the <Link href="/terms" className="link">terms</Link> and the <Link href="/returns" className="link">returns policy</Link>.</p>
          </div>
        )}
      </div>
      <aside className="self-start bg-sand p-7 md:p-10 lg:sticky lg:top-28">
        <h2 className="d3">Your order</h2>
        <ul className="my-5 space-y-2">{lines.map((l) => <li key={l.product.slug} className="flex justify-between gap-4"><span>{l.product.fullName} × {l.qty}</span><span>{l.totalPaise === null ? <span className="tbc">[price]</span> : rupees(l.totalPaise)}</span></li>)}</ul>
        <Totals lines={lines} full />
        <Link href="/cart" className="link mt-5 inline-block">Edit bag</Link>
      </aside>
    </div>
  );
}

function OrderCard({ o }: { o: SavedOrder }) {
  return (
    <div className="py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6"><p className="text-lg font-medium">{o.ref}</p><p>{new Date(o.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p></div>
      <p className="mt-1">{o.items.map((i) => `${getProduct(i.slug)?.fullName ?? i.slug} × ${i.qty}`).join(", ")}</p>
      <p className="small mt-1">{o.status === "paid" ? "Paid. We’ll email you when it ships." : "Practice order. Nothing was charged, and nothing will be sent."}</p>
    </div>
  );
}

export function Done() {
  const [o, setO] = useState<SavedOrder | null | undefined>(undefined);
  useEffect(() => { const ref = new URLSearchParams(location.search).get("ref"); setO(loadOrders().find((x) => x.ref === ref) ?? null); }, []);
  if (o === undefined) return <div className="min-h-[60vh]" />;
  return (
    <div className="wrap min-h-[60vh] py-14 md:py-20">
      <h1 className="d1 max-w-[14ch]">{o ? (o.status === "paid" ? "Thank you. Your order is in." : "That’s the whole flow.") : "We can’t find that order here."}</h1>
      <p className="lead mt-6 max-w-[36rem]">{o ? (o.status === "paid" ? "Your payment went through. Keep the order number below." : "This was a practice order. Nothing was charged, and nothing will be sent.") : "Orders are remembered on the device that placed them. If you paid, contact us with your order number."}</p>
      {o && <div className="rows mt-10 max-w-[46rem]"><OrderCard o={o} /></div>}
      <div className="mt-10 flex flex-wrap gap-3"><Link href="/track-order" className="btn btn-night">Track an order</Link><Link href="/shop" className="btn btn-line">Back to the shop</Link></div>
    </div>
  );
}

export function Track() {
  const [ref, setRef] = useState("");
  const [hit, setHit] = useState<SavedOrder | null | undefined>(undefined);
  return (
    <div className="wrap pb-24">
      <form onSubmit={(e) => { e.preventDefault(); setHit(loadOrders().find((o) => o.ref.toLowerCase() === ref.trim().toLowerCase()) ?? null); }} className="flex max-w-[40rem] flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1"><label htmlFor="ref" className="mb-1.5 block font-medium">Order number</label><input id="ref" value={ref} onChange={(e) => setRef(e.target.value)} className="field" placeholder="PREVIEW-ABC123" autoComplete="off" required /></div>
        <button className="btn btn-night">Find order</button>
      </form>
      <div aria-live="polite" className="mt-10 max-w-[46rem]">
        {hit && <div className="rows"><OrderCard o={hit} /></div>}
        {hit === null && <p className="lead">No order with that number on this device. Check it against your confirmation, or <Link href="/contact" className="link">contact us</Link>.</p>}
      </div>
      <p className="small mt-12 max-w-[40rem] border-t border-night/15 pt-4">Courier tracking will appear here once a delivery partner is connected. For now this page finds orders placed on this device.</p>
    </div>
  );
}

export function Account() {
  const [c, setC] = useState<Customer>(emptyCustomer);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [orders, setOrders] = useState<SavedOrder[] | null>(null);
  const [said, setSaid] = useState("");
  useEffect(() => { setC({ ...emptyCustomer, ...load(CUSTOMER, {}) }); setOrders(loadOrders()); }, []);
  const wipe = () => {
    try { localStorage.removeItem(CUSTOMER); localStorage.removeItem(ORDERS); } catch { /* nothing to clear */ }
    setC(emptyCustomer); setOrders([]); setErrors({}); setSaid("Deleted from this device.");
  };
  return (
    <div className="wrap grid gap-16 pb-24 lg:grid-cols-2 lg:gap-20">
      <section><h2 className="d3 mb-4">Orders</h2>
        {orders?.length ? <div className="rows">{orders.map((o) => <OrderCard key={o.ref} o={o} />)}</div> : orders && <p>No orders on this device. <Link href="/shop" className="link">Shop products</Link></p>}
      </section>
      <section><h2 className="d3 mb-6">Delivery details</h2>
        <form noValidate onSubmit={(e) => { e.preventDefault(); const bad = validateCustomer(c); setErrors(bad); if (!Object.keys(bad).length) { store(CUSTOMER, { ...c, phone: phoneDigits(c.phone, c.country) }); setSaid("Saved on this device."); } else setSaid(""); }}>
          <CustomerFields c={c} set={setC} errors={errors} />
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><button className="btn btn-night">Save details</button><button type="button" onClick={wipe} className="link min-h-11">Delete everything saved here</button></div>
          <p role="status" className="mt-3 font-medium">{said}</p>
        </form>
      </section>
    </div>
  );
}
