/* Checks every flowchart in case-flow.js: node tools/flow-check.mjs. Every box is reached and leads somewhere, a question has two ways out, no line runs through a box, no two boxes share a place, words fit */
import fs from "node:fs"; import assert from "node:assert";
globalThis.window = {}; const src = fs.readFileSync(new URL("../case-flow.js", import.meta.url), "utf8");
const DATA = new Function(src.replace("return { html, slugs: Object.keys(DATA) };", "return DATA;").replace("window.CaseFlow = ", "return "))();
for (const [slug, d] of Object.entries(DATA)) {
  const N = Object.fromEntries(d.flow.split("\n").map(s => { const m = s.match(/^(\w) ([sepqn]) (\d) ([01]) (.*?)(?: @([AB]))?$/); assert(m, `${slug}: ${s}`); return [m[1], { k: m[2], m: +m[3], c: +m[4], t: m[5], tag: m[6] }]; }));
  const L = d.links.split(", ").map(s => s.match(/^(\w)>(\w) ?(.*)$/).slice(1)), all = Object.entries(N), held = (m, c, ...not) => all.find(([i, n]) => n.m === m && n.c === c && !not.includes(i));
  assert.equal(new Set(all.map(([, n]) => n.m + "," + n.c)).size, all.length, `${slug}: two boxes in one place`);
  assert.equal(all.map(([, n]) => n.tag || "").sort().join(""), "AB", `${slug}: A and B once each`);
  assert.equal(d.notes.length, 3, slug); assert(d.notes.every(t => t.length < 56), `${slug}: long note`);
  for (const [i, n] of all) {
    n.t.split("|").forEach(w => assert(w.length <= (n.k === "q" ? 11 : n.k === "n" ? 17 : 18), `${slug}: "${w}" is too long`));
    if (n.k === "n") { assert(!L.some(l => l.includes(i)), slug); continue; }
    if (n.k !== "s") assert(L.some(l => l[1] === i), `${slug}: nothing leads to "${n.t}"`);
    if (n.k !== "e") assert(L.some(l => l[0] === i), `${slug}: "${n.t}" leads nowhere`);
    if (n.k === "q") { const out = L.filter(l => l[0] === i); assert(out.length === 2 && out.every(l => l[2]), `${slug}: "${n.t}" needs two named answers`); }
  }
  for (const [i, j] of L) { const a = N[i], b = N[j], lo = Math.min(a.m, b.m), hi = Math.max(a.m, b.m), first = a.c !== b.c && a.m !== b.m && (a.k === "q" || held(b.m, a.c)), row = first ? b.c : a.c;
    for (let m = lo; m <= hi; m++) { const x = held(m, row, i, j); assert(!x || (a.m === b.m), `${slug}: ${i}>${j} runs through "${x?.[1].t}"`); } }
}
console.log(Object.keys(DATA).length + " flows fine");
