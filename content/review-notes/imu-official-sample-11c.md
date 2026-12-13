# IMU CET official sample paper, Part 11-C (Physics + Chemistry) — review log (2026-11-23)

Source: user-supplied File 11-C, the Physics and Chemistry sections of the UG (except BBA) CET sample paper published by IMU. IMU publishes no answer key, so every answer is derived independently. Rights: permission-granted.
Bank: Physics 50 (`IMUS-P01..P50`) and Chemistry 19 (`IMUS-C01..C20`, no C03). They complete the mock `imu-cet-official-sample-01`, which now has English 39, General Aptitude 37, Maths 49, Physics 50, Chemistry 19 (194 of the 200 sample questions; the other 6 are left out as listed in the 11-A, 11-B and this note).

## Left out (1)
- Chemistry Q3 (entropy of vaporisation): the enthalpy 186.5 J/mol is not a real value for any liquid, and the boiling point is not stated, so the 0.5 depends on an assumed 373 K.

## Adjusted
- Physics Q33: the ring radius is printed in metres but the options are in centimetres. Read as 10 sqrt 2 cm, option A (10 cm) is exactly right. Marked corrected, medium confidence.
- Physics Q25: the stem gives no g or speed of sound. g = 10 m/s^2 and 330 m/s are added; with 9.8 and 340 the answer is still closest to 500 m. Marked corrected, medium confidence.
- Medium confidence with a note: Q10 (figure described in words), Q29 (the work sign depends on convention, so the stem states W = nRT ln(V2/V1); exact value is about -5186 J and the option is rounded), Q35 (work by the field versus work by an external agent).
- Chemistry Q8 gives 0.77 V whether the two values are read as oxidation or reduction potentials.

## Checks
- `imu-official-sample-11c-verify.py` recomputes the numerical answers (flow rate, vectors, kinematics, impulse, mixtures, sound, rms, isothermal work, Stefan law, mirror, fringes, ring field maximum by search, series capacitors, resistor power, loop current, dipole force, induction, Arrhenius energy, mole fraction, cell potential).
- Checked by derivation: the perpendicular-strike condition cot(beta) = 2 tan(alpha - beta) (Physics Q8), the radii of gyration sqrt 5 : sqrt 6 (Q18), the disproportionation in Chemistry Q7 (atoms and charge balance), the borax bead colours and the glycerol and HI product.
- Taxonomy additions: Mechanics > Vectors and Rotational motion; Waves and Sound > Wave motion; Optics > Wave optics; Electricity > Electromagnetic waves and Electromagnetic induction; Modern Physics > Atomic models and Compton effect; Physical Chemistry > Chemical kinetics, Solutions, Electrochemistry, Nuclear chemistry; Inorganic Chemistry > Coordination compounds, Metallurgy, Salt analysis.
- Answer letters across the 69: A 18, B 18, C 19, D 14.
- content:check 0 errors; bun test, typecheck and build run after this note.
