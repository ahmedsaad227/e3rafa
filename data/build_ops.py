import json
R="2026-12-14"
def op(i,crop,kind,months,ar,en,src): return {"id":i,"crop":crop,"kind":kind,"months":months,"ar":ar,"en":en,"source":src}
O=[
# tomato
op("tomato-summer-early","tomato","planting",[1,2,3],"العروة الصيفية المبكرة: أواخر يناير حتى أوائل مارس في شمال ووسط الصعيد وبعض المناطق الساحلية.","Early summer season: late January to early March in northern and central Upper Egypt and some coastal areas.","arc-tomato-2025"),
op("tomato-summer","tomato","planting",[3,4,5],"العروة الصيفية العادية: أواخر مارس حتى أوائل مايو في وسط وغرب وشمال الدلتا.","Main summer season: late March to early May in central, western and northern Delta.","arc-tomato-2025"),
op("tomato-late-summer","tomato","planting",[6,7],"الصيفية المتأخرة أو الخريفية المبكرة: أواخر يونيو إلى أواخر يوليو في الفيوم وبني سويف والمنيا وغرب النوبارية والإسماعيلية.","Late summer or early autumn: late June to late July in Fayoum, Beni Suef, Minya, west Nubaria and Ismailia.","arc-tomato-2025"),
op("tomato-autumn","tomato","planting",[8,9],"الخريفية العادية أو المتأخرة: أوائل أغسطس حتى منتصف سبتمبر في النوبارية والفيوم والمنيا وأسيوط والأقصر وقنا وسوهاج.","Main or late autumn: early August to mid-September in Nubaria, Fayoum, Minya, Assiut, Luxor, Qena and Sohag.","arc-tomato-2025"),
op("tomato-winter","tomato","planting",[9,10],"العروة الشتوية: أواخر سبتمبر إلى أوائل أكتوبر في جنوب وشرق ووسط الدلتا والوجه القبلي.","Winter season: late September to early October in southern, eastern and central Delta and Upper Egypt.","arc-tomato-2025"),
op("tomato-protected","tomato","planting",[11,12],"العروة المحمية في النفق البلاستيكي: أواخر نوفمبر إلى أوائل ديسمبر في شمال سيناء والإسماعيلية ووادي النطرون.","Protected tunnel season: late November to early December in north Sinai, Ismailia and Wadi El Natrun.","arc-tomato-2025"),
# wheat
op("wheat-sow","wheat","planting",[11],"الوجه البحري من 15 إلى 30 نوفمبر، والوجه القبلي من 10 إلى 25 نوفمبر. التأخير يخفض المحصول بما لا يقل عن 25%.","Lower Egypt 15-30 November, Upper Egypt 10-25 November. Late sowing cuts yield by at least 25%.","arc-wheat-old-2022"),
op("wheat-harvest","wheat","harvest",[4],"يبدأ الحصاد في أواخر أبريل في الوجهين البحري والقبلي عند النضج التام، مع وقف الري قبله بنحو 10 إلى 15 يوما.","Harvest starts in late April in both Lower and Upper Egypt at full maturity, with irrigation stopped 10-15 days before.","arc-wheat-old-2022"),
# maize
op("maize-old-lands","maize","planting",[5],"أراضي قديمة: أنسب ميعاد خلال شهر مايو؛ التبكير يقلل الإصابة بالثاقبات والتأخير يرفع الحرارة وقت تكوين الحبوب.","Old lands: May is the best time; early sowing cuts borer damage and late sowing brings heat at grain filling.","arc-maize-2023"),
op("maize-new-lands","maize","planting",[5,6],"أراضي جديدة (الطريق الصحراوي ومحور الضبعة ومستقبل مصر): من منتصف مايو حتى منتصف يونيو.","New lands (Desert Road, Dabaa axis, Mostakbal Misr): mid-May to mid-June.","arc-maize-2023"),
op("maize-south-valley","maize","planting",[7,8],"جنوب الوادي (توشكى وشرق العوينات والوادي الجديد ووادي الصعايدة): من 15 يوليو إلى 20 أغسطس.","South Valley (Toshka, East Oweinat, New Valley, Saayda): 15 July to 20 August.","arc-maize-2023"),
# potato
op("potato-summer","potato","planting",[12,1,2],"العروة الصيفية: المساحات المبكرة في ديسمبر، ومعظم المساحات من يناير إلى منتصف فبراير، ويُنصح بالتبكير لإنتاج التقاوي.","Summer season: early areas in December, most area January to mid-February, early planting advised for seed production.","arc-potato-2019"),
op("potato-nile","potato","planting",[8,9,10],"العروة النيلية الشتوية: من منتصف أغسطس إلى نهاية أكتوبر، وأفضل ميعاد منتصف أكتوبر.","Nile winter season: mid-August to end of October, best in mid-October.","arc-potato-2019"),
op("potato-mahairia","potato","planting",[10,11],"العروة المحيرية: من منتصف أكتوبر إلى منتصف نوفمبر في محافظات التصدير (البحيرة والنوبارية والإسماعيلية والشرقية).","Mahairia season: mid-October to mid-November in export governorates (Beheira, Nubaria, Ismailia, Sharqia).","arc-potato-2019"),
# rice
op("rice-nursery","rice","planting",[5],"المشتل في النصف الأول من مايو: من 1.5 إلى 2 قيراط مشتل للفدان و50 إلى 60 كجم تقاوى لقيراطين.","Nursery in the first half of May: 1.5-2 qirat of nursery per feddan, 50-60 kg seed for two qirat.","arc-rice-2024"),
op("rice-transplant","rice","planting",[5],"الشتل في الأرض المستديمة لمعظم الأصناف خلال شهر مايو.","Transplanting for most varieties during May.","arc-rice-2024"),
op("rice-super","rice","planting",[6],"أصناف السوبر تُشتل في أول يونيو.","Super varieties are transplanted in early June.","arc-rice-2024"),
# cucumber
op("cucumber-early","cucumber","planting",[2],"عروة صيفية مبكرة: منتصف فبراير، ويفضل الشتلات لتجنب انخفاض الحرارة.","Early summer season: mid-February, transplants preferred against low temperature.","arc-cucumber-2019"),
op("cucumber-summer","cucumber","planting",[3,4],"عروة صيفية: من منتصف مارس إلى أول أبريل.","Summer season: mid-March to early April.","arc-cucumber-2019"),
op("cucumber-late","cucumber","planting",[5,6],"عروة صيفية متأخرة: منتصف مايو إلى يونيو، محملة على الذرة أو داخل الصوب الشبكية.","Late summer season: mid-May to June, intercropped with maize or in net houses.","arc-cucumber-2019"),
op("cucumber-nile","cucumber","planting",[7,8],"عروة نيلية: يوليو وأغسطس.","Nile season: July and August.","arc-cucumber-2019"),
op("cucumber-autumn","cucumber","planting",[9],"عروة خريفية: سبتمبر، ويفضل الشتلات.","Autumn season: September, transplants preferred.","arc-cucumber-2019"),
# olive
op("olive-cuttings","olive","other",[12,1,2],"تجهيز العقل من ديسمبر إلى فبراير.","Cuttings prepared from December to February.","arc-olive-book"),
op("olive-organic","olive","fertilising",[10,11,12],"السماد العضوي المتحلل في الخريف وأوائل الشتاء في خنادق.","Rotted organic manure in autumn and early winter in trenches.","arc-olive-book"),
op("olive-pruning","olive","pruning",[11,12,1],"التقليم بعد جمع المحصول من نوفمبر إلى يناير؛ لا تُقلم الأشجار في سنواتها الثلاث الأولى.","Pruning after harvest from November to January; trees are not pruned in their first three years.","arc-olive-book"),
op("olive-irrigation-winter","olive","irrigation",[11,12,1,2],"ري مرتين أسبوعيا في يناير وفبراير ونوفمبر وديسمبر، مع الاهتمام بالري من ديسمبر إلى مارس وقت التحول والتكشف الزهري.","Irrigation twice a week in January, February, November and December, with care from December to March during bud break.","arc-olive-book"),
op("olive-bearing-year","olive","fertilising",[11,12,1],"في سنة الحمل الغزير يُرفع الري والتسميد بمقدار الثلث، مع الاهتمام بالآزوت من ديسمبر إلى مارس.","In a heavy-crop year raise irrigation and fertiliser by a third, with attention to nitrogen from December to March.","arc-olive-book"),
# citrus
op("citrus-pruning","orange","pruning",[6,7],"في البرتقال الصيفي يمكن التقليم من منتصف يونيو إلى منتصف يوليو بعد جمع المحصول، ويُفضل الإنهاء قبل التزهير.","Summer orange can be pruned from mid-June to mid-July after harvest, finishing before flowering.","arc-citrus-2019"),
op("citrus-calcium","orange","other",[7,9],"رش الكالسيوم لتقليل التبحير: عند تمام العقد ثم في منتصف يوليو وأول سبتمبر.","Calcium sprays against creasing: at fruit set, then mid-July and early September.","arc-citrus-2019"),
# date palm
op("datepalm-irrigation","date-palm","irrigation",[7],"قبل تلون الثمار في يوليو تحتاج النخلة الأكبر من 8 سنوات نحو 200 إلى 250 لترا يوميا في الصيف، ويُوقف الري قبل الحصاد 15 إلى 45 يوما حسب الصنف.","Before fruit colouring in July, palms over eight years need about 200-250 litres a day in summer, and irrigation stops 15-45 days before harvest depending on variety.","arc-datepalm-2020"),
# mango
op("mango-organic","mango","fertilising",[11,12],"السماد العضوي مع السوبر فوسفات والكبريت في نوفمبر وديسمبر.","Organic manure with superphosphate and sulphur in November and December.","arc-mango-2022"),
op("mango-harvest-upper","mango","harvest",[6,7],"في الصعيد يبدأ الجمع في يونيو بالأصناف المبكرة وينتهي في منتصف يوليو.","In Upper Egypt harvest starts in June with early varieties and ends mid-July.","arc-mango-2022"),
op("mango-harvest-delta","mango","harvest",[7,8],"في الوجه البحري يبدأ الجمع في يوليو ثم تتوالى الأصناف المتأخرة.","In Lower Egypt harvest starts in July and later varieties follow.","arc-mango-2022"),
# apple
op("apple-plant","apple","planting",[1,2],"الزراعة في يناير وفبراير قبل خروج العيون وقبل بدء نشاط النمو.","Planting in January and February, before bud break and before growth starts.","arc-apple-745"),
op("apple-pruning","apple","pruning",[11,12],"التقليم الشتوي بعد تساقط الأوراق في نوفمبر وديسمبر، مع تقليم صيفي لخف الأفرع المتزاحمة.","Winter pruning after leaf fall in November and December, with summer pruning to thin crowded branches.","arc-apple-745"),
op("apple-dormancy","apple","other",[11,12],"تعجيل إسقاط الأوراق في النصف الثاني من نوفمبر، ثم بدء معاملات كسر السكون من منتصف ديسمبر حسب ظروف كل منطقة.","Leaf fall brought forward in the second half of November, then dormancy-breaking treatments from mid-December according to local conditions.","arc-apple-745"),
op("apple-irrigation","apple","irrigation",[1],"رية غزيرة في أواخر يناير لطرد الأملاح من منطقة انتشار الجذور، مع عدم إيقاف الري في السكون من نوفمبر إلى يناير.","A heavy irrigation in late January to flush salts from the root zone, with irrigation not stopped in dormancy from November to January.","arc-apple-745"),
op("apple-harvest","apple","harvest",[7],"صنف أنا يستمر جمعه حتى نهاية يوليو.","Anna is picked until the end of July.","arc-apple-745"),
# peach
op("peach-budding","peach","other",[5,6,7,8,9],"التطعيم بالعين أثناء موسم النمو من مايو إلى سبتمبر على ارتفاع 15 إلى 20 سم.","Budding through the growing season from May to September at 15-20 cm above ground.","arc-peach-784"),
op("peach-topgraft","peach","other",[1,2],"القلم القمي في يناير وفبراير قبل تحرك البراعم، ويُستخدم لتغيير الصنف.","Top grafting in January and February before bud break, used to change variety.","arc-peach-784"),
op("peach-analysis","peach","other",[4,5],"تحليل التربة والأوراق في أبريل ومايو قبل وضع برنامج التسميد.","Soil and leaf analysis in April and May before setting the fertilisation programme.","arc-peach-784"),
op("peach-harvest","peach","harvest",[4,5,6],"الأصناف المبكرة تُجمع من الأسبوع الثاني من أبريل (الموج) إلى الأسبوع الأول من يونيو (سويليغ وتروبك سويت).","Early varieties are picked from the second week of April (Mog) to the first week of June (Sweeling, Tropical Sweet).","arc-peach-784"),
# pear
op("pear-plant","pear","planting",[1,2,3],"الزراعة من يناير إلى منتصف مارس في سكون الشتلات وبعد تساقط الأوراق.","Planting from January to mid-March while plants are dormant and leafless.","menoufia-pear-2018"),
op("pear-dormancy","pear","other",[1],"رش مادة كاسرة للسكون في النصف الثاني من يناير لتبكير خروج البراعم الزهرية.","A dormancy-breaking spray in the second half of January to bring flower buds out earlier.","menoufia-pear-2018"),
op("pear-irrigation","pear","irrigation",[2,3],"رية غزيرة في أواخر فبراير وأوائل مارس لدفع البراعم الزهرية، ثم تُترك الأرض بدون ري حتى تمام العقد.","A heavy irrigation in late February and early March to push flower buds, then no irrigation until fruit set.","menoufia-pear-2018"),
op("pear-set","pear","other",[2,3],"رش حامض الجبريلك عند 30% تزهير ثم عند 70% لزيادة نسبة العقد.","Gibberellic acid at 30% flowering and again at 70% to raise fruit set.","menoufia-pear-2018"),
op("pear-pruning","pear","pruning",[11,12],"التقليم الموسمي المتدرج في نوفمبر وديسمبر، وتُزال السرطانات في طور السكون فقط.","Gradual seasonal pruning in November and December, with suckers removed only in dormancy.","menoufia-pear-2018"),
op("pear-harvest","pear","harvest",[8],"النضج خلال أغسطس، والجمع قبل النضج التام عند نحو 135 يوما من الإزهار الكامل.","Ripening during August, picked before full ripeness at about 135 days from full bloom.","menoufia-pear-2018"),
# banana
op("banana-plant-traditional","banana","planting",[2,3,4],"الشتلات التقليدية من منتصف فبراير إلى منتصف أبريل.","Traditional suckers from mid-February to mid-April.","arc-banana-production"),
op("banana-plant-spring","banana","planting",[3,4],"شتلات الأنسجة لعروة الربيع في مارس وأبريل.","Tissue-culture plants for the spring season in March and April.","arc-banana-production"),
op("banana-plant-nile","banana","planting",[7,8],"شتلات الأنسجة للعروة النيلية في يوليو وأغسطس.","Tissue-culture plants for the Nile season in July and August.","arc-banana-production"),
op("banana-nursery","banana","other",[12,1],"تجهيز أرض المشتل من ديسمبر ويناير، والقلع في فبراير من العام التالي.","Nursery ground prepared in December and January, plants lifted the following February.","arc-banana-production"),
op("banana-leaves","banana","other",[3,7],"إزالة الأوراق الجافة في مارس بعد الشتاء والحصاد، وفي يوليو لكشف الخلفات المرباة.","Dry leaves removed in March after winter and harvest, and in July to expose the selected suckers.","arc-banana-production"),
op("banana-bagging","banana","other",[11,12,1],"تغطية السباطات بأكياس زرقاء من نوفمبر إلى يناير.","Bunches bagged in blue polyethylene from November to January.","arc-banana-production"),
# pomegranate
op("pom-pruning","pomegranate","pruning",[1],"التقليم الشتوي بفتح قلب الشجرة وإزالة الأفرع الجافة والمصابة والسرطانات، ثم الرش بعد التقليم.","Winter pruning opens the tree centre and removes dry, damaged branches and suckers, then trees are sprayed.","arc-pomegranate-assiut-2023"),
op("pom-winter-ops","pomegranate","other",[2],"استكمال عمليات الخدمة الشتوية مثل التقليم والرش.","Remaining winter operations completed, such as pruning and spraying.","arc-pomegranate-assiut-2023"),
op("pom-fert-1","pomegranate","fertilising",[3],"التسميد حسب العمر ثم الري، مع متابعة النموات الحديثة وفحص دوري للمن.","Fertiliser by tree age then irrigation, with follow-up on new growth and regular aphid checks.","arc-pomegranate-assiut-2023"),
op("pom-inspect","pomegranate","other",[4],"فحص الأوراق والأزهار والثمار ضد المن والتربس.","Leaves, flowers and fruit checked against aphid and thrips.","arc-pomegranate-assiut-2023"),
op("pom-fert-2","pomegranate","fertilising",[5],"الدفعة الثانية من التسميد مع رش العناصر الصغرى والكالسيوم المخلبي، وفحص الأوراق ضد الحشرات والأكاروسات.","Second fertiliser dose with micronutrients and chelated calcium, and leaf checks against insects and mites.","arc-pomegranate-assiut-2023"),
op("pom-thinning","pomegranate","other",[6],"خف الأزهار الحديثة وتقليل عدد الثمار مع ترك ثمرة إلى ثمرتين على العنقود.","Recent flowers thinned and fruit numbers cut, leaving one or two fruits per cluster.","arc-pomegranate-assiut-2023"),
op("pom-fert-3","pomegranate","fertilising",[7],"الدفعة الثالثة من التسميد مع الري، ومتابعة لفحة الشمس والأمراض.","Third fertiliser dose with irrigation, watching for sunburn and disease.","arc-pomegranate-assiut-2023"),
op("pom-irrigation","pomegranate","irrigation",[8],"تنظيم الري والرش الدوري لمتابعة دودة ثمار الرمان.","Irrigation kept even, with regular checks for pomegranate fruit worm.","arc-pomegranate-assiut-2023"),
op("pom-harvest","pomegranate","harvest",[9,10,11],"بداية الجمع في سبتمبر عند وصول الثمار للنضج، ويستمر خلال أكتوبر ونوفمبر مع انتظام الري.","Picking starts in September as fruit mature and continues through October and November with even irrigation.","arc-pomegranate-assiut-2023"),
# grape
op("grape-budding","grape","other",[8,9],"التطعيم بالعين من منتصف أغسطس إلى منتصف سبتمبر على شتلات منزرعة بالمشتل.","Bud grafting from mid-August to mid-September on seedlings in the nursery.","arc-grape-grafting-633"),
op("grape-bench","grape","other",[2],"التركيب المنضدي في أواخر الشتاء، وتُخزن التراكيب في غرف مدفأة.","Bench grafting in late winter, with grafts kept in heated rooms.","arc-grape-grafting-633"),
]
json.dump(O,open("../docs/data/operations.json","w"),ensure_ascii=False,indent=1)
print("ops",len(O),"crops",len({o['crop'] for o in O}))
