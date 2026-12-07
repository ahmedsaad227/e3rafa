# Source licences and adaptation rights

Checked 2026-12-06. Corrected 2026-12-07: the first version said free-with-credit clears FAO content. That was too loose. FAO's terms treat translation and adaptation as separate rights from non-commercial reuse, so being free and crediting FAO does not by itself clear an Arabic rendering of FAO prose.

## The rule we apply now
1. Facts are not restricted: numbers, thresholds, dates, names, ranges, yields. We use them, cite the source and show a review date.
2. Summary in our own words: allowed. We write it ourselves from the facts and never translate the source's sentences.
3. Translated or adapted source prose: shown only where that source's own licence grants adaptation. Otherwise the prose is not shown; we replace it with our own summary, or hold the field and say so.

## Per-record ledger

| Record | Source | Licence as found | Adaptation covered? | What we did |
|---|---|---|---|---|
| Ecology tables on all 9 crops (tomato, wheat, maize, potato, rice, cucumber, orange, olive, date-palm) | FAO Ecocrop, dataset page data.apps.fao.org/catalog/dataset/ecocrop, tool ecocrop.apps.fao.org | No licence field on the dataset page. Falls back to FAO web terms (fao.org/contact-us/terms/en) and the FAO statistical database terms | No grant documented | We display only numeric ranges and short descriptor values (texture, drainage, salinity class). These are facts, not prose; no FAO sentence is reproduced or translated. The card says the values are global Ecocrop values, not a recommendation for Egypt. |
| date-palm `notes` | FAO Plant Production and Protection Paper 156, Date palm cultivation (2002), openknowledge.fao.org/items/9c096600-4290-460e-8bfb-713a7622e810 | Item page states no licence. Repository content is governed by the FAO Open Access policy, which we did not rely on | Not documented | The note previously carried FAO-attributed prose in English plus an Arabic translation of it. Removed from the site. Replaced with our own factual note built from the temperature thresholds in the Ecocrop record. The FAO chapter stays registered in sources.json but is no longer the text basis of any record. |
| fall-armyworm | FAO FAW pages (fao-faw-page, fao-faw-ipm-myanmar) | FAO web terms: non-commercial reuse with acknowledgement, translation and adaptation by request | No | Text is a condensed factual summary written by us; no FAO sentence translated. The Arabic is a translation of our own summary, not of FAO. Cited on the card. |
| desert-locust | FAO locust page | Same FAO web terms | No | Same treatment. |
| EPPO-derived pests (Tuta, red palm weevil, medfly, olive fruit fly, cotton leafworm, whitefly) | EPPO Global Database datasheets | No reuse licence found on the EPPO pages; the EPPO Open Data Licence covers EPPO codes only | No | Facts paraphrased in our own words, no EPPO text copied, no write access to EPPO. If these records stay long term, ask EPPO for written permission. |
| UC IPM-derived pests (TYLCV, tomato Fusarium wilt, cucurbit powdery mildew, root-knot nematode, olive fruit fly) | UC IPM (UC ANR) | UC ANR copyright | No | Facts paraphrased and cited. |
| Tuta BMP | IRAC | Cited, not copied | n/a | Facts only. |
| Crop bulletins: wheat (old lands), tomato, maize, cucumber, potato, citrus, date palm | Egyptian Ministry of Agriculture, ARC, Central Administration for Agricultural Extension. PDFs hosted on misrelzraea.com | No reuse terms stated in the bulletins | Not documented, and not needed for the facts we take | We paraphrase facts and figures with the bulletin cited and dated. No pesticide or herbicide product name, active ingredient or dose is reproduced. Re-check if the ministry publishes terms. |
| wheat sowing dates | Elwatan, reporting the ministry recommendation | News report | n/a | Used only as a pointer to the official recommendation, flagged in the record as secondary. |

## Fields held or replaced
- date-palm `notes`: replaced with our own summary. No other field was held, because no other field carries translated source prose.

## Known open items
- FAO Ecocrop: no adaptation grant documented, so we must not start quoting Ecocrop's descriptive prose. Numeric fields only, which is what the app shows today.
- EPPO: permission not requested. Paraphrase and citation only.
- If E3RAFA ever shows translated source prose, the per-record check above has to be redone for that source first.
