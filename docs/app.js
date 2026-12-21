const $=s=>document.querySelector(s);
const norm=s=>(s||"").toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
const hay=p=>norm([p.name_ar,p.name_en,p.name_sci,p.kind,p.category,p.category_ar,...(p.hosts||[]),...(p.aliases||[])].join(" "));
export function search(items,q,kind){const n=norm(q).trim();return items.filter(p=>(!kind||p.kind===kind||p.category===kind)&&(!n||hay(p).includes(n)));}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KIND={cereals:"حبوب",vegetables:"خضروات",trees:"أشجار وبساتين",insect:"حشرة",fungal:"فطري",bacterial:"بكتيري",viral:"فيروسي",nematode:"نيماتودا",mite:"أكاروس",deficiency:"نقص عناصر",weed:"أعشاب",abiotic:"عوامل بيئية"};
const bi=(l,v)=>`<section><h3>${l}</h3>`+(v?`<p lang="ar" dir="rtl">${esc(v.ar)}</p><p class="en" lang="en" dir="ltr">${esc(v.en)}</p>`:`<p class="none">لا توجد بيانات موثقة بعد · <span dir="ltr">No sourced data yet</span></p>`)+`</section>`;
const srcs=(p,sm)=>`<section class="src"><h3>المصادر · Sources</h3>`+p.sources.map(i=>`<a dir="ltr" href="${esc(sm[i].url)}">${esc(sm[i].org)}: ${esc(sm[i].title)}</a>`).join("")+`<p>آخر مراجعة · Reviewed: <span dir="ltr">${p.reviewed}</span></p></section>`;
const photoOf=p=>{const ph=p.photo;if(!ph||!ph.src)return `<div class="photo">لا توجد صورة موثقة بعد · No verified photo yet</div>`;return `<figure class="photo"><img src="${esc(ph.src)}" alt="${esc(ph.alt_ar||p.name_ar)}" loading="lazy" decoding="async"><figcaption>${esc(ph.credit||"")}${ph.license?` · ${esc(ph.license)}`:""}${ph.source_url?` · <a dir="ltr" href="${esc(ph.source_url)}">source</a>`:""}</figcaption></figure>`};
const head=p=>`${photoOf(p)}<h2>${esc(p.name_ar)}</h2><p class="en" dir="ltr">${esc(p.name_en)}${p.name_sci?` · <i>${esc(p.name_sci)}</i>`:""}</p>`;
const rg=(l,r,u)=>r?`<tr><th>${l}</th><td dir="ltr">${r.opt_min}–${r.opt_max} ${u}</td><td dir="ltr">${r.abs_min}–${r.abs_max} ${u}</td></tr>`:"";
const ad=(l,r)=>r?`<tr><th>${l}</th><td dir="ltr">${esc(r.optimal)}</td><td dir="ltr">${esc(r.absolute)}</td></tr>`:"";
function pestCard(p,sm){return head(p)+`<p class="tag">${KIND[p.kind]||p.kind} · ${p.kind}</p>`+bi("الأعراض · Symptoms",p.symptoms)+bi("الانتشار · Spread",p.spread)+bi("الوقاية · Prevention",p.prevention)+bi("مكافحة زراعية · Cultural",p.control.cultural_mechanical)+bi("مكافحة حيوية · Biological",p.control.biological)+bi("كيميائية · Chemical",p.control.chemical)+(p.local||[]).map(x=>`<section><h3>في مصر · In Egypt</h3><p lang="ar" dir="rtl">${esc(x.ar)}</p><p class="en" dir="ltr">${esc(x.en)}</p></section>`).join("")+srcs(p,sm);}
const hasEco=c=>[c.temperature_c,c.rainfall_mm,c.soil_ph,c.soil_texture,c.soil_depth,c.soil_salinity,c.soil_drainage].some(x=>x&&Object.keys(x).length);
function cropCard(c,sm){const cy=c.crop_cycle_days;return head(c)+`<p class="tag">${c.category_ar} · ${c.category}</p>`+(hasEco(c)?`<section><h3>الاحتياجات البيئية · Ecology (FAO Ecocrop)</h3><table><tr><th></th><th>الأمثل · Optimal</th><th>المطلق · Absolute</th></tr>`+rg("الحرارة · Temp",c.temperature_c,"°C")+rg("المطر السنوي · Rain",c.rainfall_mm,"mm")+rg("حموضة التربة · pH",c.soil_ph,"")+ad("قوام التربة · Texture",c.soil_texture)+ad("عمق التربة · Depth",c.soil_depth)+ad("الملوحة · Salinity",c.soil_salinity)+ad("الصرف · Drainage",c.soil_drainage)+`</table>`+(cy?`<p lang="ar"><b>دورة المحصول · Crop cycle</b></p><p dir="ltr" class="en">${cy.min_days}–${cy.max_days} days</p>`:"")+`<p class="note" lang="ar">قيم عامة عالمية من إيكوكروب وليست توصية لمنطقة بعينها.</p></section>`:"")+(c.notes?bi("ملاحظات · Notes",c.notes):"")+(c.scope?`<p class="note"><b>النطاق · Scope</b></p><p class="note" lang="ar">${esc(c.scope.ar)}</p><p class="note en" dir="ltr">${esc(c.scope.en)}</p>`:"")+(c.details||[]).map(x=>`<section><h3 dir="rtl">${esc(x.h_ar)} · <span dir="ltr">${esc(x.h_en)}</span></h3><p lang="ar" dir="rtl">${esc(x.ar)}</p><p class="en" lang="en" dir="ltr">${esc(x.en)}</p><p class="note" dir="ltr">Source: ${esc(sm[x.source].org)}</p></section>`).join("")+`<section><h3>مواعيد الزراعة · Planting dates</h3>`+(c.planting.length?c.planting.map(x=>`<p lang="ar" dir="rtl"><b>${esc(x.country)}</b>: ${esc(x.ar)}</p><p class="en" dir="ltr">${esc(x.en)}</p>`).join(""):`<p class="none">لا توجد بيانات موثقة بعد لأي دولة · <span dir="ltr">No sourced planting dates yet</span></p>`)+`</section>`+srcs(c,sm);}
const MONTHS=[["يناير","January"],["فبراير","February"],["مارس","March"],["أبريل","April"],["مايو","May"],["يونيو","June"],["يوليو","July"],["أغسطس","August"],["سبتمبر","September"],["أكتوبر","October"],["نوفمبر","November"],["ديسمبر","December"]];
const OPT={planting:["زراعة","planting"],fertilising:["تسميد","fertilising"],pruning:["تقليم","pruning"],irrigation:["ري","irrigation"],harvest:["حصاد","harvest"],other:["عمليات أخرى","other"]};
const FK="e3rafa.farm.v1";
const loadFarm=()=>{try{const f=JSON.parse(localStorage.getItem(FK));return f&&Array.isArray(f.plots)?f:{plots:[],done:{}}}catch(e){return{plots:[],done:{}}}};
const saveFarm=f=>{try{localStorage.setItem(FK,JSON.stringify(f))}catch(e){}};
const cname=(cb,id)=>cb[id]?`${esc(cb[id].name_ar)} · ${esc(cb[id].name_en)}`:esc(id);
const opBlock=(o,sm)=>`<section class="op"><h4>${esc((OPT[o.kind]||[o.kind])[0])} · <span dir="ltr">${esc((OPT[o.kind]||["",o.kind])[1])}</span></h4><p lang="ar" dir="rtl">${esc(o.ar)}</p><p class="en" dir="ltr">${esc(o.en)}</p><p class="note" dir="ltr">Source: ${esc(sm[o.source]?sm[o.source].org:o.source)}</p></section>`;
const monthChips=st=>MONTHS.map((m,i)=>`<button class="chip${st.month===i+1?" on":""}" data-month="${i+1}">${m[0]} · ${m[1]}</button>`).join("");
async function main(){
 const [pests,crops,sources,ops]=await Promise.all(["pests","crops","sources","operations"].map(n=>fetch(`data/${n}.json`).then(r=>r.json())));
 const sm=Object.fromEntries(sources.map(s=>[s.id,s]));
 const cb=Object.fromEntries(crops.map(c=>[c.id,c]));
 const st={tab:"pests",kind:"",month:new Date().getMonth()+1};
 const prm=new URLSearchParams(location.search);
 if(prm.get("tab"))st.tab=prm.get("tab");if(prm.get("q"))$("#q").value=prm.get("q");if(prm.get("kind"))st.kind=prm.get("kind");
 if(prm.get("month"))st.month=+prm.get("month")||st.month;
 let farm=loadFarm();
 const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
 const daysSince=iso=>{const a=new Date(iso+"T00:00:00");if(isNaN(a))return null;return Math.floor((Date.now()-a.getTime())/86400000)};
 const tasksFor=plot=>ops.filter(o=>o.crop===plot.crop&&o.months.includes(st.month));
 const renderList=()=>{
  $("#searchwrap").style.display="";
  const items=st.tab==="pests"?pests:crops;const rs=search(items,$("#q").value,st.kind);
  $("#count").textContent=`${rs.length} / ${items.length}`;
  const kinds=[...new Set(items.map(p=>p.kind||p.category))];
  $("#chips").className="";$("#chips").innerHTML=[""].concat(kinds).map(k=>`<button class="chip${st.kind===k?" on":""}" data-kind="${k}">${k?(KIND[k]||k):"الكل · All"}</button>`).join("");
  $("#out").replaceChildren(...(rs.length?rs:[{empty:1}]).map(p=>{const d=document.createElement("article");if(p.empty){d.textContent="لا نتائج · No results";return d;}d.innerHTML=st.tab==="pests"?pestCard(p,sm):cropCard(p,sm);return d;}));
 };
 const renderCalendar=()=>{
  $("#searchwrap").style.display="none";
  const list=ops.filter(o=>o.months.includes(st.month));
  $("#count").textContent=`${list.length} / ${ops.length}`;
  $("#chips").className="months";$("#chips").innerHTML=monthChips(st);
  const byCrop={};list.forEach(o=>{(byCrop[o.crop]=byCrop[o.crop]||[]).push(o)});
  const ids=Object.keys(byCrop).sort((a,b)=>(cb[a]?cb[a].name_ar:a).localeCompare(cb[b]?cb[b].name_ar:b));
  $("#out").innerHTML=ids.length?ids.map(cid=>`<article><h2>${cname(cb,cid)}</h2>${byCrop[cid].map(o=>opBlock(o,sm)).join("")}</article>`).join(""):`<article>لا توجد عمليات موثقة لهذا الشهر · <span dir="ltr">No sourced operations for this month</span></article>`;
 };
 const renderFarm=()=>{
  $("#searchwrap").style.display="none";
  $("#chips").className="months";$("#chips").innerHTML=monthChips(st);
  $("#count").textContent=`${farm.plots.length}`;
  const opts=crops.map(c=>`<option value="${esc(c.id)}">${esc(c.name_ar)} · ${esc(c.name_en)}</option>`).join("");
  const form=`<article><h2>إضافة محصول · Add a crop</h2>
   <p class="note" lang="ar" dir="rtl">كل البيانات تُحفظ على جهازك فقط، بلا حساب ولا إنترنت.</p><p class="note en" dir="ltr">Everything is stored on this device only, with no account and no internet.</p>
   <div class="grid"><label>المحصول · Crop<select id="fcrop">${opts}</select></label>
   <label>المساحة بالفدان · Area in feddan<input id="farea" type="number" min="0" step="0.25" inputmode="decimal"></label>
   <label>تاريخ الزراعة · Planting date<input id="fdate" type="date" value="${today()}"></label>
   <label>طريقة الري · Irrigation<select id="firr"><option value="flood">غمر · flood</option><option value="drip">تنقيط · drip</option><option value="sprinkler">رش · sprinkler</option><option value="other">أخرى · other</option></select></label>
   <button class="chip" id="fadd">إضافة · Add</button></div></article>`;
  const irr={flood:"غمر · flood",drip:"تنقيط · drip",sprinkler:"رش · sprinkler",other:"أخرى · other"};
  const fmtDate=iso=>{if(!iso)return "";const dt=new Date(iso+"T00:00:00");if(isNaN(dt))return esc(iso);try{return new Intl.DateTimeFormat("ar-EG-u-nu-latn",{day:"numeric",month:"long",year:"numeric"}).format(dt)}catch(e){return esc(iso)}};
  const plots=farm.plots.map(p=>{const d=daysSince(p.planted);const ts=tasksFor(p);
   const meta=[["المساحة · Area",p.area?esc(p.area)+" فدان":""],["الزراعة · Planted",fmtDate(p.planted)],["العمر · Age",d!==null&&d>=0?d+" يوم":""],["الري · Irrigation",p.irrigation?esc(irr[p.irrigation]||p.irrigation):""]].filter(x=>x[1]);
   return `<article><h2>${cname(cb,p.crop)}</h2>
    <p class="meta">${meta.map(x=>`<span><b>${x[0]}</b>${x[1]}</span>`).join("")}</p>
    <p class="note" lang="ar" dir="rtl">مهام ${MONTHS[st.month-1][0]} من المصادر الرسمية، بالمواعيد كما وردت لا بيوم مخترع.</p>
    ${ts.length?ts.map(o=>{const k=`${p.id}|${o.id}|${new Date().getFullYear()}-${st.month}`;const done=!!farm.done[k];
      return `<section class="op"><h4><label><input type="checkbox" data-done="${esc(k)}"${done?" checked":""}> ${esc((OPT[o.kind]||[o.kind])[0])} · <span dir="ltr">${esc((OPT[o.kind]||["",o.kind])[1])}</span></label></h4><p lang="ar" dir="rtl">${esc(o.ar)}</p><p class="en" dir="ltr">${esc(o.en)}</p><p class="note" dir="ltr">Source: ${esc(sm[o.source]?sm[o.source].org:o.source)}</p></section>`}).join(""):`<p class="none">لا توجد عمليات موثقة لهذا المحصول في هذا الشهر · <span dir="ltr">No sourced operations for this crop this month</span></p>`}
    <p><button class="chip" data-del="${esc(p.id)}">حذف · Remove</button></p></article>`}).join("");
  $("#out").innerHTML=form+(plots||`<article>لم تُضف محصولا بعد · <span dir="ltr">No crops added yet</span></article>`);
 };
 const render=()=>{document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===st.tab));
  if(st.tab==="calendar")return renderCalendar();if(st.tab==="farm")return renderFarm();return renderList();};
 document.addEventListener("click",e=>{
  const t=e.target.closest("[data-tab]");if(t){st.tab=t.dataset.tab;st.kind="";render();return;}
  const k=e.target.closest("[data-kind]");if(k){st.kind=k.dataset.kind;render();return;}
  const m=e.target.closest("[data-month]");if(m){st.month=+m.dataset.month;render();return;}
  const a=e.target.closest("#fadd");
  if(a){const crop=$("#fcrop").value;if(!crop)return;farm.plots.push({id:String(Date.now()),crop,area:$("#farea").value,planted:$("#fdate").value,irrigation:$("#firr").value});saveFarm(farm);render();return;}
  const del=e.target.closest("[data-del]");if(del){farm.plots=farm.plots.filter(p=>p.id!==del.dataset.del);saveFarm(farm);render();return;}
 });
 document.addEventListener("change",e=>{const d=e.target.closest("[data-done]");if(d){if(d.checked)farm.done[d.dataset.done]=1;else delete farm.done[d.dataset.done];saveFarm(farm);}});
 $("#q").addEventListener("input",render);render();
 if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});}
if(typeof document!=="undefined")main();
