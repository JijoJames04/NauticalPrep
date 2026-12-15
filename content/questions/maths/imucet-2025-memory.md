---
id: IMU25-M01
section: "Maths"
topic: "Calculus"
subtopic: "Continuity and differentiability"
difficulty: medium
idealSeconds: 50
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M01."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** The function $f(x)=x\,|x|$ at $x=0$ is:

- A) continuous and differentiable
- B) continuous but not differentiable
- C) discontinuous
- D) differentiable but not continuous

**Answer:** A

**Solution:**
1. Write the function piecewise:
    $$f(x)=\begin{cases}x^{2},&x\ge0\\-x^{2},&x<0\end{cases}$$
2. Both one-sided derivatives at $0$:
    $$f'(0^{+})=\lim_{h\to0^{+}}\dfrac{h^{2}}{h}=0,\qquad f'(0^{-})=\lim_{h\to0^{-}}\dfrac{-h^{2}}{h}=0$$
3. They are equal, so $f$ is differentiable at $0$, and differentiable implies continuous.

**Shortcut:** $|x|$ has a corner at $0$; multiplying by $x$ flattens it. time saved: 25s

**Mistake:** Remembering that $|x|$ is not differentiable and applying it to $x|x|$.


---
id: IMU25-M02
section: "Maths"
topic: "Probability"
subtopic: "Conditional probability"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M02."
sourceUrl: https://www.scribd.com/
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
**Q.** $P(A)=0.6$, $P(B)=0.2$ and $P(A\mid B)=0.5$. Then $P(A'\mid B')$ is:

- A) $\dfrac{1}{10}$
- B) $\dfrac{3}{10}$
- C) $\dfrac{6}{7}$
- D) $\dfrac{3}{8}$

**Answer:** D

**Solution:**
1. Intersection from the conditional probability:
    $$P(A\cap B)=P(A\mid B)\,P(B)=0.5\times0.2=0.1$$
2. Union, then complement of the union:
    $$P(A\cup B)=0.6+0.2-0.1=0.7,\qquad P(A'\cap B')=0.3$$
3. Divide by $P(B')=0.8$:
    $$P(A'\mid B')=\dfrac{0.3}{0.8}=\dfrac38$$

**Shortcut:** $A'\cap B'$ is the complement of $A\cup B$. time saved: 30s

**Mistake:** Using $P(B)$ instead of $P(B')$ in the denominator.


---
id: IMU25-M03
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M03."
sourceUrl: https://www.scribd.com/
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
**Q.** If both $AB$ and $BA$ are defined, then:

- A) $AB=BA$ always
- B) $A$ and $B$ must both be non-singular
- C) $AB$ and $BA$ need not be equal
- D) $A$ and $B$ must both be singular

**Answer:** C

**Solution:**
1. If $A$ is $m\times n$ and $B$ is $n\times m$, then $AB$ is $m\times m$ and $BA$ is $n\times n$.
2. For $m\ne n$ these are of different orders and cannot be equal.
3. Even for square matrices, matrix multiplication is not commutative in general.

**Shortcut:** Both products existing says nothing about equality. time saved: 15s

**Mistake:** Assuming commutativity.


---
id: IMU25-M04
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M04."
sourceUrl: https://www.scribd.com/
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
**Q.** If $A=\text{diag}(3,3,3)$, then $A^{4}$ equals:

- A) $81A$
- B) $27A$
- C) $12A$
- D) $4A$

**Answer:** B

**Solution:**
1. A scalar matrix:
    $$A=3I$$
2. Power it:
    $$A^{4}=3^{4}I=81I$$
3. Express with $A$:
    $$81I=27\,(3I)=27A$$

**Shortcut:** $A=kI$ gives $A^n=k^nI=k^{n-1}A$. time saved: 15s

**Mistake:** Writing $81A$ (that is $A^{5}$-like) instead of $27A$.


---
id: IMU25-M05
section: "Maths"
topic: "Differential Equations"
subtopic: "Order and degree"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M05."
sourceUrl: https://www.scribd.com/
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
**Q.** The differential equation of the family $y=Ax+A^{3}$ ($A$ arbitrary) has:

- A) order $1$, degree $3$
- B) order $1$, degree $2$
- C) order $2$, degree $3$
- D) order $2$, degree $4$

**Answer:** A

**Solution:**
1. Differentiate once to get $A$:
    $$\dfrac{dy}{dx}=A$$
2. Eliminate $A$:
    $$y=x\dfrac{dy}{dx}+\left(\dfrac{dy}{dx}\right)^{3}$$
3. The highest derivative is the first, so the order is $1$. Its power is $3$, so the degree is $3$.

**Shortcut:** One arbitrary constant gives order 1. time saved: 20s

**Mistake:** Counting the exponent of $A$ as the order.


---
id: IMU25-M06
section: "Maths"
topic: "Calculus"
subtopic: "Monotonicity"
difficulty: medium
idealSeconds: 40
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M06."
sourceUrl: https://www.scribd.com/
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
**Q.** The function $f(x)=\tan x-x$ is:

- A) decreasing on every interval where it is defined
- B) constant
- C) increasing on some intervals and decreasing on others
- D) increasing on every interval where it is defined

**Answer:** D

**Solution:**
1. Differentiate:
    $$f'(x)=\sec^{2}x-1=\tan^{2}x$$
2. Since $\tan^{2}x\ge0$, $f'(x)\ge0$ wherever $f$ is defined.
3. It is zero only at isolated points, so $f$ is increasing on every interval of its domain.

**Shortcut:** $\sec^{2}x-1=\tan^{2}x$ is never negative. time saved: 20s

**Mistake:** Concluding it is increasing on all of $\mathbb{R}$, ignoring the breaks at odd multiples of $\pi/2$.


---
id: IMU25-M07
section: "Maths"
topic: "Calculus"
subtopic: "Definite integrals"
difficulty: hard
idealSeconds: 75
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M07."
sourceUrl: https://www.scribd.com/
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
**Q.** $\displaystyle\int_{0}^{1.5}[x^{2}]\,dx$, where $[\cdot]$ is the greatest integer function, equals:

- A) $2\sqrt2$
- B) $\sqrt2-1$
- C) $2-\sqrt2$
- D) $2(1.5-\sqrt2)$

**Answer:** C

**Solution:**
1. Find where $x^{2}$ crosses integers in $[0,1.5]$:
    $$x^{2}=1\Rightarrow x=1,\qquad x^{2}=2\Rightarrow x=\sqrt2$$
2. Value of $[x^{2}]$ on each piece:
    $$0\ \text{on}\ [0,1),\quad 1\ \text{on}\ [1,\sqrt2),\quad 2\ \text{on}\ [\sqrt2,1.5]$$
3. Add the rectangles:
    $$0+(\sqrt2-1)+2(1.5-\sqrt2)=\sqrt2-1+3-2\sqrt2=2-\sqrt2$$

**Shortcut:** Break at $1$ and $\sqrt2$; $1.5^{2}=2.25<3$ so $[x^2]$ stops at $2$. time saved: 40s

**Mistake:** Forgetting the last piece $[\sqrt2,1.5]$.


---
id: IMU25-M09
section: "Maths"
topic: "Calculus"
subtopic: "Rate of change"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M09."
sourceUrl: https://www.scribd.com/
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
**Q.** A cylinder has $\dfrac{dr}{dt}=3\,\text{cm/s}$ and $\dfrac{dh}{dt}=-4\,\text{cm/s}$. Then $\dfrac{dV}{dt}$ at $r=4\,\text{cm}$, $h=6\,\text{cm}$ is:

- A) $64\pi\,\text{cm}^3/\text{s}$
- B) $80\pi\,\text{cm}^3/\text{s}$
- C) $144\pi\,\text{cm}^3/\text{s}$
- D) $16\pi\,\text{cm}^3/\text{s}$

**Answer:** B

**Solution:**
1. Volume and its derivative by the product rule:
    $$V=\pi r^{2}h\;\Rightarrow\;\dfrac{dV}{dt}=\pi\left(2rh\,\dfrac{dr}{dt}+r^{2}\dfrac{dh}{dt}\right)$$
2. Substitute:
    $$\pi\big(2\cdot4\cdot6\cdot3+16\cdot(-4)\big)=\pi(144-64)$$
3. Result:
    $$\dfrac{dV}{dt}=80\pi\,\text{cm}^{3}/\text{s}$$

**Shortcut:** Keep the minus sign on $\dfrac{dh}{dt}$. time saved: 30s

**Mistake:** Dropping the minus sign and getting $208\pi$.


---
id: IMU25-M10
section: "Maths"
topic: "Calculus"
subtopic: "Differentiation"
difficulty: hard
idealSeconds: 70
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M10."
sourceUrl: https://www.scribd.com/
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
**Q.** $\dfrac{d}{dx}\Big[\log\big(\log(\log x^{2})\big)\Big]$ equals:

- A) $\dfrac{2}{x\,\log(x^{2})\,\log(\log x^{2})}$
- B) $\dfrac{1}{x\,\log(x^{2})\,\log(\log x^{2})}$
- C) $\dfrac{2}{x\,\log(\log x^{2})}$
- D) $\dfrac{2x}{\log(x^{2})\,\log(\log x^{2})}$

**Answer:** A

**Solution:**
1. Outer log, with inner function $u=\log(\log x^{2})$:
    $$\dfrac{d}{dx}\log u=\dfrac{1}{\log(\log x^{2})}\cdot\dfrac{d}{dx}\log(\log x^{2})$$
2. Middle log:
    $$\dfrac{d}{dx}\log(\log x^{2})=\dfrac{1}{\log x^{2}}\cdot\dfrac{d}{dx}\log x^{2}$$
3. Innermost:
    $$\dfrac{d}{dx}\log x^{2}=\dfrac{2x}{x^{2}}=\dfrac{2}{x}\;\Rightarrow\;\dfrac{2}{x\,\log(x^{2})\,\log(\log x^{2})}$$

**Shortcut:** Each nested log adds one factor in the denominator. time saved: 35s

**Mistake:** Forgetting the factor $2$ from $x^{2}$.


---
id: IMU25-M11
section: "Maths"
topic: "Calculus"
subtopic: "Tangents and normals"
difficulty: medium
idealSeconds: 55
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M11."
sourceUrl: https://www.scribd.com/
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
**Q.** The equation of the normal to $2y+x^{2}=3$ at $(1,1)$ is:

- A) $x-y=1$
- B) $x+y=0$
- C) $x+y-1=0$
- D) $x-y=0$

**Answer:** D

**Solution:**
1. Differentiate implicitly:
    $$2y'+2x=0\;\Rightarrow\;y'=-x$$
2. Tangent slope at $(1,1)$ is $-1$, so the normal slope is $+1$:
    $$m_n=\dfrac{-1}{-1}=1$$
3. Normal through $(1,1)$:
    $$y-1=1\,(x-1)\;\Rightarrow\;x-y=0$$

**Shortcut:** Normal slope is the negative reciprocal of the tangent slope. time saved: 25s

**Mistake:** Writing the tangent instead of the normal.


---
id: IMU25-M12
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M12."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** How many $4$-digit numbers greater than $5000$ can be formed from the digits $3,4,5,6,7$ if digits may be repeated?

- A) $72$
- B) $70$
- C) $375$
- D) $27$

**Answer:** C

**Solution:**
1. A number above $5000$ must start with $5$, $6$ or $7$: $3$ choices. Even $5333>5000$.
2. Each of the other three places can be any of the $5$ digits:
    $$5\times5\times5=125$$
3. Total:
    $$3\times125=375$$

**Shortcut:** First digit restricted, the rest free: $3\times5^{3}$. time saved: 30s

**Mistake:** Assuming no repetition, which gives $72$.


---
id: IMU25-M13
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: easy
idealSeconds: 25
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M13."
sourceUrl: https://www.scribd.com/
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
**Q.** The distance of the point $(a,b,c)$ from the $y$-axis is:

- A) $b$
- B) $\sqrt{a^{2}+c^{2}}$
- C) $|b|+|c|$
- D) $|b|$

**Answer:** B

**Solution:**
1. The foot of the perpendicular from $(a,b,c)$ on the $y$-axis is $(0,b,0)$.
2. Distance between the two points:
    $$d=\sqrt{(a-0)^{2}+(b-b)^{2}+(c-0)^{2}}$$
3. Simplify:
    $$d=\sqrt{a^{2}+c^{2}}$$

**Shortcut:** Distance from an axis uses the other two coordinates. time saved: 12s

**Mistake:** Choosing $|b|$, the distance from the $xz$-plane.


---
id: IMU25-M14
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: medium
idealSeconds: 50
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M14."
sourceUrl: https://www.scribd.com/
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
**Q.** A line makes angles $\dfrac\pi3$ with the $x$-axis and $\dfrac\pi4$ with the $y$-axis. The acute angle it makes with the $z$-axis is:

- A) $\dfrac\pi3$
- B) $\dfrac\pi6$
- C) $\dfrac\pi4$
- D) $\dfrac{5\pi}{12}$

**Answer:** A

**Solution:**
1. Direction cosines satisfy:
    $$\cos^{2}\alpha+\cos^{2}\beta+\cos^{2}\gamma=1$$
2. Substitute:
    $$\cos^{2}\gamma=1-\cos^{2}\dfrac\pi3-\cos^{2}\dfrac\pi4=1-\dfrac14-\dfrac12=\dfrac14$$
3. Acute angle:
    $$\cos\gamma=\dfrac12\;\Rightarrow\;\gamma=\dfrac\pi3$$

**Shortcut:** Squares of direction cosines sum to $1$. time saved: 25s

**Mistake:** Adding the angles instead of the cosines.


---
id: IMU25-M15
section: "Maths"
topic: "Trigonometry"
subtopic: "Inverse trigonometric functions"
difficulty: hard
idealSeconds: 60
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M15."
sourceUrl: https://www.scribd.com/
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
**Q.** The relation $\tan^{-1}3+\tan^{-1}\alpha=\tan^{-1}\dfrac{3+\alpha}{1-3\alpha}$ holds for:

- A) $-\dfrac13<\alpha<\dfrac13$
- B) all real $\alpha$
- C) $\alpha>\dfrac13$
- D) $\alpha<\dfrac13$

**Answer:** D

**Solution:**
1. The addition formula for inverse tangents:
    $$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\dfrac{x+y}{1-xy}\quad\text{when}\ xy<1$$
2. Here $x=3$ and $y=\alpha$:
    $$3\alpha<1$$
3. So:
    $$\alpha<\dfrac13$$

**Shortcut:** The formula without a $\pm\pi$ correction needs $xy<1$. time saved: 30s

**Mistake:** Using $|\alpha|<1/3$, which wrongly excludes negative values.


---
id: IMU25-M17
section: "Maths"
topic: "Probability"
subtopic: "Independent events"
difficulty: easy
idealSeconds: 45
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M17."
sourceUrl: https://www.scribd.com/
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
**Q.** Three students try a problem independently with success probabilities $\dfrac12$, $\dfrac13$ and $\dfrac14$. The probability that the problem is solved is:

- A) $\dfrac12$
- B) $\dfrac23$
- C) $\dfrac34$
- D) $\dfrac14$

**Answer:** C

**Solution:**
1. The problem is solved unless all three fail.
2. Failure probabilities:
    $$\dfrac12,\ \dfrac23,\ \dfrac34$$
3. Complement:
    $$P=1-\dfrac12\cdot\dfrac23\cdot\dfrac34=1-\dfrac14=\dfrac34$$

**Shortcut:** At least one succeeds: one minus all fail. time saved: 25s

**Mistake:** Adding the three probabilities.


---
id: IMU25-M18
section: "Maths"
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: hard
idealSeconds: 90
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M18."
sourceUrl: https://www.scribd.com/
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
**Q.** $\displaystyle\int e^{x}\,\dfrac{1-\sin x}{1-\cos x}\,dx$ equals:

- A) $e^{x}\cot\dfrac x2+C$
- B) $-e^{x}\cot\dfrac x2+C$
- C) $e^{x}\tan\dfrac x2+C$
- D) $-e^{x}\tan\dfrac x2+C$

**Answer:** B

**Solution:**
1. Use half-angle forms $1-\cos x=2\sin^{2}\tfrac x2$ and $\sin x=2\sin\tfrac x2\cos\tfrac x2$:
    $$\dfrac{1-\sin x}{1-\cos x}=\dfrac12\operatorname{cosec}^{2}\dfrac x2-\cot\dfrac x2$$
2. Take $f(x)=-\cot\tfrac x2$, then:
    $$f'(x)=\dfrac12\operatorname{cosec}^{2}\dfrac x2,\qquad \text{integrand}=e^{x}\,[f+f']$$
3. Use $\int e^{x}[f+f']\,dx=e^{x}f$:
    $$-e^{x}\cot\dfrac x2+C$$

**Shortcut:** Look for $f+f'$ in the bracket, then the answer is $e^{x}f$. time saved: 50s

**Mistake:** Using the textbook $(1+\sin x)/(1+\cos x)$ version, which gives $e^x\tan(x/2)$.


---
id: IMU25-M20
section: "Maths"
topic: "Calculus"
subtopic: "Differentiation"
difficulty: medium
idealSeconds: 50
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M20."
sourceUrl: https://www.scribd.com/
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
**Q.** If $y=f(x^{2})$ and $f'(x)=e^{\sqrt x}$, then for $x>0$, $\dfrac{dy}{dx}$ is:

- A) $2x\,e^{x}$
- B) $4\,e^{\sqrt x}$
- C) $4x\,e^{x}$
- D) $2\,e^{2\sqrt x}$

**Answer:** A

**Solution:**
1. Chain rule:
    $$\dfrac{dy}{dx}=f'(x^{2})\cdot2x$$
2. Evaluate $f'$ at $x^{2}$ (with $x>0$, $\sqrt{x^{2}}=x$):
    $$f'(x^{2})=e^{\sqrt{x^{2}}}=e^{x}$$
3. Result:
    $$\dfrac{dy}{dx}=2x\,e^{x}$$

**Shortcut:** Replace $x$ by $x^{2}$ inside $f'$ first. time saved: 25s

**Mistake:** Differentiating $f'$ again.


---
id: IMU25-M21
section: "Maths"
topic: "Calculus"
subtopic: "Area under curves"
difficulty: medium
idealSeconds: 70
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M21."
sourceUrl: https://www.scribd.com/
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
**Q.** The area bounded by the $y$-axis, $y=\sin x$ and $y=\cos x$ for $0\le x\le\dfrac\pi2$ is:

- A) $\sqrt2$
- B) $\sqrt2+1$
- C) $2(\sqrt2-1)$
- D) $\sqrt2-1$

**Answer:** D

**Solution:**
1. The curves meet where $\sin x=\cos x$:
    $$x=\dfrac\pi4$$
2. Between $0$ and $\pi/4$, $\cos x$ is above $\sin x$:
    $$A=\int_{0}^{\pi/4}(\cos x-\sin x)\,dx$$
3. Integrate:
    $$A=\big[\sin x+\cos x\big]_{0}^{\pi/4}=\sqrt2-1$$

**Shortcut:** Intersection at $\pi/4$, upper curve first. time saved: 30s

**Mistake:** Integrating up to $\pi/2$, where the curves swap.


---
id: IMU25-M22
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M22."
sourceUrl: https://www.scribd.com/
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
**Q.** In how many ways can $8$ exam papers be arranged so that the best and the worst are never together?

- A) $8!$
- B) $8!-7!$
- C) $8!-2\cdot7!$
- D) $2\cdot7!$

**Answer:** C

**Solution:**
1. Total arrangements:
    $$8!$$
2. Arrangements with the two together: treat them as one block, $7!$ ways, times $2$ internal orders:
    $$2\cdot7!$$
3. Subtract:
    $$8!-2\cdot7!$$

**Shortcut:** Never together equals total minus together. time saved: 30s

**Mistake:** Forgetting the factor $2$ for the order inside the block.


---
id: IMU25-M23
section: "Maths"
topic: "Matrices"
subtopic: "Determinants"
difficulty: medium
idealSeconds: 50
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M23."
sourceUrl: https://www.scribd.com/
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
**Q.** $A$ is a $3\times3$ matrix with $A\,(\operatorname{adj}A)=10I$. Then $|\operatorname{adj}A|$ equals:

- A) $10$
- B) $100$
- C) $1$
- D) $1000$

**Answer:** B

**Solution:**
1. Compare with $A\,(\operatorname{adj}A)=|A|\,I$:
    $$|A|=10$$
2. Formula for an $n\times n$ matrix:
    $$|\operatorname{adj}A|=|A|^{\,n-1}$$
3. With $n=3$:
    $$|\operatorname{adj}A|=10^{2}=100$$

**Shortcut:** $|\operatorname{adj}A|=|A|^{n-1}$. time saved: 25s

**Mistake:** Answering $|A|^{3}=1000$.


---
id: IMU25-M24
section: "Maths"
topic: "Differential Equations"
subtopic: "Linear equations"
difficulty: hard
idealSeconds: 90
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M24."
sourceUrl: https://www.scribd.com/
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
**Q.** The solution of $(1-x^{2})\dfrac{dy}{dx}-xy=1$ is:

- A) $y\sqrt{1-x^{2}}=\sin^{-1}x+C$
- B) $x\sin^{-1}x=\sqrt{1-y^{2}}+C$
- C) $x\sqrt{1-y^{2}}=\sin^{-1}y+C$
- D) $y\sqrt{1-x^{2}}=\cos^{-1}x+C$

**Answer:** A

**Solution:**
1. Standard linear form:
    $$\dfrac{dy}{dx}-\dfrac{x}{1-x^{2}}\,y=\dfrac{1}{1-x^{2}}$$
2. Integrating factor:
    $$\text{IF}=e^{-\int\frac{x}{1-x^{2}}dx}=e^{\frac12\ln(1-x^{2})}=\sqrt{1-x^{2}}$$
3. Multiply and integrate:
    $$y\sqrt{1-x^{2}}=\int\dfrac{dx}{\sqrt{1-x^{2}}}=\sin^{-1}x+C$$

**Shortcut:** The $y$ term on the left becomes $\dfrac{d}{dx}\big(y\,\text{IF}\big)$. time saved: 50s

**Mistake:** Using $e^{+\int}$ in the integrating factor.


---
id: IMU25-M25
section: "Maths"
topic: "Calculus"
subtopic: "Area under curves"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M25."
sourceUrl: https://www.scribd.com/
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
**Q.** The area bounded by the $x$-axis and $y=\sqrt{16-x^{2}}$ is:

- A) $16\pi$
- B) $20\pi$
- C) $256\pi$
- D) $8\pi$

**Answer:** D

**Solution:**
1. Square: $y^{2}=16-x^{2}$ with $y\ge0$:
    $$x^{2}+y^{2}=16,\ y\ge0$$
2. That is the upper half of a circle of radius $4$.
3. Half the circle's area:
    $$A=\dfrac12\pi(4)^{2}=8\pi$$

**Shortcut:** Spot the semicircle; skip the integral. time saved: 20s

**Mistake:** Giving the full circle area $16\pi$.


---
id: IMU25-M26
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M26."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** Three numbers are chosen at random from $1,2,\dots,20$. The probability that they are consecutive is:

- A) $\dfrac{1}{190}$
- B) $\dfrac{1}{120}$
- C) $\dfrac{3}{190}$
- D) $\dfrac{31}{90}$

**Answer:** C

**Solution:**
1. Total ways to choose three numbers:
    $$\binom{20}{3}=1140$$
2. Consecutive triples $(1,2,3),\dots,(18,19,20)$:
    $$20-2=18$$
3. Probability:
    $$P=\dfrac{18}{1140}=\dfrac{3}{190}$$

**Shortcut:** $n$ numbers give $n-2$ consecutive triples. time saved: 30s

**Mistake:** Cancelling $18/1140$ to $1/190$ by mistake.


---
id: IMU25-M27
section: "Maths"
topic: "Relations and Functions"
subtopic: "Relations"
difficulty: easy
idealSeconds: 40
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M27."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** The relation $R=\{(1,1),(2,2),(3,3)\}$ on $A=\{1,2,3\}$ is:

- A) reflexive but not symmetric
- B) an equivalence relation
- C) symmetric but not transitive
- D) transitive but not reflexive

**Answer:** B

**Solution:**
1. Reflexive: every element is related to itself.
2. Symmetric and transitive: there are no pairs of distinct elements to violate either condition.
3. Reflexive, symmetric and transitive together make an equivalence relation (the identity relation).

**Shortcut:** Identity relation: always an equivalence. time saved: 20s

**Mistake:** Picking a single property, which is true but incomplete.


---
id: IMU25-M28
section: "Maths"
topic: "Calculus"
subtopic: "Definite integrals"
difficulty: hard
idealSeconds: 90
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M28."
sourceUrl: https://www.scribd.com/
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
**Q.** If $\displaystyle\int_{0}^{1}\dfrac{e^{t}}{1+t}\,dt=K$, then $\displaystyle\int_{0}^{1}\dfrac{e^{t}}{(1+t)^{2}}\,dt$ equals:

- A) $K+1-\dfrac e2$
- B) $K-1-\dfrac e2$
- C) $K-1+\dfrac e2$
- D) $K+1+\dfrac e2$

**Answer:** A

**Solution:**
1. Integrate $K$ by parts with $u=\dfrac{1}{1+t}$ and $dv=e^{t}\,dt$:
    $$K=\left[\dfrac{e^{t}}{1+t}\right]_{0}^{1}+\int_{0}^{1}\dfrac{e^{t}}{(1+t)^{2}}\,dt$$
2. Evaluate the bracket:
    $$\left[\dfrac{e^{t}}{1+t}\right]_{0}^{1}=\dfrac e2-1$$
3. Solve for the required integral $I$:
    $$I=K-\dfrac e2+1=K+1-\dfrac e2$$

**Shortcut:** Integrate the simpler integral by parts to produce the harder one. time saved: 50s

**Mistake:** Mixing signs, giving $K-1+e/2$.


---
id: IMU25-M29
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M29."
sourceUrl: https://www.scribd.com/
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
**Q.** In how many ways can $9$ letters be posted in $4$ letter boxes?

- A) $9^{4}$
- B) $3024$
- C) $126$
- D) $4^{9}$

**Answer:** D

**Solution:**
1. Each letter independently picks one of the $4$ boxes.
2. Multiplication principle over $9$ letters:
    $$4\times4\times\cdots\times4\ (9\ \text{times})$$
3. Result:
    $$4^{9}=262144$$

**Shortcut:** The item that makes the choice is the exponent's base-count: letters choose boxes. time saved: 15s

**Mistake:** Reversing the powers to $9^{4}$.


---
id: IMU25-M30
section: "Maths"
topic: "Calculus"
subtopic: "Maxima and minima"
difficulty: hard
idealSeconds: 80
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M30."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** The points on the parabola $x^{2}=2y$ nearest to $(0,2)$ are:

- A) $(2,\,2)$
- B) $(0,\,0)$
- C) $(\pm\sqrt2,\,1)$
- D) $(2\sqrt2,\,4)$

**Answer:** C

**Solution:**
1. Express the squared distance in $y$ using $x^{2}=2y$:
    $$D^{2}=x^{2}+(y-2)^{2}=2y+(y-2)^{2}=y^{2}-2y+4$$
2. Minimise:
    $$\dfrac{d(D^{2})}{dy}=2y-2=0\;\Rightarrow\;y=1$$
3. Find $x$ and the distance:
    $$x^{2}=2\;\Rightarrow\;x=\pm\sqrt2,\qquad D=\sqrt{1-2+4}=\sqrt3$$

**Shortcut:** Substitute the curve into $D^2$ and minimise in one variable. time saved: 40s

**Mistake:** Picking $(2,2)$, which is nearest to $(0,3)$ instead.


---
id: IMU25-M31
section: "Maths"
topic: "Calculus"
subtopic: "Maxima and minima"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M31."
sourceUrl: https://www.scribd.com/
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
**Q.** The maximum slope of the curve $y=-x^{3}+3x^{2}+12x-5$ is:

- A) $0$
- B) $15$
- C) $9$
- D) $12$

**Answer:** B

**Solution:**
1. Slope function:
    $$m(x)=y'=-3x^{2}+6x+12$$
2. Maximise the slope: set $m'(x)=0$:
    $$m'(x)=-6x+6=0\;\Rightarrow\;x=1$$
3. Evaluate:
    $$m(1)=-3+6+12=15$$

**Shortcut:** Maximum slope means maximise the first derivative. time saved: 30s

**Mistake:** Setting the slope itself to zero.


---
id: IMU25-M32
section: "Maths"
topic: "Relations and Functions"
subtopic: "Domain, range and parity"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M32."
sourceUrl: https://www.scribd.com/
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
**Q.** For $f:[2,\infty)\to\mathbb{R}$, $f(x)=x^{2}-4x+5$, the range is:

- A) $[1,\infty)$
- B) $[4,\infty)$
- C) $(5,\infty)$
- D) $\mathbb{R}$

**Answer:** A

**Solution:**
1. Complete the square:
    $$f(x)=(x-2)^{2}+1$$
2. The vertex $x=2$ lies in the domain, and $f$ increases for $x\ge2$.
3. Minimum value and range:
    $$f(2)=1\;\Rightarrow\;[1,\infty)$$

**Shortcut:** Check whether the vertex lies inside the given domain. time saved: 20s

**Mistake:** Using $f(2)=1$ but forgetting the domain starts at $2$ and answering $\mathbb{R}$.


---
id: IMU25-M08
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: hard
idealSeconds: 80
source: "IMUCET 2025 memory-based Mathematics (File 14, Part B), M8. A sign was lost in the source; the stem now states the direction ratios explicitly."
sourceUrl: https://www.scribd.com/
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
**Q.** The lines $\dfrac{x-1}{3}=\dfrac{y-2}{-2K}=\dfrac{z-3}{2}$ and $\dfrac{x-1}{3K}=\dfrac{y-5}{1}=\dfrac{z-6}{-5}$ are perpendicular. Then $K$ equals:

- A) $-\dfrac{10}{7}$
- B) $\dfrac{10}{7}$
- C) $\dfrac{10}{11}$
- D) $7$

**Answer:** B

**Solution:**
1. Read the direction ratios from the denominators:
    $$(3,\,-2K,\,2)\quad\text{and}\quad(3K,\,1,\,-5)$$
2. Perpendicular lines have zero dot product of direction ratios:
    $$3(3K)+(-2K)(1)+2(-5)=0$$
3. Simplify and solve:
    $$9K-2K-10=0\;\Rightarrow\;7K=10\;\Rightarrow\;K=\dfrac{10}{7}$$

**Shortcut:** If the form is $(6-z)/5$, rewrite it as $(z-6)/(-5)$ before reading the ratio. time saved: 45s

**Mistake:** Reading the direction ratio of $(6-z)/5$ as $+5$.

