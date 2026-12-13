---
id: SIMSW-M15
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: hard
idealSeconds: 60
source: "SIMS Written PYQ, Mariners Assemble (File 34), Q15."
collectedOn: "2026-11-29"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-29"
  confidence: high
---
**Q.** If $\tan A=\tfrac13$ and $\tan B=\tfrac17$, then $2A+B$ equals:

- A) $30^\circ$
- B) $45^\circ$
- C) $60^\circ$
- D) $135^\circ$

**Answer:** B

**Solution:**
1. First find $\tan2A$: $$\tan2A=\dfrac{2\tan A}{1-\tan^{2}A}=\dfrac{2/3}{8/9}=\dfrac34$$
2. Then add $B$ with the compound angle formula: $$\tan(2A+B)=\dfrac{\tfrac34+\tfrac17}{1-\tfrac34\cdot\tfrac17}=\dfrac{25/28}{25/28}=1$$
3. Since $\tan(2A+B)=1$ and the angles are acute, $2A+B=45^\circ$.

**Shortcut:** The numerator and denominator come out equal, so the tangent is 1. Time saved: 5s

**Mistake:** Forgetting to double A before adding B.

---
id: SIMSW-M29
section: "Maths"
topic: "Conic Sections"
subtopic: "Ellipse"
difficulty: hard
idealSeconds: 60
source: "SIMS Written PYQ, Mariners Assemble (File 34), Q29. None of the source options was correct (the true value is sqrt6/3), so the option set was rewritten."
collectedOn: "2026-11-29"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-29"
  confidence: high
---
**Q.** The latus rectum of an ellipse is one third of its major axis. Its eccentricity is:

- A) $\dfrac{\sqrt2}{2}$
- B) $\dfrac{\sqrt3}{2}$
- C) $\dfrac{\sqrt6}{3}$
- D) $\dfrac13$

**Answer:** C

**Solution:**
1. The latus rectum is $\dfrac{2b^{2}}{a}$ and the major axis is $2a$.
2. Equate: $$\dfrac{2b^{2}}{a}=\dfrac13(2a)\;\Rightarrow\;b^{2}=\dfrac{a^{2}}{3}$$
3. Then $e^{2}=1-\dfrac{b^{2}}{a^{2}}=\dfrac23$, so $e=\dfrac{\sqrt6}{3}\approx0.816$.

**Shortcut:** Latus rectum over major axis equals b squared over a squared. Time saved: 5s

**Mistake:** Using $e=\sqrt{b^{2}/a^{2}}$ instead of $\sqrt{1-b^{2}/a^{2}}$. The source options had no correct value, so they were rewritten.

---
id: SIMSW-M31
section: "Maths"
topic: "Probability"
subtopic: "Independent events"
difficulty: easy
idealSeconds: 30
source: "SIMS Written PYQ, Mariners Assemble (File 34), Q31."
collectedOn: "2026-11-29"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-29"
  confidence: high
---
**Q.** $A$ and $B$ are independent events with $P(A)=0.3$ and $P(B)=0.6$. The probability that neither occurs is:

- A) $0.12$
- B) $0.42$
- C) $0.13$
- D) $0.28$

**Answer:** D

**Solution:**
1. For independent events the complements are also independent.
2. $P(A^{\prime})=0.7$ and $P(B^{\prime})=0.4$.
3. Compute: $$P(A^{\prime}\cap B^{\prime})=0.7\times0.4=0.28$$

**Shortcut:** Multiply the two complements. Time saved: 5s

**Mistake:** Giving 0.42, which is the probability that exactly one occurs.

---
id: SIMSW-M39
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 45
source: "SIMS Written PYQ, Mariners Assemble (File 34), Q39."
collectedOn: "2026-11-29"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-29"
  confidence: high
---
**Q.** The series $x^{2},\ x,\ 1,\ \dots$ has $31$ terms. Its last term is:

- A) $\dfrac{1}{x^{28}}$
- B) $x^{28}$
- C) $\dfrac{1}{x^{31}}$
- D) $x^{31}$

**Answer:** A

**Solution:**
1. It is a G.P. with $a=x^{2}$ and common ratio $r=\dfrac1x$.
2. The $n$th term is $a\,r^{n-1}$, so for $n=31$ the power of $r$ is $30$: $$a_{31}=x^{2}\left(\dfrac1x\right)^{30}=x^{2-30}$$
3. So the last term is $x^{-28}=\dfrac{1}{x^{28}}$.

**Shortcut:** The power of the ratio is n minus one. Time saved: 5s

**Mistake:** Using $r^{31}$, an off-by-one error.

---
id: SIMSW-M41
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: easy
idealSeconds: 20
source: "SIMS Written PYQ, Mariners Assemble (File 34), Q41."
collectedOn: "2026-11-29"
rights: permission-granted
tags: [conceptual]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-29"
  confidence: high
---
**Q.** The equation of the line through $(15,0)$ parallel to the $y$-axis is:

- A) $x=-15$
- B) $x=15$
- C) $y=0$
- D) $y=15$

**Answer:** B

**Solution:**
1. A line parallel to the $y$-axis is vertical.
2. Every point on a vertical line has the same $x$-coordinate.
3. The line passes through $(15,0)$, so its equation is $x=15$. The line $y=0$ is the $x$-axis itself.

**Shortcut:** Vertical line means x equals a constant. Time saved: 5s

**Mistake:** Choosing $y=0$, which is parallel to the $x$-axis.

---
id: SIMSW-M46
section: "Maths"
topic: "Conic Sections"
subtopic: "Hyperbola"
difficulty: hard
idealSeconds: 60
source: "SIMS Written PYQ, Mariners Assemble (File 34), Q46. The source printed 25x^2 - 9y^2 = 225 (e = sqrt34/3, no option); the coefficients were swapped to 9x^2 - 25y^2 = 225, which matches option C."
collectedOn: "2026-11-29"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-29"
  confidence: high
---
**Q.** The eccentricity of the hyperbola $9x^{2}-25y^{2}=225$ is:

- A) $\dfrac53$
- B) $\dfrac45$
- C) $\dfrac{\sqrt{34}}{5}$
- D) $\dfrac{\sqrt7}{2}$

**Answer:** C

**Solution:**
1. Divide by $225$: $\dfrac{x^{2}}{25}-\dfrac{y^{2}}{9}=1$, so $a^{2}=25$ and $b^{2}=9$.
2. For a hyperbola $e=\sqrt{1+\dfrac{b^{2}}{a^{2}}}$: $$e=\sqrt{1+\dfrac{9}{25}}=\dfrac{\sqrt{34}}{5}$$
3. So $e\approx1.166$.

**Shortcut:** For a hyperbola add b squared over a squared. Time saved: 5s

**Mistake:** Using minus, which is the ellipse formula. The source printed the coefficients swapped, as $25x^{2}-9y^{2}=225$, which has no matching option.
