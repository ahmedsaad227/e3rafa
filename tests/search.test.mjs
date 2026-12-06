import {search} from "../docs/app.js";import fs from "fs";import assert from "assert";
const L=n=>JSON.parse(fs.readFileSync(`docs/data/${n}.json`));const P=L("pests"),C=L("crops"),S=new Set(L("sources").map(s=>s.id));
assert.equal(search(P,"دودة الحشد")[0].id,"fall-armyworm");assert.equal(search(P,"tuta")[0].id,"tuta-absoluta");assert.equal(search(P,"الجراد")[0].id,"desert-locust");
assert.equal(search(P,"سوسه النخيل")[0].id,"red-palm-weevil");assert(search(P,"maize").some(p=>p.id==="fall-armyworm"));assert.equal(search(P,"zzzz").length,0);
assert(search(P,"","fungal").length==2&&search(P,"","nematode").length==1);
assert.equal(search(C,"قمح")[0].id,"wheat");assert(search(C,"","trees").length==3);
for(const p of [...P,...C]){assert(p.sources.length&&p.reviewed,p.id);p.sources.forEach(i=>assert(S.has(i),p.id+":"+i));}
for(const p of P){for(const f of [p.symptoms,p.spread,p.prevention,p.control.cultural_mechanical,p.control.biological,p.control.chemical])if(f)assert(f.ar&&f.en,p.id);
 assert(!/\b\d+(\.\d+)?\s?(ml|g|kg|l|cc)\b/i.test(JSON.stringify(p.control.chemical)),"dose leaked "+p.id);}
const w=C.find(c=>c.id==="wheat");assert(w.planting[0].country.includes("Egypt"));
console.log("ok",P.length,"pests",C.length,"crops",S.size,"sources");
