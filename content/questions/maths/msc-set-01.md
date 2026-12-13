---
id: MSC-Q17
section: "Maths"
topic: "Probability"
subtopic: "Total probability"
difficulty: medium
idealSeconds: 75
source: "MSC 50-question mock (imumate.in), Q17 (stem clarified: 'a purse is chosen at random')"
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
**Q.** Purse I contains $2$ silver and $4$ gold coins. Purse II contains $4$ silver and $3$ gold coins. One purse is chosen at random and a coin is drawn from it. The probability that the coin is silver is:

- A) $\dfrac{19}{32}$
- B) $\dfrac{13}{19}$
- C) $\dfrac{19}{13}$
- D) $\dfrac{19}{42}$

**Answer:** D

**Solution:**
1. Set up the cases: Each purse is chosen with probability $\frac12$.
    $$P(\text{I})=P(\text{II})=\dfrac{1}{2}$$
2. Find the probability inside each purse:
    $$P(S\mid\text{I})=\dfrac{2}{6},\qquad P(S\mid\text{II})=\dfrac{4}{7}$$
3. Apply total probability:
    $$P(S)=\dfrac{1}{2}\cdot\dfrac{2}{6}+\dfrac{1}{2}\cdot\dfrac{4}{7}=\dfrac{1}{6}+\dfrac{2}{7}=\dfrac{7+12}{42}=\dfrac{19}{42}$$

**Shortcut:** A probability cannot exceed $1$, so option C ($\frac{19}{13}$) is impossible at once. The denominator $42=\mathrm{lcm}(6,7)$ points to D. time saved: 30s

**Mistake:** Adding the coins together ($\frac{6}{13}$) ignores that each purse is chosen with equal probability.

---
id: MSC-Q18
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: hard
idealSeconds: 90
source: "MSC 50-question mock (imumate.in), Q18 (options restated: none of the printed options 8, 4, 6, -7 is correct; the answer is k = -2)"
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
**Q.** The points $(5,2,4)$, $(6,-1,2)$ and $(8,-7,k)$ are collinear if $k=$

- A) $8$
- B) $4$
- C) $-2$
- D) $-7$

**Answer:** C

**Solution:**
1. Find the direction ratios: Let $A=(5,2,4)$, $B=(6,-1,2)$, $C=(8,-7,k)$.
    $$\overrightarrow{AB}=(1,-3,-2),\qquad \overrightarrow{BC}=(2,-6,k-2)$$
2. Use proportionality: The points are collinear when $\overrightarrow{BC}$ is a multiple of $\overrightarrow{AB}$. The first components give the multiplier $2$.
    $$(2,-6,k-2)=2\,(1,-3,-2)\ \Rightarrow\ k-2=-4$$
3. Solve and check: Check with $\overrightarrow{AC}=(3,-9,k-4)=3\,\overrightarrow{AB}$, which gives $k-4=-6$, the same result.
    $$k=-2$$

**Shortcut:** Compare the first two components to find the multiplier ($1\to2$ means $\times2$), then apply it to the third. time saved: 45s

**Mistake:** Forgetting that the third coordinate of $B$ is $2$, so $\overrightarrow{BC}$ has $k-2$, not $k$.

---
id: MSC-Q19
section: "Maths"
topic: "Probability"
subtopic: "Independent events"
difficulty: medium
idealSeconds: 45
source: "MSC 50-question mock (imumate.in), Q19 (stem states the independence the solution requires)"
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
**Q.** Two components A and B fail independently, with probabilities $0.2$ and $0.3$. The probability that either A or B fails is:

- A) $0.66$
- B) $0.44$
- C) $0.55$
- D) none of these

**Answer:** B

**Solution:**
1. Use the addition rule:
    $$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$
2. Use independence: For independent events the intersection is the product.
    $$P(A\cap B)=0.2\times0.3=0.06$$
3. Compute:
    $$P(A\cup B)=0.2+0.3-0.06=0.44$$

**Shortcut:** Either-or with independence: $1-(1-p)(1-q)=1-0.8\times0.7=0.44$. time saved: 20s

**Mistake:** Adding the probabilities ($0.5$) counts the case where both fail twice.

---
id: MSC-Q21
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: easy
idealSeconds: 20
source: "MSC 50-question mock (imumate.in), Q21"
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
**Q.** The straight line $y=5x-2$ has gradient:

- A) $x+y$
- B) $xy$
- C) $2$
- D) $5$

**Answer:** D

**Solution:**
1. Compare with the standard form:
    $$y=mx+c$$
2. Read the coefficients: The gradient is $m$ and the $y$-intercept is $c$.
    $$m=5,\qquad c=-2$$

**Shortcut:** The coefficient of $x$ is the gradient. The constant is the intercept. time saved: 5s

**Mistake:** Picking $2$, which is the magnitude of the intercept.

---
id: MSC-Q22
section: "Maths"
topic: "Calculus"
subtopic: "Double integrals"
difficulty: hard
idealSeconds: 120
source: "MSC 50-question mock (imumate.in), Q22"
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
**Q.** Evaluate $\displaystyle\int_{0}^{\pi}\int_{0}^{\cos u} r\sin u\,dr\,du$.

- A) $1$
- B) $\dfrac{1}{2}$
- C) $0$
- D) $\dfrac{1}{3}$

**Answer:** D

**Solution:**
1. Integrate with respect to r:
    $$\int_{0}^{\cos u} r\,dr=\dfrac{\cos^{2}u}{2}$$
2. Substitute for the outer integral: Put $t=\cos u$, so $dt=-\sin u\,du$. The limits $u:0\to\pi$ become $t:1\to-1$.
    $$\int_{0}^{\pi}\dfrac{\cos^{2}u}{2}\sin u\,du=\dfrac{1}{2}\int_{-1}^{1}t^{2}\,dt$$
3. Evaluate:
    $$\dfrac{1}{2}\left[\dfrac{t^{3}}{3}\right]_{-1}^{1}=\dfrac{1}{2}\cdot\dfrac{2}{3}=\dfrac{1}{3}$$

**Shortcut:** Whenever $\sin u\,du$ appears with powers of $\cos u$, substitute $t=\cos u$. The integrand $t^2$ is non-negative, so the answer cannot be $0$. time saved: 60s

**Mistake:** Forgetting the minus sign from $dt=-\sin u\,du$ and the swapped limits. Those two cancel, giving a positive result.

---
id: MSC-Q23
section: "Maths"
topic: "Calculus"
subtopic: "Parametric differentiation"
difficulty: hard
idealSeconds: 120
source: "MSC 50-question mock (imumate.in), Q23"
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
**Q.** If $x=2\ln\cot t$ and $y=\tan t+\cot t$, then $\dfrac{dy}{dx}=$

- A) $\cot 2t$
- B) $\tan 2t$
- C) $\cos 2t$
- D) $\sec 2t$

**Answer:** A

**Solution:**
1. Differentiate x:
    $$\dfrac{dx}{dt}=2\cdot\dfrac{-\operatorname{cosec}^{2}t}{\cot t}=-\dfrac{2}{\sin t\cos t}$$
2. Differentiate y:
    $$\dfrac{dy}{dt}=\sec^{2}t-\operatorname{cosec}^{2}t=\dfrac{\sin^{2}t-\cos^{2}t}{\sin^{2}t\cos^{2}t}=-\dfrac{\cos 2t}{\sin^{2}t\cos^{2}t}$$
3. Divide: Use $\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}$ and $2\sin t\cos t=\sin2t$.
    $$\dfrac{dy}{dx}=\dfrac{\cos 2t}{2\sin t\cos t}=\dfrac{\cos 2t}{\sin 2t}=\cot 2t$$

**Shortcut:** For parametric curves always use $\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}$. Never try to eliminate $t$ first. time saved: 60s

**Mistake:** Writing $\dfrac{d}{dt}\ln\cot t$ without the chain-rule factor $-\operatorname{cosec}^{2}t$.

---
id: MSC-Q24
section: "Maths"
topic: "Calculus"
subtopic: "Differentiation"
difficulty: medium
idealSeconds: 60
source: "MSC 50-question mock (imumate.in), Q24 (option D restated: the source printed option C twice)"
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
**Q.** $\dfrac{d}{dx}\sqrt{2-3x^{2}}=$

- A) $\dfrac{-2x^{2}}{\sqrt{2-3x^{2}}}$
- B) $\dfrac{-3x}{\sqrt{2-3x^{2}}}$
- C) $\dfrac{-3x^{2}}{\sqrt{2-3x^{2}}}$
- D) $\dfrac{3x}{\sqrt{2-3x^{2}}}$

**Answer:** B

**Solution:**
1. Use the chain rule: With $u=2-3x^{2}$, $\dfrac{d\sqrt u}{dx}=\dfrac{u'}{2\sqrt u}$.
    $$u'=-6x$$
2. Substitute:
    $$\dfrac{d}{dx}\sqrt{2-3x^{2}}=\dfrac{-6x}{2\sqrt{2-3x^{2}}}$$
3. Simplify:
    $$=\dfrac{-3x}{\sqrt{2-3x^{2}}}$$

**Shortcut:** The derivative of $\sqrt u$ keeps the root in the denominator. The numerator is $u'$ halved, and $u'=-6x$ is linear in $x$, so options with $x^2$ on top are wrong. time saved: 30s

**Mistake:** Option D has the wrong sign. The derivative of $2-3x^2$ is negative.

---
id: MSC-Q26
section: "Maths"
topic: "Calculus"
subtopic: "Monotonicity"
difficulty: easy
idealSeconds: 45
source: "MSC 50-question mock (imumate.in), Q26"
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
**Q.** If $f'(x)=3-4x$, for what values of $x$ is $f$ strictly increasing?

- A) $x<\dfrac{3}{4}$
- B) $x>\dfrac{3}{4}$
- C) $x<\dfrac{4}{3}$
- D) $x>\dfrac{4}{3}$

**Answer:** A

**Solution:**
1. Set up the condition: A function is strictly increasing where $f'(x)>0$.
    $$3-4x>0$$
2. Solve: Dividing by the negative number $-4$ reverses the inequality.
    $$-4x>-3\ \Rightarrow\ x<\dfrac{3}{4}$$
3. State the answer:
    $$x<\dfrac{3}{4}$$

**Shortcut:** A negative coefficient of $x$ flips the inequality. $\frac34$ versus $\frac43$ is the reciprocal trap. time saved: 15s

**Mistake:** Forgetting to flip the inequality gives $x>\frac34$, which is option B.

---
id: MSC-Q27
section: "Maths"
topic: "Calculus"
subtopic: "Differentiation"
difficulty: hard
idealSeconds: 90
source: "MSC 50-question mock (imumate.in), Q27"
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
**Q.** Differentiate $y=\log_{10}(x^{2}+1)^{2}$ with respect to $x$.

- A) $4x(x^{2}+1)$
- B) $\dfrac{4x\log_{10}e}{x^{2}+1}$
- C) $\log_{e}(x)\,(x^{2}+1)$
- D) $2x(x^{2}+1)$

**Answer:** B

**Solution:**
1. Bring the power down:
    $$y=2\log_{10}(x^{2}+1)$$
2. Convert the base: Use $\log_{10}u=\log_{10}e\cdot\ln u$.
    $$y=2\log_{10}e\cdot\ln(x^{2}+1)$$
3. Differentiate:
    $$\dfrac{dy}{dx}=2\log_{10}e\cdot\dfrac{2x}{x^{2}+1}=\dfrac{4x\log_{10}e}{x^{2}+1}$$

**Shortcut:** Bring the power $2$ down first. Any answer that has no $\log_{10}e$ factor has used the wrong base. time saved: 40s

**Mistake:** Treating it as a natural logarithm and answering $\dfrac{4x}{x^{2}+1}$ (the $\log_{10}e\approx0.4343$ factor is missing).

---
id: MSC-Q34
section: "Maths"
topic: "Probability"
subtopic: "Queuing theory"
difficulty: medium
idealSeconds: 60
source: "MSC 50-question mock (imumate.in), Q34 (stem states the M/M/1 assumptions the solution needs)"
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
**Q.** At a single-cashier counter, customers arrive at $20$ per hour and the cashier serves $24$ per hour (arrivals Poisson, service times exponential, an M/M/1 queue). The probability that the cashier is idle is:

- A) $1$
- B) $\dfrac{1}{6}$
- C) $5$
- D) $41400$

**Answer:** B

**Solution:**
1. Find the utilisation: The fraction of time the cashier is busy is the arrival rate divided by the service rate.
    $$\rho=\dfrac{\lambda}{\mu}=\dfrac{20}{24}=\dfrac{5}{6}$$
2. Find the idle probability: The cashier is idle when the system is empty.
    $$P_{0}=1-\rho$$
3. Compute:
    $$P_{0}=1-\dfrac{5}{6}=\dfrac{1}{6}$$

**Shortcut:** Idle fraction is $1-\dfrac{\text{arrival}}{\text{service}}$. A probability must be at most $1$, so options C and D are impossible. time saved: 30s

**Mistake:** Answering $\dfrac56$ (the busy fraction) instead of the idle fraction.

---
id: MSC-Q20
section: "Maths"
topic: "Numerical Methods"
subtopic: "Bisection method"
difficulty: medium
idealSeconds: 60
source: "MSC 50-question mock (imumate.in), Q20. The printed number was corrupted; the options cluster around the cube root of 10, so the item is rebuilt as a bisection on x^3 - 10 over [2, 3]."
sourceUrl: https://imumate.in/50-question-mediterranean-shipping-companymsc-mocktest/
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: medium
---
**Q.** Use the bisection method on $f(x)=x^{3}-10$ with the starting interval $[2,3]$. The approximation to $\sqrt[3]{10}$ after two iterations (the second midpoint) is:

- A) $1.08$
- B) $2.15$
- C) $2.35$
- D) $2.25$

**Answer:** D

**Solution:**
1. Signs at the ends:
    $$f(2)=-2<0,\qquad f(3)=17>0$$
2. First midpoint $2.5$; $f(2.5)=5.625>0$, so the root is in $[2,2.5]$:
    $$m_{1}=\dfrac{2+3}{2}=2.5$$
3. Second midpoint:
    $$m_{2}=\dfrac{2+2.5}{2}=2.25\quad(f(2.25)=1.39>0)$$

**Shortcut:** Midpoint, test the sign, keep the half with the sign change. $2.15$ is the true root, not the second midpoint. time saved: 30s

**Mistake:** Answering the true value $2.15$ instead of the iteration.

