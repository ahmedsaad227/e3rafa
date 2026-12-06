const $=s=>document.querySelector(s);
const norm=s=>(s||"").toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
export function search(pests,q){const n=norm(q).trim();if(!n)return pests;return pests.filter(p=>norm([p.name_ar,p.name_en,p.name_sci,...(p.hosts||[])].join(" ")).includes(n));}
async function main(){
 const [pests,sources]=await Promise.all([fetch("data/pests.json").then(r=>r.json()),fetch("data/sources.json").then(r=>r.json())]);
 const sm=Object.fromEntries(sources.map(s=>[s.id,s]));
 const render=()=>{const rs=search(pests,$("#q").value);$("#out").replaceChildren(...(rs.length?rs:[{empty:1}]).map(p=>{const d=document.createElement("article");
  if(p.empty){d.textContent="لا نتائج / No results";return d;}
  const f=(l,v)=>v?`<p><b>${l}</b> ${v}</p>`:`<p><b>${l}</b> <i>لا توجد بيانات موثقة بعد / no sourced data yet</i></p>`;
  d.innerHTML=`<h2>${p.name_ar} <small>${p.name_en} · <i>${p.name_sci}</i></small></h2>`+f("الأعراض / Symptoms",p.symptoms)+f("الانتشار / Spread",p.spread)+f("الوقاية / Prevention",p.prevention)+f("مكافحة زراعية / Cultural",p.control.cultural_mechanical)+f("مكافحة حيوية / Biological",p.control.biological)+f("كيميائية / Chemical",p.control.chemical)+`<p class="src">المصادر / Sources: ${p.sources.map(i=>`<a href="${sm[i].url}">${sm[i].org}: ${sm[i].title}</a>`).join(" · ")} — آخر مراجعة / reviewed ${p.reviewed}</p>`;return d;}));};
 const u=new URLSearchParams(location.search).get("q");if(u)$("#q").value=u;$("#q").addEventListener("input",render);render();}
if(typeof document!=="undefined")main();
