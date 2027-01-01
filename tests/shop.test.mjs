import assert from "node:assert/strict";
import { test } from "node:test";
import { addItem, checkSafety, cleanItems, makeItem, rupees, setQty, toLines, totals } from "../lib/cart.ts";
import { emptyCustomer, phoneDigits, validateCustomer } from "../lib/customer.ts";
import { activeCategories, products, productsIn } from "../lib/products/index.ts";
import { regions } from "../lib/regions.ts";
import { search } from "../lib/search.ts";
import { getStudy, ingredients } from "../lib/science.ts";

test("the bag adds, merges, caps and removes", () => {
  let c = addItem([], makeItem("natto", "60", "orange", 2));
  c = addItem(c, makeItem("natto", "60", "orange", 1));
  assert.deepEqual(c, [{ slug: "natto", pack: "60", flavour: "orange", qty: 3 }]);
  c = addItem(c, makeItem("natto", "60", "cocoa"));
  assert.equal(c.length, 2); // another flavour is another line
  assert.equal(addItem(c, makeItem("natto", "60", "orange", 99))[0].qty, 10);
  assert.equal(setQty(c, "natto:60:orange", 0).length, 1);
});
test("an old or broken saved bag is cleaned", () => {
  assert.deepEqual(cleanItems([{ slug: "gone", qty: 1 }, { slug: "natto", qty: "2" }, null, { slug: "lactoferrin", qty: -4 }]), [{ slug: "natto", pack: "30", flavour: "cocoa", qty: 2 }]);
  assert.deepEqual(cleanItems([{ slug: "lactoferrin", pack: "999", flavour: "x", qty: 1 }]), [{ slug: "lactoferrin", pack: "30", flavour: "", qty: 1 }]);
  assert.deepEqual(cleanItems("x"), []);
});
test("prices match the confirmed list", () => {
  const price = (slug) => products.find((p) => p.slug === slug).packs.map((x) => x.pricePaise / 100);
  assert.deepEqual(price("natto"), [5300, 9300, 13000]);
  assert.deepEqual(price("lactoferrin"), [11999]);
  const lines = toLines([makeItem("natto", "90", "cocoa", 2), makeItem("lactoferrin")]);
  assert.deepEqual(totals(lines, 0), { subtotal: 3799900, delivery: 0, total: 3799900 });
  assert.equal(totals(lines, null).total, null);
  assert.equal(rupees(3799900), "₹37,999");
});
test("blood thinners stop Natto, and surgery only warns", () => {
  const lines = toLines([makeItem("natto", "30", "cocoa"), makeItem("natto", "90", "orange")]);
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
  assert.deepEqual(regions.filter((r) => r.live).map((r) => r.code), ["IN"]); // change this on the day another country goes live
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
