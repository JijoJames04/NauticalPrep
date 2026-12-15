---
id: IMUQP-PH01
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q01. Source options included both a smooth incline and a smooth horizontal surface, and a sphere already rolling keeps rolling on smooth level ground, so the smooth horizontal option was replaced."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: medium
---
**Q.** A sphere cannot roll on:

- A) a smooth inclined surface
- B) a rough inclined surface
- C) a rough horizontal surface
- D) a rough plane surface

**Answer:** A

**Solution:**
1. Rolling needs a torque about the centre, and only friction at the contact point can supply it.
2. On a smooth incline gravity and the normal force both act through the centre, so the torque is zero.
3. The sphere therefore only slides; on every rough surface friction produces the torque needed for rolling.

**Shortcut:** No friction, no torque, no rolling. time saved: 12s

**Mistake:** Thinking gravity alone makes a sphere roll down a frictionless slope.


---
id: IMUQP-PH02
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q02. Source option dropped to fit four: zero."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A particle in simple harmonic motion oscillates with a frequency of 32 Hz. The frequency of its kinetic energy is:

- A) 16 Hz
- B) 32 Hz
- C) 128 Hz
- D) 64 Hz

**Answer:** D

**Solution:**
1. Kinetic energy:
    $$K=\tfrac12m\omega^2A^2\cos^2\omega t=\tfrac14m\omega^2A^2\left(1+\cos2\omega t\right)$$
2. The kinetic energy therefore varies with angular frequency $2\omega$.
3. Frequency:
    $$2f=2\times32=64\,\text{Hz}$$

**Shortcut:** Kinetic and potential energy each peak twice per cycle, so the frequency doubles. time saved: 15s

**Mistake:** Giving the frequency of the motion itself, 32 Hz.


---
id: IMUQP-PH03
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q03. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A force $\vec F$ acts on a particle with position vector $\vec r$, and $\vec T$ is the torque about the origin. Then:

- A) $\vec r\cdot\vec T=0$ but $\vec F\cdot\vec T\neq0$
- B) $\vec r\cdot\vec T\neq0$ but $\vec F\cdot\vec T=0$
- C) $\vec r\cdot\vec T=0$ and $\vec F\cdot\vec T=0$
- D) $\vec r\cdot\vec T\neq0$ and $\vec F\cdot\vec T\neq0$

**Answer:** C

**Solution:**
1. Torque is the cross product:
    $$\vec T=\vec r\times\vec F$$
2. A cross product is perpendicular to both of its factors.
3. So $\vec T$ is perpendicular to $\vec r$ and to $\vec F$, and both dot products are zero.

**Shortcut:** Cross product is perpendicular to both factors; no calculation needed. time saved: 20s

**Mistake:** Forgetting that torque is perpendicular to the force too.


---
id: IMUQP-PH04
section: "Physics"
topic: "Electricity"
subtopic: "Electrostatics"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q04. Source option dropped to fit four: 9.1 × 10⁹ (similar-looking value)."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The magnitude of $\dfrac{1}{4\pi\varepsilon_0}$ is:

- A) $9\times10^{-9}\,\text{N m}^2\text{C}^{-2}$
- B) $9\times10^{9}\,\text{N m}^2\text{C}^{-2}$
- C) $8.85\times10^{-12}\,\text{N m}^2\text{C}^{-2}$
- D) $8.85\times10^{12}\,\text{N m}^2\text{C}^{-2}$

**Answer:** B

**Solution:**
1. Coulomb's constant is $k=\dfrac{1}{4\pi\varepsilon_0}$.
2. With $\varepsilon_0=8.85\times10^{-12}\,\text{C}^2\text{N}^{-1}\text{m}^{-2}$:
    $$k=\dfrac{1}{4\pi\times8.85\times10^{-12}}\approx9\times10^{9}$$
3. The value $8.85\times10^{-12}$ is $\varepsilon_0$ itself, not $k$.

**Shortcut:** k is about 9 billion. time saved: 8s

**Mistake:** Choosing the value of $\varepsilon_0$.


---
id: IMUQP-PH05
section: "Physics"
topic: "Electricity"
subtopic: "Electrostatics"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q05. Source option dropped to fit four: current = 0."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** At a point on the axis of an electric dipole:

- A) neither the field nor the potential is zero
- B) the electric field is zero
- C) the potential is zero
- D) the field is perpendicular to the axis

**Answer:** A

**Solution:**
1. At an axial point:
    $$E=\dfrac{2kp}{r^3}\ \text{(along the axis)},\qquad V=\dfrac{kp}{r^2}$$
2. Both are non-zero, and the field points along the axis.
3. It is the equatorial line where the potential is zero while the field is not.

**Shortcut:** Equator: potential zero. Axis: nothing is zero. time saved: 12s

**Mistake:** Mixing up the axial and equatorial points.


---
id: IMUQP-PH06
section: "Physics"
topic: "Units and Measurement"
subtopic: "Physical quantities and units"
difficulty: easy
idealSeconds: 10
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q06. Source option dropped to fit four: farad."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The SI unit of electric charge is the:

- A) newton
- B) volt
- C) ampere
- D) coulomb

**Answer:** D

**Solution:**
1. Charge is measured in coulombs (C).
2. One coulomb is the charge carried by a current of one ampere in one second.
3. The newton is force, the volt is potential and the ampere is current.

**Shortcut:** Charge = coulomb; current = ampere. time saved: 5s

**Mistake:** Choosing the ampere, the unit of current.


---
id: IMUQP-PH07
section: "Physics"
topic: "Modern Physics"
subtopic: "Atomic models"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q07. Source option dropped to fit four: ultraviolet rays."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** An electric field can deflect:

- A) X-rays
- B) neutrons
- C) cathode rays
- D) gamma rays

**Answer:** C

**Solution:**
1. Cathode rays are streams of electrons, which are charged.
2. A charged particle feels a force in an electric field and is deflected.
3. X-rays and gamma rays are photons and neutrons are neutral, so none of them is deflected.

**Shortcut:** Only charged particles are deflected. time saved: 8s

**Mistake:** Choosing X-rays, which are electromagnetic waves.


---
id: IMUQP-PH08
section: "Physics"
topic: "Electricity"
subtopic: "Electrostatics"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q08. Source option dropped to fit four: neither."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A body acquires a positive charge. This means that it has:

- A) gained electrons
- B) lost electrons
- C) gained positrons
- D) gained alpha particles

**Answer:** B

**Solution:**
1. Charging by friction or contact transfers electrons only.
2. Protons are bound in the nucleus and do not move.
3. A body becomes positive when it loses electrons.

**Shortcut:** Positive means electrons removed. time saved: 8s

**Mistake:** Thinking positive charge means protons were added.


---
id: IMUQP-PH09
section: "Physics"
topic: "Electricity"
subtopic: "Capacitors"
difficulty: easy
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q09. No printed option gave the parallel sum (the plus signs were lost in the source), so the options were rewritten."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Three capacitors $C_1$, $C_2$ and $C_3$ are connected in parallel. The equivalent capacitance is:

- A) $C=C_1+C_2+C_3$
- B) $C=C_1C_2C_3$
- C) $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}+\dfrac1{C_3}$
- D) $C=\dfrac{C_1C_2C_3}{C_1+C_2+C_3}$

**Answer:** A

**Solution:**
1. In parallel every capacitor has the same potential difference $V$.
2. The charges add:
    $$Q=Q_1+Q_2+Q_3=(C_1+C_2+C_3)V$$
3. So:
    $$C=C_1+C_2+C_3$$

**Shortcut:** Capacitors add in parallel (the opposite of resistors). time saved: 10s

**Mistake:** Using the series formula.


---
id: IMUQP-PH10
section: "Physics"
topic: "Electricity"
subtopic: "Magnetism"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q10. Option 'alumnite' read as alunite. Source option dropped to fit four: none."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: medium
---
**Q.** The word "magnetism" comes from the name of the iron ore:

- A) haematite
- B) felspar
- C) alunite
- D) magnetite

**Answer:** D

**Solution:**
1. Magnetite, $\ce{Fe3O4}$, is a naturally magnetic ore (lodestone).
2. It was found near Magnesia in Asia Minor, which gave magnetism its name.
3. Haematite, felspar and alunite are not strongly magnetic.

**Shortcut:** Magnet from magnetite. time saved: 8s

**Mistake:** Choosing haematite, another iron ore.


---
id: IMUQP-PH11
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q11. Source option dropped to fit four: current."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Electromotive force (emf) is most closely related to:

- A) electric field
- B) magnetic field
- C) potential difference
- D) mechanical force

**Answer:** C

**Solution:**
1. Emf is the energy given to each unit charge by the source.
2. Its unit is the volt, the same as potential difference.
3. Despite the name it is not a force.

**Shortcut:** Emf is measured in volts. time saved: 8s

**Mistake:** Taking 'force' in the name literally.


---
id: IMUQP-PH12
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q12. Source option dropped to fit four: low melting point."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Constantan wire is used for standard resistances because it has:

- A) a low specific resistance
- B) a negligible temperature coefficient of resistance
- C) a high density
- D) a high melting point

**Answer:** B

**Solution:**
1. A standard resistor must keep the same value as the temperature changes.
2. Constantan's resistance changes very little with temperature.
3. Manganin is used for the same reason.

**Shortcut:** Stable resistance: tiny temperature coefficient. time saved: 10s

**Mistake:** Choosing 'low specific resistance'.


---
id: IMUQP-PH13
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: hard
idealSeconds: 90
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q13. Source option 'both (a) and (d)' relied on two other options; options rewritten so that one is correct."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** In a Wheatstone bridge with arms taken in cyclic order, $P=10\,\Omega$, $Q=5\,\Omega$, $S=4\,\Omega$ and $R=4\,\Omega$. To balance the bridge, one can:

- A) connect $10\,\Omega$ in parallel with $P$, or $5\,\Omega$ in series with $Q$
- B) connect $10\,\Omega$ in series with $P$
- C) connect $5\,\Omega$ in parallel with $Q$
- D) connect $10\,\Omega$ in series with $P$ and $5\,\Omega$ in parallel with $Q$

**Answer:** A

**Solution:**
1. Balance needs $P/Q=R/S$. Here $R/S=1$, but:
    $$\dfrac PQ=\dfrac{10}{5}=2$$
2. Parallel $10\,\Omega$ with $P$ gives $5\,\Omega$; series $5\,\Omega$ with $Q$ gives $10\,\Omega$:
    $$\dfrac{5}{5}=1\quad\text{and}\quad\dfrac{10}{10}=1$$
3. Both change the ratio to 1. Series with $P$ makes $P=20\,\Omega$ (ratio 4) and parallel with $Q$ makes $Q=2.5\,\Omega$ (ratio 4), so neither balances.

**Shortcut:** Find the ratio needed (1), then test each option. time saved: 45s

**Mistake:** Adding resistance to $P$ when it should be reduced.


---
id: IMUQP-PH14
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: medium
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q14. Source option dropped to fit four: none."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: medium
---
**Q.** A potentiometer measures a potential difference more accurately than a voltmeter because:

- A) it uses a very sensitive galvanometer
- B) it uses a high-resistance wire
- C) it measures in a closed circuit
- D) it measures the potential in an open circuit (no current is drawn at balance)

**Answer:** D

**Solution:**
1. At the null (balance) point no current flows through the cell being measured.
2. So there is no voltage drop across its internal resistance.
3. The reading is the true emf; a voltmeter always draws some current.

**Shortcut:** Null point means no current drawn. time saved: 10s

**Mistake:** Crediting the galvanometer's sensitivity.


---
id: IMUQP-PH15
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: easy
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q15. Source option dropped to fit four: ohm per square metre."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The SI unit of resistivity (specific resistance) is:

- A) ohm
- B) ohm per metre
- C) ohm metre
- D) mho per metre

**Answer:** C

**Solution:**
1. Resistivity:
    $$\rho=\dfrac{RA}{L}$$
2. Units:
    $$\dfrac{\Omega\cdot\text{m}^2}{\text{m}}=\Omega\,\text{m}$$
3. Mho per metre is the unit of conductivity, the reciprocal.

**Shortcut:** Resistivity: ohm metre. time saved: 10s

**Mistake:** Writing ohm per metre.


---
id: IMUQP-PH16
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q16. Source option dropped to fit four: thickness."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The resistivity of a wire depends on its:

- A) length
- B) material
- C) area of cross-section
- D) dimensions

**Answer:** B

**Solution:**
1. Resistivity is a property of the material (and its temperature).
2. Resistance depends on geometry:
    $$R=\rho\dfrac{L}{A}$$
3. Length, area and dimensions change $R$ but not $\rho$.

**Shortcut:** Resistance depends on shape; resistivity does not. time saved: 8s

**Mistake:** Confusing resistance with resistivity.


---
id: IMUQP-PH17
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q17. Source option dropped to fit four: $10^3$ m/s."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: medium
---
**Q.** The drift velocity of electrons in a conductor is of the order of:

- A) $10^{-3}$ m/s
- B) 1 m/s
- C) $10^{6}$ m/s
- D) $3\times10^{8}$ m/s

**Answer:** A

**Solution:**
1. Drift velocity is $v_d=\dfrac{I}{nAe}$, which is tiny because $n$ is huge.
2. In a typical wire it is about a fraction of a millimetre per second, of the order of $10^{-3}$ m/s or less.
3. The electric field travels near light speed, so a lamp lights at once.

**Shortcut:** Drift is slow; the field is fast. time saved: 10s

**Mistake:** Confusing drift velocity with the speed of the field.


---
id: IMUQP-PH18
section: "Physics"
topic: "Mechanics"
subtopic: "Gravitation"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q18. Source option dropped to fit four: 11200 km/s."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The escape velocity of a 1 kg body from the Earth is 11.2 km/s. For a 10 kg body it is:

- A) 112 km/s
- B) 1120 km/s
- C) 1.12 km/s
- D) 11.2 km/s

**Answer:** D

**Solution:**
1. Escape velocity:
    $$v_e=\sqrt{\dfrac{2GM}{R}}$$
2. The mass of the escaping body does not appear.
3. So it is 11.2 km/s for any body.

**Shortcut:** Escape velocity does not depend on the body's mass. time saved: 10s

**Mistake:** Scaling the answer with the mass.


---
id: IMUQP-PH19
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q19. Source option dropped to fit four: $\\text{M}^{-2}\\text{L}^1\\text{T}^1$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The dimensional formula of moment of inertia is:

- A) $\text{M}^1\text{L}^0\text{T}^{-2}$
- B) $\text{M}^1\text{L}^1\text{T}^{-1}$
- C) $\text{M}^1\text{L}^2\text{T}^0$
- D) $\text{M}^2\text{L}^3\text{T}^0$

**Answer:** C

**Solution:**
1. Moment of inertia:
    $$I=MR^2$$
2. The dimensions are mass times length squared.
3. So it is $\text{M}^1\text{L}^2\text{T}^0$.

**Shortcut:** Mass × length squared. time saved: 8s

**Mistake:** Mixing it up with angular momentum.


---
id: IMUQP-PH20
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q20. Source option dropped to fit four: thick rod."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** $I=MR^2$ is the moment of inertia of a:

- A) thin rod
- B) thin circular ring about its axis
- C) uniform disc
- D) solid sphere

**Answer:** B

**Solution:**
1. All the mass of a thin ring is at the same distance $R$ from the axis.
2. So $I=MR^2$ about the axis through the centre perpendicular to its plane.
3. Disc: $\tfrac12MR^2$; solid sphere: $\tfrac25MR^2$.

**Shortcut:** Ring MR²; disc ½MR²; solid sphere (2/5)MR². time saved: 8s

**Mistake:** Choosing the disc.


---
id: IMUQP-PH21
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: medium
idealSeconds: 60
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q21. Source stem said 30 rpm, which gives 12.3 J; with 300 rpm and pi squared taken as 10 the key 1250 J is exact. Stem corrected. Source option dropped to fit four: 1800 J."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: medium
---
**Q.** A wheel of mass $10\,\text{kg}$ and radius of gyration $50\,\text{cm}$ rotates at $300$ rpm. Its rotational kinetic energy is (take $\pi^2=10$):

- A) 1250 J
- B) 625 J
- C) 1000 J
- D) 1500 J

**Answer:** A

**Solution:**
1. Moment of inertia:
    $$I=Mk^2=10\times(0.5)^2=2.5\,\text{kg m}^2$$
2. Angular speed:
    $$\omega=\dfrac{2\pi\times300}{60}=10\pi\,\text{rad/s}$$
3. Kinetic energy:
    $$K=\tfrac12I\omega^2=\tfrac12\times2.5\times100\pi^2=125\times10=1250\,\text{J}$$

**Shortcut:** ω = 10π rad/s at 300 rpm; with π² = 10, K = 1250 J. time saved: 30s

**Mistake:** Using 30 rpm gives 12.3 J, which matches no option.


---
id: IMUQP-PH22
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: medium
idealSeconds: 50
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q22. Source option dropped to fit four: $I_1\\ll I_2$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Two discs A and B have equal mass and equal thickness, and the densities of their materials are $d_1>d_2$. Their moments of inertia $I_1$ and $I_2$ satisfy:

- A) $I_1>I_2$
- B) $I_1=I_2$
- C) $I_1\gg I_2$
- D) $I_1<I_2$

**Answer:** D

**Solution:**
1. Mass $M=\rho\,\pi R^2t$, so for fixed $M$ and $t$:
    $$R^2=\dfrac{M}{\pi t\rho}\propto\dfrac1\rho$$
2. Moment of inertia:
    $$I=\tfrac12MR^2\propto\dfrac1\rho$$
3. The denser disc (A) has the smaller radius, so $I_1<I_2$.

**Shortcut:** Denser means more compact, so a smaller moment of inertia. time saved: 20s

**Mistake:** Assuming the denser disc has the larger moment of inertia.


---
id: IMUQP-PH23
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q23. Source option dropped to fit four: N²m."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The SI unit of torque is:

- A) N/m
- B) N m²
- C) N m
- D) N/m²

**Answer:** C

**Solution:**
1. Torque is force times perpendicular distance:
    $$\tau=F\,r$$
2. Its unit is newton metre (N m).
3. The same combination is the joule when it is work, but torque is not quoted in joules.

**Shortcut:** Torque: N m. time saved: 8s

**Mistake:** Writing N/m, which is a spring constant.


---
id: IMUQP-PH24
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q24. Source option dropped to fit four: angular momentum."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Torque per unit moment of inertia is:

- A) radius of gyration
- B) angular acceleration
- C) angular velocity
- D) angular displacement

**Answer:** B

**Solution:**
1. Rotational form of Newton's second law:
    $$\tau=I\alpha$$
2. So:
    $$\dfrac{\tau}{I}=\alpha$$
3. That is the angular acceleration.

**Shortcut:** α = τ/I, like a = F/m. time saved: 8s

**Mistake:** Choosing angular momentum.


---
id: IMUQP-PH25
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q25. Source option dropped to fit four: angular acceleration."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The dimensional formula $[\text{M L}^2\text{T}^{-1}]$ belongs to:

- A) angular momentum
- B) force
- C) work
- D) moment of inertia

**Answer:** A

**Solution:**
1. Angular momentum:
    $$L=I\omega$$
2. $[I]=\text{ML}^2$ and $[\omega]=\text{T}^{-1}$.
3. So $[L]=\text{ML}^2\text{T}^{-1}$, the same as Planck's constant.

**Shortcut:** I times ω. time saved: 8s

**Mistake:** Choosing work, which is $\text{ML}^2\text{T}^{-2}$.


---
id: IMUQP-PH26
section: "Physics"
topic: "Mechanics"
subtopic: "Rotational motion"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q26. Source option text was cut off; the options were rebuilt around L = I omega."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Angular momentum is the product of:

- A) mass and velocity
- B) moment of inertia and angular acceleration
- C) mass and acceleration
- D) moment of inertia and angular velocity

**Answer:** D

**Solution:**
1. Definition:
    $$L=I\omega$$
2. It is the rotational analogue of linear momentum $p=mv$.
3. Moment of inertia times angular acceleration gives torque, not angular momentum.

**Shortcut:** L = Iω. time saved: 8s

**Mistake:** Choosing moment of inertia times angular acceleration (torque).


---
id: IMUQP-PH27
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: easy
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q27. Source option dropped to fit four: 150 N/m."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A spring compressed by 0.05 m develops a restoring force of 10 N. The force constant is:

- A) 50 N/m
- B) 100 N/m
- C) 200 N/m
- D) 250 N/m

**Answer:** C

**Solution:**
1. Hooke's law:
    $$F=kx$$
2. Substitute:
    $$k=\dfrac{10}{0.05}$$
3. Result:
    $$k=200\,\text{N/m}$$

**Shortcut:** 10 ÷ 0.05 = 200. time saved: 12s

**Mistake:** Dividing by 5 instead of 0.05.


---
id: IMUQP-PH28
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q28. The diameter value was lost in the source; 6 cm is the value consistent with the options. Source option dropped to fit four: 10 cm."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: medium
---
**Q.** The diameter of the reference circle of a particle in simple harmonic motion is 6 cm. The amplitude of the linear motion is:

- A) 6 cm
- B) 3 cm
- C) 12 cm
- D) 24 cm

**Answer:** B

**Solution:**
1. The linear SHM is the projection of circular motion on a diameter.
2. The amplitude equals the radius of the reference circle.
3. So:
    $$A=\dfrac{d}{2}=\dfrac62=3\,\text{cm}$$

**Shortcut:** Amplitude = radius = diameter ÷ 2. time saved: 8s

**Mistake:** Taking the diameter as the amplitude.


---
id: IMUQP-PH29
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q29. Source option dropped to fit four: 25 cm."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** In linear SHM the length of the path is 10 cm. The radius of the reference circle is:

- A) 5 cm
- B) 10 cm
- C) 15 cm
- D) 20 cm

**Answer:** A

**Solution:**
1. The path runs from one extreme to the other, a length of $2A$.
2. So:
    $$2A=10\;\Rightarrow\;A=5\,\text{cm}$$
3. The reference circle has radius $A$, so its radius is 5 cm.

**Shortcut:** Path length = 2A. time saved: 8s

**Mistake:** Taking the path length as the radius.


---
id: IMUQP-PH30
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q30."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A particle has displacement $x=3\sin\omega t+4\cos\omega t$. Its amplitude is:

- A) 2
- B) 7
- C) 12
- D) 5

**Answer:** D

**Solution:**
1. Combine the two terms:
    $$a\sin\theta+b\cos\theta=\sqrt{a^2+b^2}\,\sin(\theta+\phi)$$
2. Substitute:
    $$A=\sqrt{3^2+4^2}=\sqrt{25}$$
3. Result:
    $$A=5$$

**Shortcut:** 3-4-5 triangle. time saved: 15s

**Mistake:** Adding 3 + 4 = 7.


---
id: IMUQP-PH31
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q31. Source option dropped to fit four: 10 N/m."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A load of 100 g stretches a light spring by 10 cm. The spring constant is (take $g=9.8\,\text{m/s}^2$):

- A) 4.9 N/m
- B) 98 N/m
- C) 9.8 N/m
- D) 980 N/m

**Answer:** C

**Solution:**
1. Convert to SI: $m=0.1\,\text{kg}$ and $x=0.10\,\text{m}$.
2. Equilibrium:
    $$kx=mg$$
3. Result:
    $$k=\dfrac{0.1\times9.8}{0.10}=9.8\,\text{N/m}$$

**Shortcut:** Always convert grams and centimetres first. time saved: 15s

**Mistake:** Using grams and centimetres directly, which gives 980.


---
id: IMUQP-PH32
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q32. The acceleration value was lost in the source; 3 m/s^2 is the value that gives an offered option. Source option dropped to fit four: 9 rad/s."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: medium
---
**Q.** For a simple harmonic oscillator the acceleration is $3\,\text{m/s}^2$ when the displacement is $0.03\,\text{m}$. The angular frequency is:

- A) 1 rad/s
- B) 10 rad/s
- C) 0.1 rad/s
- D) 100 rad/s

**Answer:** B

**Solution:**
1. In SHM:
    $$|a|=\omega^2x$$
2. So:
    $$\omega=\sqrt{\dfrac ax}=\sqrt{\dfrac{3}{0.03}}$$
3. Result:
    $$\omega=\sqrt{100}=10\,\text{rad/s}$$

**Shortcut:** ω = √(a/x). time saved: 15s

**Mistake:** Forgetting the square root.


---
id: IMUQP-PH33
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q33. Source option dropped to fit four: $6\\pi$ cm/s."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A particle in linear SHM has an amplitude of 8 cm and a period of 2 s. Its maximum velocity is:

- A) $8\pi$ cm/s
- B) $16\pi$ cm/s
- C) $4\pi$ cm/s
- D) $2\pi$ cm/s

**Answer:** A

**Solution:**
1. Angular frequency:
    $$\omega=\dfrac{2\pi}{T}=\dfrac{2\pi}{2}=\pi\,\text{rad/s}$$
2. Maximum velocity:
    $$v_{max}=A\omega=8\times\pi$$
3. Result:
    $$8\pi\,\text{cm/s}$$

**Shortcut:** $v_{\max} = A\omega$. time saved: 15s

**Mistake:** Using T in place of 2π/T.


---
id: IMUQP-PH34
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q34. Source option dropped to fit four: cannot say."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A watch driven by a wound spring is taken to the Moon. It:

- A) runs faster
- B) runs slower
- C) stops
- D) shows no change

**Answer:** D

**Solution:**
1. A spring watch keeps time through its balance wheel and spring.
2. Its period depends on the wheel's inertia and the spring's torsion constant, not on gravity.
3. A pendulum clock, by contrast, would run slower because $T=2\pi\sqrt{L/g}$.

**Shortcut:** Spring: independent of g. Pendulum: depends on g. time saved: 12s

**Mistake:** Treating it like a pendulum clock.


---
id: IMUQP-PH35
section: "Physics"
topic: "Modern Physics"
subtopic: "Photoelectric effect"
difficulty: medium
idealSeconds: 50
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q35. Source option dropped to fit four: $0.5\\times10^{15}$ Hz."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The work function of a metal is $3.3\,\text{eV}$. Taking $h=6.6\times10^{-34}$ J s, the threshold frequency is:

- A) $8\times10^{15}$ Hz
- B) $4\times10^{15}$ Hz
- C) $8\times10^{14}$ Hz
- D) $4\times10^{14}$ Hz

**Answer:** C

**Solution:**
1. Convert to joules:
    $$\phi=3.3\times1.6\times10^{-19}=5.28\times10^{-19}\,\text{J}$$
2. Threshold frequency:
    $$\nu_0=\dfrac{\phi}{h}=\dfrac{5.28\times10^{-19}}{6.6\times10^{-34}}$$
3. Result:
    $$\nu_0=8\times10^{14}\,\text{Hz}$$

**Shortcut:** Convert eV to joules first (×1.6 × 10⁻¹⁹). time saved: 20s

**Mistake:** Skipping the eV to joule conversion.


---
id: IMUQP-PH36
section: "Physics"
topic: "Modern Physics"
subtopic: "Matter waves"
difficulty: hard
idealSeconds: 60
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q36. Source option (c) was garbled and is not used."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** An alpha particle and a proton are accelerated from rest through the same potential difference. The ratio of their de Broglie wavelengths $\lambda_\alpha:\lambda_p$ is:

- A) $\sqrt8:1$
- B) $1:\sqrt8$
- C) $1:\sqrt2$
- D) $\sqrt2:1$

**Answer:** B

**Solution:**
1. Momentum from energy $qV=\dfrac{p^2}{2m}$:
    $$p=\sqrt{2mqV}\;\Rightarrow\;\lambda=\dfrac hp\propto\dfrac1{\sqrt{mq}}$$
2. Alpha: $m=4m_p$, $q=2e$, so $mq=8\,m_pe$. Proton: $mq=m_pe$.
3. Ratio:
    $$\lambda_\alpha:\lambda_p=\dfrac1{\sqrt8}:1=1:\sqrt8$$

**Shortcut:** λ ∝ 1/√(mq); heavier and more charged means a shorter wavelength. time saved: 30s

**Mistake:** Inverting the ratio.


---
id: IMUQP-PH37
section: "Physics"
topic: "Modern Physics"
subtopic: "Nuclear physics"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q37. Source option dropped to fit four: cube root of the atomic number."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The volume of a nucleus is directly proportional to its:

- A) mass number
- B) atomic number
- C) cube root of the mass number
- D) cube of the mass number

**Answer:** A

**Solution:**
1. Nuclear radius:
    $$R=R_0A^{1/3}$$
2. Volume:
    $$V=\tfrac43\pi R^3\propto A$$
3. So the volume is proportional to the mass number, and the nuclear density is constant.

**Shortcut:** $R\propto A^{1/3}$, so $V\propto A$. time saved: 12s

**Mistake:** Choosing the cube root, which is the radius.


---
id: IMUQP-PH38
section: "Physics"
topic: "Modern Physics"
subtopic: "Radioactivity"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q38. Source option dropped to fit four: infrared rays."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The most penetrating radiation among these is:

- A) alpha particles
- B) beta particles
- C) ultraviolet rays
- D) gamma rays

**Answer:** D

**Solution:**
1. Gamma rays are high-energy photons with no charge.
2. They pass through matter far more easily than alpha or beta particles.
3. Penetration: gamma > beta > alpha; ionising power is the reverse.

**Shortcut:** γ > β > α for penetration. time saved: 8s

**Mistake:** Choosing alpha because it is the heaviest.


---
id: IMUQP-PH39
section: "Physics"
topic: "Modern Physics"
subtopic: "Radioactivity"
difficulty: medium
idealSeconds: 45
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q39. Source option dropped to fit four: 1 year."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A 2 kg radioactive sample decays to 0.25 kg in 12 years. Its half-life is:

- A) 6 years
- B) 3 years
- C) 4 years
- D) 2 years

**Answer:** C

**Solution:**
1. Ratio:
    $$\dfrac{2}{0.25}=8=2^3$$
2. Three half-lives have passed in 12 years.
3. So:
    $$t_{1/2}=\dfrac{12}{3}=4\,\text{years}$$

**Shortcut:** 2 → 1 → 0.5 → 0.25 is three halvings. time saved: 20s

**Mistake:** Dividing 12 by 2 instead of by 3.


---
id: IMUQP-PH40
section: "Physics"
topic: "Modern Physics"
subtopic: "Nuclear physics"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q40. Source option dropped to fit four: catalyst."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Heavy water is used in nuclear reactors to:

- A) absorb neutrons
- B) slow down the neutrons
- C) stop the reaction
- D) absorb hazardous radiation

**Answer:** B

**Solution:**
1. Heavy water, $\ce{D2O}$, is a moderator.
2. It slows fast neutrons to thermal speeds, which cause fission in uranium-235 more effectively.
3. Cadmium or boron control rods absorb neutrons; that is a different job.

**Shortcut:** Moderator slows; control rod absorbs. time saved: 10s

**Mistake:** Mixing up moderator and control rod.


---
id: IMUQP-PH41
section: "Physics"
topic: "Modern Physics"
subtopic: "Radioactivity"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q41. Source option dropped to fit four: radio-iron."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: medium
---
**Q.** The radioisotope used to detect blockages (clots) in blood vessels is:

- A) radio-sodium
- B) radio-phosphorus
- C) radio-iodine
- D) radio-cobalt

**Answer:** A

**Solution:**
1. Sodium-24 is injected into the blood as a tracer for circulation.
2. A blocked vessel shows reduced flow of the tracer.
3. Iodine-131 is for the thyroid, cobalt-60 for cancer treatment and phosphorus-32 for plant studies.

**Shortcut:** Na-24 = blood circulation. time saved: 10s

**Mistake:** Choosing iodine, the thyroid tracer.


---
id: IMUQP-PH42
section: "Physics"
topic: "Modern Physics"
subtopic: "Nuclear physics"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q42. Source option dropped to fit four: electrostatic forces."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Nuclear forces are:

- A) electromagnetic forces
- B) long-range forces
- C) charge-dependent forces
- D) short-range forces

**Answer:** D

**Solution:**
1. Nuclear forces act only over about $10^{-15}$ m.
2. They are the same between proton-proton, neutron-neutron and proton-neutron pairs, so they are charge-independent.
3. They are not electromagnetic.

**Shortcut:** Short range, strong, charge-independent. time saved: 10s

**Mistake:** Calling them electrostatic.


---
id: IMUQP-PH43
section: "Physics"
topic: "Modern Physics"
subtopic: "Nuclear physics"
difficulty: easy
idealSeconds: 10
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q43. Source option dropped to fit four: magnesium."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Deuterium and tritium are isotopes of:

- A) iron
- B) cobalt
- C) hydrogen
- D) calcium

**Answer:** C

**Solution:**
1. Deuterium is hydrogen-2 and tritium is hydrogen-3.
2. They have the same atomic number, 1.
3. They differ only in the number of neutrons.

**Shortcut:** Same Z, different A. time saved: 5s

**Mistake:** Not recognising the isotopes of hydrogen.


---
id: IMUQP-PH44
section: "Physics"
topic: "Modern Physics"
subtopic: "Lasers"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q44. Source option dropped to fit four: induced emission (a synonym of stimulated emission)."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The process of raising more atoms from lower levels to an excited state is called:

- A) stimulated emission
- B) optical pumping
- C) spontaneous emission
- D) spontaneous absorption

**Answer:** B

**Solution:**
1. Optical pumping uses light to raise atoms to an excited level.
2. It builds up the population inversion needed for laser action.
3. Stimulated and spontaneous emission are downward transitions.

**Shortcut:** Pumping goes up; emission goes down. time saved: 10s

**Mistake:** Choosing stimulated emission.


---
id: IMUQP-PH45
section: "Physics"
topic: "Semiconductor Electronics"
subtopic: "Semiconductor basics"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q45. Source option dropped to fit four: 1 to 3 keV."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The energy gap between the conduction and valence bands of semiconductors lies in the range:

- A) 0.2 to 3 eV
- B) 0.2 to 1 eV
- C) 0.2 to 1 keV
- D) 3 to 6 eV

**Answer:** A

**Solution:**
1. Germanium is 0.67 eV, silicon 1.1 eV and gallium arsenide 1.43 eV.
2. So the range runs up to about 3 eV.
3. Above about 3 eV materials are insulators; the 0.2 to 1 eV option would exclude silicon.

**Shortcut:** Semiconductors: about 0.2 to 3 eV. time saved: 10s

**Mistake:** Choosing 0.2 to 1 eV.


---
id: IMUQP-PH46
section: "Physics"
topic: "Semiconductor Electronics"
subtopic: "Transistors"
difficulty: medium
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q46. Source option dropped to fit four: wide and moderately doped."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The base region of a transistor is:

- A) narrow and heavily doped
- B) wide and heavily doped
- C) wide and lightly doped
- D) narrow and lightly doped

**Answer:** D

**Solution:**
1. The emitter is heavily doped to supply many carriers.
2. The base is thin and lightly doped so few carriers recombine in it.
3. Almost all carriers reach the collector, giving a high current gain.

**Shortcut:** Emitter heavy, base thin and light, collector wide. time saved: 10s

**Mistake:** Thinking the base is heavily doped.


---
id: IMUQP-PH47
section: "Physics"
topic: "Semiconductor Electronics"
subtopic: "Semiconductor basics"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q47. Source option dropped to fit four: electrons are majority carriers in n-type."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Identify the FALSE statement:

- A) Aluminium can be a trivalent dopant
- B) Phosphorus can be a pentavalent dopant
- C) Silicon doped with boron is n-type
- D) Holes are the majority carriers in a p-type semiconductor

**Answer:** C

**Solution:**
1. Boron has three valence electrons, so it is a trivalent dopant.
2. A trivalent dopant leaves holes, so silicon doped with boron is p-type.
3. The other statements are true, so the false one is that boron-doped silicon is n-type.

**Shortcut:** Trivalent gives p-type; pentavalent gives n-type. time saved: 12s

**Mistake:** Mixing up p-type and n-type.


---
id: IMUQP-PH48
section: "Physics"
topic: "Semiconductor Electronics"
subtopic: "Diodes and LEDs"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q48. Source option dropped to fit four: Zener diode."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The device that converts electrical energy into light is the:

- A) photodiode
- B) LED
- C) solar cell
- D) photo-emissive cell

**Answer:** B

**Solution:**
1. A forward-biased LED has electrons recombining with holes.
2. Each recombination releases a photon.
3. The photodiode, solar cell and photo-emissive cell convert light into electrical energy.

**Shortcut:** LED: electricity to light; the rest: light to electricity. time saved: 8s

**Mistake:** Choosing the photodiode.


---
id: IMUQP-PH49
section: "Physics"
topic: "Semiconductor Electronics"
subtopic: "Transistors"
difficulty: medium
idealSeconds: 45
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q49. Source option dropped to fit four: 25."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The base current of a transistor changes from 10 μA to 35 μA and the collector current from 2.5 mA to 5 mA at constant $V_{CE}$. The current gain $\beta$ is:

- A) 100
- B) 200
- C) 50
- D) 40

**Answer:** A

**Solution:**
1. Changes:
    $$\Delta I_B=25\,\mu\text{A},\quad\Delta I_C=2.5\,\text{mA}$$
2. Current gain:
    $$\beta=\dfrac{\Delta I_C}{\Delta I_B}=\dfrac{2.5\times10^{-3}}{25\times10^{-6}}$$
3. Result:
    $$\beta=100$$

**Shortcut:** Use the changes, not the absolute values. time saved: 20s

**Mistake:** Dividing 5 mA by 35 μA (about 143).


---
id: IMUQP-PH50
section: "Physics"
topic: "Semiconductor Electronics"
subtopic: "Logic gates"
difficulty: easy
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Physics section (File 18), Q50. Source option dropped to fit four: NOR and NAND."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Which two logic gates give the output $Y=1$ for the inputs $A=1$ and $B=1$?

- A) AND and NAND
- B) AND and NOR
- C) OR and NAND
- D) AND and OR

**Answer:** D

**Solution:**
1. AND gives 1 only when both inputs are 1, so it gives 1.
2. OR gives 1 when at least one input is 1, so it gives 1.
3. NAND and NOR are the inverted gates, and both give 0 for (1, 1).

**Shortcut:** NAND and NOR are inverses of AND and OR. time saved: 10s

**Mistake:** Choosing NAND because the inputs are both 1.

