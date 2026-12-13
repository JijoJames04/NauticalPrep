# IMU CET official sample paper, Part 11-B (Maths) — review log (2026-11-23)

Source: user-supplied File 11-B, the Mathematics section of the UG (except BBA) CET sample paper published by IMU. IMU publishes no answer key, so every answer is derived independently. Rights: permission-granted.
Bank: 49 questions, IDs `IMUS-M01..M50` (no M14). They are added to the mock `imu-cet-official-sample-01` as a Maths section (mock now English 39, General Aptitude 37, Maths 49).

## Left out (1)
- Q14 (distributing mn students equally among m sections): the printed options are corrupted. The right count is (mn)!/(n!)^m, and no option equals it.

## Adjusted
- Q18: the fourth term is printed "1180". It is restored to 1080, which gives n = 5 and whole-number terms (x = 2, a = 3). Marked corrected.
- Q10: the value is -50/7, so the answer is "none of these", with the roots checked directly.
- Q34: "log" is the natural logarithm, so k = 1/ln 2.
- Medium confidence: Q7 (y = -x + 1 also satisfies the condition but is not offered), Q31 (the exact condition is k >= sqrt 2, and k > sqrt 2 is the closest listed option).

## Checks
- `imu-official-sample-11b-verify.py` recomputes the numerical answers with sympy or brute force (Q1 divisibility, Q10 roots, Q15/Q16/Q17 counts by enumeration, Q18 terms, Q19 coefficient, Q20 determinant, Q21 lambda and consistency, Q22 logs, Q28 limit, Q29/Q30 derivatives, Q34/Q35 integrals, Q36/Q37 areas, Q45/Q46 conics, Q47 vertex vectors, Q49/Q50 probabilities).
- Q2, Q13, Q27, Q32, Q38, Q39, Q40, Q42, Q43, Q44, Q48 were checked by hand against the standard formulas (normal and tangent conditions, odd-term A.P. sum, f(-x) test, Cauchy-Riemann orthogonality, order and degree after clearing the radical).
- Taxonomy: the taxonomy file was changed on disk after the last step (new Maths topics such as Conic Sections, Number Theory, Differential Equations, Statistics). The new questions use those topics.
- content:check 0 errors, bun test 25 pass, typecheck and build pass. Some \times warnings on inequalities are false alarms.
