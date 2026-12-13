---
id: IMU24-M02
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M02."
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
**Q.** If $\dbinom{2n}{3}:\dbinom{n}{3}=11:1$, then $n$ equals:

- A) $5$
- B) $6$
- C) $7$
- D) $8$

**Answer:** B

**Solution:**
1. Write both combinations as products:
    $$\dfrac{\binom{2n}{3}}{\binom{n}{3}}=\dfrac{2n(2n-1)(2n-2)}{n(n-1)(n-2)}$$
2. Cancel $n$ and $(n-1)$ using $2n-2=2(n-1)$:
    $$\dfrac{4(2n-1)}{n-2}=11$$
3. Solve the linear equation:
    $$8n-4=11n-22\;\Rightarrow\;n=6$$

**Shortcut:** Cancel $n$ and $(n-1)$ early. The ratio collapses to a linear equation. time saved: 35s

**Mistake:** Expanding both binomials fully instead of cancelling.


---
id: IMU24-M04
section: "Maths"
topic: "Calculus"
subtopic: "Tangents and normals"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M04."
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
**Q.** The tangent to $f(x)=\sqrt{8-2x}$ has slope $-\tfrac14$ at the point whose abscissa is:

- A) $-4$
- B) $4$
- C) $-2$
- D) $0$

**Answer:** A

**Solution:**
1. Differentiate:
    $$f'(x)=\dfrac{-2}{2\sqrt{8-2x}}=-\dfrac{1}{\sqrt{8-2x}}$$
2. Set the slope equal to $-\tfrac14$:
    $$\sqrt{8-2x}=4$$
3. Square and solve:
    $$8-2x=16\;\Rightarrow\;x=-4$$

**Shortcut:** The negative sign already matches, so only $\sqrt{8-2x}=4$ remains. time saved: 30s

**Mistake:** Forgetting the chain-rule factor $-2$.


---
id: IMU24-M05
section: "Maths"
topic: "Relations and Functions"
subtopic: "Domain, range and parity"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M05."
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
**Q.** The domain of $f(x)=\dfrac{1}{\log_{10}(1-x)}+\sqrt{x+2}$ is:

- A) $[-2,1)-\{0\}$
- B) $[-2,1]$
- C) $(-2,1)-\{0\}$
- D) $[-2,\infty)-\{0\}$

**Answer:** A

**Solution:**
1. Square root needs a non-negative radicand:
    $$x+2\ge0\;\Rightarrow\;x\ge-2$$
2. The logarithm needs a positive argument:
    $$1-x>0\;\Rightarrow\;x<1$$
3. The denominator must be non-zero, and $\log_{10}(1-x)=0$ when $1-x=1$:
    $$x\neq0$$
4. Intersect all three conditions:
    $$[-2,1)-\{0\}$$

**Shortcut:** Three checks: radicand $\ge0$, log argument $>0$, denominator $\ne0$. time saved: 35s

**Mistake:** Forgetting to remove $x=0$, where $\log_{10}1=0$.


---
id: IMU24-M06
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M06."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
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
**Q.** If $A$ is a skew-symmetric matrix, then $A^{2024}$ is:

- A) a symmetric matrix
- B) a skew-symmetric matrix
- C) an orthogonal matrix
- D) the identity matrix

**Answer:** A

**Solution:**
1. Transpose of a square:
    $$(A^{2})^{T}=(A^{T})^{2}$$
2. Use $A^{T}=-A$:
    $$(A^{T})^{2}=(-A)^{2}=A^{2}$$
3. So every even power is symmetric. The exponent $2024$ is even:
    $$(A^{2024})^{T}=A^{2024}$$

**Shortcut:** Even power of a skew-symmetric matrix is symmetric; odd power stays skew-symmetric. time saved: 25s

**Mistake:** Believing the skew-symmetry carries over to every power.


---
id: IMU24-M07
section: "Maths"
topic: "Relations and Functions"
subtopic: "Relations"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M07."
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
**Q.** The relation $R$ on $\mathbb{R}$ is defined by $a\,R\,b\iff a\ge b$. Which statement is correct?

- A) $R$ is symmetric and transitive
- B) $R$ is an equivalence relation
- C) $R$ is symmetric but not reflexive
- D) $R$ is reflexive and transitive but not symmetric

**Answer:** D

**Solution:**
1. Reflexive: every real number satisfies
    $$a\ge a\;\checkmark$$
2. Transitive:
    $$a\ge b,\;b\ge c\;\Rightarrow\;a\ge c\;\checkmark$$
3. Not symmetric, for example
    $$5\ge3\ \text{but}\ 3\not\ge5$$

**Shortcut:** $\ge$ is a partial order: reflexive, antisymmetric, transitive. time saved: 25s

**Mistake:** Calling any relation with an equals sign inside it symmetric.


---
id: IMU24-M10
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M10."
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
**Q.** Let $A$ be of order $m\times n$. If both $AB'$ and $B'A$ are defined, the order of $B$ is:

- A) $m\times n$
- B) $n\times m$
- C) $m\times m$
- D) $n\times n$

**Answer:** A

**Solution:**
1. $AB'$ is defined, so $B'$ has $n$ rows:
    $$B'\ \text{is}\ n\times ?$$
2. $B'A$ is defined, so $B'$ has $m$ columns:
    $$B'\ \text{is}\ n\times m$$
3. Transpose back:
    $$B\ \text{is}\ m\times n$$

**Shortcut:** Both products defined forces $B$ to have the same order as $A$. time saved: 20s

**Mistake:** Forgetting that $B'$, not $B$, is the matrix multiplied.


---
id: IMU24-M12
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M12."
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
**Q.** If $n(A)=2$ and $n(B\cup C)=3$, then $n\big[(A\times B)\cup(A\times C)\big]$ equals:

- A) $5$
- B) $6$
- C) $8$
- D) $9$

**Answer:** B

**Solution:**
1. The Cartesian product distributes over union:
    $$(A\times B)\cup(A\times C)=A\times(B\cup C)$$
2. Count of a product is the product of counts:
    $$n\big[A\times(B\cup C)\big]=n(A)\cdot n(B\cup C)$$
3. Substitute:
    $$2\times3=6$$

**Shortcut:** Merge the union first: $A\times(B\cup C)$. time saved: 20s

**Mistake:** Adding $2+3=5$.


---
id: IMU24-M13
section: "Maths"
topic: "Calculus"
subtopic: "Definite integrals"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M13."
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
**Q.** $\displaystyle\int_{0}^{3}[x]\,dx$, where $[x]$ is the greatest integer function, equals:

- A) $2$
- B) $3$
- C) $4$
- D) $6$

**Answer:** B

**Solution:**
1. Split at each integer where the step changes:
    $$\int_0^3[x]\,dx=\int_0^1 0\,dx+\int_1^2 1\,dx+\int_2^3 2\,dx$$
2. Each piece is a rectangle of width $1$:
    $$0\times1+1\times1+2\times1$$
3. Total:
    $$0+1+2=3$$

**Shortcut:** $[x]$ is a staircase; add the rectangle areas. time saved: 25s

**Mistake:** Taking $[x]=x$ and integrating to $4.5$.


---
id: IMU24-M14
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 70
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M14."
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
**Q.** Five sticks of lengths $1,3,5,7,9$ ft are given and three are chosen at random. The probability that they form a triangle is:

- A) $\dfrac{1}{10}$
- B) $\dfrac{3}{10}$
- C) $\dfrac{2}{5}$
- D) $\dfrac{1}{2}$

**Answer:** B

**Solution:**
1. Total selections:
    $$\binom53=10$$
2. Triangle inequality: the two shorter sides must sum to more than the longest. Checking all ten triples gives only
    $$(3,5,7),\ (3,7,9),\ (5,7,9)$$
3. Probability:
    $$P=\dfrac{3}{10}$$

**Shortcut:** Check only (smallest + middle) $>$ largest. time saved: 35s

**Mistake:** Missing that $(3,5,9)$ fails since $8<9$.


---
id: IMU24-M15
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M15."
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
**Q.** If $P(A)=\dfrac12$, $P(B)=\dfrac13$ and $P(A\cap B)=\dfrac1{12}$, then $P(A'\cap B')$ equals:

- A) $\dfrac14$
- B) $\dfrac{5}{12}$
- C) $\dfrac12$
- D) $\dfrac34$

**Answer:** A

**Solution:**
1. De Morgan's law:
    $$A'\cap B'=(A\cup B)'$$
2. Addition rule:
    $$P(A\cup B)=\dfrac12+\dfrac13-\dfrac1{12}=\dfrac{6+4-1}{12}=\dfrac34$$
3. Complement:
    $$P(A'\cap B')=1-\dfrac34=\dfrac14$$

**Shortcut:** Find $P(A\cup B)$, then subtract from $1$. time saved: 30s

**Mistake:** Stopping at $P(A\cup B)=\tfrac34$.


---
id: IMU24-M16
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: easy
idealSeconds: 35
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M16."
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
**Q.** The vectors $2\hat i-\hat j+2\hat k$ and $3\hat i+\lambda\hat j+\hat k$ are perpendicular. Then $\lambda$ is:

- A) $4$
- B) $6$
- C) $8$
- D) $-8$

**Answer:** C

**Solution:**
1. Perpendicular means zero dot product:
    $$\vec a\cdot\vec b=0$$
2. Expand:
    $$(2)(3)+(-1)(\lambda)+(2)(1)=6-\lambda+2$$
3. Solve:
    $$8-\lambda=0\;\Rightarrow\;\lambda=8$$

**Shortcut:** Multiply matching components and add. time saved: 15s

**Mistake:** Dropping the minus sign on the $\hat j$ component.


---
id: IMU24-M19
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 25
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M19."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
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
**Q.** If $A$ is a $3\times3$ invertible matrix, the order of $(A^{2})^{-1}$ is:

- A) $3\times3$
- B) $9\times9$
- C) $6\times6$
- D) $3\times1$

**Answer:** A

**Solution:**
1. A product of square matrices of the same order keeps that order:
    $$A^{2}\ \text{is}\ 3\times3$$
2. The inverse of a square matrix has the same order:
    $$(A^{2})^{-1}\ \text{is}\ 3\times3$$
3. Order is not squared.

**Shortcut:** Powers and inverses of a square matrix never change its order. time saved: 10s

**Mistake:** Squaring the order to $9\times9$.


---
id: IMU24-M20
section: "Maths"
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: medium
idealSeconds: 50
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M20."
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
**Q.** $\displaystyle\int\dfrac{dx}{(x+2)(x+1)}$ equals:

- A) $\ln\left|\dfrac{x+2}{x+1}\right|+C$
- B) $\ln|(x+1)(x+2)|+C$
- C) $\ln\left|\dfrac{x+1}{x+2}\right|+C$
- D) $\dfrac{1}{(x+1)(x+2)}+C$

**Answer:** C

**Solution:**
1. Partial fractions:
    $$\dfrac{1}{(x+1)(x+2)}=\dfrac{1}{x+1}-\dfrac{1}{x+2}$$
2. Integrate each term:
    $$\ln|x+1|-\ln|x+2|+C$$
3. Combine with the quotient rule of logs:
    $$\ln\left|\dfrac{x+1}{x+2}\right|+C$$

**Shortcut:** For $\frac1{(x+a)(x+b)}$ with $b-a=1$ the split is $\frac1{x+a}-\frac1{x+b}$. time saved: 25s

**Mistake:** Swapping numerator and denominator inside the log.


---
id: IMU24-M22
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: easy
idealSeconds: 25
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M22."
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
**Q.** A line makes angles $\alpha,\beta,\gamma$ with the coordinate axes. Then $\cos^{2}\alpha+\cos^{2}\beta+\cos^{2}\gamma$ equals:

- A) $1$
- B) $2$
- C) $3$
- D) $0$

**Answer:** A

**Solution:**
1. Direction cosines are $l,m,n$ with $l=\cos\alpha$ and so on.
2. They satisfy:
    $$l^{2}+m^{2}+n^{2}=1$$
3. Hence:
    $$\cos^{2}\alpha+\cos^{2}\beta+\cos^{2}\gamma=1$$

**Shortcut:** Direction cosines: squares sum to $1$. Also $\sin^2$ sum is $2$ and $\cos2\alpha+\cos2\beta+\cos2\gamma=-1$. time saved: 10s

**Mistake:** Confusing with $\sin^{2}$ sum, which is $2$.


---
id: IMU24-M24
section: "Maths"
topic: "Binomial Theorem"
subtopic: "General term"
difficulty: hard
idealSeconds: 80
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M24."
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
**Q.** The coefficients of the 2nd, 3rd and 4th terms in the expansion of $(1+x)^{n}$ are in A.P. Then $n$ equals:

- A) $5$
- B) $6$
- C) $7$
- D) $8$

**Answer:** C

**Solution:**
1. The coefficients are $\binom n1,\binom n2,\binom n3$. A.P. condition:
    $$2\binom n2=\binom n1+\binom n3$$
2. Expand and divide by $n$:
    $$n-1=1+\dfrac{(n-1)(n-2)}{6}\;\Rightarrow\;6n-12=n^{2}-3n+2$$
3. Solve:
    $$n^{2}-9n+14=0\;\Rightarrow\;(n-7)(n-2)=0$$
4. $n=2$ has no fourth term, so reject it:
    $$n=7$$

**Shortcut:** Test the options: $n=7$ gives $7,21,35$, common difference $14$. time saved: 45s

**Mistake:** Accepting $n=2$, where the fourth term does not exist.


---
id: IMU24-M25
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: easy
idealSeconds: 30
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M25."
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
**Q.** The foot of the perpendicular from the point $(2,5,7)$ on the $x$-axis is:

- A) $(2,0,0)$
- B) $(0,5,0)$
- C) $(0,0,7)$
- D) $(2,5,0)$

**Answer:** A

**Solution:**
1. Any point on the $x$-axis has the form $(t,0,0)$.
2. The vector from it to $P$ must be perpendicular to the axis direction $(1,0,0)$:
    $$(2-t,5,7)\cdot(1,0,0)=2-t=0$$
3. So $t=2$.
    $$\text{Foot}=(2,0,0),\quad \text{length}=\sqrt{5^{2}+7^{2}}=\sqrt{74}$$

**Shortcut:** Foot on the $x$-axis keeps $x$ and zeroes $y$ and $z$. time saved: 15s

**Mistake:** Choosing $(2,5,0)$, which is the foot on the $xy$-plane.


---
id: IMU24-M26
section: "Maths"
topic: "Complex Numbers"
subtopic: "Equality and algebra"
difficulty: easy
idealSeconds: 35
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M26."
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
**Q.** If $3x+i(4x-y)=9+i$ with $x,y$ real, then $(x,y)$ is:

- A) $(3,11)$
- B) $(3,13)$
- C) $(1,3)$
- D) $(3,-11)$

**Answer:** A

**Solution:**
1. Equate real parts:
    $$3x=9\;\Rightarrow\;x=3$$
2. Equate imaginary parts:
    $$4x-y=1$$
3. Substitute $x=3$:
    $$12-y=1\;\Rightarrow\;y=11$$

**Shortcut:** Two complex numbers are equal only when real and imaginary parts match separately. time saved: 15s

**Mistake:** Mixing real and imaginary terms into one equation.


---
id: IMU24-M27
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M27."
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
**Q.** The slopes of the lines making an angle of $45^\circ$ with the line $3x-y=5$ are:

- A) $-2$ and $\tfrac12$
- B) $2$ and $-\tfrac12$
- C) $-3$ and $\tfrac13$
- D) $\tfrac12$ and $3$

**Answer:** A

**Solution:**
1. Slope of the given line:
    $$m_1=3$$
2. Angle formula with $\tan45^\circ=1$:
    $$\left|\dfrac{m-3}{1+3m}\right|=1$$
3. Take both signs:
    $$m-3=1+3m\Rightarrow m=-2;\qquad m-3=-(1+3m)\Rightarrow m=\tfrac12$$

**Shortcut:** The modulus gives $\pm$, hence two lines. time saved: 30s

**Mistake:** Using only one sign and finding a single slope.


---
id: IMU24-M28
section: "Maths"
topic: "Calculus"
subtopic: "Definite integrals"
difficulty: hard
idealSeconds: 70
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M28."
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
**Q.** $\displaystyle\int_{0}^{\pi}\sin^{4}x\,dx$ equals:

- A) $\dfrac{3\pi}{8}$
- B) $\dfrac{3\pi}{16}$
- C) $\dfrac{\pi}{2}$
- D) $\dfrac{3\pi}{4}$

**Answer:** A

**Solution:**
1. Symmetry about $\pi/2$ doubles the half-range integral:
    $$\int_0^{\pi}\sin^{4}x\,dx=2\int_0^{\pi/2}\sin^{4}x\,dx$$
2. Wallis formula for $n=4$:
    $$\int_0^{\pi/2}\sin^{4}x\,dx=\dfrac34\cdot\dfrac12\cdot\dfrac\pi2=\dfrac{3\pi}{16}$$
3. Double it:
    $$\dfrac{3\pi}{8}$$

**Shortcut:** Wallis: even power gives $\frac{n-1}{n}\cdot\frac{n-3}{n-2}\cdots\frac12\cdot\frac\pi2$; double for $0$ to $\pi$. time saved: 40s

**Mistake:** Forgetting the factor $2$ and answering $3\pi/16$.


---
id: IMU24-M29
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 50
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M29."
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
**Q.** The line $2x-3y+17=0$ is perpendicular to the line joining $(7,17)$ and $(15,\beta)$. Then $\beta$ equals:

- A) $5$
- B) $-5$
- C) $12$
- D) $29$

**Answer:** A

**Solution:**
1. Slope of the given line:
    $$m_1=\dfrac23$$
2. Perpendicular slope:
    $$m_2=-\dfrac32$$
3. Slope through the two points:
    $$\dfrac{\beta-17}{15-7}=-\dfrac32\;\Rightarrow\;\beta-17=-12\;\Rightarrow\;\beta=5$$

**Shortcut:** Perpendicular slopes multiply to $-1$. time saved: 25s

**Mistake:** Using the slope $2/3$ instead of its negative reciprocal.


---
id: IMU24-M31
section: "Maths"
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: hard
idealSeconds: 80
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), M31."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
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
**Q.** $\displaystyle\int e^{-4x}\cos x\,dx$ equals:

- A) $-\dfrac{1}{17}e^{-4x}\,(4\cos x+\sin x)+C$
- B) $\dfrac{1}{17}e^{-4x}\,(4\cos x+\sin x)+C$
- C) $\dfrac{1}{15}e^{-4x}\,(\sin x-4\cos x)+C$
- D) $-\dfrac{1}{17}e^{-4x}\,(4\cos x-\sin x)+C$

**Answer:** D

**Solution:**
1. Standard result:
    $$\int e^{ax}\cos bx\,dx=\dfrac{e^{ax}\,(a\cos bx+b\sin bx)}{a^{2}+b^{2}}+C$$
2. Put $a=-4$ and $b=1$:
    $$\dfrac{e^{-4x}\,(-4\cos x+\sin x)}{16+1}$$
3. Factor the minus sign:
    $$-\dfrac{1}{17}e^{-4x}\,(4\cos x-\sin x)+C$$
4. Check by differentiating: the $\cos x$ coefficient is $\tfrac{4\cdot4+1}{17}=1$ and the $\sin x$ terms cancel.

**Shortcut:** Memorise the $e^{ax}\cos bx$ and $e^{ax}\sin bx$ formulas; denominator is $a^2+b^2$. time saved: 50s

**Mistake:** Using $a^2-b^2$ in the denominator.

