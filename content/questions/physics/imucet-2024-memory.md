---
id: IMU24-P01
section: "Physics"
topic: "Mechanics"
subtopic: "Kinematics"
difficulty: easy
idealSeconds: 40
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P01."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** A particle moves with $x=7t+4t^{2}$ and $y=5t$ (SI units). Its acceleration at $t=5\,\text{s}$ is:

- A) zero
- B) $8\,\text{m/s}^2$
- C) $20\,\text{m/s}^2$
- D) $40\,\text{m/s}^2$

**Answer:** B

**Solution:**
1. Velocity components:
    $$v_x=\dfrac{dx}{dt}=7+8t,\qquad v_y=\dfrac{dy}{dt}=5$$
2. Acceleration components:
    $$a_x=\dfrac{dv_x}{dt}=8,\qquad a_y=\dfrac{dv_y}{dt}=0$$
3. Magnitude (constant, so the value $t=5\,\text{s}$ does not matter):
    $$|\vec a|=\sqrt{8^2+0^2}=8\,\text{m/s}^2$$

**Shortcut:** Only the $t^2$ coefficient matters: $a=2\times4=8$. time saved: 25s

**Mistake:** Substituting $t=5$ into the velocity instead of differentiating twice.


---
id: IMU24-P02
section: "Physics"
topic: "Mechanics"
subtopic: "Projectile motion"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P02."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** At what angle of projection is the horizontal range equal to the maximum height?

- A) $45^\circ$
- B) $\tan^{-1}(0.25)$
- C) $\tan^{-1}(4)$
- D) $60^\circ$

**Answer:** C

**Solution:**
1. Write both formulas:
    $$R=\dfrac{u^{2}\sin2\theta}{g},\qquad H=\dfrac{u^{2}\sin^{2}\theta}{2g}$$
2. Equate them and use $\sin2\theta=2\sin\theta\cos\theta$:
    $$2\sin\theta\cos\theta=\dfrac{\sin^{2}\theta}{2}$$
3. Cancel $\sin\theta$ and divide by $\cos\theta$:
    $$\tan\theta=4\;\Rightarrow\;\theta=\tan^{-1}(4)$$

**Shortcut:** Memorise $H/R=\tan\theta/4$; $H=R$ means $\tan\theta=4$. time saved: 30s

**Mistake:** Choosing $45^\circ$, where $H=R/4$, not $R$.


---
id: IMU24-P03
section: "Physics"
topic: "Mechanics"
subtopic: "Projectile motion"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P03."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: medium
---
**Q.** A projectile is fired at the angle that gives its maximum horizontal range, $400\,\text{m}$. The maximum height it reaches is:

- A) $100\,\text{m}$
- B) $200\,\text{m}$
- C) $400\,\text{m}$
- D) $800\,\text{m}$

**Answer:** A

**Solution:**
1. Maximum range occurs at $45^\circ$:
    $$R_{\max}=\dfrac{u^{2}}{g}=400\,\text{m}$$
2. Height at that angle:
    $$H=\dfrac{u^{2}\sin^{2}45^\circ}{2g}=\dfrac{u^{2}}{4g}$$
3. Substitute:
    $$H=\dfrac{R_{\max}}{4}=\dfrac{400}{4}=100\,\text{m}$$

**Shortcut:** At $45^\circ$, $H=R/4$. time saved: 25s

**Mistake:** Using $u^2/2g=200\,\text{m}$, which is the height for a vertical throw, not for the $45^\circ$ throw.


---
id: IMU24-P04
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P04."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** A wire of resistance $r$ is stretched uniformly to double its length. The new resistance is:

- A) $r/2$
- B) $4r$
- C) $2r$
- D) $r/4$

**Answer:** B

**Solution:**
1. Volume is constant, so doubling $L$ halves the area:
    $$L'=2L,\qquad A'=\dfrac{A}{2}$$
2. Resistance formula:
    $$R'=\dfrac{\rho L'}{A'}=\dfrac{\rho\,(2L)}{A/2}=4\,\dfrac{\rho L}{A}$$
3. Result:
    $$R'=4r$$

**Shortcut:** Stretching: $R\propto L^{2}$, so $\times2$ in length gives $\times4$. time saved: 20s

**Mistake:** Doubling the resistance, forgetting the area also shrinks.


---
id: IMU24-P05
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P05."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** A cable uses one copper wire of radius $9\,\text{mm}$ with resistance $5\,\Omega$. It is replaced by $6$ insulated wires, each of radius $3\,\text{mm}$, connected in parallel. The total resistance is:

- A) $7.5\,\Omega$
- B) $45\,\Omega$
- C) $90\,\Omega$
- D) $270\,\Omega$

**Answer:** A

**Solution:**
1. Same length and material, so $R\propto1/r^{2}$:
    $$\dfrac{R_{\text{thin}}}{R_{\text{thick}}}=\left(\dfrac{9}{3}\right)^{2}=9$$
2. Resistance of one thin wire:
    $$R_{1}=5\times9=45\,\Omega$$
3. Six identical wires in parallel:
    $$R_{\text{total}}=\dfrac{45}{6}=7.5\,\Omega$$

**Shortcut:** Find one wire first, then divide by the number of parallel wires. time saved: 30s

**Mistake:** Dividing $5\,\Omega$ by $6$, which ignores that each wire is thinner.


---
id: IMU24-P06
section: "Physics"
topic: "Waves and Sound"
subtopic: "Sound"
difficulty: medium
idealSeconds: 40
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P06."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** Consider the speed of sound in air: I. increases with temperature; II. decreases with temperature; III. increases with pressure; IV. is independent of pressure; V. is independent of temperature. Which statements are correct?

- A) I and II only
- B) II and III only
- C) I and III only
- D) I and IV only

**Answer:** D

**Solution:**
1. Speed of sound in an ideal gas:
    $$v=\sqrt{\dfrac{\gamma P}{\rho}}=\sqrt{\dfrac{\gamma RT}{M}}$$
2. It rises with $T$, so I is true and II, V are false.
    $$v\propto\sqrt{T}$$
3. At fixed $T$, raising $P$ raises $\rho$ by the same factor, so $P/\rho$ is unchanged:
    $$v\ \text{independent of}\ P\;\Rightarrow\;\text{IV true, III false}$$

**Shortcut:** Sound speed in a gas: $T$ matters, $P$ does not. time saved: 20s

**Mistake:** Thinking higher pressure means faster sound; density rises equally.


---
id: IMU24-P07
section: "Physics"
topic: "Electricity"
subtopic: "Magnetism"
difficulty: easy
idealSeconds: 20
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P07."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** The magnetic force on a charge $q$ moving with velocity $\vec v$ in a magnetic field $\vec B$ is:

- A) $\dfrac{q}{\vec v\times\vec B}$
- B) $\dfrac{\vec v\times\vec B}{q}$
- C) $q\,(\vec v\times\vec B)$
- D) $q\,(\vec v\cdot\vec B)$

**Answer:** C

**Solution:**
1. Lorentz magnetic force:
    $$\vec F=q\,(\vec v\times\vec B)$$
2. Because it is a cross product, $\vec F$ is perpendicular to both $\vec v$ and $\vec B$.
    $$|\vec F|=qvB\sin\theta$$
3. A dot product would give a scalar, so it cannot be a force.

**Shortcut:** Force is a vector, so the product must be a cross product multiplied by $q$. time saved: 10s

**Mistake:** Choosing the dot product.


---
id: IMU24-P08
section: "Physics"
topic: "Electricity"
subtopic: "Magnetism"
difficulty: easy
idealSeconds: 25
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P08."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: medium
---
**Q.** The magnetic field at the centre of a circular loop of radius $R$ carrying current $I$ is:

- A) $\dfrac{\mu_0 I}{4\pi R}$
- B) $\dfrac{\mu_0 I}{2\pi R}$
- C) $\dfrac{\mu_0 I R^{2}}{2}$
- D) $\dfrac{\mu_0 I}{2R}$

**Answer:** D

**Solution:**
1. Biot–Savart law for a ring: every element is at distance $R$ and perpendicular to $\vec r$:
    $$dB=\dfrac{\mu_0}{4\pi}\dfrac{I\,dl}{R^{2}}$$
2. Integrate over the circumference $2\pi R$:
    $$B=\dfrac{\mu_0}{4\pi}\dfrac{I\,(2\pi R)}{R^{2}}$$
3. Simplify:
    $$B=\dfrac{\mu_0 I}{2R}$$

**Shortcut:** For $N$ turns multiply by $N$; for a single loop it is $\mu_0I/2R$. time saved: 15s

**Mistake:** Using the straight-wire formula $\mu_0I/2\pi R$.


---
id: IMU24-P09
section: "Physics"
topic: "Electricity"
subtopic: "Magnetism"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P09."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** A steel wire of length $l$ has magnetic moment $M$. It is bent into a semicircular arc. The new magnetic moment is:

- A) $M$
- B) $\dfrac{2M}{\pi}$
- C) $\dfrac{M}{l}$
- D) $M\,l$

**Answer:** B

**Solution:**
1. Original moment (pole strength $m$, separation $l$):
    $$M=m\,l$$
2. Arc length is $l=\pi r$, so the end-to-end distance is the diameter:
    $$d=2r=\dfrac{2l}{\pi}$$
3. Pole strength is unchanged, only the separation changes:
    $$M'=m\,d=m\,\dfrac{2l}{\pi}=\dfrac{2M}{\pi}$$

**Shortcut:** Bending changes the end-to-end distance, not the pole strength. time saved: 25s

**Mistake:** Keeping the length $l$ as the pole separation after bending.


---
id: IMU24-P10
section: "Physics"
topic: "Optics"
subtopic: "Lenses"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P10."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** Two thin lenses of focal lengths $20\,\text{cm}$ and $25\,\text{cm}$ are in contact. The power of the combination is:

- A) $\tfrac12\,\text{D}$
- B) $9\,\text{D}$
- C) $\tfrac1{45}\,\text{D}$
- D) $45\,\text{D}$

**Answer:** B

**Solution:**
1. Convert focal lengths to metres:
    $$f_1=0.20\,\text{m},\quad f_2=0.25\,\text{m}$$
2. Powers add for lenses in contact:
    $$P=\dfrac1{f_1}+\dfrac1{f_2}=5+4$$
3. Result:
    $$P=9\,\text{D}$$

**Shortcut:** $P=100/f\,(\text{cm})$: $100/20+100/25=5+4=9$. time saved: 20s

**Mistake:** Adding the focal lengths to get $45$.


---
id: IMU24-P11
section: "Physics"
topic: "Properties of Matter"
subtopic: "Viscosity"
difficulty: easy
idealSeconds: 15
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P11."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** With an increase in temperature, the viscosity of most liquids:

- A) decreases
- B) remains unchanged
- C) increases
- D) first increases, then decreases

**Answer:** A

**Solution:**
1. Viscosity in liquids comes from cohesive forces between layers.
2. Heating weakens these forces, so the layers slide more easily.
3. Hence viscosity decreases with temperature (gases behave the opposite way).

**Shortcut:** Liquids thin out when heated (honey); gases get more viscous. time saved: 8s

**Mistake:** Applying the gas rule to liquids.


---
id: IMU24-P12
section: "Physics"
topic: "Modern Physics"
subtopic: "Radioactivity"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P12."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** The activity of a radioactive sample falls to $\dfrac1{64}$ of its original value in $60\,\text{s}$. Its half-life is:

- A) $5\,\text{s}$
- B) $10\,\text{s}$
- C) $20\,\text{s}$
- D) $30\,\text{s}$

**Answer:** B

**Solution:**
1. Express the fraction as a power of $\tfrac12$:
    $$\dfrac1{64}=\left(\dfrac12\right)^{6}$$
2. So $6$ half-lives have passed:
    $$6\,T_{1/2}=60\,\text{s}$$
3. Half-life:
    $$T_{1/2}=10\,\text{s}$$

**Shortcut:** Count the powers of $2$ in the denominator: $64=2^6$. time saved: 15s

**Mistake:** Dividing $60$ by $64$ or by $2$.


---
id: IMU24-P13
section: "Physics"
topic: "Electricity"
subtopic: "Current electricity"
difficulty: hard
idealSeconds: 70
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P13."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: medium
---
**Q.** Two cells of equal emf $E$ and internal resistances $r_1$ and $r_2$ are in series with an external resistance $R$. The potential difference across the first cell is zero. Then $R$ equals:

- A) $r_1+r_2$
- B) $r_1-r_2$
- C) $\dfrac{r_1+r_2}{2}$
- D) $r_1r_2$

**Answer:** B

**Solution:**
1. Current in the series circuit:
    $$I=\dfrac{2E}{R+r_1+r_2}$$
2. Terminal voltage of the first cell is zero:
    $$V_1=E-Ir_1=0\;\Rightarrow\;E=Ir_1$$
3. Substitute $I$:
    $$R+r_1+r_2=2r_1\;\Rightarrow\;R=r_1-r_2$$

**Shortcut:** Zero terminal voltage means $E=Ir_1$; the total emf is then $2Ir_1$. time saved: 40s

**Mistake:** Writing $I=E/(R+r_1)$ and ignoring the second cell.


---
id: IMU24-P14
section: "Physics"
topic: "Electricity"
subtopic: "Electrostatics"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P14."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** A charge $+Q$ is placed at the centre of a cubical box. The electric flux through one wall is:

- A) $\dfrac{Q}{\varepsilon_0}$
- B) $\dfrac{Q}{2\varepsilon_0}$
- C) $\dfrac{Q}{3\varepsilon_0}$
- D) $\dfrac{Q}{6\varepsilon_0}$

**Answer:** D

**Solution:**
1. Gauss's law for the whole closed cube:
    $$\Phi_{\text{total}}=\dfrac{Q}{\varepsilon_0}$$
2. By symmetry the six faces share the flux equally.
3. Flux through one face:
    $$\Phi=\dfrac{Q}{6\varepsilon_0}$$

**Shortcut:** Centre of a cube: divide by $6$. Corner of a cube: flux through the cube is $Q/8\varepsilon_0$. time saved: 15s

**Mistake:** Giving the total flux $Q/\varepsilon_0$ for a single face.


---
id: IMU24-P15
section: "Physics"
topic: "Properties of Matter"
subtopic: "Surface tension"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P15."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** A spherical drop of radius $R$ splits into $8$ equal droplets. If the surface tension is $T$, the work done is:

- A) $2\pi R^{2}T$
- B) $3\pi R^{2}T$
- C) $4\pi R^{2}T$
- D) $5\pi R^{2}T$

**Answer:** C

**Solution:**
1. Volume is conserved:
    $$\dfrac43\pi R^{3}=8\cdot\dfrac43\pi r^{3}\;\Rightarrow\;r=\dfrac R2$$
2. Increase in surface area:
    $$\Delta A=8\cdot4\pi\left(\dfrac R2\right)^{2}-4\pi R^{2}=8\pi R^{2}-4\pi R^{2}=4\pi R^{2}$$
3. Work done equals surface tension times area increase:
    $$W=T\,\Delta A=4\pi R^{2}T$$

**Shortcut:** For $n$ droplets: $W=4\pi R^{2}T\,(n^{1/3}-1)$. For $n=8$ the bracket is $1$. time saved: 35s

**Mistake:** Forgetting that the radius of each droplet is $R/2$, not $R/8$.


---
id: IMU24-P16
section: "Physics"
topic: "Optics"
subtopic: "Wave optics"
difficulty: easy
idealSeconds: 25
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P16."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** In Young's double-slit experiment, the path difference at the first minimum on either side of the central maximum is:

- A) $\lambda/4$
- B) $\lambda/2$
- C) $\lambda$
- D) $2\lambda$

**Answer:** B

**Solution:**
1. Condition for dark fringes:
    $$\Delta=(2n-1)\dfrac{\lambda}{2},\quad n=1,2,\dots$$
2. For the first minimum $n=1$:
    $$\Delta=\dfrac{\lambda}{2}$$
3. Waves arrive exactly out of phase and cancel.

**Shortcut:** Bright: whole number of $\lambda$. Dark: odd number of $\lambda/2$. time saved: 10s

**Mistake:** Choosing $\lambda$, which is the first bright fringe.


---
id: IMU24-P17
section: "Physics"
topic: "Optics"
subtopic: "Wave optics"
difficulty: medium
idealSeconds: 50
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P17."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** In a biprism experiment the second maximum lies $2.0\,\text{mm}$ from the centre on a screen $1\,\text{m}$ from the sources, which are $0.5\,\text{mm}$ apart. The wavelength is:

- A) $500\,\text{nm}$
- B) $450\,\text{nm}$
- C) $400\,\text{nm}$
- D) $350\,\text{nm}$

**Answer:** A

**Solution:**
1. Position of the $n$th maximum:
    $$y_n=\dfrac{n\lambda D}{d}$$
2. Solve for $\lambda$ with $n=2$:
    $$\lambda=\dfrac{y_n d}{nD}=\dfrac{(2\times10^{-3})(0.5\times10^{-3})}{2\times1}$$
3. Result:
    $$\lambda=5\times10^{-7}\,\text{m}=500\,\text{nm}$$

**Shortcut:** Keep everything in metres, then convert: $10^{-9}\,\text{m}=1\,\text{nm}$. time saved: 25s

**Mistake:** Using $n=1$ for the second maximum.


---
id: IMU24-P18
section: "Physics"
topic: "Modern Physics"
subtopic: "Photoelectric effect"
difficulty: easy
idealSeconds: 25
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P18."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** Increasing the intensity of light of fixed frequency falling on a metal surface above threshold:

- A) increases the kinetic energy of photoelectrons
- B) increases the number of emitted electrons
- C) increases both
- D) has no effect

**Answer:** B

**Solution:**
1. Intensity means more photons per second.
2. Each photon frees at most one electron, so the number of electrons rises.
3. Kinetic energy depends only on frequency:
    $$K_{\max}=h\nu-\phi$$

**Shortcut:** Intensity gives number; frequency gives energy. time saved: 10s

**Mistake:** Believing brighter light gives faster electrons.


---
id: IMU24-P19
section: "Physics"
topic: "Optics"
subtopic: "Refraction"
difficulty: medium
idealSeconds: 40
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P19."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** A prism of angle $60^\circ$ has a minimum deviation of $30^\circ$. Its refractive index is:

- A) $\sqrt2$
- B) $3\sqrt2$
- C) $2$
- D) $\dfrac43$

**Answer:** A

**Solution:**
1. Prism formula at minimum deviation:
    $$n=\dfrac{\sin\frac{A+\delta_m}{2}}{\sin\frac A2}$$
2. Substitute:
    $$n=\dfrac{\sin45^\circ}{\sin30^\circ}=\dfrac{1/\sqrt2}{1/2}$$
3. Result:
    $$n=\sqrt2$$

**Shortcut:** If $\delta_m=A$ then $n=2\cos(A/2)$; here $\delta_m\ne A$, so use the full formula. time saved: 20s

**Mistake:** Using $n=\sin60^\circ/\sin30^\circ$.


---
id: IMU24-P20
section: "Physics"
topic: "Optics"
subtopic: "Refraction"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P20."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** Light of wavelength $7200\,\text{\AA}$ in air enters glass of refractive index $1.5$. Its wavelength in glass is:

- A) $7200\,\text{\AA}$
- B) $4800\,\text{\AA}$
- C) $10800\,\text{\AA}$
- D) $7201.5\,\text{\AA}$

**Answer:** B

**Solution:**
1. Frequency does not change; speed and wavelength scale by $1/\mu$:
    $$\lambda_g=\dfrac{\lambda_{\text{air}}}{\mu}$$
2. Substitute:
    $$\lambda_g=\dfrac{7200}{1.5}$$
3. Result:
    $$\lambda_g=4800\,\text{\AA}$$

**Shortcut:** Wavelength shrinks by the refractive index; frequency stays fixed. time saved: 15s

**Mistake:** Multiplying by $1.5$ to get $10800\,\text{\AA}$.


---
id: IMU24-P21
section: "Physics"
topic: "Mechanics"
subtopic: "Oscillations"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P21."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** A body of mass $5.12\,\text{kg}$ executes SHM of amplitude $25\,\text{cm}$. Its kinetic energy at the mean position is $16\,\text{J}$. The time period is:

- A) $\dfrac{\pi}{5}\,\text{s}$
- B) $2\pi\,\text{s}$
- C) $20\pi\,\text{s}$
- D) $5\pi\,\text{s}$

**Answer:** A

**Solution:**
1. All the energy is kinetic at the mean position:
    $$K_{\max}=\tfrac12 m\omega^{2}A^{2}$$
2. Substitute with $A=0.25\,\text{m}$:
    $$16=\tfrac12(5.12)\omega^{2}(0.25)^{2}=0.16\,\omega^{2}\;\Rightarrow\;\omega=10\,\text{rad/s}$$
3. Time period:
    $$T=\dfrac{2\pi}{\omega}=\dfrac{\pi}{5}\,\text{s}$$

**Shortcut:** Convert $25\,\text{cm}$ to $0.25\,\text{m}$ before squaring. time saved: 30s

**Mistake:** Using the amplitude in centimetres.


---
id: IMU24-P22
section: "Physics"
topic: "Heat and Thermodynamics"
subtopic: "Temperature scales"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P22."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** Oxygen boils at $-183^\circ\text{C}$. On the Fahrenheit scale this is about:

- A) $215^\circ\text{F}$
- B) $-297^\circ\text{F}$
- C) $329^\circ\text{F}$
- D) $361^\circ\text{F}$

**Answer:** B

**Solution:**
1. Conversion formula:
    $$F=\dfrac95\,C+32$$
2. Substitute:
    $$F=\dfrac95(-183)+32=-329.4+32$$
3. Result:
    $$F\approx-297^\circ\text{F}$$

**Shortcut:** Negative Celsius gives a more negative Fahrenheit, so eliminate the positive options. time saved: 15s

**Mistake:** Dropping the minus sign.


---
id: IMU24-P23
section: "Physics"
topic: "Mechanics"
subtopic: "Vectors"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), P23."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** The vector $\vec A=2\hat i+3\hat j+8\hat k$ is perpendicular to $\vec B=-4\hat i+4\hat j+\lambda\hat k$. Then $\lambda$ is:

- A) $-1$
- B) $\tfrac12$
- C) $-\tfrac12$
- D) $1$

**Answer:** C

**Solution:**
1. Perpendicular vectors have zero dot product:
    $$\vec A\cdot\vec B=0$$
2. Expand:
    $$(2)(-4)+(3)(4)+(8)\lambda=-8+12+8\lambda=4+8\lambda$$
3. Solve:
    $$4+8\lambda=0\;\Rightarrow\;\lambda=-\dfrac12$$

**Shortcut:** Dot product zero; multiply matching components only. time saved: 15s

**Mistake:** Writing $\vec B$ as $4\hat j-4\hat i$ and then flipping the sign of the $\hat i$ term.

