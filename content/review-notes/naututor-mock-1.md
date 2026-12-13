# NauTutor Free IMU CET Mock 1 (File 12) — review log (2026-11-24)

Source: user-supplied File 12, NauTutor's free IMU CET 2026 mock number 1 (63 questions) plus an interview appendix. Rights: permission-granted.
Bank: 56 questions, IDs `NAUT-A01..` (English 10), `NAUT-B..` (maritime GK 13) and `NAUT-C..` (aptitude 10), both filed under General Aptitude (Maritime Basics, Arithmetic and so on, so the mock fits the IMU CET sections), `NAUT-D..` (Physics 8), `NAUT-E..` (Chemistry 7), `NAUT-F..` (Maths 8). Mock `naututor-imu-cet-mock-01` (English 10, General Aptitude 23, Physics 8, Chemistry 7, Maths 8).

## Left out (7 of 63)
- Chemistry E4 and E9: stems corrupted (the options belong to other questions). Chemistry E8: options C and D are identical.
- Maritime B3 (busiest sea route): contested. Textbooks say the North Atlantic route, but Guinness / World Shipping Council container data say Asia to North America.
- Maritime B10 (canal with locks): Panama is the usual answer, but the Kiel Canal also has locks at both ends, so two options are defensible.
- Maths F10 (13 candidates, 2 vacancies): 156 or 78 depending on whether the posts are distinct.
- Maths F6: exact duplicate of TMC Vol. 3 Q1 (File 01), so it is not added twice.
- Physics D7 and D8 are missing from the source itself (it jumps from Q6 to Q9), so they were never among the 63 listed.

## Adjusted
- E2: "elementary reaction" added to the stem. A rate law cannot be read from the equation otherwise.
- A9: a fourth option "No error" is added (the source lists three parts).
- B11, B14: "Among these ports" added. Vizhinjam and Gangavaram are deeper than Visakhapatnam, and Mundra is close to JNPT in container traffic, but they are not in the options. Medium confidence.
- C4: option D is printed "2" (garbled in the source) and kept as printed.
- Medium confidence: A3/A4 ("errors" and "mistakes" are both possible), B4, B5, B7, B12, B13.

## Checks
- `naututor-mock-1-verify.py` recomputes the numerical answers (compound interest, series, A.P. sum, work, trains, projectile, lift, mean correction, circle through the diameters, binomial terms, set identity, parabola vertex and latus rectum, factorial identity).
- GK checked on the web: Kolkata is the old Hooghly port, JNPT is India's top container port in FY25 (private Mundra close behind), Vizhinjam and Kamarajar deepened in 2025-26.
- The interview appendix (HR strategy notes) is not question content and is not in the mock; the attachment also ends partway through it.
- Taxonomy additions: Grammar > Sentence rearrangement, Number Series > Series sums, Arithmetic > Sets and Venn counts, Maritime Basics > Ports of India and Straits and gulfs, Statistics > Mean.
- content:check 0 errors, bun test 25 pass, typecheck and build pass.
