import json
R="2026-12-21"
S=json.load(open("docs/data/sources.json")); P=json.load(open("docs/data/pests.json"))
ids={s["id"] for s in S}; pids={p["id"] for p in P}
def add(i,org,title,url,lic):
    if i not in ids:
        S.append({"id":i,"org":org,"title":title,"url":url,"license":lic,"retrieved":R}); ids.add(i)
add("huj-mepests-aceria","Hebrew University of Jerusalem, Meloidogyne & Eriophyoidea pest pages (MEPests)",
 "Aceria mangiferae Sayed - mango bud (or gall) mite",
 "http://www.agri.huji.ac.il/mepests/pest/Aceria_mangiferae/",
 "Academic pest fact sheet, page last updated 17 February 2015. Facts paraphrased and cited; no text reproduced.")
add("mango-org-mmd","National Mango Board (mango.org)",
 "Mango Malformation Disease (MMD) and Witches Broom (WB): comparison of etiology, biology, symptomology and management",
 "https://www.mango.org/wp-content/uploads/2025/08/5_MMD-and-WB-EN.pdf",
 "Industry research summary published by the National Mango Board. Facts paraphrased and cited.")
add("eg-mango-guide","Egyptian agricultural network (agricultureegypt.com), mango production guide by ARC authors",
 "دليل إنتاج المانجو - إعداد د. جامل محمد حسن ود. ماجدة هامش منصور",
 "https://agricultureegypt.com/uploads/manga.pdf",
 "Egyptian mango production guide, authors from the Agricultural Research Center. Hosted on an agricultural network site rather than a ministry domain; labelled as such. Facts paraphrased and cited.")
add("plantix-bud-mite","Plantix (PEAT GmbH) crop library",
 "حلم براعم المانجو - الأعراض والمكافحة",
 "https://plantix.net/ar/library/plant-diseases/600324/mango-bud-mite/",
 "Commercial crop-diagnostics library entry, used only as a secondary description of symptoms. Facts paraphrased and cited.")
if "mango-bud-mite" not in pids:
    P.append({"id":"mango-bud-mite","kind":"mite","name_ar":"حلم براعم المانجو","name_en":"Mango bud mite","name_sci":"Aceria mangiferae",
     "hosts":["مانجو","mango","Mangifera indica"],
     "symptoms":{
      "ar":"الحلم يعيش داخل البراعم والنورات فيسبب نموا متكتلا يشبه القرنبيط، وتقزما وتشوها في البراعم، وسقوطا للأوراق، ووقفا للنمو، فتخرج الأفرع قصيرة متكدسة شبيهة بالدبابيس بدلا من نمو طبيعي. والأشجار الصغيرة أشد إصابة من الكبيرة، والمحصول ينخفض انخفاضا كبيرا. والتشخيص النهائي لا يُحسم بالعين: الحلم أبيض طوله نحو 0.2 مم ولا يُرى إلا بعدسة أو مجهر، ويحتاج تأكيده فحص براعم في معمل أو عدسة مكبرة. والتشوه القائم لا يعود: الورقة المتشوهة والفرع المتقزم والنورة المتكتلة لا تستقيم ولا تعقد، وعلاجها القطع لا الانتظار.",
      "en":"The mite lives inside buds and inflorescences and causes cauliflower-like growths, stunted and malformed buds, leaf drop and arrested growth, so shoots come out short, crowded and pin-like instead of growing normally. Young trees are hit harder than old ones and yield falls heavily. The diagnosis cannot be settled by eye: the mite is whitish, about 0.2 mm long, invisible without a hand lens or microscope, and confirming it needs buds examined under a lens or in a lab. Existing damage does not come back: a deformed leaf, a stunted shoot and a compacted panicle do not straighten or set fruit, and they are removed rather than waited out."},
     "spread":{
      "ar":"الحلم يعيش طول العام داخل براعم إبطية مغلقة على الجذع والأفرع، وينتقل إلى البراعم الطرفية عند زيادة تعداده. دورة الجيل من البيضة إلى البيضة 2 إلى 3 أسابيع في الصيف وضعف ذلك في الشتاء، وله نحو 8 أجيال في السنة في مصر بقمم واضحة في الربيع والخريف، وقد يزيد تعداده على 20 فردا في البرعم الواحد. ويوجد عادة معه الفطر Fusarium mangiferae المسبب لمرض تكتل المانجو، وينقله الحلم بين الأشجار وبين أجزاء الشجرة عبر جروح التغذية فيسهل دخول الفطر.",
      "en":"The mite lives all year inside closed adventive buds on the trunk and branches and moves into terminal buds when its numbers rise. A generation, egg to egg, takes 2-3 weeks in summer and twice that in winter; it has about eight generations a year in Egypt with clear spring and autumn peaks, and more than 20 mites can sit in a single bud. It usually occurs together with the fungus Fusarium mangiferae, which causes mango malformation disease, and the mite carries the fungus between trees and between parts of a tree through its feeding wounds, which helps the fungus enter."},
     "prevention":{
      "ar":"إزالة النورات والأفرع المتكتلة أولا بأول لأنها المصدر الرئيسي للعدوى، وحرق المخلفات أو إخراجها من البستان. وزراعة أصناف أقل إصابة: مايا وبالمر وكيت وكينت تحمل مستعمرات صغيرة جدا، وتومي أتكينز أكثر إصابة. وشراء شتلات من مشتل موثوق لأن التطعيم والأصول المصابة تنقل المرض. ومراقبة البراعم في الربيع والخريف، وهما قمتا الإصابة، بفحص البراعم الطرفية والبراعم الإبطية على الجذع. وتقليم فتح قلب الشجرة لتحسين الضوء والتهوية. ولا تُنقل نواتج التقليم المصابة إلى أرض أخرى.",
      "en":"Remove malformed panicles and shoots as soon as they appear, because they are the main source of infection, and burn or carry the prunings out of the orchard. Plant less susceptible varieties: Maya, Palmer, Keitt and Kent carry only very small mite colonies, while Tommy Atkins is more affected. Buy plants from a trusted nursery, because grafting and infected rootstocks carry the disease. Scout buds at the spring and autumn peaks by checking terminal buds and adventive buds on the trunk. Prune to open the tree centre for light and air. Never carry infested prunings onto other ground."},
     "control":{
      "cultural_mechanical":{
       "ar":"التقليم يقلل الضرر ولا يقضي عليه: يُقطع 15 إلى 30 سم تحت الجزء المتشوه لا النورة وحدها، وتُزال النورات المتكتلة بمجرد تكوّنها حتى لا تكون مصدر عدوى، وتُحرق المخلفات. وفي الأشجار الصغيرة يُفحص البرعم الطرفي دوريا وتُزال الأجزاء المصابة مبكرا لأن الإصابة أشد عليها.",
       "en":"Pruning reduces the damage but does not eliminate it: cut 15-30 cm below the malformed part, not just the panicle, remove compacted panicles as soon as they form so they stop being an inoculum source, and burn the prunings. In young trees check terminal buds regularly and take out affected growth early, because they are hit hardest."},
      "biological":{
       "ar":"المفترس الأكاروسي Amblyseius swirskii يوجد عادة مع حلم براعم المانجو، لكن أثره على تعداده لم يُثبت بعد، فلا يُعتمد عليه كوسيلة مكافحة حتى الآن.",
       "en":"The predatory mite Amblyseius swirskii is commonly found together with the mango bud mite, but its effect on the pest has not been established, so it cannot yet be relied on as a control measure."},
      "chemical":{
       "ar":"غير معروض. لم يتم بعد التحقق من المنتجات المسجلة محليا في مصر لهذا المحصول وهذه الآفة.",
       "en":"Not shown. Locally registered products for Egypt on this crop and pest have not been verified yet."}},
     "sources":["huj-mepests-aceria","mango-org-mmd","eg-mango-guide","plantix-bud-mite"],
     "reviewed":R,
     "local":[
      {"ar":"حلم براعم المانجو من أخطر آفات المانجو في مصر، وله فيها نحو 8 أجيال في السنة بقمم في الربيع والخريف. والدليل المصري يربط المرض بالفطر Fusarium mangiferae وينص على إزالة النورات المتكتلة بمجرد تكوّنها حتى لا تبقى مصدرا للعدوى، وعلى أن الحلم الدودي ينقل جراثيم الفطر من مكان إلى آخر، وأن التطعيم والأصول المصابة في المشتل تنقل المرض أيضا.","en":"The mango bud mite is among the worst mango pests in Egypt, with about eight generations a year and spring and autumn peaks. The Egyptian guide ties the disease to Fusarium mangiferae and states that compacted panicles must be removed as soon as they form so they stop being a source of infection, that the thread-like mite carries the fungus from place to place, and that grafting and infected nursery rootstocks also spread it.","source":"eg-mango-guide"},
      {"ar":"إدارة مرض التكتل تقوم على إزالة مصادر العدوى الرئيسية وهي النورات المتكتلة بالتقليم أولا، ثم معالجات بعد التقليم. والتقليم وحده يقلل الإصابة ولا ينهيها، وكذلك الأكاروسيدات تقلل ولا تقضي.","en":"Managing malformation rests on removing the main inoculum, the malformed panicles, by pruning first, with treatments after pruning. Pruning alone reduces the problem without ending it, and acaricides likewise reduce rather than eliminate it.","source":"mango-org-mmd"}]})
    pids.add("mango-bud-mite")
json.dump(P,open("docs/data/pests.json","w"),ensure_ascii=False,indent=1)
json.dump(S,open("docs/data/sources.json","w"),ensure_ascii=False,indent=1)
print("pests",len(P),"sources",len(S))
