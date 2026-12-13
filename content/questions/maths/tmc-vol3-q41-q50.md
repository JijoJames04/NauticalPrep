---
id: MATH-TMC3-Q41
section: Maths
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 45
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q41"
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
**Q.** The probability that a non-leap year has $53$ Sundays is:

- A) $\dfrac{2}{7}$
- B) $\dfrac{5}{7}$
- C) $\dfrac{6}{7}$
- D) $\dfrac{1}{7}$

**Answer:** D

**Solution:**
1. Split the year into weeks:
    $$365=52\times7+1$$
2. Find the condition: The $52$ full weeks give $52$ Sundays. A $53$rd Sunday happens only if the one extra day is a Sunday.
    $$\text{extra day}\in\{\text{Mon, Tue, Wed, Thu, Fri, Sat, Sun}\}$$
3. Compute: Each day of the week is equally likely.
    $$P=\dfrac{1}{7}$$

**Shortcut:** Non-leap year has $1$ spare day, so $\frac17$. A leap year has $2$ spare days, so $\frac27$. Memorise both. time saved: 20s

**Mistake:** Option A, $\frac27$, is the answer for a leap year.

---
id: MATH-TMC3-Q42
section: Maths
topic: "Binomial Theorem"
subtopic: "General term"
difficulty: hard
idealSeconds: 120
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q42"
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
**Q.** In the expansion of $\left(3+\dfrac{x}{2}\right)^{n}$ the coefficients of $x^{8}$ and $x^{7}$ are equal. Then $n=$

- A) $50$
- B) $60$
- C) $55$
- D) $65$

**Answer:** C

**Solution:**
1. Write the general coefficient: The coefficient of $x^{r}$ is $\binom{n}{r}3^{n-r}\left(\tfrac12\right)^{r}$.
    $$\binom{n}{8}\dfrac{3^{n-8}}{2^{8}}=\binom{n}{7}\dfrac{3^{n-7}}{2^{7}}$$
2. Take the ratio:
    $$\dfrac{\binom{n}{8}}{\binom{n}{7}}=3\cdot2=6$$
3. Use the ratio identity: $\dfrac{\binom{n}{r}}{\binom{n}{r-1}}=\dfrac{n-r+1}{r}$.
    $$\dfrac{n-7}{8}=6$$
4. Solve:
    $$n-7=48\ \Rightarrow\ n=55$$

**Shortcut:** Never expand. Take the ratio of consecutive coefficients: everything cancels except $\frac{n-7}{8}$ and the constants $3$ and $\frac12$. time saved: 80s

**Mistake:** Using $n-8$ instead of $n-7$ in the ratio gives $n=56$. The identity has $r=8$, so $n-r+1=n-7$.

---
id: MATH-TMC3-Q43
section: Maths
topic: "Binomial Theorem"
subtopic: "General term"
difficulty: medium
idealSeconds: 75
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q43"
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
**Q.** In the expansion of $(1+x)^{11}$ the $5$th term is $24$ times the $3$rd term (with $x\ne0$). Then $x=$

- A) $2$
- B) $-2$
- C) $\pm2$
- D) none of these

**Answer:** C

**Solution:**
1. Write the terms: $T_{r+1}=\binom{11}{r}x^{r}$.
    $$T_{5}=\binom{11}{4}x^{4}=330x^{4},\qquad T_{3}=\binom{11}{2}x^{2}=55x^{2}$$
2. Form the equation:
    $$330x^{4}=24\cdot55x^{2}=1320x^{2}$$
3. Solve: Divide by $330x^2$ (valid since $x\ne0$).
    $$x^{2}=4\ \Rightarrow\ x=\pm2$$

**Shortcut:** Even powers of $x$ mean both signs are valid. Option A alone is the trap. Useful values: $\binom{11}{4}=330$ and $\binom{11}{2}=55$. time saved: 40s

**Mistake:** Taking only the positive root from $x^{2}=4$.

---
id: MATH-TMC3-Q44
section: Maths
topic: "Binomial Theorem"
subtopic: "General term"
difficulty: hard
idealSeconds: 120
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q44"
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
**Q.** In the expansion of $(a+b)^{n}$, the ratio $\dfrac{T_{2}}{T_{3}}$ equals the ratio $\dfrac{T_{3}}{T_{4}}$ in the expansion of $(a+b)^{n+3}$. Then $n=$

- A) $3$
- B) $4$
- C) $5$
- D) $6$

**Answer:** C

**Solution:**
1. Write the first ratio:
    $$\dfrac{T_{2}}{T_{3}}=\dfrac{\binom{n}{1}a^{n-1}b}{\binom{n}{2}a^{n-2}b^{2}}=\dfrac{2a}{(n-1)b}$$
2. Write the second ratio: Replace $n$ by $n+3$ and move one term along: $\dfrac{T_3}{T_4}=\dfrac{3a}{(N-2)b}$ with $N=n+3$.
    $$\dfrac{T_{3}}{T_{4}}=\dfrac{3a}{(n+1)b}$$
3. Equate: The factor $a/b$ cancels.
    $$\dfrac{2}{n-1}=\dfrac{3}{n+1}\ \Rightarrow\ 2n+2=3n-3$$
4. Solve:
    $$n=5$$

**Shortcut:** Memorise the consecutive-term ratio $\dfrac{T_{r}}{T_{r+1}}=\dfrac{r}{n-r+1}\cdot\dfrac{a}{b}$. The $\frac ab$ cancels and you are left with a linear equation. time saved: 70s

**Mistake:** Using $n-2$ for the second binomial instead of $(n+3)-2=n+1$ breaks the equation.

---
id: MATH-TMC3-Q45
section: Maths
topic: "Algebra"
subtopic: "Quadratic equations"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q45"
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
**Q.** $\sqrt{6+\sqrt{6+\sqrt{6+\cdots}}}=$

- A) $4$
- B) $3$
- C) $-2$
- D) $3.5$

**Answer:** B

**Solution:**
1. Name the value: The expression repeats itself inside the root.
    $$x=\sqrt{6+x}$$
2. Square and rearrange:
    $$x^{2}=6+x\ \Rightarrow\ x^{2}-x-6=0\ \Rightarrow\ (x-3)(x+2)=0$$
3. Pick the valid root: A square root cannot be negative.
    $$x=3$$

**Shortcut:** For $\sqrt{k+\sqrt{k+\cdots}}$, find two consecutive integers whose product is $k$ and take the larger. Here $6=2\times3$, so the answer is $3$. time saved: 20s

**Mistake:** Option C, $-2$, is the other root of the quadratic, which is not allowed for a square root.

---
id: MATH-TMC3-Q46
section: Maths
topic: "Algebra"
subtopic: "Quadratic equations"
difficulty: medium
idealSeconds: 75
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q46"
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
**Q.** If $2$ is a root of $x^{2}+bx+12=0$ and the equation $x^{2}+bx+q=0$ has equal roots, then $q=$

- A) $8$
- B) $-8$
- C) $16$
- D) $-16$

**Answer:** C

**Solution:**
1. Use the given root: Substitute $x=2$.
    $$4+2b+12=0\ \Rightarrow\ b=-8$$
2. Apply the equal-roots condition: The discriminant must be zero.
    $$b^{2}-4q=0\ \Rightarrow\ 64=4q$$
3. Solve:
    $$q=16$$

**Shortcut:** Equal roots mean the constant term is a perfect square: $q=\left(\dfrac b2\right)^{2}=(-4)^{2}=16$. time saved: 25s

**Mistake:** Option B, $-8$, is $b$ itself. The question asks for $q$.

---
id: MATH-TMC3-Q47
section: Maths
topic: "Algebra"
subtopic: "Quadratic equations"
difficulty: hard
idealSeconds: 120
source: "TMC Shipping IMU-CET Maths Vol. 3, Q47 (options reconstructed; the printed options were duplicated and garbled)"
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
**Q.** If $(a^{2}+b^{2})x^{2}-2(ac+bd)x+(c^{2}+d^{2})=0$ has equal roots, then:

- A) $ab=cd$
- B) $ad=bc$
- C) $ac=bd$
- D) $a^{2}+b^{2}=c^{2}+d^{2}$

**Answer:** B

**Solution:**
1. Set the discriminant to zero:
    $$4(ac+bd)^{2}-4(a^{2}+b^{2})(c^{2}+d^{2})=0$$
2. Expand both products:
    $$a^{2}c^{2}+2abcd+b^{2}d^{2}=a^{2}c^{2}+a^{2}d^{2}+b^{2}c^{2}+b^{2}d^{2}$$
3. Simplify: Cancel the common terms.
    $$0=a^{2}d^{2}-2abcd+b^{2}c^{2}=(ad-bc)^{2}$$
4. Conclude:
    $$ad=bc$$

**Shortcut:** Spot Lagrange's identity: $(a^2+b^2)(c^2+d^2)-(ac+bd)^2=(ad-bc)^2$. Equal roots mean $(a,b)$ and $(c,d)$ are proportional, so $ad=bc$. time saved: 70s

**Mistake:** Option A, $ab=cd$, looks similar but pairs the wrong letters. The cross-products are $ad$ and $bc$.

---
id: MATH-TMC3-Q48
section: Maths
topic: "Calculus"
subtopic: "Continuity and differentiability"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q48"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [concept]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** For $f(x)=\dfrac{|x|}{x}$ when $x\ne0$ and $f(0)=0$, the point of discontinuity is:

- A) $x=3$
- B) $x=2$
- C) $x=4$
- D) $x=0$

**Answer:** D

**Solution:**
1. Write the function without the modulus:
    $$f(x)=\begin{cases}+1 & x>0\\ -1 & x<0\end{cases}$$
2. Compare the one-sided limits at 0:
    $$\lim_{x\to0^{-}}f(x)=-1,\qquad \lim_{x\to0^{+}}f(x)=+1$$
3. Conclude: The two limits are different, so there is a jump at $0$. Everywhere else the function is constant, hence continuous.
    $$x=0$$

**Shortcut:** $\frac{|x|}{x}$ is the sign function. Its only break is at $x=0$, whatever value is assigned there. time saved: 25s

**Mistake:** Assuming that setting $f(0)=0$ makes it continuous. The left and right limits are $-1$ and $1$, so no value at $0$ can fix the jump.

---
id: MATH-TMC3-Q49
section: Maths
topic: "Calculus"
subtopic: "Continuity and differentiability"
difficulty: hard
idealSeconds: 90
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q49"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [concept]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** Let $f(x)=\dfrac{1}{1+e^{1/x}}$ for $x\ne0$ and $f(0)=0$. Then at $x=0$ the function is:

- A) continuous and differentiable
- B) continuous but not differentiable
- C) differentiable but not continuous
- D) none of these

**Answer:** D

**Solution:**
1. Right-hand limit: As $x\to0^{+}$, $1/x\to+\infty$ and $e^{1/x}\to\infty$.
    $$\lim_{x\to0^{+}}f(x)=\dfrac{1}{1+\infty}=0$$
2. Left-hand limit: As $x\to0^{-}$, $1/x\to-\infty$ and $e^{1/x}\to0$.
    $$\lim_{x\to0^{-}}f(x)=\dfrac{1}{1+0}=1$$
3. Conclude: The limits differ, so $f$ is not continuous at $0$. Differentiability needs continuity, so it is not differentiable either.
    $$\text{none of A, B, C holds}$$

**Shortcut:** Memorise the two behaviours of $e^{1/x}$: it goes to $\infty$ from the right and to $0$ from the left. Also, differentiable implies continuous, so option C is never possible. time saved: 40s

**Mistake:** Option C, 'differentiable but not continuous', can never be true for any function.

---
id: MATH-TMC3-Q50
section: Maths
topic: "Calculus"
subtopic: "Continuity and differentiability"
difficulty: hard
idealSeconds: 90
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q50"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [concept]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** Let $f(x)=\dfrac{e^{1/x}-1}{e^{1/x}+1}$ for $x\ne0$ and $f(0)=0$. Then at $x=0$ the function is:

- A) continuous and differentiable
- B) continuous but not differentiable
- C) differentiable but not continuous
- D) none of these

**Answer:** D

**Solution:**
1. Right-hand limit: Divide the top and bottom by $e^{1/x}$.
    $$\lim_{x\to0^{+}}\dfrac{1-e^{-1/x}}{1+e^{-1/x}}=\dfrac{1-0}{1+0}=1$$
2. Left-hand limit: Here $e^{1/x}\to0$.
    $$\lim_{x\to0^{-}}\dfrac{e^{1/x}-1}{e^{1/x}+1}=\dfrac{0-1}{0+1}=-1$$
3. Conclude: The limits $1$ and $-1$ differ, so $f$ has a jump at $0$. It is not continuous, hence not differentiable.
    $$\text{none of A, B, C holds}$$

**Shortcut:** For ratios of $e^{1/x}$, divide top and bottom by the dominant term on each side. Limits $\pm1$ mean a jump. time saved: 40s

**Mistake:** Taking $f(0)=0$ as the midpoint of $-1$ and $1$ and calling it continuous. A jump cannot be repaired by a single value.
