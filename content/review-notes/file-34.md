# File 34 — SIMS written PYQ (50 Qs) and salvaged maritime GK

Source: two documents. Document 1, "SIMS DNS Written PYQ" (Mariners Assemble), 50 questions with answers. Document 2, "100 IMUCET General Knowledge Questions", which the file itself identifies as a pasted AI-generated list with no answer key (the prompt text is still embedded), so it is not a past paper; only the genuine maritime and India items Q21 to Q53 were kept.

## SIMS written PYQ
- The paper overlaps heavily with the SIMS sample from File 15 (same SIMS-Q15 to Q21 physics set, the data-interpretation set, the articles and passive-voice items and the series). Duplicates were not rebuilt; the new mock `sims-dns-written-pyq-01` (exam `sims-dns`, partial, 48 questions) reuses the existing ids (SIMS-Q01, Q03, Q06, Q15 to Q22, Q27 to Q31, Q33 to Q35, Q39, Q41, Q44) and adds 26 new ones, ids `SIMSW-*` (Physics 5, Maths 6, General Aptitude 8, English 7). English 14, General Aptitude 12, Physics 13, Maths 9.
- Source items Q7 and Q26 are the same question (kg m s^-2); Q49 (binomial ratio) is unrecoverable, because the stem is garbled and the source itself never solved it, so it is not built. 50 source items give 48 built (Q7/Q26 counted once, Q49 omitted).

## Corrections
- Q29 (ellipse, latus rectum one third of the major axis): e = sqrt(6)/3, none of the source options matched, so the option set was rewritten (status corrected).
- Q46 (hyperbola): printed 25x^2 - 9y^2 = 225 gives e = sqrt(34)/3, which is not an option; the coefficients were swapped to 9x^2 - 25y^2 = 225, giving sqrt(34)/5, which matches the printed option (status corrected).
- Q12 (SHM maximum potential energy): the source data (force constant, amplitude and a total energy of 100 J) were inconsistent, so only the total energy is kept; answer 100 J.
- Q22 (sitting at or on a table): ambiguous as printed, since "on" could also fit; the sentence was extended ("pulled up a chair ... working on her laptop") so only "at" fits.
- Q38 (take in): the stem now ends with "in" after the blank so the phrasal verb is clear.
- Q6 (everyone ... his own book): keyed his, as exam keys do; singular their is accepted in modern usage, so confidence is medium.
- Q33 (closed pipe third harmonic): the existing SIMS-Q16 states the pipes have the same length; the answer is 200 Hz.

## Salvaged GK (Part B)
`imu-cet-maritime-india-gk-01`: 21 questions, ids `IMUGK-Q21` to `IMUGK-Q53` (the number is the source number), exam `imu-cet` (+1, -0.25), section General Aptitude with Maritime Basics and General Awareness topics. The source had no options, so four options were written for each, and every answer was checked.
- Q21 (largest import): the source says by volume and value; by volume coal imports are comparable to or larger than crude, so the question asks by value (crude oil). Medium confidence.
- Q27 (first Indian-built ship): Jal Usha (Hindustan Shipyard, Visakhapatnam, 1948); SS Loyalty (1919) was Scindia's first ship but not Indian-built.
- Q29 (IMU campuses): the source stem was lost; rewritten as the IMU headquarters, which is Chennai. Medium confidence.
- Q37 (MS Act): the Merchant Shipping Act, 1958 has been replaced by the Merchant Shipping Act, 2025 (assent 18 August 2025, checked online); the source answer is still "Merchant Shipping Act", and the commencement date was not confirmed. Medium confidence.
- Q50 (largest dam): ambiguous as printed, so it asks for the tallest dam (Tehri, about 260.5 m); the explanation notes that Hirakud is the longest.
- Q52: Wular Lake is the largest freshwater lake in India; Chilika is brackish.
- Not built, because the source did not give them or lost them: Q54 to Q83 (lost in extraction), Q84 to Q100 (agricultural-producer trivia, annually revised and atypical for the IMU CET), Q1 to Q20 (duplicates of the IMU official sample, File 11-A), and Q24 to Q25, Q28, Q32, Q38 to Q41, Q44 to Q45, Q49 and Q51 (already covered elsewhere).

## Checks
Numerics and series recomputed in code: P24 (x = sqrt(3)a/2), P36 (half of mgR), M15 (tan(2A+B) = 1), M29 (e = sqrt(6)/3), M31 (0.28), M39 (x^-28), M46 (sqrt(34)/5), A14 (29, 31), A23 (50 km), A32 (5 km/h), A47 (95), A27 (73/7).
