# File 14 (final) — review log (2026-11-24)

Source: user-supplied File 14: Part A, Synergy's published Deck Cadet model paper (Section A, Maritime Knowledge, 30 Qs); Part B, IMU CET 2025 memory-based Maths (32 Qs). Rights: permission-granted.
Bank: `SYNDC-A01..` (28, `content/questions/general-knowledge/synergy-deck-cadet-model.md`) and `IMU25-M01..` (29, `content/questions/maths/imucet-2025-memory.md`).
Mocks: `synergy-deck-cadet-model-paper-01` (synergy-dns, type paper, section General Knowledge) and `imucet-2025-maths-memory-01` (imu-cet, type recreated, section Maths).

## Left out
- A21 and A24 (picture questions, images not in the file).
- M8 (skew lines): a sign was lost in the source. Reading the printed signs gives K = 10/7 but a different sign gives -10/7 or 10/11, so the item is not reliable.
- M16 and M19: unrecoverable in the source.
- The ERRATA table at the end of the file is empty.

## Printed keys / options corrected
- Maths M1 (two true options), M3 (key "AB != BA" is not always true), M12 (key "None of these", number added), M26 (3/190 was not offered; printed D 1/190 is a mis-simplification), M27 (four true options), M30 (correct points not offered), M18 (sign restored), M20 (x > 0 added).
- Maritime A4 (options A and D identical), A11 (picture question rewritten as a description), A15 (stem as tonne-force), A19 (options rewritten as dry/wet bulb readings), A23 and A28 (option wording).
- PSSA A27: the source says the Jomard Entrance was designated in 2015; the IMO record (MEPC 70, resolution MEPC.283(70)) says 2016. The answer (South China Sea) is unaffected.

## Checks
- `file-14-verify.py` recomputes the maritime calculations (relative and true bearing, tank mass, dock water allowance, methanol mass) and every maths answer (differentiation, integrals, probabilities, counting, matrices, differential equation, optimisation).
- GK: PSSA list and Jomard date checked on imo.org.
- Taxonomy additions: Maritime General Knowledge > Navigation, Collision regulations, Stability and construction, Cargo work, Safety and pollution; Calculus > Rate of change; Probability > Conditional probability.
