# File 38 — four files from `DOC-20261030-WA0016.pdf`

Sources: `07_general_knowledge_qa.md` (393 questions), `06_reasoning_mcqs.md` (81), `05_english_practice_questions.md` (200, sentence improvement) and `01_imu_cet_paper_2021-03-13.md` (200-question memory paper). All use exam `imu-cet`, scored +1 and -0.25, and all mocks are partial.

## Built
- Reasoning: 78 questions, ids `WA16R-Qnn`, mock `imu-cet-reasoning-mcq-01`. Three duplicates were dropped.
- English: 170 questions, ids `WA16E-*`, mocks `imu-cet-english-improvement-01` to `-04`.
- 2021 memory paper: 155 questions (21 aptitude and GK, 28 English, 46 Maths, 45 Physics, 15 Chemistry), ids `WA16P-Qnnn`, mock `imu-cet-2021-memory-paper-01`. Many of the 200 items could not be rebuilt because the source gave no options or key; they are left out, not guessed.
- General knowledge: 359 questions, ids `WA16G-Qnnn` (nnn is the source number), file `content/questions/aptitude/wa0016-gk.md`, section General Aptitude, topic General Awareness, mocks `imu-cet-general-knowledge-01` to `-06` (about 60 each). Answer letters: A 90, B 90, C 90, D 89.
- Taxonomy: added `Binomial Theorem: [General term, Binomial coefficients]` and `Number Systems: [Binary and decimal conversion]`.

## Corrections to the source
- English Ex1 Q2: the key "shall" was wrong; the answer is "might". Ex1 Q16 (SEQUENTIAL): the count of letters was Five; it is Four.
- Reasoning: the counting-in-sequence solutions were rebuilt from code-checked positions. Q1 and Q2 had lost their given sets; Q29 and Q78 had a blank option; the Q56 turn direction was wrong.
- GK, outdated facts brought up to date (checked 2026-12-06): the longest railway platform is Hubballi, not Gorakhpur; Saturn has 274 known moons, not 82; France's currency is the euro, not the franc; India is the most populous country since 2023 (Q269, Q317 changed); five oceans are recognised including the Southern (Q336).
- GK, wrong or loose items: Earth is closest to the Sun in January, not in summer; the Sun's energy is hydrogen fusing into helium; moonlight takes about 1.3 s. Q287 (Sudan has more pyramids than Egypt, not older ones), Q279 (largest hot desert, since Antarctica is larger overall), Q298 (container port), Q299 (English is de facto in Australia), Q306 (answer supplied) and Q308 (Burj Khalifa opened 2010) were reworded. 25 GK questions carry status `corrected`.
- Excluded: items with ambiguous or disputed keys, and questions whose answers change often (current office holders, sports records). Source Q1–Q72, the national-parks items and several lists of persons, inventors, rivers, currencies, sports and capitals were left out or reduced to the items with a firm key.

## Open items
- 34 GK questions are marked medium confidence (superlatives and borders that are counted differently by different sources).
- The content check warns about near-duplicate stems (for example WA16G-Q231 and Q214); they were kept because the options differ.
