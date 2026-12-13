---
id: MATH-TMC3-Q11
section: Maths
topic: "Matrices"
subtopic: "Determinants"
difficulty: medium
idealSeconds: 90
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q11"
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
**Q.** The value of $\begin{vmatrix}a-b&b-c&c-a\\b-c&c-a&a-b\\c-a&a-b&b-c\end{vmatrix}$ is:

- A) $1$
- B) $2$
- C) $3$
- D) $0$

**Answer:** D

**Solution:**
1. Add the three columns: Apply $C_1\to C_1+C_2+C_3$. This does not change the determinant.
    $$(a-b)+(b-c)+(c-a)=0$$
2. Read off the new first column: Every entry of the first column is now zero.
    $$\begin{vmatrix}0&b-c&c-a\\0&c-a&a-b\\0&a-b&b-c\end{vmatrix}$$
3. Conclude: A determinant with a zero column is zero.
    $$\Delta=0$$

**Shortcut:** Cyclic differences $a-b,\ b-c,\ c-a$ always add to zero. Try $C_1\to C_1+C_2+C_3$ first. time saved: 100s

**Mistake:** Expanding the full $3\times3$ is possible but long, and sign errors are likely.

---
id: MATH-TMC3-Q12
section: Maths
topic: "Matrices"
subtopic: "Determinants"
difficulty: hard
idealSeconds: 90
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q12"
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
**Q.** The value of $\begin{vmatrix}1&bc&a(b+c)\\1&ca&b(c+a)\\1&ab&c(a+b)\end{vmatrix}$ is:

- A) $1$
- B) $0$
- C) $3$
- D) $-1$

**Answer:** B

**Solution:**
1. Add column 2 to column 3: Apply $C_3\to C_3+C_2$. The determinant is unchanged.
    $$a(b+c)+bc=ab+bc+ca$$
2. Notice the repeated factor: Every entry of the new third column equals $ab+bc+ca$.
    $$\begin{vmatrix}1&bc&ab+bc+ca\\1&ca&ab+bc+ca\\1&ab&ab+bc+ca\end{vmatrix}$$
3. Factor and conclude: Take $ab+bc+ca$ out of column 3. Columns 1 and 3 are then identical, so the determinant is zero.
    $$\Delta=(ab+bc+ca)\cdot 0=0$$

**Shortcut:** When you see $a(b+c),\ b(c+a),\ c(a+b)$, add the neighbouring column to make the symmetric sum $ab+bc+ca$. time saved: 90s

**Mistake:** Expanding the full $3\times3$ determinant invites sign slips. One column operation avoids it.

---
id: MATH-TMC3-Q13
section: Maths
topic: "Calculus"
subtopic: "Differentiation"
difficulty: hard
idealSeconds: 120
source: "TMC Shipping IMU-CET Maths Vol. 3, Q13 (options reconstructed; the printed options were garbled)"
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
**Q.** Differentiate $\dfrac{\sqrt{a}+\sqrt{x}}{\sqrt{a}-\sqrt{x}}$ with respect to $x$.

- A) $\dfrac{\sqrt{a}}{\sqrt{x}\,(\sqrt{a}+\sqrt{x})^{2}}$
- B) $\dfrac{\sqrt{a}}{\sqrt{x}\,(\sqrt{a}-\sqrt{x})^{2}}$
- C) $\dfrac{1}{\sqrt{x}\,(\sqrt{a}-\sqrt{x})^{2}}$
- D) $\dfrac{2\sqrt{a}}{\sqrt{x}\,(\sqrt{a}-\sqrt{x})^{2}}$

**Answer:** B

**Solution:**
1. Set up the quotient rule: Let $u=\sqrt a+\sqrt x$ and $v=\sqrt a-\sqrt x$, so $u'=\dfrac{1}{2\sqrt x}$ and $v'=-\dfrac{1}{2\sqrt x}$.
    $$y'=\dfrac{u'v-uv'}{v^{2}}$$
2. Substitute:
    $$y'=\dfrac{\dfrac{\sqrt a-\sqrt x}{2\sqrt x}+\dfrac{\sqrt a+\sqrt x}{2\sqrt x}}{(\sqrt a-\sqrt x)^{2}}$$
3. Combine the numerator: The $\pm\sqrt x$ terms cancel.
    $$\dfrac{2\sqrt a}{2\sqrt x}=\dfrac{\sqrt a}{\sqrt x}$$
4. Write the result:
    $$\dfrac{dy}{dx}=\dfrac{\sqrt a}{\sqrt x\,(\sqrt a-\sqrt x)^{2}}$$

**Shortcut:** In conjugate-type quotients the numerator collapses to a multiple of $\sqrt a$, so predict $\sqrt a$ on top and $(\sqrt a-\sqrt x)^2$ below, then confirm. time saved: 60s

**Mistake:** Option D keeps a stray factor $2$: the $2$ in $2\sqrt a$ cancels with the $2$ in $2\sqrt x$.

---
id: MATH-TMC3-Q14
section: Maths
topic: "Calculus"
subtopic: "Differentiation"
difficulty: medium
idealSeconds: 90
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q14"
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
**Q.** Differentiate $x^{2}e^{x}\log x$ with respect to $x$ (here $\log$ is the natural logarithm).

- A) $xe^{x}(1+x\log x+2\log 5x)$
- B) $xe^{x}(1+x\log x+2\log x)$
- C) $xe^{x}(1+x\log x+2\log 3x)$
- D) $xe^{x}(1+x\log x+2\log 2x)$

**Answer:** B

**Solution:**
1. Use the three-factor product rule: Differentiate one factor at a time and keep the others fixed.
    $$(uvw)'=u'vw+uv'w+uvw'$$
2. Apply it: With $u=x^2$, $v=e^x$, $w=\log x$.
    $$\dfrac{d}{dx}\left(x^{2}e^{x}\log x\right)=2xe^{x}\log x+x^{2}e^{x}\log x+x^{2}e^{x}\cdot\dfrac{1}{x}$$
3. Factor out the common part: Take out $xe^{x}$.
    $$=xe^{x}\left(2\log x+x\log x+1\right)$$

**Shortcut:** The options differ only in the last logarithm. Differentiate only $\log x$: it gives $x^{2}e^{x}\cdot\frac1x=xe^{x}$, the constant $1$. Then match $2\log x$ from $x^2$. time saved: 60s

**Mistake:** Options A, C and D change the argument of the logarithm. A term like $2\log 5x$ would need an extra constant that never appears.

---
id: MATH-TMC3-Q15
section: Maths
topic: "Calculus"
subtopic: "Differentiation"
difficulty: medium
idealSeconds: 75
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q15"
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
**Q.** If $y=\left(\sin\dfrac{x}{2}+\cos\dfrac{x}{2}\right)^{2}$, find $\dfrac{dy}{dx}$ at $x=\dfrac{\pi}{6}$.

- A) $\dfrac{7\sqrt3}{2}$
- B) $\dfrac{5\sqrt3}{2}$
- C) $\dfrac{\sqrt3}{2}$
- D) $-\dfrac{\sqrt3}{2}$

**Answer:** C

**Solution:**
1. Simplify before differentiating: Expand the square and use $\sin^2+\cos^2=1$ and $2\sin\theta\cos\theta=\sin2\theta$.
    $$y=\sin^{2}\tfrac{x}{2}+\cos^{2}\tfrac{x}{2}+2\sin\tfrac{x}{2}\cos\tfrac{x}{2}=1+\sin x$$
2. Differentiate:
    $$\dfrac{dy}{dx}=\cos x$$
3. Evaluate at the point:
    $$\left.\dfrac{dy}{dx}\right|_{x=\pi/6}=\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}$$

**Shortcut:** Never chain-rule a squared trig sum blindly. $(\sin\theta+\cos\theta)^{2}=1+\sin2\theta$ is worth memorising. time saved: 60s

**Mistake:** Option D has the right size but the wrong sign. $\cos 30^\circ$ is positive.

---
id: MATH-TMC3-Q16
section: Maths
topic: "Calculus"
subtopic: "Monotonicity"
difficulty: medium
idealSeconds: 75
source: "TMC Shipping IMU-CET Maths Vol. 3, Q16 (option B changed: the printed 'neither increasing nor decreasing in (0, π)' was also true, so the question had two correct answers)"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [concept]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** The function $f(x)=\sin x$ is:

- A) increasing in $(0,\pi)$
- B) decreasing in $(0,\pi)$
- C) neither increasing nor decreasing in $(0,2\pi)$
- D) decreasing in $\left(\dfrac{\pi}{2},2\pi\right)$

**Answer:** C

**Solution:**
1. Find the derivative:
    $$f'(x)=\cos x$$
2. Study its sign: $\cos x$ is positive on $(0,\pi/2)$, negative on $(\pi/2,3\pi/2)$ and positive again on $(3\pi/2,2\pi)$.
    $$+\ \text{on}\ (0,\tfrac{\pi}{2}),\quad -\ \text{on}\ (\tfrac{\pi}{2},\tfrac{3\pi}{2}),\quad +\ \text{on}\ (\tfrac{3\pi}{2},2\pi)$$
3. Test each option: On $(0,\pi)$ the function first rises then falls, so A and B are false. On $(\pi/2,2\pi)$ it falls and then rises again, so D is false. On $(0,2\pi)$ it changes direction, so C is true.

**Shortcut:** A function is monotonic on an interval only if $f'$ keeps one sign there. If $\cos x$ changes sign inside the interval, it is neither. time saved: 40s

**Mistake:** Do not read the graph of $\sin x$ on $(0,\pi/2)$ and assume it is increasing on $(0,\pi)$. After $\pi/2$ it falls.

---
id: MATH-TMC3-Q17
section: Maths
topic: "Calculus"
subtopic: "Monotonicity"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Maths Vol. 3, Q17 (the source answer key printed C, which is wrong)"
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
**Q.** The function $f(x)=2x^{2}-3x$ is strictly decreasing in:

- A) $\left(-\infty,\dfrac{3}{4}\right)$
- B) $\left(-\infty,-\dfrac{3}{4}\right)$
- C) $\left(\dfrac{3}{4},\infty\right)$
- D) none of these

**Answer:** A

**Solution:**
1. Differentiate:
    $$f'(x)=4x-3$$
2. Solve for decreasing: A function decreases where $f'(x)<0$.
    $$4x-3<0\ \Rightarrow\ x<\dfrac{3}{4}$$
3. State the interval:
    $$\left(-\infty,\dfrac{3}{4}\right)$$

**Shortcut:** Vertex shortcut: $-\dfrac{b}{2a}=\dfrac{3}{4}$. An upward parabola decreases left of the vertex and increases right of it. time saved: 30s

**Mistake:** Option C is the increasing interval. Check which side of the vertex you need.

---
id: MATH-TMC3-Q18
section: Maths
topic: "Calculus"
subtopic: "Monotonicity"
difficulty: easy
idealSeconds: 60
source: "TMC Shipping IMU-CET Maths Vol. 3, Q18 (the source answer key printed D, which is wrong)"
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
**Q.** The function $f(x)=x^{2}+2x-5$ is strictly increasing for:

- A) $x>2$
- B) $x<-1$
- C) $x>-1$
- D) none of these

**Answer:** C

**Solution:**
1. Differentiate:
    $$f'(x)=2x+2$$
2. Solve for increasing: A function increases where $f'(x)>0$.
    $$2x+2>0\ \Rightarrow\ x>-1$$
3. Check with the vertex: The vertex is at $-b/2a=-1$ and the parabola opens upward.
    $$x>-1$$

**Shortcut:** Vertex method: $-\dfrac{b}{2a}=-1$. Increasing to the right of the vertex. time saved: 30s

**Mistake:** Option B, $x<-1$, is the decreasing interval.

---
id: MATH-TMC3-Q19
section: Maths
topic: "Calculus"
subtopic: "Monotonicity"
difficulty: medium
idealSeconds: 75
source: "TMC Shipping IMU-CET Maths Vol. 3, Q19 (the source answer key printed D, which is wrong)"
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
**Q.** The function $f(x)=6-9x-x^{2}$ is strictly increasing for:

- A) $x<\dfrac{9}{2}$
- B) $x<-\dfrac{9}{2}$
- C) $x>\dfrac{9}{2}$
- D) $x>-\dfrac{9}{2}$

**Answer:** B

**Solution:**
1. Differentiate:
    $$f'(x)=-9-2x$$
2. Solve for increasing: Dividing by a negative number flips the inequality.
    $$-9-2x>0\ \Rightarrow\ -2x>9\ \Rightarrow\ x<-\dfrac{9}{2}$$
3. Check with the vertex: The parabola opens downward with vertex at $-b/2a=-9/2$, so it increases to the left of it.
    $$x<-\dfrac{9}{2}$$

**Shortcut:** Downward parabola ($a<0$): increasing on the left of the vertex $-\dfrac{b}{2a}=-\dfrac92$. time saved: 40s

**Mistake:** The trap is forgetting to flip the inequality when dividing by $-2$, which gives option D.

---
id: MATH-TMC3-Q20
section: Maths
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: medium
idealSeconds: 75
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q20"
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
**Q.** $\displaystyle\int\left(\sqrt{x}-\dfrac{1}{\sqrt{x}}\right)^{2}dx=$

- A) $\dfrac{x^{2}}{2}+2x+\log x+C$
- B) $\dfrac{x^{2}}{2}-3x+\log x+C$
- C) $\dfrac{x^{2}}{2}-2x+\log x+C$
- D) $\dfrac{x^{2}}{3}-2x+\log x+C$

**Answer:** C

**Solution:**
1. Expand the square: The middle term is $-2$ times the product of $\sqrt x$ and $\frac{1}{\sqrt x}$, and that product is $1$.
    $$\left(\sqrt x-\dfrac{1}{\sqrt x}\right)^{2}=x-2+\dfrac{1}{x}$$
2. Integrate term by term: Use $\int x^{n}dx=\frac{x^{n+1}}{n+1}$ and $\int\frac1x\,dx=\log|x|$.
    $$\int\left(x-2+\dfrac{1}{x}\right)dx=\dfrac{x^{2}}{2}-2x+\log|x|+C$$
3. Check by differentiating: The derivative of the answer should give back the integrand.
    $$\dfrac{d}{dx}\left(\dfrac{x^{2}}{2}-2x+\log x\right)=x-2+\dfrac{1}{x}$$

**Shortcut:** The middle term of $(p-q)^2$ is $-2pq=-2$, which integrates to $-2x$. Only option C pairs $-2x$ with $\frac{x^2}{2}$. time saved: 45s

**Mistake:** Option B uses $-3x$ and option A uses $+2x$. Both mishandle the middle term $-2$.
