import {search} from "../docs/app.js";import fs from "fs";import assert from "assert";
const L=n=>JSON.parse(fs.readFileSync(`docs/data/${n}.json`));const P=L("pests"),C=L("crops"),S=new Set(L("sources").map(s=>s.id));
assert.equal(search(P,"دودة الحشد")[0].id,"fall-armyworm");assert.equal(search(P,"tuta")[0].id,"tuta-absoluta");assert.equal(search(P,"الجراد")[0].id,"desert-locust");
assert.equal(search(P,"سوسه النخيل")[0].id,"red-palm-weevil");assert(search(P,"maize").some(p=>p.id==="fall-armyworm"));assert.equal(search(P,"zzzz").length,0);
assert(search(P,"","fungal").length==5&&search(P,"","nematode").length==1);
assert.equal(search(C,"قمح")[0].id,"wheat");assert(search(C,"","trees").length>=4);
for(const p of [...P,...C]){assert(p.sources.length&&p.reviewed,p.id);p.sources.forEach(i=>assert(S.has(i),p.id+":"+i));}
for(const p of P){for(const f of [p.symptoms,p.spread,p.prevention,p.control.cultural_mechanical,p.control.biological,p.control.chemical])if(f)assert(f.ar&&f.en,p.id);
 assert(!/\b\d+(\.\d+)?\s?(ml|g|kg|l|cc)\b/i.test(JSON.stringify(p.control.chemical)),"dose leaked "+p.id);}
assert(C.find(c=>c.id==="tomato").planting.length==7);assert(search(P,"صدأ").length>=3);const w=C.find(c=>c.id==="wheat");assert(w.planting[0].country.includes("Egypt")&&w.planting[0].source==="arc-wheat-old-2022");assert(w.details.length>=8);for(const c of C)for(const d of c.details||[]){assert(S.has(d.source)&&d.ar&&d.en);}
const M=C.find(c=>c.id==="maize");assert(M.details.length>=10&&M.planting.length===3);
const CU=C.find(c=>c.id==="cucumber");assert(CU.planting.length===5&&CU.details.length>=8);
assert.equal(C.find(c=>c.id==="potato").planting.length,3);assert(C.find(c=>c.id==="potato").details.length>=6);
assert(C.find(c=>c.id==="orange").details.length>=8);assert.equal(search(C,"موالح")[0].id,"orange");assert.equal(search(C,"نخيل")[0].id,"date-palm");
assert(C.find(c=>c.id==="date-palm").details.length>=8);const RI=C.find(c=>c.id==="rice");assert(RI.details.length>=6&&RI.planting.length===3&&RI.sources.includes("arc-rice-2024"));const GR=C.find(c=>c.id==="grape");assert(GR.details.length>=6&&GR.planting.length===0&&GR.sources.includes("vercon-grape-training"));const MG=C.find(c=>c.id==="mango");assert(MG.details.length>=10&&MG.sources.includes("arc-mango-2022"));const OL=C.find(c=>c.id==="olive");assert(OL.details.length>=8&&OL.planting.length>=2&&OL.sources.includes("arc-olive-book"));assert(!/leaves leaves/.test(JSON.stringify(P)));
console.log("ok",P.length,"pests",C.length,"crops",S.size,"sources");
