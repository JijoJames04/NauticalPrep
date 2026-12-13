---
id: MATH-TMC3-Q01
section: Maths
topic: "Sets"
subtopic: "Set operations"
difficulty: easy
idealSeconds: 60
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q1"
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
**Q.** Let $L=\{1,2,3,4\}$, $M=\{3,4,5,6\}$ and $N=\{1,3,5\}$. Then $L-(M\cup N)$ equals:

- A) $(L-M)\cap(M-N)$
- B) $(L-N)\cap(M-N)$
- C) $(L-M)\cup(L-N)$
- D) $(L-M)\cap(L-N)$

**Answer:** D

**Solution:**
1. Find the union: Combine $M$ and $N$ first.
    $$M\cup N=\{1,3,4,5,6\}$$
2. Subtract it from L: Only elements of $L$ outside the union remain.
    $$L-(M\cup N)=\{1,2,3,4\}-\{1,3,4,5,6\}=\{2\}$$
3. Test the options: Work out each difference and compare with $\{2\}$.
    $$\begin{aligned} L-M&=\{1,2\}, & L-N&=\{2,4\}, & M-N&=\{4,6\} \\ (L-M)\cap(L-N)&=\{2\} & &\checkmark \end{aligned}$$
4. Why the others fail: Option A gives the empty set, B gives $\{4\}$ and C gives $\{1,2,4\}$.

**Shortcut:** Track one element. Only $2$ lies in $L$ but in neither $M$ nor $N$, so look for the option that contains exactly $2$. The identity is $A-(B\cup C)=(A-B)\cap(A-C)$. time saved: 20s

**Mistake:** Option C uses a union, which keeps $1$ and $4$, but $1\in N$ and $4\in M$ so they must be removed.

---
id: MATH-TMC3-Q02
section: Maths
topic: "Sets"
subtopic: "Set operations"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q2"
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
**Q.** If $A$ and $B$ are two sets, then $A\cap(A\cup B)$ equals:

- A) $B$
- B) the empty set
- C) none of these
- D) $A$

**Answer:** D

**Solution:**
1. Compare the two sets: Every element of $A$ is also in $A\cup B$, so $A$ is a subset of the union.
    $$A\subseteq A\cup B$$
2. Intersect with a superset: When $X\subseteq Y$, the intersection $X\cap Y$ is just $X$. Here $X=A$ and $Y=A\cup B$.
    $$A\cap(A\cup B)=A$$

**Shortcut:** Draw a Venn diagram. $A\cup B$ is the whole shaded blob. Cutting it with $A$ leaves exactly $A$ (the absorption law). time saved: 15s

**Mistake:** Do not pick $B$. The companion law $A\cup(A\cap B)=A$ also returns $A$, never $B$.

---
id: MATH-TMC3-Q03
section: Maths
topic: "Sets"
subtopic: "Set operations"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q3"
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
**Q.** If $A$ and $B$ are any two sets, then $A-B$ equals:

- A) $A\cup B'$
- B) $A$
- C) $A\cap B$
- D) $A\cap B'$

**Answer:** D

**Solution:**
1. Use the definition: $A-B$ is the set of elements that are in $A$ and not in $B$.
    $$A-B=\{x : x\in A\ \text{and}\ x\notin B\}$$
2. Rewrite with the complement: Not in $B$ means in $B'$.
    $$A-B=A\cap B'$$
3. Check with numbers: Take universal set $\{1,2,3,4\}$, $A=\{1,2,3\}$, $B=\{2,3,4\}$. Then $B'=\{1\}$.
    $$A-B=\{1\}=A\cap B'$$

**Shortcut:** Remember: minus means intersect with the complement, $A-B=A\cap B'=A-(A\cap B)$. time saved: 10s

**Mistake:** Option A uses a union and would include everything outside $B$, not just the part of $A$.

---
id: MATH-TMC3-Q04
section: Maths
topic: "Complex Numbers"
subtopic: "Modulus, conjugate and powers"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q4"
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
**Q.** If $a+ib=\dfrac{c+i}{c-i}$ where $c$ is real, then $a^{2}+b^{2}=$

- A) $1$
- B) $2$
- C) $3$
- D) $4$

**Answer:** A

**Solution:**
1. Take the modulus of both sides: The question asks for $a^2+b^2$, which is $|a+ib|^2$.
    $$|a+ib|=\dfrac{|c+i|}{|c-i|}$$
2. Evaluate the moduli: $c+i$ and $c-i$ are conjugates, so they have the same modulus.
    $$|a+ib|=\dfrac{\sqrt{c^{2}+1}}{\sqrt{c^{2}+1}}=1$$
3. Square it:
    $$a^{2}+b^{2}=|a+ib|^{2}=1$$

**Shortcut:** Never split into real and imaginary parts when the question asks for $a^2+b^2$. The modulus does it in one line. time saved: 90s

**Mistake:** Rationalising gives $a=\dfrac{c^{2}-1}{c^{2}+1}$ and $b=\dfrac{2c}{c^{2}+1}$. It works, but slips in that algebra are the usual trap.

---
id: MATH-TMC3-Q05
section: Maths
topic: "Complex Numbers"
subtopic: "Modulus, conjugate and powers"
difficulty: hard
idealSeconds: 90
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q5"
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
**Q.** If $(x+iy)^{1/3}=a+ib$ with $x,y,a,b\in\mathbb{R}$, then $\dfrac{x}{a}+\dfrac{y}{b}=$

- A) $4(a^{2}-b^{2})$
- B) $4(a^{2}+b^{2})$
- C) $4(-a^{2}-b^{2})$
- D) $4\dfrac{a^{2}}{b^{2}}$

**Answer:** A

**Solution:**
1. Cube both sides:
    $$x+iy=(a+ib)^{3}$$
2. Expand the cube: Use $i^2=-1$ and $i^3=-i$.
    $$(a+ib)^{3}=a^{3}+3a^{2}(ib)+3a(ib)^{2}+(ib)^{3}=(a^{3}-3ab^{2})+i(3a^{2}b-b^{3})$$
3. Compare real and imaginary parts:
    $$x=a(a^{2}-3b^{2}),\qquad y=b(3a^{2}-b^{2})$$
4. Divide and add:
    $$\dfrac{x}{a}+\dfrac{y}{b}=(a^{2}-3b^{2})+(3a^{2}-b^{2})=4a^{2}-4b^{2}=4(a^{2}-b^{2})$$

**Shortcut:** The denominators $a$ and $b$ are a hint: factor $x$ by $a$ and $y$ by $b$ first, then divide. time saved: 40s

**Mistake:** The sign slip is in $(ib)^{2}=-b^{2}$ and $(ib)^{3}=-ib^{3}$. Getting either wrong turns $4(a^2-b^2)$ into $4(a^2+b^2)$.

---
id: MATH-TMC3-Q06
section: Maths
topic: "Complex Numbers"
subtopic: "Modulus, conjugate and powers"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Maths Vol. 3, Q6 (options restated with denominator 25; the printed options had denominator 5 and contained no correct value)"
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
**Q.** The conjugate of $\dfrac{1}{3+4i}$ is:

- A) $\dfrac{3-4i}{25}$
- B) $\dfrac{3+4i}{25}$
- C) $\dfrac{-3+4i}{25}$
- D) none of these

**Answer:** B

**Solution:**
1. Rationalise the number: Multiply top and bottom by the conjugate of the denominator.
    $$\dfrac{1}{3+4i}=\dfrac{3-4i}{(3+4i)(3-4i)}=\dfrac{3-4i}{9+16}=\dfrac{3-4i}{25}$$
2. Take the conjugate: Change the sign of the imaginary part.
    $$\overline{\left(\dfrac{3-4i}{25}\right)}=\dfrac{3+4i}{25}$$
3. Check with the shortcut: $\overline{1/z}=z/|z|^{2}$ and $|3+4i|^{2}=25$.
    $$\dfrac{3+4i}{25}$$

**Shortcut:** Use $\overline{1/z}=\dfrac{z}{|z|^{2}}$. With $|3+4i|^{2}=25$ the answer is $\dfrac{3+4i}{25}$ at once. time saved: 30s

**Mistake:** Option A is $\dfrac{1}{3+4i}$ itself, not its conjugate. Forgetting to square the modulus gives denominator $5$ instead of $25$.

---
id: MATH-TMC3-Q07
section: Maths
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q7"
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
**Q.** Let $I=\begin{pmatrix}1&0\\0&1\end{pmatrix}$, $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ and $B=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$. Then $B=$

- A) $I\cos\theta+J\sin\theta$
- B) $I\sin\theta+J\cos\theta$
- C) $I\cos\theta-J\sin\theta$
- D) $-I\cos\theta+J\sin\theta$

**Answer:** A

**Solution:**
1. Scale the two matrices:
    $$I\cos\theta=\begin{pmatrix}\cos\theta&0\\0&\cos\theta\end{pmatrix},\qquad J\sin\theta=\begin{pmatrix}0&\sin\theta\\-\sin\theta&0\end{pmatrix}$$
2. Add them:
    $$I\cos\theta+J\sin\theta=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}=B$$
3. Match with the options: Only option A reproduces every entry of $B$.

**Shortcut:** Check one off-diagonal entry. Position $(1,2)$ is $+\sin\theta$, which can only come from $+J\sin\theta$. That leaves option A. time saved: 30s

**Mistake:** Option C flips the sign of the off-diagonal entries and would give the rotation by $-\theta$.

---
id: MATH-TMC3-Q08
section: Maths
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q8"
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
**Q.** If $A$ is a square matrix such that $AA^{T}=I=A^{T}A$, then $A$ is:

- A) symmetric
- B) skew-symmetric
- C) diagonal
- D) orthogonal

**Answer:** D

**Solution:**
1. Recall the definition: A square matrix with $AA^{T}=A^{T}A=I$ is called orthogonal.
    $$AA^{T}=A^{T}A=I$$
2. Use the keyword map: The other types are defined differently: symmetric means $A^{T}=A$, skew-symmetric means $A^{T}=-A$, diagonal means all off-diagonal entries are zero.

**Shortcut:** Keyword map: $AA^{T}=I$ means orthogonal, $A^{T}=A$ means symmetric, $A^{T}=-A$ means skew-symmetric. time saved: 10s

**Mistake:** Do not confuse $AA^{T}=I$ with $A^{T}=A$. The first involves a product, the second is just equality.

---
id: MATH-TMC3-Q09
section: Maths
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 45
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q9"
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
**Q.** If $A$ is an orthogonal matrix, then $A^{-1}$ equals:

- A) $A$
- B) $A^{T}$
- C) $A^{2}$
- D) none of these

**Answer:** B

**Solution:**
1. Start from orthogonality:
    $$AA^{T}=I$$
2. Multiply on the left by the inverse:
    $$A^{-1}(AA^{T})=A^{-1}I\ \Rightarrow\ A^{T}=A^{-1}$$
3. Conclude: For an orthogonal matrix the inverse is the transpose.

**Shortcut:** Inverse equals transpose. That is why rotation matrices are easy to invert. time saved: 15s

**Mistake:** Option A is true only for special matrices such as $I$, not for every orthogonal matrix.

---
id: MATH-TMC3-Q10
section: Maths
topic: "Matrices"
subtopic: "Determinants"
difficulty: easy
idealSeconds: 60
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q10"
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
**Q.** If $\begin{vmatrix}2&3\\4&5\end{vmatrix}=\begin{vmatrix}x&3\\2x&5\end{vmatrix}$, then $x=$

- A) $2$
- B) $3$
- C) $4$
- D) $5$

**Answer:** A

**Solution:**
1. Evaluate the left side: Main diagonal product minus anti-diagonal product.
    $$\begin{vmatrix}2&3\\4&5\end{vmatrix}=2\cdot5-3\cdot4=-2$$
2. Evaluate the right side:
    $$\begin{vmatrix}x&3\\2x&5\end{vmatrix}=5x-6x=-x$$
3. Equate and solve:
    $$-x=-2\ \Rightarrow\ x=2$$

**Shortcut:** A $2\times2$ determinant is $ad-bc$. No expansion needed. time saved: 15s

**Mistake:** Writing the right side as $5x-3\cdot2x$ and then forgetting the bracket gives $5x-6$ instead of $-x$.
