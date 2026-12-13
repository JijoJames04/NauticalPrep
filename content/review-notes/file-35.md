# File 35 — Chemistry: Nautical Nomads 50 Q&A and IMU CET sample sets (selected)

Source: document 1, "IMUCET Chemistry Practice Questions" (Telegram: Nautical Nomads), 50 questions with answers; document 2, "IMU CET Chemistry Sample Questions", five sets of about 274 items with answer keys for sets 01, 03 and 04 only. In document 2 the chemical formulae are badly corrupted (subscripts collapsed into digit strings), and sets 02 and 05 are truncated with no key, so only items whose chemistry is recoverable and independently checkable were built. About 150 formula-dependent items were left out, and nothing was guessed.

## Built
- 50 questions, ids `NNC-Q01` to `NNC-Q50` (Q20 and Q21 are one item; Q43 is split into Q43A and Q43B), in mock `imu-cet-chemistry-nomads-01`.
- 127 questions, ids `IMUCS-S<set>Q<n>` (set and question number in the source), in mock `imu-cet-chemistry-sample-sets-01`: atomic structure, periodicity, bonding, thermodynamics, solid state, solutions, gaseous state, s, p and d block, redox and organic.
- Both are practice mocks on the IMU CET basis (+1, -0.25), section Chemistry, partial.
- An earlier pass had written both question files but no mocks or notes, and left two lint errors (chemical formulas outside `\ce{}` in a shortcut and a mistake line). Those were fixed, and every question was re-read against the source for this note.

## Corrections to the source
- NNC Q26 (which hydrogen bond is stronger): the source says intramolecular, which is contested. The question was rewritten around the o- and p-nitrophenol evidence (p-nitrophenol boils higher because of intermolecular hydrogen bonding).
- NNC Q35 (setting of plaster of Paris): the source answer "Solder" is nonsense; the answer is hydration to gypsum.
- S04 Q37 ([Ar]3d3 in the +3 state): the correct atomic number is 24 (chromium); neither source option (25, 26) was right, so the option set was rewritten (22, 24, 25, 26).
- S05 Q8 (first ionisation enthalpy of Be, B, C, N, O): the source order "B < Be < O < C < N" is wrong, since O (1314 kJ/mol) is above C (1086). The correct order is B < Be < C < O < N.
- S02 Q39 (maximum magnetic moment): the option "Fe" was ambiguous (neutral Fe also has 4 unpaired electrons, like Mn3+, while Fe3+ would have 5). The option set was rebuilt with V3+, Zn2+, Cu2+ and Mn3+, so Mn3+ (4 unpaired) is the only maximum.
- S04 Q23 (relative lowering of vapour pressure): the exact law is mole fraction of the solute, so the stem says "exactly equal to"; the source key "all of these" holds only for dilute solutions.
- S04 Q42 (element in the maximum number of compounds): contested (carbon is often keyed); the stem now says "among these elements" and carbon is not an option; hydrogen is the answer.
- S01 Q43 (not both oxidising and reducing): kept as keyed (H2), with the intermediate-oxidation-state rule in the solution; H2 can be reduced by very active metals, so the stem says "does not normally".
- S04 Q48 (geometrical isomerism): the source key was printed ambiguously; the answer is 2,3-dibromobut-2-ene.
- S04 Q15 (adiabatic): kept as keyed (change in internal energy equals the work); the sign convention follows the work done on the system.
- NNC Q27 (octet rule): the source answer is loose; the answer reads "understanding structures and valency", which is how the key is intended.
- Not built: the Castner process anode item and the BF6 3- item (not recoverable from the source), and formula-dependent items (for example `332323 SO,CIO,CO,NO`).

## Checks
Numerics recomputed in code: NNC Q19 (1.27 g Cu at 2 A takes 1930 s), S04 Q13 (-2 kJ), S04 Q16 (U = 600 J), S05 Q14 (U - 500 J), S03 Q21 (55.55 M), S02 Q25 (313/293), S04 Q27 (6.17e-21 J), S02 Q28 (1/3), S05 Q04 (17 p electrons for Z = 35), S05 Q01 (2 neutrons in tritium).
