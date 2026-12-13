---
id: MATH-ALG-0001
section: Maths
topic: Algebra
subtopic: Quadratic equations
difficulty: medium
idealSeconds: 60
source: original
rights: owned
tags: [numerical, formula-based]
---
**Q.** If $\alpha$ and $\beta$ are the roots of $x^{2} - 7x + 12 = 0$, find $\alpha^{2} + \beta^{2}$.

- A) $1$
- B) $25$
- C) $37$
- D) $49$

**Answer:** B

**Solution:**
1. Given: Use the sum and product of roots of $x^{2} + bx + c = 0$.
    $$\alpha + \beta = 7,\qquad \alpha\beta = 12$$
2. Formula: Rewrite the sum of squares using the sum and product.
    $$\alpha^{2} + \beta^{2} = (\alpha + \beta)^{2} - 2\alpha\beta$$
3. Substitute and simplify: Evaluate one step per line.
    $$\begin{aligned} \alpha^{2} + \beta^{2} &= 7^{2} - 2(12) \\ &= 49 - 24 \\ &= 25 \end{aligned}$$
4. Answer: The value is option B.
    $$\boxed{\alpha^{2} + \beta^{2} = 25}$$

**Shortcut:** The quadratic factors as $(x-3)(x-4)$, so the roots are $3$ and $4$ and $9 + 16 = 25$. time saved: 15s

**Mistake:** Option C subtracts $12$ instead of $2 \times 12$. Option D is $(\alpha+\beta)^{2}$ alone.

---
id: MATH-TRIG-0001
section: Maths
topic: Trigonometry
subtopic: Identities and ratios
difficulty: easy
idealSeconds: 45
source: original
rights: owned
tags: [numerical, formula-based]
---
**Q.** If $\sin\theta = \tfrac{3}{5}$ and $\theta$ is an acute angle, find $\tan\theta$.

- A) $\tfrac{3}{4}$
- B) $\tfrac{4}{3}$
- C) $\tfrac{3}{5}$
- D) $\tfrac{5}{4}$

**Answer:** A

**Solution:**
1. Given: The angle is acute, so $\cos\theta$ is positive.
    $$\sin\theta = \dfrac{3}{5}$$
2. Find cosine: Use the Pythagorean identity.
    $$\cos\theta = \sqrt{1 - \sin^{2}\theta} = \sqrt{1 - \dfrac{9}{25}} = \dfrac{4}{5}$$
3. Formula: Tangent is sine divided by cosine.
    $$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$$
4. Answer: Substitute the two values.
    $$\boxed{\tan\theta = \dfrac{3/5}{4/5} = \dfrac{3}{4}}$$

**Shortcut:** Draw a right triangle with opposite side $3$ and hypotenuse $5$. It is a 3-4-5 triangle, so the adjacent side is $4$ and $\tan\theta = \tfrac{3}{4}$. time saved: 20s

**Mistake:** Option B is $\cot\theta$, the reciprocal of the tangent.

---
id: MATH-CALC-0001
section: Maths
topic: Calculus
subtopic: Differentiation
difficulty: medium
idealSeconds: 60
source: original
rights: owned
tags: [formula-based]
---
**Q.** Differentiate $y = x^{2}\ln x$ with respect to $x$, for $x > 0$.

- A) $2x\ln x$
- B) $x\ln x + x^{2}$
- C) $2x\ln x + x$
- D) $2x + \tfrac{1}{x}$

**Answer:** C

**Solution:**
1. Formula: Use the product rule for $y = uv$.
    $$\dfrac{dy}{dx} = u'v + uv'$$
2. Identify the parts: Take $u = x^{2}$ and $v = \ln x$, then differentiate each.
    $$u' = 2x,\qquad v' = \dfrac{1}{x}$$
3. Substitute and simplify: Combine the two product-rule terms.
    $$\begin{aligned} \dfrac{dy}{dx} &= 2x\ln x + x^{2}\cdot\dfrac{1}{x} \\ &= 2x\ln x + x \end{aligned}$$
4. Answer: The derivative is option C.
    $$\boxed{\dfrac{dy}{dx} = 2x\ln x + x}$$

**Shortcut:** Derivative of the first times the second, plus the first times the derivative of the second. The term $x^{2}\cdot\tfrac{1}{x}$ collapses to $x$. time saved: 20s

**Mistake:** Option A drops the second product-rule term. Remember $\dfrac{d}{dx}\ln x = \dfrac{1}{x}$.

---
id: MATH-MAT-0001
section: Maths
topic: Matrices
subtopic: Determinants
difficulty: easy
idealSeconds: 40
source: original
rights: owned
tags: [numerical, formula-based]
---
**Q.** Find the value of the determinant $\begin{vmatrix} 2 & 3 \\ 1 & 4 \end{vmatrix}$.

- A) $11$
- B) $-5$
- C) $8$
- D) $5$

**Answer:** D

**Solution:**
1. Formula: For a 2 by 2 determinant, multiply along the main diagonal and subtract the other diagonal.
    $$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$
2. Substitute: Here $a = 2$, $b = 3$, $c = 1$, $d = 4$.
    $$\begin{vmatrix} 2 & 3 \\ 1 & 4 \end{vmatrix} = (2)(4) - (3)(1)$$
3. Simplify: Evaluate the products, then subtract.
    $$= 8 - 3 = 5$$
4. Answer: The value is option D.
    $$\boxed{5}$$

**Shortcut:** Main diagonal product minus the other diagonal product: $8 - 3$. time saved: 10s

**Mistake:** Option A adds the diagonals ($8 + 3$). Option B is $bc - ad$, the wrong order.

---
id: MATH-SEQ-0001
section: Maths
topic: Algebra
subtopic: Sequences and series
difficulty: medium
idealSeconds: 60
source: original
rights: owned
tags: [numerical, formula-based]
---
**Q.** Find the sum of the first $20$ terms of the arithmetic progression $3, 7, 11, 15, \dots$

- A) $820$
- B) $780$
- C) $800$
- D) $840$

**Answer:** A

**Solution:**
1. Given: Read off the first term, common difference and number of terms.
    $$a = 3,\qquad d = 4,\qquad n = 20$$
2. Formula: Use the sum formula for an arithmetic progression.
    $$S_n = \dfrac{n}{2}\left[2a + (n-1)d\right]$$
3. Substitute and simplify: Evaluate inside the bracket first.
    $$\begin{aligned} S_{20} &= \dfrac{20}{2}\left[2(3) + 19(4)\right] \\ &= 10\left[6 + 76\right] \\ &= 10 \times 82 = 820 \end{aligned}$$
4. Answer: The sum is option A.
    $$\boxed{S_{20} = 820}$$

**Shortcut:** The last term is $3 + 19 \times 4 = 79$. The average of the first and last terms is $\tfrac{3 + 79}{2} = 41$, and $20 \times 41 = 820$. time saved: 20s

**Mistake:** Option B comes from using $(n-2)d$ instead of $(n-1)d$.
