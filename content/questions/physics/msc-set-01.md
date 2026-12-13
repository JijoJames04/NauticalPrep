---
id: MSC-Q16
section: "Physics"
topic: "Properties of Matter"
subtopic: "Elasticity"
difficulty: medium
idealSeconds: 75
source: "MSC 50-question mock (imumate.in), Q16"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The Young's modulus of a wire is $6\times10^{9}\,\mathrm{N\,m^{-2}}$, its breaking strain is $0.3\%$ and its cross-sectional area is $2\,\mathrm{cm^{2}}$. The maximum load it can bear is:

- A) $900\,\mathrm{N}$
- B) $3600\,\mathrm{N}$
- C) $1800\,\mathrm{N}$
- D) $7200\,\mathrm{N}$

**Answer:** B

**Solution:**
1. Convert the units: The strain is $0.3\%=0.003$ and $1\,\mathrm{cm^{2}}=10^{-4}\,\mathrm{m^{2}}$.
    $$A=2\,\mathrm{cm^{2}}=2\times10^{-4}\,\mathrm{m^{2}}$$
2. Find the maximum stress:
    $$\text{stress}=Y\times\text{strain}=6\times10^{9}\times0.003=1.8\times10^{7}\,\mathrm{N\,m^{-2}}$$
3. Find the load:
    $$F=\text{stress}\times A=1.8\times10^{7}\times2\times10^{-4}=3600\,\mathrm{N}$$

**Shortcut:** The whole difficulty is units: $\mathrm{cm^2}\to\mathrm{m^2}$ is $\times10^{-4}$ (not $10^{-2}$), and $0.3\%=0.003$. time saved: 40s

**Mistake:** Converting $\mathrm{cm^{2}}$ with $10^{-2}$ gives $360000\,\mathrm{N}$, which is not an option.

---
id: MSC-Q25
section: "Physics"
topic: "Optics"
subtopic: "Refraction"
difficulty: medium
idealSeconds: 60
source: "MSC 50-question mock (imumate.in), Q25 (stem says 'to the nearest option': the exact value is about 1.42, which is not one of the printed options)"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** Light passes from air ($n=1$) into a material. The angle of incidence is $40^\circ$ and the angle of refraction is $27^\circ$. The refractive index of the material, to the nearest option, is:

- A) $0.6$
- B) $0.8$
- C) $1.2$
- D) $1.5$

**Answer:** D

**Solution:**
1. Use Snell's law:
    $$n=\dfrac{\sin i}{\sin r}$$
2. Substitute:
    $$n=\dfrac{\sin40^\circ}{\sin27^\circ}=\dfrac{0.6428}{0.4540}\approx1.42$$
3. Pick the nearest option: The value $1.42$ is closest to $1.5$.
    $$n\approx1.5$$

**Shortcut:** Entering a denser medium means $n>1$. That removes options A and B at once. time saved: 20s

**Mistake:** Picking $1.2$. The exact value $1.42$ is nearer to $1.5$ than to $1.2$.

---
id: MSC-Q28
section: "Physics"
topic: "Waves and Sound"
subtopic: "Organ pipes"
difficulty: medium
idealSeconds: 45
source: "MSC 50-question mock (imumate.in), Q28 (stem clarified: 'open' organ pipe)"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [formula-based]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The fundamental frequency of an open organ pipe is $400\,\mathrm{Hz}$. If one end is closed, the fundamental frequency becomes:

- A) $400\,\mathrm{Hz}$
- B) $200\,\mathrm{Hz}$
- C) $600\,\mathrm{Hz}$
- D) $800\,\mathrm{Hz}$

**Answer:** B

**Solution:**
1. Write both fundamentals:
    $$f_{\text{open}}=\dfrac{v}{2L},\qquad f_{\text{closed}}=\dfrac{v}{4L}$$
2. Compare:
    $$f_{\text{closed}}=\dfrac{1}{2}f_{\text{open}}$$
3. Compute:
    $$f_{\text{closed}}=\dfrac{400}{2}=200\,\mathrm{Hz}$$

**Shortcut:** Closing one end halves the fundamental. An open pipe has all harmonics and a closed pipe has only odd harmonics. time saved: 20s

**Mistake:** Picking $800\,\mathrm{Hz}$ by doubling instead of halving.

---
id: MSC-Q29
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: medium
idealSeconds: 60
source: "MSC 50-question mock (imumate.in), Q29 (stem states the constant-volume assumption)"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** A wire of resistance $10\,\Omega$ is uniformly stretched so that its length increases by $10\%$ (its volume stays constant). Its new resistance is:

- A) $11.1\,\Omega$
- B) $9.9\,\Omega$
- C) $12.1\,\Omega$
- D) $13.1\,\Omega$

**Answer:** C

**Solution:**
1. Relate resistance to length at constant volume: Since $A=V/L$, we get $R=\rho L/A=\rho L^{2}/V$.
    $$R\ \propto\ L^{2}$$
2. Apply the new length:
    $$L'=1.1\,L$$
3. Compute:
    $$R'=10\times(1.1)^{2}=10\times1.21=12.1\,\Omega$$

**Shortcut:** Stretching by $x\%$ raises resistance by about $2x\%$ (exactly $21\%$ here). time saved: 20s

**Mistake:** Taking $R\propto L$ gives $11\,\Omega$ (option A is a near miss). The area shrinks as the wire lengthens, so $R\propto L^2$.

---
id: MSC-Q30
section: "Physics"
topic: "Electricity"
subtopic: "Alternating current"
difficulty: medium
idealSeconds: 45
source: "MSC 50-question mock (imumate.in), Q30"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [concept]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** Why is AC transmitted more effectively than DC over long distances?

- A) Because of AC generators
- B) Because of the height of power lines
- C) Because step-up and step-down transformers reduce the $I^{2}R$ losses
- D) Because of very high voltages

**Answer:** C

**Solution:**
1. Find the loss: The power lost in the lines depends on the current.
    $$P_{\text{loss}}=I^{2}R$$
2. Use a transformer: Stepping the voltage up cuts the current in proportion, so the loss falls as $1/V^{2}$. Transformers work only with AC.
    $$P=VI\ \text{fixed}\ \Rightarrow\ I\ \propto\ \dfrac{1}{V}$$

**Shortcut:** Option D is a consequence, not the mechanism. The reason is the transformer, which lets you lower the current. time saved: 20s

**Mistake:** Picking 'very high voltages'. High voltage is the result of the transformer, which only works with AC.

---
id: MSC-Q31
section: "Physics"
topic: "Modern Physics"
subtopic: "X-rays"
difficulty: medium
idealSeconds: 30
source: "MSC 50-question mock (imumate.in), Q31"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [concept]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The major part of the useful X-ray beam is composed of:

- A) secondary radiation
- B) K-rays
- C) Bremsstrahlung (Brem's) rays
- D) characteristic rays

**Answer:** C

**Solution:**
1. Recall how X-rays are produced: Electrons slowing down in the field of the target nucleus emit a continuous spectrum called bremsstrahlung (braking radiation).
2. Compare with characteristic lines: Characteristic X-rays are a small, discrete part of the beam. Most of the beam is bremsstrahlung.

**Shortcut:** Brems means braking. Most X-ray photons come from electrons braking in the target. time saved: 10s

**Mistake:** Picking 'characteristic rays' because they are famous. They are a minor part of the beam.

---
id: MSC-Q32
section: "Physics"
topic: "Modern Physics"
subtopic: "X-rays"
difficulty: medium
idealSeconds: 30
source: "MSC 50-question mock (imumate.in), Q32 (checked on 2026-11-21 against a US patent on thoriated tungsten X-ray filaments, which states thorium's lower work function gives higher emission; pure tungsten is also used in some tubes, so this is a 'commonly used' key and the stem says so)"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [concept]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: medium
---
**Q.** The commonly used material for the electron-emitting filament of an X-ray tube is:

- A) Tungsten
- B) Thoriated tungsten
- C) Strontium
- D) all of the above

**Answer:** B

**Solution:**
1. Recall the filament material: The filament is tungsten with a small amount of thorium added. Thorium has a lower work function than tungsten, so the filament emits more electrons.
2. Rule out the others: Strontium is not used, so 'all of the above' is wrong.

**Shortcut:** Thoriated means thorium added. It makes electrons easier to boil off. time saved: 10s

**Mistake:** Choosing 'all of the above'. Strontium is not an X-ray filament material.

---
id: MSC-Q33
section: "Physics"
topic: "Modern Physics"
subtopic: "X-rays"
difficulty: easy
idealSeconds: 20
source: "MSC 50-question mock (imumate.in), Q33"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [concept]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The cathode end of an X-ray tube carries a ___ charge.

- A) positive
- B) neutral
- C) negative
- D) none of these

**Answer:** C

**Solution:**
1. Recall the roles: The cathode is the electron-emitting electrode and is at negative potential.
2. Check direction: Electrons accelerate towards the positive anode, which is the target.

**Shortcut:** Cathode is the negative electrode. The anode is the positive one. time saved: 5s

**Mistake:** Mixing up cathode and anode. The anode is positive and is where the X-rays are produced.

---
id: MSC-Q35
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: hard
idealSeconds: 60
source: "MSC 50-question mock (imumate.in), Q35 (options restated: the printed options were speeds such as 60π cm/s, which cannot be a period)"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [formula-based]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** A simple pendulum has time period $T$ when its support is at rest. The support is now a train accelerating uniformly with acceleration $a$ along a straight, level track. The time period of the pendulum will:

- A) increase
- B) decrease
- C) remain the same
- D) become infinite

**Answer:** B

**Solution:**
1. Find the effective gravity: In the train's frame the bob feels gravity $g$ downwards and a pseudo-acceleration $a$ backwards. Their vector sum is larger than $g$.
    $$g_{\text{eff}}=\sqrt{g^{2}+a^{2}}>g$$
2. Write the period:
    $$T'=2\pi\sqrt{\dfrac{L}{g_{\text{eff}}}}=2\pi\sqrt{\dfrac{L}{\sqrt{g^{2}+a^{2}}}}$$
3. Compare: A larger $g_{\text{eff}}$ gives a smaller period.
    $$T'<T$$

**Shortcut:** Any horizontal acceleration makes the effective gravity larger, so the period is shorter. Upward acceleration also shortens it, downward lengthens it, and free fall makes $T\to\infty$. time saved: 30s

**Mistake:** Choosing 'remain the same' because the length is unchanged. The effective gravity changes the period.

---
id: MSC-Q36
section: "Physics"
topic: "Optics"
subtopic: "Refraction"
difficulty: medium
idealSeconds: 45
source: "MSC 50-question mock (imumate.in), Q36 (stem states n = 1.5 and 'to the nearest option': the exact angle is about 19.5 degrees)"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** Light in air strikes glass of refractive index $1.5$ at $30^\circ$ to the normal. The angle of refraction, to the nearest option, is:

- A) $56^\circ$
- B) $46^\circ$
- C) $38^\circ$
- D) $18^\circ$

**Answer:** D

**Solution:**
1. Use Snell's law:
    $$\sin r=\dfrac{\sin i}{n}$$
2. Substitute:
    $$\sin r=\dfrac{0.5}{1.5}=0.3333$$
3. Find the angle: The exact angle is about $19.5^\circ$, and the nearest option is $18^\circ$.
    $$r\approx19.5^\circ\ \to\ 18^\circ$$

**Shortcut:** A denser medium bends light towards the normal, so $r<30^\circ$. Only option D is below $30^\circ$, so no calculator is needed. time saved: 30s

**Mistake:** Picking an angle larger than $30^\circ$. Entering glass bends the ray towards the normal.

---
id: MSC-Q38
section: "Physics"
topic: "Optics"
subtopic: "Dispersion"
difficulty: easy
idealSeconds: 20
source: "MSC 50-question mock (imumate.in), Q38"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [concept]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** When white light passes through a prism, which colour is refracted the most?

- A) Orange
- B) Violet
- C) Red
- D) Green

**Answer:** B

**Solution:**
1. Relate refraction to wavelength: The refractive index grows as the wavelength shortens.
    $$n=A+\dfrac{B}{\lambda^{2}}$$
2. Compare the colours: Violet has the shortest wavelength, so the largest index and the greatest bending. Red bends the least.

**Shortcut:** VIBGYOR: violet bends most and red bends least. time saved: 5s

**Mistake:** Picking red because it is at the top of the rainbow. Red is bent the least.

---
id: MSC-Q39
section: "Physics"
topic: "Modern Physics"
subtopic: "X-rays"
difficulty: easy
idealSeconds: 20
source: "MSC 50-question mock (imumate.in), Q39"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [concept]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** What is the source of X-ray photons in an X-ray tube?

- A) Cathode
- B) Rotor
- C) Filament
- D) Anode

**Answer:** D

**Solution:**
1. Separate electron source from photon source: Electrons are emitted by the cathode filament.
2. Find where photons are made: The X-rays are produced when the fast electrons strike the tungsten target on the anode.

**Shortcut:** Electrons come from the cathode. The photons come from the anode (target). time saved: 5s

**Mistake:** Picking Cathode or Filament, which only supply the electrons.

---
id: MSC-Q40
section: "Physics"
topic: "Heat and Thermodynamics"
subtopic: "Radiation"
difficulty: medium
idealSeconds: 45
source: "MSC 50-question mock (imumate.in), Q40"
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** Radiation of $512$ calories is incident on a body and the body absorbs $220$ calories. The coefficient of emission of the body is about:

- A) $0.43$
- B) $0.57$
- C) $1.7$
- D) $0.34$

**Answer:** A

**Solution:**
1. Find the absorptivity:
    $$a=\dfrac{\text{absorbed}}{\text{incident}}=\dfrac{220}{512}\approx0.43$$
2. Apply Kirchhoff's law: At the same temperature, the emissivity of a body equals its absorptivity.
    $$e=a$$
3. Result:
    $$e\approx0.43$$

**Shortcut:** $e=a\le1$ always, so option C ($1.7$) is impossible. Option B ($0.57$) is the fraction not absorbed. time saved: 20s

**Mistake:** Picking $0.57$, which is the reflected fraction $\frac{292}{512}$.
