import assert from "node:assert/strict";
import { test } from "node:test";
import { addItem, checkSafety, cleanItems, rupees, setQty, toLines, totals } from "../lib/cart.ts";
import { emptyCustomer, phoneDigits, validateCustomer } from "../lib/customer.ts";
import { activeCategories, products, productsIn } from "../lib/products/index.ts";
import { regions } from "../lib/regions.ts";
import { search } from "../lib/search.ts";
import { getStudy, ingredients } from "../lib/science.ts";

test("cart adds, merges, caps and removes", () => {
  let c = addItem([], "natto", 2);
  c = addItem(c, "natto", 1);
  assert.deepEqual(c, [{ slug: "natto", qty: 3 }]);
  assert.equal(addItem(c, "natto", 99)[0].qty, 10);
  assert.deepEqual(setQty(c, "natto", 0), []);
});
test("a broken saved cart is cleaned", () => {
  assert.deepEqual(cleanItems([{ slug: "gone", qty: 1 }, { slug: "natto", qty: "2" }, null, { slug: "lactoferrin", qty: -4 }]), [{ slug: "natto", qty: 2 }]);
  assert.deepEqual(cleanItems("x"), []);
});
test("totals work with real prices, and stay unknown without them", () => {
  const [a, b] = products;
  const lines = [{ product: a, qty: 2, totalPaise: 2 * 129900 }, { product: b, qty: 1, totalPaise: 199950 }];
  assert.deepEqual(totals(lines, 4900), { subtotal: 459750, delivery: 4900, total: 464650 });
  assert.equal(totals([{ ...lines[0], totalPaise: null }, lines[1]], 0).total, null);
  assert.equal(totals(lines, null).total, null);
  assert.equal(rupees(464650), "₹4,646.50");
  assert.equal(rupees(12345600), "₹1,23,456");
});
test("blood thinners stop Natto, and surgery only warns", () => {
  const lines = toLines([{ slug: "natto", qty: 1 }]);
  const no = Object.fromEntries(lines[0].product.safetyQuestions.map((q) => [`natto:${q.id}`, "no"]));
  assert.equal(checkSafety(lines, {}).clear, false);
  assert.equal(checkSafety(lines, no).clear, true);
  assert.equal(checkSafety(lines, { ...no, "natto:blood-thinners": "yes" }).clear, false);
  assert.equal(checkSafety(lines, { ...no, "natto:surgery": "yes" }).clear, true);
});
test("Indian addresses", () => {
  assert.equal(phoneDigits("+91 98765 43210"), "9876543210");
  assert.equal(phoneDigits("09876543210"), "9876543210");
  const ok = { ...emptyCustomer, name: "Test Person", email: "a@b.in", phone: "98765 43210", address: "12 MG Road", city: "Pune", state: "Maharashtra", pin: "411001" };
  assert.deepEqual(validateCustomer(ok), {});
  assert.ok(validateCustomer({ ...ok, pin: "011001" }).pin);
  assert.ok(validateCustomer({ ...ok, phone: "12345" }).phone);
});
test("addresses adapt to the country", () => {
  const base = { ...emptyCustomer, name: "Test Person", email: "a@b.co", address: "12 High Street", city: "Town" };
  assert.deepEqual(validateCustomer({ ...base, country: "GB", phone: "07700 900123", state: "", pin: "sw1a 1aa" }), {});
  assert.deepEqual(validateCustomer({ ...base, country: "AE", phone: "+971 50 123 4567", state: "Dubai", pin: "" }), {});
  assert.deepEqual(validateCustomer({ ...base, country: "US", phone: "(212) 555-0123", state: "New York", pin: "10001" }), {});
  assert.ok(validateCustomer({ ...base, country: "US", phone: "212 555 0123", state: "Karnataka", pin: "1000" }).state);
  assert.ok(validateCustomer({ ...base, country: "XX", phone: "1", state: "", pin: "" }).country);
  assert.equal(phoneDigits("+44 7700 900123", "GB"), "7700900123");
  assert.ok(regions.every((r) => r.live === false)); // change this line on the day a country goes live
});
test("search finds products, allergens and studies", () => {
  assert.equal(search("natto")[0].title, "Longwave Natto");
  assert.ok(search("milk").some((h) => h.title === "Longwave Lactoferrin"));
  assert.ok(search("hodis").length);
  assert.equal(search("aspirin")[0].title, "Longwave Natto"); // the warning has to be findable
  assert.deepEqual(search("zzz"), []);
});
test("the catalogue is consistent", () => {
  assert.equal(new Set(products.map((p) => p.code)).size, products.length);
  for (const c of activeCategories) assert.ok(productsIn(c.slug).length);
  for (const p of products) {
    assert.ok(p.safetyQuestions.length && p.warnings.length);
    assert.ok(ingredients.some((i) => i.slug === p.ingredient.toLowerCase()));
    for (const id of [...p.evidence.studies, ...p.chapters.flatMap((c) => c.sources ?? [])]) assert.ok(getStudy(id), id);
  }
});
