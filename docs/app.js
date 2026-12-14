const $=s=>document.querySelector(s);
const norm=s=>(s||"").toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
const hay=p=>norm([p.name_ar,p.name_en,p.name_sci,p.kind,p.category,p.category_ar,...(p.hosts||[]),...(p.aliases||[])].join(" "));
export function search(items,q,kind){const n=norm(q).trim();return items.filter(p=>(!kind||p.kind===kind||p.category===kind)&&(!n||hay(p).includes(n)));}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KIND={cereals:"حبوب",vegetables:"خضروات",trees:"أشجار وبساتين",insect:"حشرة",fungal:"فطري",bacterial:"بكتيري",viral:"فيروسي",nematode:"نيماتودا",deficiency:"نقص عناصر",weed:"أعشاب",abiotic:"عوامل بيئية"};
const bi=(l,v)=>`<section><h3>${l}</h3>`+(v?`<p lang="ar" dir="rtl">${esc(v.ar)}</p><p class="en" lang="en" dir="ltr">${esc(v.en)}</p>`:`<p class="none">لا توجد بيانات موثقة بعد · <span dir="ltr">No sourced data yet</span></p>`)+`</section>`;
const srcs=(p,sm)=>`<section class="src"><h3>المصادر · Sources</h3>`+p.sources.map(i=>`<a dir="ltr" href="${esc(sm[i].url)}">${esc(sm[i].org)}: ${esc(sm[i].title)}</a>`).join("")+`<p>آخر مراجعة · Reviewed: <span dir="ltr">${p.reviewed}</span></p></section>`;
const photo=`<div class="photo">لا توجد صورة موثقة بعد · No verified photo yet</div>`;
const head=p=>`${photo}<h2>${esc(p.name_ar)}</h2><p class="en" dir="ltr">${esc(p.name_en)}${p.name_sci?` · <i>${esc(p.name_sci)}</i>`:""}</p>`;
const rg=(l,r,u)=>r?`<tr><th>${l}</th><td dir="ltr">${r.opt_min}–${r.opt_max} ${u}</td><td dir="ltr">${r.abs_min}–${r.abs_max} ${u}</td></tr>`:"";
const ad=(l,r)=>r?`<tr><th>${l}</th><td dir="ltr">${esc(r.optimal)}</td><td dir="ltr">${esc(r.absolute)}</td></tr>`:"";
function pestCard(p,sm){return head(p)+`<p class="tag">${KIND[p.kind]||p.kind} · ${p.kind}</p>`+bi("الأعراض · Symptoms",p.symptoms)+bi("الانتشار · Spread",p.spread)+bi("الوقاية · Prevention",p.prevention)+bi("مكافحة زراعية · Cultural",p.control.cultural_mechanical)+bi("مكافحة حيوية · Biological",p.control.biological)+bi("كيميائية · Chemical",p.control.chemical)+(p.local||[]).map(x=>`<section><h3>في مصر · In Egypt</h3><p lang="ar" dir="rtl">${esc(x.ar)}</p><p class="en" dir="ltr">${esc(x.en)}</p></section>`).join("")+srcs(p,sm);}
const hasEco=c=>[c.temperature_c,c.rainfall_mm,c.soil_ph,c.soil_texture,c.soil_depth,c.soil_salinity,c.soil_drainage].some(x=>x&&Object.keys(x).length);
function cropCard(c,sm){const cy=c.crop_cycle_days;return head(c)+`<p class="tag">${c.category_ar} · ${c.category}</p>`+(hasEco(c)?`<section><h3>الاحتياجات البيئية · Ecology (FAO Ecocrop)</h3><table><tr><th></th><th>الأمثل · Optimal</th><th>المطلق · Absolute</th></tr>`+rg("الحرارة · Temp",c.temperature_c,"°C")+rg("المطر السنوي · Rain",c.rainfall_mm,"mm")+rg("حموضة التربة · pH",c.soil_ph,"")+ad("قوام التربة · Texture",c.soil_texture)+ad("عمق التربة · Depth",c.soil_depth)+ad("الملوحة · Salinity",c.soil_salinity)+ad("الصرف · Drainage",c.soil_drainage)+`</table>`+(cy?`<p lang="ar"><b>دورة المحصول · Crop cycle</b></p><p dir="ltr" class="en">${cy.min_days}–${cy.max_days} days</p>`:"")+`<p class="note" lang="ar">قيم عامة عالمية من إيكوكروب وليست توصية لمنطقة بعينها.</p></section>`:"")+(c.notes?bi("ملاحظات · Notes",c.notes):"")+(c.scope?`<p class="note"><b>النطاق · Scope</b></p><p class="note" lang="ar">${esc(c.scope.ar)}</p><p class="note en" dir="ltr">${esc(c.scope.en)}</p>`:"")+(c.details||[]).map(x=>`<section><h3 dir="rtl">${esc(x.h_ar)} · <span dir="ltr">${esc(x.h_en)}</span></h3><p lang="ar" dir="rtl">${esc(x.ar)}</p><p class="en" lang="en" dir="ltr">${esc(x.en)}</p><p class="note" dir="ltr">Source: ${esc(sm[x.source].org)}</p></section>`).join("")+`<section><h3>مواعيد الزراعة · Planting dates</h3>`+(c.planting.length?c.planting.map(x=>`<p lang="ar" dir="rtl"><b>${esc(x.country)}</b>: ${esc(x.ar)}</p><p class="en" dir="ltr">${esc(x.en)}</p>`).join(""):`<p class="none">لا توجد بيانات موثقة بعد لأي دولة · <span dir="ltr">No sourced planting dates yet</span></p>`)+`</section>`+srcs(c,sm);}
async function main(){
 const [pests,crops,sources]=await Promise.all(["pests","crops","sources"].map(n=>fetch(`data/${n}.json`).then(r=>r.json())));
 const sm=Object.fromEntries(sources.map(s=>[s.id,s]));
 const st={tab:"pests",kind:""};const prm=new URLSearchParams(location.search);
 if(prm.get("tab"))st.tab=prm.get("tab");if(prm.get("q"))$("#q").value=prm.get("q");if(prm.get("kind"))st.kind=prm.get("kind");
 const render=()=>{const items=st.tab==="pests"?pests:crops;const rs=search(items,$("#q").value,st.kind);
  $("#count").textContent=`${rs.length} / ${items.length}`;
  document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===st.tab));
  const kinds=[...new Set(items.map(p=>p.kind||p.category))];
  $("#chips").innerHTML=[""].concat(kinds).map(k=>`<button class="chip${st.kind===k?" on":""}" data-kind="${k}">${k?(KIND[k]||k):"الكل · All"}</button>`).join("");
  $("#out").replaceChildren(...(rs.length?rs:[{empty:1}]).map(p=>{const d=document.createElement("article");if(p.empty){d.textContent="لا نتائج · No results";return d;}d.innerHTML=st.tab==="pests"?pestCard(p,sm):cropCard(p,sm);return d;}));};
 document.addEventListener("click",e=>{const t=e.target.closest("[data-tab]");if(t){st.tab=t.dataset.tab;st.kind="";render();}const k=e.target.closest("[data-kind]");if(k){st.kind=k.dataset.kind;render();}});
 $("#q").addEventListener("input",render);render();
 if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});}
if(typeof document!=="undefined")main();
