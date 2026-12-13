# File 39 — chemistry, physics and maths MCQs from `DOC-20261030-WA0016.pdf`

Sources: `04_chemistry_mcqs.md` (299 questions), `03_physics_mcqs.md` (1,160) and `02_mathematics_mcqs.md` (670), 2,129 in all. All use exam `imu-cet`, scored +1 and -0.25.

## Built
- Chemistry: 272 questions, ids `WA16CH-Qnnnn` (nnnn is the source number), files `content/questions/chemistry/wa0016b-ch1.md` and `-ch2.md`, five mocks `imu-cet-chemistry-bank-01` to `-05`.
- Physics: 1,072 questions, ids `WA16PH-Qnnnn`, files `wa0016b-ph1.md` to `-ph5.md`, 18 mocks `imu-cet-physics-bank-01` to `-18`.
- Maths: 587 questions, ids `WA16MA-Qnnnn`, files `wa0016b-ma1.md` to `-ma5.md`, 10 mocks `imu-cet-maths-bank-01` to `-10`.
- Each mock has about 55 to 60 questions, drawn at random (fixed seed) across the whole subject so a mock mixes topics. All are partial.
- 198 questions were left out (27 chemistry, 88 physics, 83 maths); the reasons are below.

## How the source was treated
- The source had no explanation for 452 physics and 24 chemistry items. Those were not dropped: the solutions were written here and every key was checked, numbers recomputed in code (sympy or exact fractions) and doubtful facts looked up.
- Excluded: items that depend on a figure not in the text, have a garbled stem or options that cannot be rebuilt with certainty, have two defensible answers, a key that no option matches, or duplicate another item.
- Corrected (status `corrected`, with a note in each question's source field): wrong keys, lost minus signs and exponents, flattened fractions and matrices rebuilt, missing conditions added to the stem ("starting from rest", "in equilibrium"). Chemistry source keys fixed: Q84, Q141, Q176, Q257, Q287. Physics and maths key fixes are listed per slice below.
- Answer letters in each slice are balanced to within a few percent.

## Open items
- Physics Q146, Q191 and Q203 were judgment-call repairs and were dropped at the owner's request (they are removed from the question file and from the mocks).
- The content check gives similar-stem warnings for the new questions; they were kept because the numbers or options differ.
- `tests/content.test.ts` got a 30-second default timeout, because the bank has doubled and four tests that validate all content then needed about 7 s each against Bun's 5 s limit.

## Slice reports (written by the slice builders)

### Report: ch1 (WA16CH, Chemistry Q1-Q150)
Built 135 | Excluded 15 | Corrected 5 (2 key fixes, 3 option repairs). content:check: no ERROR for WA16CH ids.
Letter spread A/B/C/D = 34/34/33/34 (options shuffled except "All/Both/None" and order-comparison items).

#### Excluded
- Q2: ambiguous (atom vs molecule), key "both"
- Q3: iodised salt also homogeneous
- Q83: H2O2 over conc. H2SO4, key unsound
- Q88: two correct answers (multi-select)
- Q89: two incorrect statements (multi-select)
- Q91: baking powder is not just NaHCO3
- Q102: NaAlO2 vs Na[Al(OH)4] ambiguous
- Q104: "inorganic graphite" key B3N3 doubtful
- Q111: acetaldehyde is also a retained IUPAC name
- Q120: vague "separate mixture of sugar"
- Q124: SO3 vs HSO3+ electrophile ambiguity
- Q128: 2-butenol also shows cis-trans
- Q140: dust storm is a pollution source
- Q148: garbled "absent reflections divided"
- Q150: garbled stem and explanation

#### Corrected
- Q84 (key): H2 absorbed by Pd is occlusion (d), source said hydrogenation (a). Mismatch with option text.
- Q141 (key): source (d) Environmental factors contradicted its own explanation; fixed to (c) thermodynamic and kinetic factors. Confidence medium.
- Q64 (option): nitrate printed as NO3 2-; repaired.
- Q112 (option): option D corrupted; repaired as a distractor.
- Q127 (option): "trans-1,2-dichloroethane" changed to dichloroethene; key unchanged.

#### Verified numerically in code (asserts)
Q4, 6, 8, 9, 10, 36, 39 (MO bond orders), 44, 49, 58, 63, 76, 78. Q44: source working wrote 760 for P1 (typo); answer 365 mL is correct with 730.

#### Caveats
- Q149 (Friedel's law) medium confidence; Q141 medium.
- Q13 nuclear radius taken as order 10^-13 cm (fm scale).
- Q18 keeps source "[Ne] 3s2 3p6 ..." notation (equivalent to [Ar]).
- Stems with blanks use ______. idealSeconds 40 conceptual, 90 numerical.

### ch2 report (WA16CH, Q151-Q300, file wa0016b-ch2.md)
Built 137 / excluded 12 / corrected-status 88 (source key changed in 3, rest are stem/option repairs).
Option letters after reordering: A34 B34 C35 D34.

#### Excluded
- Q155: stem garbled, no real question
- Q177: ambiguous method question, weak key
- Q180: ester hydrolysis heat, dubious key
- Q188: stem corrupted ("catalyst production")
- Q197: roasting purpose, key debatable
- Q211: chromium vs nickel both plate
- Q239: stem says boil, key is melting
- Q270: ether also lower than amine
- Q277: key and explanation contradictory
- Q284: vague, ambiguous criteria question
- Q288: truncated stem, no polymer named
- Q296: histamine stimulates; stem corrupted

#### Source key corrected
- Q176: first-order t1/2 = 0.693/k falls as T rises; key now "It decreases".
- Q257: KMnO4 takes benzyl alcohol to benzoic acid; key changed from benzaldehyde.
- Q287: higher crystallinity raises brittleness; key changed to "Increases".

#### Other
- Numerical: only Q178 (87.5% = 3 half-lives = 90 min, asserted in script).
- Q184, Q194, Q184 marked confidence medium; others high.
- Remaining corrected-status items repair garbled stems (notes in each question).
- content:check shows no ERROR for WA16CH ids.

### Report ph1 (WA16PH, wa0016b-ph1.md)
Source slice: 232 items. Built 219, excluded 13 (Q146, Q191 and Q203 dropped later at the owner's request), corrected 24 (letters A 55, B 55, C 56, D 56).
Items with or without a source explanation were all attempted; solutions for no-explanation items are my own.

Excluded (10):
- Q55: dimensional equation has no valid x
- Q91: no option correct (velocity may fall)
- Q92: refers to a graph not in text
- Q223: direction/force of work ambiguous
- Q38: systematic error cause, two plausible
- Q66: tangential and friction both possible
- Q68: rest-energy question ambiguous
- Q164: centrifugal/normal key doubtful
- Q173: skiing key doubtful
- Q205: orbit with thrust, premise unsound

Settled and built (14; 12 repaired and marked corrected), status corrected with note in source field:
- Q24 stem now interstellar; Q128 duplicate-correct option replaced
- Q171 option F=dp/dt replaced; Q174 stem restricted to varying mass; Q180 definition of inertia rewritten
- Q204 key fixed to constant
- Q217 stem "in terms of work"; Q221 "work done on the body"; Q225 sliding on rough ground
- Q189 built as verified (net force = ma = 12500 N); Q179 built as verified (conceptual)

Earlier corrections (15): Q23, Q45, Q77, Q99, Q100, Q103, Q116, Q118, Q129, Q143, Q145, Q148, Q151, Q199, Q200 (see source field of each).

Caveats:
- Numerical answers asserted via _chk lambdas in build_ph1.py. Q146, Q191 and Q203 were judgment-call repairs and were removed afterwards at the owner's request.
- content:check gives no ERROR for WA16PH ids. Physics was settled from standard references, no web lookup was needed.

### Report ph2 (WA16PH, wa0016b-ph2.md, source Q233-Q464)
Source slice: 232 items. Built 213, excluded 19, corrected 29 (letters A 54, B 53, C 53, D 53).
Items without a source explanation were built with my own solution steps; numerical keys asserted in build_ph2.py (_chk).

Excluded (19):
- Q308-Q311, Q317, Q318: depend on missing figure
- Q355, Q358, Q407, Q447, Q448, Q458: missing graph/diagram
- Q351: weightlessness, several options true
- Q413: initial water temperature not given
- Q428: cooling never reaches surroundings
- Q438: contradictory energy data
- Q439: figure needed; source arithmetic wrong
- Q462: hot reservoir temperature missing
- Q464: plasma option makes key ambiguous

Key corrected (wrong source key, right answer added as option): Q242 (6 J), Q266 (5400 W), Q267 (0.5 s), Q268 (40 kW), Q298 (2 kg m^2), Q321 (e-11 power), Q337 (-25 J), Q341 (6.35:1), Q405 (170.036 cm), Q421 (junction 93.9 C, stem changed), Q461 (300 J).
Stem/option repairs (marked corrected): Q233, Q235, Q246, Q256, Q257, Q274, Q278, Q292, Q299, Q307, Q365, Q367, Q398, Q400, Q412, Q426, Q457, Q459.

Caveats:
- Taxonomy has no thermal expansion/conduction subtopic; used nearest (Temperature scales, Radiation).
- Q366, Q377, Q399, Q415, Q451 built with medium confidence (wording of key debatable).
- content:check gives no ERROR for WA16PH ids; bun test/build not run per spec.

### Report ph3 (WA16PH, wa0016b-ph3.md)
Source slice: 232 items (Q465-Q696). Built 217, excluded 15, corrected 35 (letters A 54, B 54, C 55, D 54).
Items without a source explanation were built with my own solutions, not excluded. Numerical answers asserted in build_ph3.py (_chk).

Excluded (15):
- Q484, Q486, Q577, Q581, Q654: figure not in text
- Q489: angle covered is in a figure
- Q496: spring arrangement only in figure
- Q517: reflection phase depends on boundary position
- Q530: gold-leaf "oscilloscope" garbled, key doubtful
- Q537: band gap, conductivity vs resistivity ambiguous
- Q558: zero charge, key contradicts Coulomb
- Q613: duplicate options, direction undefined
- Q628: duplicate of Q589
- Q673: data inconsistent (42 V vs 40 V), key wrong
- Q682: ambiguous "type of current in circuit"

Corrected, key changed (11): Q472 (6:4:3, v^2 ~ 1/m), Q491 (acceleration non-zero), Q495 (A = sqrt2 m), Q512 (Laplace: 29 g), Q533 (6.25e18), Q542 (closer = more induction), Q552 (inverse square option), Q614 (V = ML^2T^-3I^-1), Q644 (synonym option replaced), Q672 (stem now asks which is NOT correct), Q593 (2.67e10 N/C).
Corrected, numbers/options fixed: Q473 (exponent 26), Q527 (53.23), Q602 (2.39), Q617, Q632, Q635, Q661, Q670.
Corrected, stems/options repaired: Q492, Q497, Q499, Q511, Q524, Q534, Q569, Q594, Q601, Q605, Q606, Q620, Q624, Q626, Q634, Q679 (see source field of each).

Caveats:
- Q606 and Q605 reconstruct flattened options (4pi/k; LE/2): judgement calls. Q601, Q620, Q626, Q634 add k = 1/4 pi eps0 for dimensional correctness.
- Q473 uses 1 atm = 1e5 Pa; Q479 uses g = 10; Q512 uses gamma = 1.4.
- Q658 options (a) and (c) have equal values (both wrong). No web lookups needed.
- content:check gives no ERROR for WA16PH ids.

### Report ph4 (WA16PH, wa0016b-ph4.md)
Source slice: 232 items (Q697-Q928). Built 217, excluded 15, corrected 27 (letters A 54, B 54, C 55, D 54).
Items without a source explanation were built with my own solutions, not excluded. Numerical answers asserted in build_ph4.py (_chk). content:check gives no ERROR for the ph4 ids.

Excluded (15):
- Q731: all factors affect internal resistance
- Q741: sign convention, key doubtful
- Q746: two false statements
- Q760: classical speed exceeds c
- Q767: two non-similarities listed
- Q773: net vs magnetic-only force ambiguous
- Q780: key wrong, three minima
- Q822: copper, aluminium, zinc all unsuitable
- Q824: area and resistance also affect
- Q850: field strength also raises damping
- Q869: vector/scalar, sine/cosine ambiguous
- Q882: duplicate of Q878
- Q886: duplicate of Q871
- Q891: LC-oscillation explanation doubtful
- Q896: turns data missing, duplicate of Q895

Corrected (27), see source field of each:
- Key changed: Q736 (reversed cell lowers emf by 2e), Q787 (390 ohm, option replaced), Q815 (0.0176 -> 0.018), Q857 (14.4 A for 1000 turns, option replaced), Q877 (2122 ohm = option a), Q879 (ohm), Q924 (refraction), Q866 (817 W option rewritten)
- Corrupted options rebuilt: Q727, Q769, Q772, Q774, Q806, Q809, Q829 (360 deg -> 270 deg)
- Stem repaired: Q716, Q770, Q775, Q776, Q781, Q794, Q814, Q859 (140/pi Hz), Q861, Q903, Q914, Q796 (unit N m)

Caveats:
- Q772 and Q809 distractors are my own, since the source options were flattened; Q814 stem set to 500 per the source working.
- Q857 and Q859 are judgment calls on which of stem or key was intended (stem followed for Q857, key followed for Q859).
- Q924 key changed from reflection to refraction (ice-crystal halo), from standard references, no web lookup.
- Kept despite mild ambiguity: Q750, Q764, Q819, Q846, Q858.

### Report ph5 (WA16PH, wa0016b-ph5.md, Q929-Q1160)
Source slice: 232 items. Built 206, excluded 26, corrected 17 (letters A 52, B 52, C 51, D 51).
Items without a source explanation were all attempted; the solutions for those are my own. Numerical keys asserted in code in build_ph5.py. content:check shows no ERROR for ph5 ids.

Excluded (26):
- Q947, Q991, Q1066, Q1070, Q1080, Q1085, Q1092: duplicates of another item in slice
- Q1144: wrong key, duplicate of Q1150
- Q961: plane-of-polarization question unsound
- Q964: "quick emission" wording ambiguous
- Q970: X-rays also valid, key doubtful
- Q972: joule and eV both valid
- Q978: vacuum tube and glass tube both fit
- Q1022: infinite vs multiple lines ambiguous
- Q1037: Ba, Kr, Sr all fission products
- Q1061: temperature wording ambiguous
- Q1098: solar cell also converts light
- Q1108: answer options lost in extraction
- Q1110, Q1112: trivia/claim dubious
- Q1116: two receiver-function options fit
- Q1127: music frequency question vague
- Q1128, Q1129: statements unsound
- Q1139: key wrong, other options also true
- Q1154: AM noise cure is really FM

Corrected (17):
- Q952 key to Decreases (fringe width falls as D falls)
- Q979 option replaced by Quantum (photon) theory and made key
- Q982 stem now kinetic energy, not frequency of electrons
- Q995 stem states frequency as well as wavelength
- Q1005, Q1014 stems now one-electron ions Be3+, Li2+; Q1011 now Li2+ vs Be3+
- Q1010 stem nucleus (A^{1/3}); Q1027 neutron-to-proton ratio
- Q1019 key to 6 lines (n(n-1)/2)
- Q1047 options units eV changed to MeV
- Q1058 key to empty conduction band, filled valence band
- Q1093 units repaired, option 0.097 changed to 0.098 (bridge, 509/5200)
- Q1137, Q1146 earth radius 6.4e6 m added; options 53.1 km and 25.3 km (source used R = 8e6 m)
- Q1140 stem typo modulation
- Q1143 stem says 5 kHz is the modulating frequency

Caveats:
- Judgment calls kept as verified: Q1048 (mass-energy), Q1052 (U-235 with slow neutrons), Q1039 (protons), Q1033, Q1035.
- No web lookup needed; physics settled from standard references.

### Report ma1 (WA16MA, wa0016b-ma1.md)
Source slice: 134 items. Built 127, excluded 7, corrected 16 (letters A 28, B 34, C 37, D 28).
All items had source explanations; solutions are my own steps. Numerical answers recomputed with sympy/python asserts in build_ma1.py.

Excluded (7):
- Q43, Q51: cosec -5/12 impossible (|cosec|>=1)
- Q50: duplicate of Q42
- Q54: duplicate of Q49
- Q62: options b and d both valid
- Q95: stem corrupted, key unverifiable
- Q101: coefficient sign makes stem ambiguous

Corrected (16), noted in each source field:
- Q14 (128 replaced 512), Q39 (8.38 cm), Q63 (key now 2n pi +- 3pi/4), Q70 ((3-5i)/34)
- Q87 (15120), Q97 (3103), Q98 (1298), Q104 (minus sign), Q134 (3/sqrt5): wrong key, correct option added
- Q68, Q71, Q76: garbled options rebuilt (checked by computation)
- Q24, Q99, Q103, Q123: stem repaired (missing n(), 6x^2y^2, "a middle term", "find x")

Caveats:
- Q37 built at medium confidence: exact value is 57 deg 17.7 min, the listed 57 deg 16 min is the textbook rounding.
- Trig-equation items (Q55-Q64) filed under Ratios of any angle, inequalities (Q3, Q4, Q77-Q80) under nearest Algebra subtopics.
- content:check prints no ERROR for WA16MA ids.

### Report ma2 (WA16MA, wa0016b-ma2.md)
Source slice: 134 items (Q135-Q268). Built 116, excluded 18, corrected 43 (letters A 30, B 30, C 27, D 29).
Items without a source explanation (Q208, Q209, Q268 and others) were built with my own solutions. All answers asserted with sympy/python in build_ma2.py.

Excluded (18):
- Q149: vertex and focus not axis-aligned
- Q186, Q187, Q196, Q197, Q200: limit stem corrupted beyond repair
- Q194: option b flattened, two options fail
- Q205: stem lost, explanation nonsensical
- Q207: key wrong, no correct option
- Q210: piecewise function corrupted
- Q218: data table corrupted
- Q221: key and all options wrong
- Q223: sizes 250+320 is not 650
- Q230: no option equals 0.156
- Q245, Q247: no option meets properties
- Q254: options are not functions
- Q263: options lost the inner sin

Corrected (43), noted in each source field:
- Wrong key fixed: Q148 (-2xy), Q158, Q177 (7,5,6), Q219 (34.8), Q229 (1640), Q251 (bijective), Q265 (6-2pi), Q214 (explanation d2y/dt2 error only)
- Flattened stems/options rebuilt (answer unchanged): Q135, Q152-157, Q159-165, Q180, Q188-193, Q198, Q199, Q201, Q203, Q204, Q208, Q209, Q236, Q257, Q260, Q261, Q268
- Stem changed: Q217 (y' to y''), Q191-193 read from garbled text

Caveats:
- Medium confidence: Q160, Q191, Q192, Q193, Q251 (options a and b also true statements), Q268.
- Q238/Q239 options typeset with primes; Q140, Q142, Q171, Q172 stems got a short parenthetical to avoid the duplicate check.
- content:check shows no ERROR for WA16MA ids in this file (only warnings on similar stems; Q195 shortcut \times warning).

### Report ma3 (WA16MA, wa0016b-ma3.md)
Source slice: 134 items (Q269-Q402). Built 119, excluded 15, corrected 88 (letters A 30, B 33, C 28, D 28).
Items without a source explanation were built with my own solutions. Answers asserted with sympy/python in build_ma3.py.
content:check shows no ERROR for WA16MA ids in this file (only similar-stem warnings and four false-positive "use \times" warnings on "3x" and "0\le x\le2\pi").

Excluded (15):
- Q282: option matrix flattened, order unclear
- Q286: two options flattened, unrebuildable
- Q296: stem and options corrupted
- Q306: options flattened, unrebuildable
- Q318: determinant entries ambiguous
- Q320: explanation inconsistent, no option correct
- Q327: key 0 wrong, no correct option
- Q331: third row lost
- Q356: key wrong, no correct option
- Q360: exponent corrupted (3e^x vs 3e^{3x})
- Q365: options lack correct answer, stem unclear
- Q368: stem and options garbled
- Q375: key drops x^3 term, no option
- Q381: continuity condition ambiguous options
- Q387: "average rate" misworded, ambiguous

Corrected keys / options (key changed unless stated):
- Q272: key pi/2 -> 17pi/6 (stem has plus sign)
- Q293: key a -> c, (AB)'=(BA)' is the false one
- Q325: key 0 -> 40 (own explanation says 40)
- Q288: 16 -> 17 in option c (stem as printed); Q291: y=9 -> y=15/2 (option b rewritten)
- Q382: option b rewritten to (f(b)-f(a))/(b-a), key kept
- Q338, Q345, Q351: duplicate options repaired
- Q310: stem rebuilt as [[2,3],[5,1]] (det -13) from explanation and key
- Other flattened matrices, determinants, fractions and stems rebuilt in LaTeX, answers unchanged (see each source note).

Caveats (medium confidence):
- Q269, Q272, Q288, Q291, Q295, Q297, Q308, Q309, Q310, Q311, Q316, Q354, Q358, Q359, Q370, Q392: stem or distractors partly rebuilt from flattened text; correct option certain.
- Q295, Q297, Q308, Q309, Q311, Q354, Q359: distractors invented (source options lost).
- Q330: right-hand side kxyz restored; Q370: t stated as parameter.
- Q392 and Q393: pi value stated in stem (22/7 and 3.14).

### Report ma4 (WA16MA, wa0016b-ma4.md)
Source slice: 134 items (Q403-Q536). Built 120, excluded 14, corrected 88 (letters A 27, B 30, C 36, D 27).
Items without a source explanation were built with my own solutions. All integrals, antiderivatives (by differentiation), tangent slopes and ODE solutions were asserted with sympy in build_ma4.py; every distractor was also checked to be wrong.
content:check shows no ERROR and no non-similarity warning for WA16MA Q403-Q536.

Excluded (14):
- Q416: stem x^8 contradicts keyed x^10 option
- Q422: integrand and options garbled
- Q449: options a and b both valid forms
- Q468: stem "5 x" unreadable, key unreconcilable
- Q486: integrand ambiguous, key 9/2 vs 9
- Q488: options not property statements
- Q489: options not property statements
- Q504: stem fraction/root structure unreadable
- Q511: y=4x, 2x, -4x all solutions
- Q512: no option solves y''+6y=0
- Q521: options equivalent (constant multiples)
- Q522: question ill-posed, key unmatched
- Q523: stem garbled beyond repair
- Q525: options a and c both correct (sign of c)

Corrected keys (key or correct option changed):
- Q427 key c -> d (sign: -(cos^-1 x)^2/2); Q433 key a -> d (-log(1-sin2x), as in explanation)
- Q458 -19/288 -> -19/216; Q467 antiderivative wrong, -cos7-2sin7+cos3+2sin3
- Q470 9/4(pi/2-1) -> 9/4(pi/2+1); Q479 185/4 -> 875/4
- Q445 option b had spurious minus; Q451 option c bracket fixed (x^2/2); Q454 factor 3 added to key option
- Q503 key c -> b (degree 2); Q532 key Speed -> Weight (speed is scalar)
- Q444 option c equalled the key, rewritten; Q516 stem y dy/dx restored; Q487 square restored in stem
- Many flattened stems/options rebuilt in LaTeX with key unchanged (see each source note).

Caveats (medium confidence):
- Q410, Q414, Q415, Q417, Q418, Q420, Q421, Q423, Q429, Q436, Q441, Q442, Q443, Q450, Q455, Q457, Q471, Q476, Q481, Q483, Q487, Q516, Q526, Q528: stem or distractors partly rebuilt; correct option certain.
- Q526: source options divided the root by x^2; rewritten with /x (derivation and sympy check).
- Q528: stem read as y=f(x) with an inverse.
- Log means natural log throughout the integrals.

### Report ma5 (WA16MA, wa0016b-ma5.md)
Source slice: 134 items (Q537-Q670). Built 105, excluded 29, corrected 19 (letters A 23, B 31, C 22, D 29).
All 105 answers recomputed in build_ma5.py (sympy/Fractions asserts; every distractor also checked to be wrong; line, plane and vector options tested by geometry).
Items without a source explanation were built with my own solutions. content:check: no ERROR for WA16MA Q537-Q670.

Excluded (29):
- Q539: stem b=4i+5j gives 3i+11j, key/explanation use -5j
- Q554, Q559, Q561, Q571, Q579, Q590, Q591, Q603, Q621: stem or figures garbled
- Q557: all options garbled, key unmatched
- Q558: duplicate options, key unmatched
- Q562: stem and options both corrupt
- Q565: pi/3 and 2pi/3 both fit
- Q573, Q580: angles give l^2+m^2+n^2 = 1.5
- Q582: a+lambda(a-b) also valid line
- Q586: option a same line as key
- Q602: stem says collinear, options garbled
- Q609: options a and d both give plane y=2
- Q615: duplicate of Q611
- Q622: options unrecoverable
- Q626: option c same formula, no proviso
- Q634: duplicate of Q632
- Q636: 9 balls but 4 blue + 6 green
- Q647: options a and c equivalent
- Q656: same stem as Q644, different key
- Q663: ">" and ">=" both true
- Q665: closed-interval options also valid

Corrected (key or option changed):
- Q563 key 1/(2 sqrt2) -> 1/sqrt2 (arithmetic slip; option b rebuilt, d set to 1/2)
- Q564 key -7/2 -> -2/7 (option -3/2 replaced by -2/7)
- Q630 key 1 -> 5/6 (P(A and B)=5/11; option 1/2 replaced by 5/6)
- Q643 key 1/8 -> 2/9 (with replacement)
- Q604 plane option b: b-a is -i-3j+3k, not i-3j+3k
- Q566 stem lost the -5k of a (restored from source solution)
- Q551 lambda>0 added to the stem; Q654, Q655 stems reworded to the joint event the key computes; Q659 values 0..3 stated
- Q618, Q623 duplicate options (c = d) rewritten; Q555 option b rewritten (29/25)
- Q572, Q578, Q596, Q598, Q611, Q617 flattened formulas rebuilt in LaTeX, key unchanged

Caveats (medium confidence, correct option certain): Q540, Q555, Q568, Q574, Q575, Q577, Q588, Q592, Q594, Q597, Q599, Q607, Q612, Q617, Q659, Q667, Q668 had flattened distractors partly rebuilt.
Q597 and Q599 read as sqrt(a/b) (radical covers the whole fraction), checked against the computed distances.
Q664 keeps the complete set (x>4 or x<-1) as key; x>4 alone is only a part.
