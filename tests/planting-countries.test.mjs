// Deliberately failing until a second planting country really exists in the data.
// Ahmed's rule: the app must not look like it covers more than it does. Today every
// planting record is Egypt. This test stays red until a second country's dates are
// added from that country's own source. Do not weaken it to make CI green.
import fs from "fs";import assert from "assert";
const C=JSON.parse(fs.readFileSync("docs/data/crops.json"));
const countries=new Set();
for(const c of C)for(const p of c.planting||[]){
  const m=/\/\s*([A-Za-z][A-Za-z ]*)/.exec(p.country);
  countries.add(m?m[1].trim():"UNPARSED:"+p.country);
}
const list=[...countries].sort();
assert(list.length>=2,
  `Only one planting country in the data (${list.join(", ")}). `+
  "Add a second country from its own official source before this test can pass.");
console.log("planting countries:",list.join(", "));
