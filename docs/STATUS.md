# Status

Updated 2026-12-06. Live at https://ahmedsaad227.github.io/e3rafa/

## Working, tested
- Pest and crop search in Arabic, English, scientific name and host (tests/search.test.mjs).
- Every pest and crop record carries a source id and a review date; the test fails if a source id is not in sources.json.
- 16 pests, 9 crops, 31 sources.
- Arabic-first cards, English below in an LTR block; "No verified photo yet" placeholder on every card.
- Offline shell: manifest, icon, service worker (cache e3rafa-v4). Offline use not yet tested on a device.

## Crop depth (Egyptian ARC / extension bulletins, paraphrased and cited)
| Crop | Source | Depth |
|---|---|---|
| Wheat (old lands) | arc-wheat-old-2022 | varieties, land prep, seed rate, irrigation, fertiliser, harvest, yield, 3 pests |
| Tomato | arc-tomato-2025 | 7 Egyptian seasons with windows and regions, soil and salinity limits |
| Maize | arc-maize-2023 | varieties, land prep, sowing and seed rate, hoeing and thinning, fertiliser (old and new lands), micronutrients, irrigation, harvest and silage, diseases, borers, 3 sowing windows |
| Cucumber | arc-cucumber-2019 | environment, seed quantity, beds and trellising, fertiliser, greenhouse ventilation, fruit deformities and deficiency, varieties, harvest, yield, storage, 5 seasons |
| Potato | arc-potato-2019 | varieties by maturity and by use, climate, seed rate, planting methods, fertiliser, maturity and harvest, 3 seasons |
| Citrus (on the orange record) | arc-citrus-2019 | varieties by region, seedling standards, orchard establishment, soil and water limits, deficiency symptoms, physiological disorders, pruning, irrigation |
| Olive | arc-olive-book (Egyptian extension book, vercon.sci.eg) | local and introduced varieties, propagation, orchard establishment and spacing, leaf-analysis fertilisation levels, irrigation by system, alternate bearing, pruning, harvest methods, 2 planting windows. The book's area and production statistics are old and are not used |
| Rice | arc-rice-2024 (ARC Field Crops Research Institute, 2024) | varieties with yields and durations, super varieties and water saving, nursery, transplanting, fertiliser splits, broadcast rice, blood worm and stem borer thresholds, 3 sowing windows |
| Date palm | arc-datepalm-2020 | varieties by region, spacing and density, offshoots, pollination, pruning, irrigation, yield per palm, harvest and post-harvest |

## Source not yet used
- Rice bulletin 1014 (2006) on vercon.sci.eg: readable as text, but superseded by the 2024 ARC recommendation now in the data. Kept out on purpose.

| Mango | arc-mango-2022 | environment, frost protection, orchard and seedlings, irrigation, organic manure, bearing-tree fertiliser table, hoeing, pruning, varieties, harvest and ripening, alternate bearing. No planting date or spacing is stated in the bulletin, so both fields stay empty |
| Grape | vercon-grape-training, arc-grape-grafting-633 | training and trellis systems, head and cane training, grafting methods and timings, grafting bearing vines. Planting dates, fertilisation and harvest held: bulletin 1118 is not available from an official host |

## Deliberately not shown
- No chemical product, dose or active-ingredient rate anywhere. The ARC bulletins contain full pesticide and herbicide tables; none of it is reproduced. Every pest card says Egyptian registration is not verified.
- No diagnosis. No camera input yet.
- No planting dates outside Egypt, so tests/planting-countries.test.mjs fails on purpose. It must stay red until a second country's dates are added from that country's own official source.

## Test commands
- `node tests/search.test.mjs` must pass.
- `node tests/planting-countries.test.mjs` must fail (expected, one country only).

## Not built yet
Rice and olive bulletins (sources located, not yet read), citrus pests, weeds, nutrient deficiencies as their own records, trees phase (mango, grape, apple, pomegranate, fig, banana, peach, apricot, pear, ornamentals, forest trees), Supabase schema and RLS, Cloudflare Worker and Gemini vision, MY FARM, smart calendar, MI'ZAR AI, Android build, photos.

## Source notes for the next pass
- Rice: DONE from the 2024 ARC Field Crops Research Institute page. The older bulletin 1014 on vercon.sci.eg (http://www.vercon.sci.eg/indexUI/uploaded/Riceproduction1014/riceproduction.htm) was not used: it is dated 2006 and its varieties and figures are superseded.
- Olive: DONE from the vercon.sci.eg extension book. The kenanaonline 2014 article was not needed.
- Potato, citrus and date palm PDFs extract with letter-order corruption; read rendered pages as images when an exact number or name matters.
