import {search} from "../docs/app.js";import fs from "fs";import assert from "assert";
const P=JSON.parse(fs.readFileSync("docs/data/pests.json"));const S=new Set(JSON.parse(fs.readFileSync("docs/data/sources.json")).map(s=>s.id));
assert.equal(search(P,"دودة الحشد").length,1);assert.equal(search(P,"tuta")[0].id,"tuta-absoluta");assert.equal(search(P,"الجراد")[0].id,"desert-locust");
assert.equal(search(P,"maize")[0].id,"fall-armyworm");assert.equal(search(P,"zzzz").length,0);
for(const p of P){assert(p.sources.length&&p.reviewed,p.id);p.sources.forEach(i=>assert(S.has(i),i));}
console.log("ok",P.length,"pests");
