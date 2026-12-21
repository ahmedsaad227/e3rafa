import fs from "fs";
const crops = JSON.parse(fs.readFileSync("docs/data/crops.json", "utf8"));
const pests = JSON.parse(fs.readFileSync("docs/data/pests.json", "utf8"));
let n = 0, bad = [];
for (const rec of [...crops, ...pests]) {
  if (!rec.photo) continue;
  n++;
  for (const k of ["src", "credit", "license", "alt_ar", "alt_en"])
    if (!rec.photo[k]) bad.push(`${rec.id}: missing ${k}`);
  if (rec.photo.src && !fs.existsSync("docs/" + rec.photo.src)) bad.push(`${rec.id}: file ${rec.photo.src} not found`);
}
if (bad.length) { console.error("photo records invalid:\n" + bad.join("\n")); process.exit(1); }
console.log(`ok ${n} photo records, every one carries a file, credit, licence and alt text`);
