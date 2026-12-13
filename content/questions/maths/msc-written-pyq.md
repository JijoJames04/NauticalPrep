---
id: MSCPYQ-Q021
section: "Maths"
topic: "Numerical Methods"
subtopic: "Errors and significant figures"
difficulty: easy
idealSeconds: 30
source: "MSC Written PYQ for Mariners Assemble (File 24), Q21; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The number $9.089$ is rounded to $3$ significant figures. The round-off error is:

- A) $0.01$
- B) $0.009$
- C) $0.1$
- D) $0.001$

**Answer:** D

**Solution:**
1. Rounded to $3$ significant figures, $9.089\to9.09$.
2. Error $=|9.09-9.089|$.
3. $=0.001$.

**Shortcut:** Subtract the rounded and original numbers. Time saved: 10s

**Mistake:** Reporting the last digit dropped. (The source options 4, 2, 5 and none were replaced.)


---
id: MSCPYQ-Q023
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: medium
idealSeconds: 30
source: "MSC Written PYQ for Mariners Assemble (File 24), Q23; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** If $A$ is a square matrix, then $A+A'$ is:

- A) symmetric
- B) skew-symmetric
- C) diagonal
- D) orthogonal

**Answer:** A

**Solution:**
1. Take the transpose: $(A+A')'=A'+A''$.
2. $A''=A$, so $(A+A')'=A'+A=A+A'$.
3. A matrix equal to its transpose is symmetric. (Similarly $A-A'$ is skew-symmetric.)

**Shortcut:** Sum with own transpose is symmetric. Time saved: 15s

**Mistake:** Choosing skew-symmetric, which is $A-A'$. (The options other than the key were written for this set.)


---
id: MSCPYQ-Q025
section: "Maths"
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: medium
idealSeconds: 50
source: "MSC Written PYQ for Mariners Assemble (File 24), Q25; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** $\displaystyle\int \cos 2x\; e^{\sin 2x}\,dx=$

- A) $e^{\sin 2x}+C$
- B) $\tfrac12 e^{\sin 2x}+C$
- C) $2e^{\sin 2x}+C$
- D) $\tfrac12 e^{\cos 2x}+C$

**Answer:** B

**Solution:**
1. Let $u=\sin 2x$, so $du=2\cos 2x\,dx$.
2. The integral becomes $\tfrac12\int e^{u}\,du$.
3. $=\tfrac12 e^{u}+C=\tfrac12 e^{\sin 2x}+C$.

**Shortcut:** Differentiate the answer: the chain rule gives back the factor 2. Time saved: 25s

**Mistake:** Forgetting the factor from the inner derivative. (The source options were completed for this set.)


---
id: MSCPYQ-Q026
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: medium
idealSeconds: 40
source: "MSC Written PYQ for Mariners Assemble (File 24), Q26; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The function $f:\mathbb{R}\to\mathbb{R}$, $f(x)=3-4x$ is:

- A) one-one but not onto
- B) onto but not one-one
- C) bijective (one-one and onto)
- D) neither one-one nor onto

**Answer:** C

**Solution:**
1. If $f(a)=f(b)$ then $3-4a=3-4b$, so $a=b$: one-one.
2. Any $y$ has $x=(3-y)/4\in\mathbb{R}$: onto.
3. So $f$ is bijective. (The source had two true options, one-one and onto.)

**Shortcut:** A non-constant straight line from R to R is bijective. Time saved: 20s

**Mistake:** Picking only one of the two properties.


---
id: MSCPYQ-Q028
section: "Maths"
topic: "Differential Equations"
subtopic: "Order and degree"
difficulty: hard
idealSeconds: 90
source: "MSC Written PYQ for Mariners Assemble (File 24), Q28; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The degree of the differential equation of all circles in the first quadrant that touch both coordinate axes is:

- A) 1
- B) 3
- C) 4
- D) 2

**Answer:** D

**Solution:**
1. Centre $(a,a)$ and radius $a$: $x^2+y^2-2a(x+y)+a^2=0$.
2. Differentiating gives $a=\dfrac{x+yp}{1+p}$ with $p=dy/dx$. Substituting and clearing $(1+p)^2$ gives a polynomial in $p$ where the coefficient of $p^2$ is $x(x-2y)\neq0$.
3. The highest power of $p$ is $2$, so the degree is $2$ (the order is $1$).

**Shortcut:** One constant means order 1; the highest power of p gives degree. Time saved: 40s

**Mistake:** Giving the order (1) instead of the degree.


---
id: MSCPYQ-Q029
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 30
source: "MSC Written PYQ for Mariners Assemble (File 24), Q29; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The next term of the series $1,5,12,22,\ldots$ is:

- A) $35$
- B) $32$
- C) $34$
- D) $36$

**Answer:** A

**Solution:**
1. First differences: $4,7,10$.
2. Second differences are constant at $3$, so the next difference is $13$.
3. $22+13=35$. (These are pentagonal numbers $n(3n-1)/2$.)

**Shortcut:** Differences go up by 3. Time saved: 15s

**Mistake:** Adding 12 instead of 13.


---
id: MSCPYQ-Q030
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 15
source: "MSC Written PYQ for Mariners Assemble (File 24), Q30; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A row matrix has:

- A) only one column
- B) only one row and any number of columns
- C) one row and one column only
- D) exactly one element

**Answer:** B

**Solution:**
1. A row matrix has order $1\times n$.
2. A matrix with one row and one column is a $1\times1$ matrix, a special case.
3. So the correct description is one row and several columns.

**Shortcut:** Row matrix equals one row. Time saved: 5s

**Mistake:** Choosing the single-element case.


---
id: MSCPYQ-Q031
section: "Maths"
topic: "Trigonometry"
subtopic: "Heights and distances"
difficulty: hard
idealSeconds: 60
source: "MSC Written PYQ for Mariners Assemble (File 24), Q31; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** From a point on level ground the elevation of the top of a tower is $30^\circ$ and of the top of a flagstaff of height $m$ standing on the tower is $45^\circ$. The height of the tower is:

- A) $m(\sqrt3+1)$
- B) $m\sqrt3$
- C) $\dfrac{m(\sqrt3+1)}{2}$
- D) $\dfrac{m}{\sqrt3}$

**Answer:** C

**Solution:**
1. Let the tower be $h$ and the distance $d$. $\tan30^\circ=h/d$ gives $d=h\sqrt3$.
2. $\tan45^\circ=(h+m)/d=1$, so $h+m=h\sqrt3$.
3. $h=\dfrac{m}{\sqrt3-1}=\dfrac{m(\sqrt3+1)}{2}$. (The source option lacked the factor $\tfrac12$.)

**Shortcut:** Rationalise m over (root 3 minus 1). Time saved: 30s

**Mistake:** Dropping the denominator 2 when rationalising.


---
id: MSCPYQ-Q039
section: "Maths"
topic: "Trigonometry"
subtopic: "Inverse trigonometric functions"
difficulty: easy
idealSeconds: 20
source: "MSC Written PYQ for Mariners Assemble (File 24), Q39; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** If $f(x)=\tan x$ on $\left(-\tfrac\pi2,\tfrac\pi2\right)$, then $f^{-1}(1)=$

- A) $\dfrac\pi2$
- B) $\dfrac\pi3$
- C) $0$
- D) $\dfrac\pi4$

**Answer:** D

**Solution:**
1. $f^{-1}(1)$ is the angle with $\tan x=1$ in the principal range.
2. $\tan\dfrac\pi4=1$.
3. So $f^{-1}(1)=\dfrac\pi4$.

**Shortcut:** tan of 45 degrees is 1. Time saved: 5s

**Mistake:** Choosing pi over 2, where tan is undefined.


---
id: MSCPYQ-Q056
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: medium
idealSeconds: 30
source: "MSC Written PYQ for Mariners Assemble (File 24), Q56; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The function $f(x)=\dfrac1x$ defined on $\mathbb{R}$ is:

- A) not defined at $x=0$
- B) bijective
- C) one-one only
- D) onto

**Answer:** A

**Solution:**
1. $f(0)$ does not exist.
2. So $f$ is not a function on all of $\mathbb{R}$.
3. It is defined, and bijective, only on $\mathbb{R}\setminus\{0\}$.

**Shortcut:** Look for the zero in the denominator. Time saved: 10s

**Mistake:** Calling it bijective without checking the domain.


---
id: MSCPYQ-Q057
section: "Maths"
topic: "Probability"
subtopic: "Binomial distribution"
difficulty: easy
idealSeconds: 20
source: "MSC Written PYQ for Mariners Assemble (File 24), Q57; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The standard deviation of a binomial distribution is:

- A) $\sqrt{np}$
- B) $\sqrt{npq}$
- C) $npq$
- D) $np^2$

**Answer:** B

**Solution:**
1. Mean $=np$.
2. Variance $=npq$ with $q=1-p$.
3. Standard deviation $=\sqrt{npq}$.

**Shortcut:** Root of np q. Time saved: 5s

**Mistake:** Using root of np, which is the Poisson value.


---
id: MSCPYQ-Q058
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: medium
idealSeconds: 25
source: "MSC Written PYQ for Mariners Assemble (File 24), Q58; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** If $f:A\to B$ and $g:B\to C$ are bijective, then $(g\circ f)^{-1}=$

- A) $g^{-1}\circ f^{-1}$
- B) $g\circ f$
- C) $f^{-1}\circ g^{-1}$
- D) $f\circ g$

**Answer:** C

**Solution:**
1. To undo $g\circ f$, first undo $g$ (the last step), then undo $f$.
2. That is $f^{-1}\circ g^{-1}$.
3. Socks and shoes: the order reverses.

**Shortcut:** Reverse the order of the inverses. Time saved: 10s

**Mistake:** Keeping the original order.


---
id: MSCPYQ-Q061
section: "Maths"
topic: "Numerical Methods"
subtopic: "Errors and significant figures"
difficulty: easy
idealSeconds: 20
source: "MSC Written PYQ for Mariners Assemble (File 24), Q61; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The number of significant figures in $9.089$ is:

- A) 3
- B) 5
- C) 2
- D) 4

**Answer:** D

**Solution:**
1. All non-zero digits are significant.
2. The zero between $9$ and $8$ is also significant.
3. So the digits $9,0,8,9$ give $4$.

**Shortcut:** Zeros between digits count. Time saved: 5s

**Mistake:** Dropping the zero in the middle.


---
id: MSCPYQ-Q088
section: "Maths"
topic: "Conic Sections"
subtopic: "Parabola"
difficulty: easy
idealSeconds: 25
source: "MSC Written PYQ for Mariners Assemble (File 24), Q88; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The vertex of the parabola $y=4(x+1)^2$ is:

- A) $(-1,0)$
- B) $(1,0)$
- C) $(0,-1)$
- D) $(-1,4)$

**Answer:** A

**Solution:**
1. Compare with $y=a(x-h)^2+k$.
2. $h=-1$ and $k=0$.
3. The vertex is $(-1,0)$.

**Shortcut:** Flip the sign of the number inside the bracket. Time saved: 10s

**Mistake:** Reading the vertex as (1, 0).


---
id: MSCPYQ-Q089
section: "Maths"
topic: "Probability"
subtopic: "Conditional probability"
difficulty: hard
idealSeconds: 70
source: "MSC Written PYQ for Mariners Assemble (File 24), Q89; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A box has $10$ fruits, $4$ of them rotten. Two are drawn together. Given that at least one is good, the probability that both are good is:

- A) $\dfrac2{13}$
- B) $\dfrac5{13}$
- C) $\dfrac2{15}$
- D) $\dfrac4{13}$

**Answer:** B

**Solution:**
1. $P(\text{both good})=\dfrac{\binom62}{\binom{10}2}=\dfrac{15}{45}$.
2. $P(\text{at least one good})=1-\dfrac{\binom42}{\binom{10}2}=\dfrac{39}{45}$.
3. Conditional probability $=\dfrac{15}{39}=\dfrac5{13}$. (The source stem said "the other is good", which means the same.)

**Shortcut:** Divide the both-good count by 39 of 45. Time saved: 30s

**Mistake:** Using 5/9, which would be the case if the first draw is known to be good.


---
id: MSCPYQ-Q094
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: medium
idealSeconds: 40
source: "MSC Written PYQ for Mariners Assemble (File 24), Q94; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** If $f(x)=3-3x$, then $f(f(x))=$

- A) $6-9x$
- B) $9x+6$
- C) $9x-6$
- D) $x$

**Answer:** C

**Solution:**
1. $f(f(x))=3-3(3-3x)$.
2. $=3-9+9x$.
3. $=9x-6$. (The source options did not include this value.)

**Shortcut:** Substitute the whole expression into f. Time saved: 20s

**Mistake:** Distributing the minus sign wrongly.


---
id: MSCPYQ-Q096
section: "Maths"
topic: "Algebra"
subtopic: "Systems of equations"
difficulty: medium
idealSeconds: 50
source: "MSC Written PYQ for Mariners Assemble (File 24), Q96; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The system $2x+y=4$, $3x+2y=2$, $x+y=-2$ has:

- A) no solution
- B) two solutions
- C) infinitely many solutions
- D) exactly one solution

**Answer:** D

**Solution:**
1. Solve the first two: $x=6$, $y=-8$.
2. Check the third: $6-8=-2$.
3. All three lines meet at one point.

**Shortcut:** Solve two, test the third. Time saved: 25s

**Mistake:** Assuming three equations in two unknowns are inconsistent.


---
id: MSCPYQ-Q137
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: hard
idealSeconds: 60
source: "MSC Written PYQ for Mariners Assemble (File 24), Q137; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: msc-dns
company: msc
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The points $A(5,-4,2)$, $B(4,-3,1)$, $C(7,-6,4)$ and $D(8,-7,5)$ are:

- A) collinear
- B) the vertices of a parallelogram
- C) the vertices of a rhombus
- D) the vertices of a rectangle

**Answer:** A

**Solution:**
1. $\overrightarrow{AB}=(-1,1,-1)$, $\overrightarrow{AC}=(2,-2,2)$ and $\overrightarrow{AD}=(3,-3,3)$.
2. $\overrightarrow{AC}=-2\,\overrightarrow{AB}$ and $\overrightarrow{AD}=-3\,\overrightarrow{AB}$, so all three vectors are parallel.
3. All four points lie on one line. (The source claimed a parallelogram, which is wrong because $\overrightarrow{AB}\times\overrightarrow{BC}=0$.)

**Shortcut:** Check whether the difference vectors are multiples of each other. Time saved: 30s

**Mistake:** Matching opposite sides and calling it a parallelogram without checking for a degenerate case.
