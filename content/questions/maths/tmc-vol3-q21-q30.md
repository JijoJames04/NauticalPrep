---
id: MATH-TMC3-Q21
section: Maths
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: medium
idealSeconds: 75
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q21"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** $\displaystyle\int\dfrac{x^{3}+5x^{2}-4}{x^{2}}\,dx=$

- A) $\dfrac{x^{2}}{2}+6x+\dfrac{4}{x}+C$
- B) $\dfrac{x^{2}}{2}+5x+\dfrac{4}{x}+C$
- C) $\dfrac{x^{2}}{2}+4x+\dfrac{4}{x}+C$
- D) $\dfrac{x^{2}}{2}+2x+\dfrac{4}{x}+C$

**Answer:** B

**Solution:**
1. Divide term by term:
    $$\dfrac{x^{3}+5x^{2}-4}{x^{2}}=x+5-4x^{-2}$$
2. Integrate each term: Use $\int x^{n}dx=\dfrac{x^{n+1}}{n+1}$.
    $$\int x\,dx=\dfrac{x^{2}}{2},\qquad \int 5\,dx=5x,\qquad \int -4x^{-2}dx=-4\cdot\dfrac{x^{-1}}{-1}=\dfrac{4}{x}$$
3. Add the results:
    $$\dfrac{x^{2}}{2}+5x+\dfrac{4}{x}+C$$

**Shortcut:** Divide first. The $5x^{2}/x^{2}=5$ term gives $+5x$, and only option B has it. time saved: 40s

**Mistake:** The sign of $\dfrac4x$: integrating $-4x^{-2}$ gives $+\dfrac4x$ because $\dfrac{x^{-1}}{-1}$ flips the sign.

---
id: MATH-TMC3-Q22
section: Maths
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: hard
idealSeconds: 90
source: "TMC Shipping IMU-CET Maths Vol. 3, Q22 (stem corrected to x³: the source printed x², for which every printed option would be wrong, since that integral begins with (2/5)x^(5/2))"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** $\displaystyle\int\dfrac{x^{3}+3x+4}{\sqrt{x}}\,dx=$

- A) $\dfrac{2}{7}x^{7/2}+2x^{2}+8x^{1/2}+C$
- B) $\dfrac{2}{7}x^{7/2}+2x+8x^{1/2}+C$
- C) $\dfrac{2}{7}x^{7/2}+2x^{3/2}+8x+C$
- D) $\dfrac{2}{7}x^{7/2}+2x^{3/2}+8x^{1/2}+C$

**Answer:** D

**Solution:**
1. Rewrite with fractional powers: Dividing by $\sqrt x$ lowers every power by $\tfrac12$.
    $$\dfrac{x^{3}+3x+4}{\sqrt x}=x^{5/2}+3x^{1/2}+4x^{-1/2}$$
2. Integrate each term: Add $1$ to the power and divide by the new power.
    $$\int x^{5/2}dx=\dfrac{2}{7}x^{7/2},\qquad \int 3x^{1/2}dx=2x^{3/2},\qquad \int 4x^{-1/2}dx=8x^{1/2}$$
3. Combine:
    $$\dfrac{2}{7}x^{7/2}+2x^{3/2}+8x^{1/2}+C$$

**Shortcut:** Divide by $\sqrt x$ by subtracting $\frac12$ from every power. The answer then has powers $\frac72,\ \frac32,\ \frac12$. Scan the options for that pattern. time saved: 50s

**Mistake:** Option C keeps $8x$ instead of $8x^{1/2}$: $\int 4x^{-1/2}dx$ raises the power from $-\frac12$ to $\frac12$, not to $1$.

---
id: MATH-TMC3-Q23
section: Maths
topic: "Trigonometry"
subtopic: "Properties of triangles"
difficulty: hard
idealSeconds: 120
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q23"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** If $\Delta=a^{2}-(b-c)^{2}$, where $\Delta$ is the area of $\triangle ABC$, then $\tan A=$

- A) $\dfrac{15}{16}$
- B) $\dfrac{8}{17}$
- C) $\dfrac{8}{15}$
- D) $\dfrac{1}{2}$

**Answer:** C

**Solution:**
1. Rewrite the condition with the cosine rule: Use $a^2=b^2+c^2-2bc\cos A$.
    $$a^{2}-(b-c)^{2}=2bc-(b^{2}+c^{2}-a^{2})=2bc(1-\cos A)$$
2. Equate with the area: The area is $\Delta=\tfrac12 bc\sin A$.
    $$2bc(1-\cos A)=\tfrac12 bc\sin A\ \Rightarrow\ 4(1-\cos A)=\sin A$$
3. Use half-angles: With $1-\cos A=2\sin^2\frac A2$ and $\sin A=2\sin\frac A2\cos\frac A2$.
    $$8\sin^{2}\tfrac{A}{2}=2\sin\tfrac{A}{2}\cos\tfrac{A}{2}\ \Rightarrow\ \tan\tfrac{A}{2}=\dfrac{1}{4}$$
4. Find tan A:
    $$\tan A=\dfrac{2t}{1-t^{2}}=\dfrac{1/2}{1-1/16}=\dfrac{1/2}{15/16}=\dfrac{8}{15}$$

**Shortcut:** This is a classic. $\Delta=a^{2}-(b-c)^{2}$ always gives $\tan\frac A2=\frac14$ and $\tan A=\frac{8}{15}$. Recognise the $8,15,17$ triple. time saved: 90s

**Mistake:** Option B, $\frac{8}{17}$, is $\sin A$ for the same triangle. The question asks for $\tan A$.

---
id: MATH-TMC3-Q24
section: Maths
topic: "Trigonometry"
subtopic: "Properties of triangles"
difficulty: hard
idealSeconds: 150
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q24"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** In $\triangle ABC$, $D$ is the midpoint of $BC$ and $AD\perp AC$. Then $\cos A\cos C=$

- A) $\dfrac{3(a^{2}-c^{2})}{2ac}$
- B) $\dfrac{2(a^{2}-c^{2})}{3bc}$
- C) $\dfrac{a^{2}-c^{2}}{3ac}$
- D) $\dfrac{2(c^{2}-a^{2})}{3ac}$

**Answer:** D

**Solution:**
1. Place the triangle on axes: Put $A=(0,0)$ and $C=(b,0)$. Since $AD\perp AC$, $D=(0,d)$. As $D$ is the midpoint of $BC$, $B=2D-C$.
    $$B=(-b,\,2d)$$
2. Find the sides:
    $$c^{2}=AB^{2}=b^{2}+4d^{2},\qquad a^{2}=BC^{2}=4b^{2}+4d^{2}\ \Rightarrow\ c^{2}-a^{2}=-3b^{2}$$
3. Find the cosines:
    $$\cos A=\dfrac{b^{2}+c^{2}-a^{2}}{2bc}=\dfrac{b^{2}-3b^{2}}{2bc}=-\dfrac{b}{c},\qquad \cos C=\dfrac{a^{2}+b^{2}-c^{2}}{2ab}=\dfrac{4b^{2}}{2ab}=\dfrac{2b}{a}$$
4. Multiply: Use $-b^{2}=\dfrac{c^{2}-a^{2}}{3}$.
    $$\cos A\cos C=-\dfrac{2b^{2}}{ac}=\dfrac{2(c^{2}-a^{2})}{3ac}$$

**Shortcut:** When a perpendicular from a vertex appears, put that vertex at the origin with the perpendicular along an axis. Coordinates beat pure trigonometry here. time saved: 60s

**Mistake:** Option C is off by a sign and a factor of $2$.

---
id: MATH-TMC3-Q25
section: Maths
topic: "Trigonometry"
subtopic: "Properties of triangles"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Maths Vol. 3, Q25 (option D changed: the printed 'a²+b²+c² = 2b²+ac' is also equivalent to b² = a²+c²−ac, so two options were correct)"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** In $\triangle ABC$, $\angle B=60^\circ$. Then:

- A) $(a-b)^{2}+ab=c^{2}$
- B) $(b-c)^{2}+bc=a^{2}$
- C) $(c-a)^{2}+ca=b^{2}$
- D) $a^{2}+b^{2}+c^{2}=2b^{2}+2ac$

**Answer:** C

**Solution:**
1. Apply the cosine rule at B: $\cos60^\circ=\tfrac12$.
    $$b^{2}=a^{2}+c^{2}-2ac\cos60^\circ=a^{2}+c^{2}-ac$$
2. Expand option C:
    $$(c-a)^{2}+ca=c^{2}-2ac+a^{2}+ac=a^{2}+c^{2}-ac=b^{2}$$
3. Check the others: Options A and B put the angle $60^\circ$ at the wrong vertex. Option D reduces to $b^2=a^2+c^2-2ac$, which would need $\cos B=1$.

**Shortcut:** The angle given must sit on its own: $b^{2}=a^{2}+c^{2}-ac$. Look for the option that is the cosine rule for side $b$. time saved: 30s

**Mistake:** Option A is the cosine rule for side $c$ (angle $C=60^\circ$), and B is for side $a$. Match the side with the angle.

---
id: MATH-TMC3-Q26
section: Maths
topic: "Trigonometry"
subtopic: "Ratios of any angle"
difficulty: easy
idealSeconds: 45
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q26"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** $\operatorname{cosec}390^\circ=$

- A) $4$
- B) $3$
- C) $2$
- D) $6$

**Answer:** C

**Solution:**
1. Remove the full turn: Trigonometric ratios repeat every $360^\circ$.
    $$390^\circ-360^\circ=30^\circ$$
2. Use the ratio at 30 degrees:
    $$\operatorname{cosec}30^\circ=\dfrac{1}{\sin30^\circ}$$
3. Evaluate:
    $$\dfrac{1}{1/2}=2$$

**Shortcut:** Strip full turns of $360^\circ$ first. Then use the standard values. time saved: 20s

**Mistake:** Do not use $\sin30^\circ=\dfrac{\sqrt3}{2}$. That value belongs to $60^\circ$.

---
id: MATH-TMC3-Q27
section: Maths
topic: "Trigonometry"
subtopic: "Ratios of any angle"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Maths Vol. 3, Q27 (options restated: the printed options repeated sqrt 2 twice)"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** $\cot570^\circ=$

- A) $\sqrt3$
- B) $\sqrt2$
- C) $\dfrac{1}{\sqrt3}$
- D) $-\sqrt3$

**Answer:** A

**Solution:**
1. Reduce the angle: $\tan$ and $\cot$ repeat every $180^\circ$, so subtract $180^\circ$ repeatedly.
    $$570^\circ\to390^\circ\to210^\circ\to30^\circ$$
2. Use the periodicity:
    $$\cot570^\circ=\cot210^\circ=\cot(180^\circ+30^\circ)=\cot30^\circ$$
3. Evaluate:
    $$\cot30^\circ=\sqrt3$$

**Shortcut:** For $\tan$ and $\cot$ the period is $180^\circ$. Keep subtracting $180^\circ$: $570\to390\to210\to30$. time saved: 30s

**Mistake:** Option D, $-\sqrt3$, is what you get by treating $210^\circ$ as if $\cot$ were negative there. In the third quadrant $\tan$ and $\cot$ are positive.

---
id: MATH-TMC3-Q28
section: Maths
topic: "Trigonometry"
subtopic: "Ratios of any angle"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q28"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** $\tan480^\circ=$

- A) $\sqrt3$
- B) $-\sqrt3$
- C) $-\sqrt2$
- D) $-1$

**Answer:** B

**Solution:**
1. Reduce the angle:
    $$480^\circ-360^\circ=120^\circ$$
2. Decide the sign: $120^\circ$ is in the second quadrant, where only $\sin$ and $\operatorname{cosec}$ are positive. So $\tan$ is negative.
    $$\tan120^\circ=-\tan(180^\circ-120^\circ)=-\tan60^\circ$$
3. Evaluate:
    $$-\tan60^\circ=-\sqrt3$$

**Shortcut:** ASTC rule: in the second quadrant only $\sin$ is positive. Reference angle $=180^\circ-120^\circ=60^\circ$. time saved: 25s

**Mistake:** Option A has the right size and the wrong sign.

---
id: MATH-TMC3-Q29
section: Maths
topic: "Trigonometry"
subtopic: "Ratios of any angle"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q29"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** $\cos270^\circ=$

- A) $1$
- B) $3$
- C) $0$
- D) $2$

**Answer:** C

**Solution:**
1. Locate the angle on the unit circle: $270^\circ$ points straight down along the negative $y$-axis.
    $$(\cos270^\circ,\ \sin270^\circ)=(0,\,-1)$$
2. Read off the cosine: $\cos$ is the $x$-coordinate.
    $$\cos270^\circ=0$$
3. Sanity check: Cosine can never exceed $1$, so options B and D are impossible.

**Shortcut:** Use the unit circle: cosine is the $x$-coordinate and sine is the $y$-coordinate. At $270^\circ$ the point is $(0,-1)$. time saved: 15s

**Mistake:** Confusing $\cos270^\circ=0$ with $\sin270^\circ=-1$.

---
id: MATH-TMC3-Q30
section: Maths
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: hard
idealSeconds: 120
source: "TMC Shipping IMU-CET Maths Vol. 3, Q30 (the word 'convex' added to the stem; without it n = 16 would be a valid non-convex polygon)"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** The interior angles of a convex polygon are in A.P. The smallest angle is $120^\circ$ and the common difference is $5^\circ$. The number of sides is:

- A) $9$
- B) $16$
- C) $15$
- D) both $9$ and $16$

**Answer:** A

**Solution:**
1. Set up the angle sum: The interior angles add up to $(n-2)\cdot180^\circ$, and they form an A.P. with $a=120$, $d=5$.
    $$(n-2)\cdot180=\dfrac{n}{2}\left[2\cdot120+(n-1)\cdot5\right]$$
2. Solve the quadratic:
    $$360n-720=240n+5n^{2}-5n\ \Rightarrow\ n^{2}-25n+144=0\ \Rightarrow\ (n-9)(n-16)=0$$
3. Reject the impossible root: In a convex polygon every angle is less than $180^\circ$. For $n=16$ the largest angle is $120+15\cdot5=195^\circ$, which is not allowed.
    $$n=9:\ \text{largest angle}=120+8\cdot5=160^\circ\ \checkmark$$
4. Answer:
    $$n=9$$

**Shortcut:** Option D (both) is the trap. In polygon-with-A.P. problems always check that the largest angle is below $180^\circ$. time saved: 60s

**Mistake:** Stopping at $n^{2}-25n+144=0$ and choosing 'both $9$ and $16$' ignores the convexity condition.
