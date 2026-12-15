---
id: IMUQP-MA01
section: "Maths"
topic: "Complex Numbers"
subtopic: "Cube roots of unity"
difficulty: medium
idealSeconds: 45
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q01. Source option dropped to fit four: a duplicate '2'."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The value of $\left(\dfrac{-1+i\sqrt3}{2}\right)^{100}+\left(\dfrac{-1-i\sqrt3}{2}\right)^{100}$ is:

- A) $-1$
- B) $0$
- C) $1$
- D) $2$

**Answer:** A

**Solution:**
1. The two numbers are the complex cube roots of unity:
    $$\omega=\dfrac{-1+i\sqrt3}{2},\qquad\omega^2=\dfrac{-1-i\sqrt3}{2}$$
2. Reduce the exponents using $\omega^3=1$, since $100=3\times33+1$ and $200=3\times66+2$:
    $$\omega^{100}+\omega^{200}=\omega+\omega^2$$
3. Because $1+\omega+\omega^2=0$:
    $$\omega+\omega^2=-1$$

**Shortcut:** Reduce every exponent modulo 3 first. time saved: 25s

**Mistake:** Reducing the exponent modulo 2 instead of 3.


---
id: IMUQP-MA02
section: "Maths"
topic: "Complex Numbers"
subtopic: "Modulus, conjugate and powers"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q02. Source option dropped to fit four: 13."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The modulus of $2+i\sqrt3$ is:

- A) $\sqrt{13}$
- B) $\sqrt3$
- C) $7$
- D) $\sqrt7$

**Answer:** D

**Solution:**
1. Modulus formula:
    $$|a+ib|=\sqrt{a^2+b^2}$$
2. Substitute $a=2$, $b=\sqrt3$:
    $$|z|=\sqrt{2^2+(\sqrt3)^2}=\sqrt{4+3}$$
3. Result:
    $$|z|=\sqrt7$$

**Shortcut:** Square the coefficient of $i$ before adding. time saved: 8s

**Mistake:** Squaring $\sqrt3$ as 9 and getting $\sqrt{13}$.


---
id: IMUQP-MA03
section: "Maths"
topic: "Complex Numbers"
subtopic: "Polar form and argument"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q03. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** If $a=3+i$ and $z=2-3i$, the points representing $az$, $3az$ and $-az$ in the Argand plane are:

- A) the vertices of a right-angled triangle
- B) the vertices of an equilateral triangle
- C) collinear
- D) the vertices of an isosceles triangle

**Answer:** C

**Solution:**
1. Compute $w=az$:
    $$w=(3+i)(2-3i)=6-9i+2i-3i^2=9-7i\neq0$$
2. The three points are $w$, $3w$ and $-w$, which are real multiples of the same complex number.
3. Real multiples of $w$ lie on the same straight line through the origin, so the points are collinear.

**Shortcut:** Real multiples of one complex number are always collinear with the origin. time saved: 30s

**Mistake:** Rotating instead of scaling: only multiplying by $i$ rotates.


---
id: IMUQP-MA04
section: "Maths"
topic: "Algebra"
subtopic: "Polynomials"
difficulty: easy
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q04."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Factorise $2x^2+3x+1$.

- A) $(x-1)(2x+1)$
- B) $(x+1)(2x+1)$
- C) $(x-1)(x+1)$
- D) $(2x+1)(2x-1)$

**Answer:** B

**Solution:**
1. Split the middle term: the product is $2\times1=2$ and the sum is 3, so use 2 and 1.
2. Rewrite and group:
    $$2x^2+2x+x+1=2x(x+1)+1(x+1)$$
3. Factorise:
    $$(x+1)(2x+1)$$

**Shortcut:** Expand each option to check. time saved: 12s

**Mistake:** Choosing a pair with the wrong sign.


---
id: IMUQP-MA05
section: "Maths"
topic: "Complex Numbers"
subtopic: "Polar form and argument"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q05. Source options (a) and (d) were identical."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** If $x=\cos\theta+i\sin\theta$, then $x^n+\dfrac1{x^n}=$

- A) $2\cos n\theta$
- B) $2i\sin n\theta$
- C) $2\sin n\theta$
- D) $\sin n\theta\cos n\theta$

**Answer:** A

**Solution:**
1. De Moivre's theorem:
    $$x^n=\cos n\theta+i\sin n\theta,\qquad x^{-n}=\cos n\theta-i\sin n\theta$$
2. Add the two expressions; the imaginary parts cancel.
3. Result:
    $$x^n+\dfrac1{x^n}=2\cos n\theta$$

**Shortcut:** The sum gives $2\cos n\theta$; the difference gives $2i\sin n\theta$. time saved: 15s

**Mistake:** Using the difference formula.


---
id: IMUQP-MA06
section: "Maths"
topic: "Complex Numbers"
subtopic: "Modulus, conjugate and powers"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q06. Source option dropped to fit four: 1."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The value of $i+i^{22}+i^{23}+i^{24}+i^{25}$ is:

- A) $0$
- B) $-i$
- C) $-1$
- D) $i$

**Answer:** D

**Solution:**
1. Powers of $i$ repeat every 4: $i,-1,-i,1$. Reduce each exponent modulo 4.
2. So:
    $$i^{22}=i^2=-1,\quad i^{23}=i^3=-i,\quad i^{24}=1,\quad i^{25}=i$$
3. Sum:
    $$i-1-i+1+i=i$$

**Shortcut:** Cycle of four: $i,-1,-i,1$. time saved: 20s

**Mistake:** Reducing the exponent modulo 2.


---
id: IMUQP-MA07
section: "Maths"
topic: "Algebra"
subtopic: "Quadratic equations"
difficulty: easy
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q07. Source option dropped to fit four: $x^2-x+7=0$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The quadratic equation whose roots are $\pm i\sqrt7$ is:

- A) $x^2-7=0$
- B) $x^2+x+7=0$
- C) $x^2+7=0$
- D) $x^2-x-7=0$

**Answer:** C

**Solution:**
1. Sum of the roots:
    $$i\sqrt7+(-i\sqrt7)=0$$
2. Product of the roots:
    $$(i\sqrt7)(-i\sqrt7)=-i^2\times7=7$$
3. Equation:
    $$x^2-(\text{sum})x+\text{product}=x^2+7=0$$

**Shortcut:** Roots $\pm i\sqrt k$ give $x^2+k=0$. time saved: 12s

**Mistake:** Choosing $x^2-7=0$, whose roots are real.


---
id: IMUQP-MA08
section: "Maths"
topic: "Complex Numbers"
subtopic: "Cube roots of unity"
difficulty: medium
idealSeconds: 50
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q08. Source option dropped to fit four: $-32$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** If $\omega$ is a complex cube root of unity, the value of $(1-\omega)(1-\omega^2)(1-\omega^4)(1-\omega^8)$ is:

- A) $-9$
- B) $9$
- C) $16$
- D) $32$

**Answer:** B

**Solution:**
1. Reduce the powers using $\omega^3=1$: $\omega^4=\omega$ and $\omega^8=\omega^2$. So the product is:
    $$\left[(1-\omega)(1-\omega^2)\right]^2$$
2. Expand with $\omega+\omega^2=-1$ and $\omega^3=1$:
    $$(1-\omega)(1-\omega^2)=1-(\omega+\omega^2)+\omega^3=1+1+1=3$$
3. Result:
    $$3^2=9$$

**Shortcut:** Reduce exponents mod 3, then use $1+\omega+\omega^2=0$. time saved: 25s

**Mistake:** Forgetting that $\omega^4=\omega$.


---
id: IMUQP-MA09
section: "Maths"
topic: "Complex Numbers"
subtopic: "Cube roots of unity"
difficulty: medium
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q09. Source option (b) 'G.P. with common difference' was meaningless and the order of the roots was unstated; options and stem tidied."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The cube roots of unity $1,\ \omega,\ \omega^2$ (in this order) are:

- A) in G.P. with common ratio $\omega$
- B) in A.P. with common difference $\omega$
- C) in A.P. with common difference $\omega^2$
- D) in H.P.

**Answer:** A

**Solution:**
1. Each term is the previous term multiplied by $\omega$.
2. Check the ratios:
    $$\dfrac{\omega}{1}=\omega,\qquad\dfrac{\omega^2}{\omega}=\omega$$
3. A constant ratio means a G.P. with common ratio $\omega$; the differences $\omega-1$ and $\omega^2-\omega$ are not equal.

**Shortcut:** Multiply by $\omega$ to go to the next root. time saved: 10s

**Mistake:** Calling it an A.P.


---
id: IMUQP-MA10
section: "Maths"
topic: "Complex Numbers"
subtopic: "Polar form and argument"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q10. Source option printed the closed interval [-pi, pi]; the standard principal range is (-pi, pi]. Source option dropped to fit four: $[-\\pi/2,\\pi/2]$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The principal value of $\arg z$ lies in:

- A) $[0,\pi/2]$
- B) $[0,\pi]$
- C) $[-\pi,0]$
- D) $(-\pi,\pi]$

**Answer:** D

**Solution:**
1. The principal argument is measured from the positive real axis.
2. By convention it takes values greater than $-\pi$ and up to $\pi$.
3. The interval $[0,\pi]$ is the range of $\cos^{-1}$, not of $\arg$.

**Shortcut:** Principal argument: $(-\pi,\pi]$. time saved: 8s

**Mistake:** Choosing $[0,\pi]$.


---
id: IMUQP-MA11
section: "Maths"
topic: "Conic Sections"
subtopic: "Parabola"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q11. Source option dropped to fit four: $x=9$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The axis of the parabola $y^2-2y+8x-23=0$ is:

- A) $y=-1$
- B) $x=-3$
- C) $y=1$
- D) $x=3$

**Answer:** C

**Solution:**
1. Complete the square in $y$:
    $$(y-1)^2=-8x+24=-8(x-3)$$
2. The vertex is $(3,1)$ and the parabola opens to the left.
3. The axis passes through the vertex parallel to the $x$-axis, so it is $y=1$.

**Shortcut:** Axis of $(y-k)^2=4a(x-h)$ is $y=k$. time saved: 20s

**Mistake:** Choosing $x=3$, the tangent at the vertex.


---
id: IMUQP-MA12
section: "Maths"
topic: "Conic Sections"
subtopic: "Ellipse"
difficulty: hard
idealSeconds: 75
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q12. The source printed '=' where '+' belongs in the constant term (+116). Source option dropped to fit four: $\\dfrac4{55}$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The eccentricity of the conic $9x^2+5y^2-54x-40y+116=0$ is:

- A) $\dfrac13$
- B) $\dfrac23$
- C) $\dfrac49$
- D) $\dfrac2{\sqrt5}$

**Answer:** B

**Solution:**
1. Complete both squares:
    $$9(x-3)^2+5(y-4)^2=81+80-116=45$$
2. Divide by 45:
    $$\dfrac{(x-3)^2}{5}+\dfrac{(y-4)^2}{9}=1$$
3. The larger denominator is $a^2=9$ (vertical major axis), and $b^2=5$:
    $$e=\sqrt{1-\dfrac59}=\dfrac23$$

**Shortcut:** Take the larger denominator as $a^2$. time saved: 35s

**Mistake:** Using $b^2/a^2$ instead of $1-b^2/a^2$.


---
id: IMUQP-MA14
section: "Maths"
topic: "Conic Sections"
subtopic: "Hyperbola"
difficulty: hard
idealSeconds: 90
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q14. Both k = 9/4 and k = -9/4 give tangents; the stem now asks for the positive value. Source option dropped to fit four: $\\dfrac49$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The line $5x-2y+4k=0$ is tangent to the hyperbola $4x^2-y^2=36$. The positive value of $k$ is:

- A) $\dfrac94$
- B) $\dfrac{81}{16}$
- C) $\dfrac23$
- D) $\dfrac32$

**Answer:** A

**Solution:**
1. Write the hyperbola as $\dfrac{x^2}{9}-\dfrac{y^2}{36}=1$, so $a^2=9$, $b^2=36$. The line is $y=\tfrac52x+2k$, so $m=\tfrac52$, $c=2k$. Tangency condition:
    $$c^2=a^2m^2-b^2=9\times\dfrac{25}{4}-36=\dfrac{81}{4}$$
2. Then:
    $$4k^2=\dfrac{81}{4}\;\Rightarrow\;k^2=\dfrac{81}{16}$$
3. Positive value:
    $$k=\dfrac94$$

**Shortcut:** Hyperbola: $c^2=a^2m^2-b^2$; ellipse: $c^2=a^2m^2+b^2$. time saved: 40s

**Mistake:** Giving $k^2=\tfrac{81}{16}$ instead of $k$.


---
id: IMUQP-MA15
section: "Maths"
topic: "Conic Sections"
subtopic: "Hyperbola"
difficulty: medium
idealSeconds: 45
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q15. Source option dropped to fit four: 5."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The length of the semi-transverse axis of the rectangular hyperbola $xy=8$ is:

- A) 2
- B) 16
- C) 8
- D) 4

**Answer:** D

**Solution:**
1. The transverse axis of $xy=c^2$ lies along the line $y=x$.
2. Vertex where $x=y$:
    $$x^2=8\;\Rightarrow\;x=y=2\sqrt2$$
3. Distance from the centre:
    $$a=\sqrt{8+8}=4$$

**Shortcut:** For $xy=c^2$, $a=c\sqrt2$; here $c^2=8$, so $a=4$. time saved: 20s

**Mistake:** Taking $2\sqrt2$ as the length.


---
id: IMUQP-MA16
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Groups and order"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q16. Source option dropped to fit four: 0."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The order of $-i$ in the multiplicative group of fourth roots of unity is:

- A) 3
- B) 2
- C) 4
- D) 1

**Answer:** C

**Solution:**
1. The order is the smallest positive $n$ with $(-i)^n=1$.
2. Compute the powers:
    $$(-i)^1=-i,\quad(-i)^2=-1,\quad(-i)^3=i$$
3. The fourth power:
    $$(-i)^4=1\;\Rightarrow\;\text{order}=4$$

**Shortcut:** Keep multiplying until you reach 1. time saved: 12s

**Mistake:** Stopping at $-1$ and calling the order 2.


---
id: IMUQP-MA17
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Binary operations"
difficulty: medium
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q17. Source option dropped to fit four: $\\mathbb Q$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Division ($\div$) is a binary operation on:

- A) $\mathbb N$
- B) $\mathbb C\setminus\{0\}$
- C) $\mathbb Z$
- D) $\mathbb R$

**Answer:** B

**Solution:**
1. A binary operation must give a result in the set for every pair of elements.
2. Division by 0 is undefined, so any set containing 0 fails; $\mathbb N$ and $\mathbb Z$ also fail because the quotient is not always in the set.
3. $\mathbb C\setminus\{0\}$ excludes 0 and is closed under division.

**Shortcut:** Exclude 0 and check closure. time saved: 10s

**Mistake:** Choosing $\mathbb R$.


---
id: IMUQP-MA18
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Binary operations"
difficulty: hard
idealSeconds: 50
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q18. Stem now says S has at least two elements; with one element the operation would also be commutative. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** On a set $S$ with at least two elements, the operation $x\circ y=x$ for all $x,y\in S$ is:

- A) associative but not commutative
- B) commutative but not associative
- C) both associative and commutative
- D) neither associative nor commutative

**Answer:** A

**Solution:**
1. Associativity:
    $$(x\circ y)\circ z=x\circ z=x,\qquad x\circ(y\circ z)=x\circ y=x$$
2. Both sides are equal, so the operation is associative.
3. Commutativity: take $x\neq y$; then $x\circ y=x$ but $y\circ x=y$, so it is not commutative.

**Shortcut:** Test commutativity with two different elements. time saved: 20s

**Mistake:** Testing with $x=y$ and concluding it is commutative.


---
id: IMUQP-MA19
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Binary operations"
difficulty: hard
idealSeconds: 50
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q19."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The set of positive even integers under ordinary multiplication forms:

- A) a finite group
- B) only a monoid
- C) an infinite group
- D) only a semigroup

**Answer:** D

**Solution:**
1. The product of two even integers is even, so the set is closed; multiplication is associative.
2. The identity for multiplication is 1, which is not an even integer, so there is no identity.
3. Closure and associativity without an identity make it only a semigroup.

**Shortcut:** Semigroup, monoid, group: add identity, then inverses. time saved: 20s

**Mistake:** Assuming an identity exists.


---
id: IMUQP-MA20
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Groups and order"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q20. Source option dropped to fit four: 0."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** In the group $G=\{1,-1,i,-i\}$ under multiplication, the order of 1 is:

- A) 2
- B) 3
- C) 1
- D) 4

**Answer:** C

**Solution:**
1. The order is the smallest positive $n$ with $1^n=$ the identity.
2. Here 1 is the identity of the group.
3. So:
    $$1^1=1\;\Rightarrow\;\text{order}=1$$

**Shortcut:** The identity is the only element of order 1. time saved: 8s

**Mistake:** Confusing the order of the element with the order of the group (4).


---
id: IMUQP-MA22
section: "Maths"
topic: "Statistics"
subtopic: "Variance"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q22. Source option dropped to fit four: 10."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** If $\text{Var}(X)=4$ and the mean is 2, then $E(X^2)=$

- A) 2
- B) 8
- C) 4
- D) 6

**Answer:** B

**Solution:**
1. Variance formula:
    $$\text{Var}(X)=E(X^2)-[E(X)]^2$$
2. Substitute:
    $$4=E(X^2)-4$$
3. Result:
    $$E(X^2)=8$$

**Shortcut:** Variance plus mean squared. time saved: 10s

**Mistake:** Answering 4, the variance.


---
id: IMUQP-MA23
section: "Maths"
topic: "Statistics"
subtopic: "Variance"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q23. Source option dropped to fit four: 0."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** For a discrete random variable, $\mu_2=20$ and $\mu_2'=276$. The mean is:

- A) 16
- B) 5
- C) 2
- D) 1

**Answer:** A

**Solution:**
1. $\mu_2$ is the central moment, the variance; $\mu_2'$ is the raw moment $E(X^2)$.
2. So:
    $$\text{mean}^2=\mu_2'-\mu_2=276-20=256$$
3. Mean:
    $$16$$

**Shortcut:** Primed means about the origin; unprimed means about the mean. time saved: 12s

**Mistake:** Taking the square root of 276.


---
id: IMUQP-MA24
section: "Maths"
topic: "Statistics"
subtopic: "Variance"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q24. Source option dropped to fit four: 19."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** $\text{Var}(4X+3)=$

- A) $7$
- B) $0$
- C) $16$
- D) $16\,\text{Var}(X)$

**Answer:** D

**Solution:**
1. Rule for a linear change:
    $$\text{Var}(aX+b)=a^2\,\text{Var}(X)$$
2. The constant shift $b=3$ does not change the spread.
3. With $a=4$:
    $$\text{Var}(4X+3)=16\,\text{Var}(X)$$

**Shortcut:** Scale is squared; the shift disappears. time saved: 10s

**Mistake:** Adding the shift or not squaring the scale.


---
id: IMUQP-MA25
section: "Maths"
topic: "Probability"
subtopic: "Binomial distribution"
difficulty: medium
idealSeconds: 45
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q25. Source option dropped to fit four: $(4/5,25)$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A binomial distribution has mean 5 and standard deviation 2. Then $(n,p)$ is:

- A) $\left(25,\tfrac45\right)$
- B) $\left(25,\tfrac14\right)$
- C) $\left(25,\tfrac15\right)$
- D) $\left(\tfrac15,25\right)$

**Answer:** C

**Solution:**
1. Mean and variance:
    $$np=5,\qquad npq=2^2=4$$
2. Divide:
    $$q=\dfrac45\;\Rightarrow\;p=\dfrac15$$
3. Then:
    $$n=\dfrac{5}{1/5}=25$$

**Shortcut:** Variance ÷ mean gives $q$. time saved: 20s

**Mistake:** Using 2 as the variance instead of 4.


---
id: IMUQP-MA26
section: "Maths"
topic: "Relations and Functions"
subtopic: "Domain, range and parity"
difficulty: medium
idealSeconds: 35
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q26. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The domain of the function $y(x)$ defined by $2x+2^y=2$ is:

- A) $(0,1)$
- B) $(-\infty,1)$
- C) $[0,1]$
- D) $(-\infty,0)$

**Answer:** B

**Solution:**
1. Isolate the exponential:
    $$2^y=2-2x$$
2. An exponential is always positive.
3. So:
    $$2-2x>0\;\Rightarrow\;x<1$$

**Shortcut:** Positive exponential means the right-hand side must be positive. time saved: 15s

**Mistake:** Imposing $y\ge0$ without a reason.


---
id: IMUQP-MA27
section: "Maths"
topic: "Algebra"
subtopic: "Quadratic equations"
difficulty: easy
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q27. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** One root of $3x^2-7x-20=0$ is:

- A) 4
- B) 3
- C) 2
- D) 1

**Answer:** A

**Solution:**
1. Substitute the options.
2. For $x=4$:
    $$3(16)-7(4)-20=48-28-20=0$$
3. So $4$ is a root; the other root is $-\tfrac53$.

**Shortcut:** Test the options before using the formula. time saved: 20s

**Mistake:** Arithmetic slip in 3 × 16.


---
id: IMUQP-MA28
section: "Maths"
topic: "Calculus"
subtopic: "Rate of change"
difficulty: medium
idealSeconds: 60
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q28. Source option dropped to fit four: 6 km/h."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A man walks at 5 km/h toward the foot of a 16 m tower. The rate at which he approaches the top of the tower when he is 12 m from the foot is:

- A) 2 km/h
- B) 4 km/h
- C) 5 km/h
- D) 3 km/h

**Answer:** D

**Solution:**
1. Distance to the top at $x=12$:
    $$s=\sqrt{12^2+16^2}=20\,\text{m}$$
2. Differentiate $s^2=x^2+16^2$:
    $$2s\dfrac{ds}{dt}=2x\dfrac{dx}{dt}\;\Rightarrow\;\dfrac{ds}{dt}=\dfrac xs\dfrac{dx}{dt}$$
3. Substitute:
    $$\dfrac{12}{20}\times5=3\,\text{km/h}$$

**Shortcut:** Component of his velocity along the line of sight: $5\cos\theta$. time saved: 30s

**Mistake:** Answering 5 km/h, his walking speed.


---
id: IMUQP-MA29
section: "Maths"
topic: "Calculus"
subtopic: "Area under curves"
difficulty: hard
idealSeconds: 60
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q29. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The area enclosed by $y=x^2e^{x^3}$, the lines $x=1$, $x=2$ and the $x$-axis is:

- A) $\dfrac{e^2-e}{3}$
- B) $\dfrac{e^8-1}{3}$
- C) $\dfrac{e^8-e}{3}$
- D) $\dfrac{e^8-1}{4}$

**Answer:** C

**Solution:**
1. Put $u=x^3$, so $du=3x^2\,dx$. The limits become 1 and 8:
    $$A=\int_1^2x^2e^{x^3}dx=\dfrac13\int_1^8e^u\,du$$
2. Integrate:
    $$\dfrac13\left[e^u\right]_1^8$$
3. Result:
    $$\dfrac{e^8-e}{3}$$

**Shortcut:** Spot that $x^2$ is the derivative of $x^3$ up to a factor 3. time saved: 25s

**Mistake:** Not changing the limits to 1 and 8.


---
id: IMUQP-MA30
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: medium
idealSeconds: 60
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q30. Source option dropped to fit four: $\\tfrac{16}{5}$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Given $P(1,2,5)$, $Q(-2,1,3)$, $A(4,4,2)$ and $B(2,1,-4)$, the projection of $\overrightarrow{PQ}$ on $\overrightarrow{AB}$ is:

- A) 2
- B) 3
- C) 4
- D) $\dfrac{13}{4}$

**Answer:** B

**Solution:**
1. Vectors:
    $$\overrightarrow{PQ}=(-3,-1,-2),\qquad\overrightarrow{AB}=(-2,-3,-6),\qquad|\overrightarrow{AB}|=7$$
2. Dot product:
    $$\overrightarrow{PQ}\cdot\overrightarrow{AB}=6+3+12=21$$
3. Projection:
    $$\dfrac{21}{7}=3$$

**Shortcut:** Divide the dot product by the length of the vector you project onto. time saved: 25s

**Mistake:** Dividing by $|\overrightarrow{PQ}|$ instead.


---
id: IMUQP-MA31
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: hard
idealSeconds: 75
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q31. Source option dropped to fit four: $-1$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** Let $\vec v=2\hat i+\hat j-\hat k$ and $\vec w=\hat i+3\hat k$, and let $\vec u$ be a unit vector. The maximum value of the scalar triple product $[\vec u,\vec v,\vec w]$ is:

- A) $\sqrt{59}$
- B) $\sqrt{10}+\sqrt6$
- C) $\sqrt{60}$
- D) $\sqrt{61}$

**Answer:** A

**Solution:**
1. Write the triple product as a dot product:
    $$[\vec u,\vec v,\vec w]=\vec u\cdot(\vec v\times\vec w)$$
2. Compute the cross product:
    $$\vec v\times\vec w=(3,-7,-1)$$
3. The maximum over unit $\vec u$ is its magnitude:
    $$|\vec v\times\vec w|=\sqrt{9+49+1}=\sqrt{59}$$

**Shortcut:** Maximum of $\vec u\cdot\vec c$ over unit $\vec u$ is $|\vec c|$. time saved: 40s

**Mistake:** Adding magnitudes of $\vec v$ and $\vec w$.


---
id: IMUQP-MA32
section: "Maths"
topic: "Matrices"
subtopic: "Determinants"
difficulty: hard
idealSeconds: 60
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q32. Source option dropped to fit four: $a=2$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The system $x+ay=0$, $y+az=0$, $z+ax=0$ has infinitely many solutions for:

- A) $a=1$
- B) $a=0$
- C) no real value of $a$
- D) $a=-1$

**Answer:** D

**Solution:**
1. A homogeneous system has non-trivial solutions when the determinant is zero:
    $$\begin{vmatrix}1&a&0\\0&1&a\\a&0&1\end{vmatrix}=0$$
2. Expand:
    $$1+a^3=0$$
3. The only real root:
    $$a=-1$$

**Shortcut:** Homogeneous system: set the determinant to zero. time saved: 25s

**Mistake:** Forgetting that $a^3=-1$ has only one real root.


---
id: IMUQP-MA33
section: "Maths"
topic: "Conic Sections"
subtopic: "Parabola"
difficulty: hard
idealSeconds: 90
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q33. Source option dropped to fit four: $1,\\,-\\tfrac12$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The slopes of the focal chords of $y^2=16x$ that are tangent to the circle $(x-6)^2+y^2=2$ are:

- A) $\tfrac12,\,-2$
- B) $-\tfrac12,\,2$
- C) $1,\,-1$
- D) $2,\,-2$

**Answer:** C

**Solution:**
1. The focus is $(4,0)$, so the chord is $y=m(x-4)$, that is $mx-y-4m=0$. Tangency means the distance from the centre $(6,0)$ equals the radius $\sqrt2$:
    $$\dfrac{|6m-4m|}{\sqrt{m^2+1}}=\sqrt2$$
2. Square both sides:
    $$4m^2=2m^2+2\;\Rightarrow\;m^2=1$$
3. Slopes:
    $$m=\pm1$$

**Shortcut:** Focal chord through $(4,0)$; tangent means distance = radius. time saved: 40s

**Mistake:** Using the vertex instead of the focus.


---
id: IMUQP-MA34
section: "Maths"
topic: "Algebra"
subtopic: "Polynomials"
difficulty: easy
idealSeconds: 25
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q34. The source stem had a stray '=2' from OCR; the question is f(2). Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** If $f(x)=x^4+5x^3+7x^2-84$, then $f(2)=$

- A) 1
- B) 0
- C) 2
- D) 3

**Answer:** B

**Solution:**
1. Substitute $x=2$:
    $$f(2)=2^4+5\times2^3+7\times2^2-84$$
2. Evaluate:
    $$16+40+28-84$$
3. Result:
    $$f(2)=0$$

**Shortcut:** Substitute directly. time saved: 10s

**Mistake:** Arithmetic slip in $5\times8$.


---
id: IMUQP-MA35
section: "Maths"
topic: "Algebra"
subtopic: "Polynomials"
difficulty: easy
idealSeconds: 10
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q35. Source option dropped to fit four: 1."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The degree of the polynomial $x^3+5x^2+6x+2$ is:

- A) 3
- B) 2
- C) 4
- D) 5

**Answer:** A

**Solution:**
1. The degree is the highest power of $x$.
2. The terms have powers 3, 2, 1 and 0.
3. The highest is 3.

**Shortcut:** Highest power. time saved: 4s

**Mistake:** Counting the number of terms (4).


---
id: IMUQP-MA36
section: "Maths"
topic: "Calculus"
subtopic: "Rate of change"
difficulty: medium
idealSeconds: 45
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q36. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The volume of a sphere increases at a rate equal (numerically) to the rate of increase of its radius. The surface area of the sphere is then:

- A) $12\pi$
- B) $4\pi$
- C) $4\pi^3$
- D) 1

**Answer:** D

**Solution:**
1. Volume rate:
    $$V=\tfrac43\pi r^3\;\Rightarrow\;\dfrac{dV}{dt}=4\pi r^2\dfrac{dr}{dt}$$
2. Given $\dfrac{dV}{dt}=\dfrac{dr}{dt}$:
    $$4\pi r^2=1$$
3. But $4\pi r^2$ is the surface area, so:
    $$S=1$$

**Shortcut:** $dV/dr$ equals the surface area. time saved: 20s

**Mistake:** Computing the area with a particular radius.


---
id: IMUQP-MA37
section: "Maths"
topic: "Calculus"
subtopic: "Tangents and normals"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q37. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The angle between the parabolas $y^2=x$ and $x^2=y$ at the origin is:

- A) $2\tan^{-1}\dfrac34$
- B) $\tan^{-1}\dfrac43$
- C) $\dfrac\pi2$
- D) $\dfrac\pi4$

**Answer:** C

**Solution:**
1. At the origin, $y^2=x$ has the $y$-axis as its tangent (vertical).
2. At the origin, $x^2=y$ has the $x$-axis as its tangent (horizontal).
3. The tangents are perpendicular, so the angle is $\dfrac\pi2$.

**Shortcut:** Compare the tangent directions at the origin. time saved: 15s

**Mistake:** Using the angle at $(1,1)$ instead of at the origin.


---
id: IMUQP-MA38
section: "Maths"
topic: "Algebra"
subtopic: "Polynomials"
difficulty: medium
idealSeconds: 60
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q38."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** When $x^3+x^2-2x+7$ is divided by $x+4$, the quotient is:

- A) $x^2+10$
- B) $x^2-3x+10$
- C) $x^2-10$
- D) $x^2-3x$

**Answer:** B

**Solution:**
1. Use synthetic division with the root $-4$ and coefficients $1, 1, -2, 7$.
2. Bring down 1, then $1-4=-3$, then $-2+12=10$, and the remainder is $7-40=-33$:
    $$x^3+x^2-2x+7=(x+4)(x^2-3x+10)-33$$
3. The quotient is $x^2-3x+10$.

**Shortcut:** Synthetic division is faster than long division. time saved: 30s

**Mistake:** Ignoring the sign of the divisor's root.


---
id: IMUQP-MA39
section: "Maths"
topic: "Algebra"
subtopic: "Polynomials"
difficulty: easy
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q39. Source option dropped to fit four: 6."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** When $3x^3+4x^2-5x+8$ is divided by $x+2$, the remainder is:

- A) 10
- B) 8
- C) 9
- D) 11

**Answer:** A

**Solution:**
1. Remainder theorem: the remainder is $f(-2)$:
    $$f(-2)=3(-8)+4(4)-5(-2)+8$$
2. Evaluate:
    $$-24+16+10+8$$
3. Result:
    $$10$$

**Shortcut:** Remainder needs no division: just evaluate. time saved: 20s

**Mistake:** Evaluating $f(2)$ instead of $f(-2)$.


---
id: IMUQP-MA40
section: "Maths"
topic: "Linear Programming"
subtopic: "Corner point theorem"
difficulty: easy
idealSeconds: 20
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q40. Source options 'extreme points' and 'boundary points' both hold in a loose sense; options rewritten so only the corner-point answer is correct."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** In a linear programming problem the feasible region is convex. The optimal value of the linear objective function occurs at:

- A) only an interior point of the region
- B) a point outside the region
- C) the centroid of the region
- D) an extreme (corner) point of the region

**Answer:** D

**Solution:**
1. A linear function over a convex polygon changes steadily in every direction.
2. So its maximum and minimum cannot lie strictly inside the region.
3. By the corner-point theorem they occur at a vertex (extreme point).

**Shortcut:** Check the corners. time saved: 10s

**Mistake:** Looking for the optimum inside the region.


---
id: IMUQP-MA41
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 45
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q41. Source option dropped to fit four: 3."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The sum of $n$ terms of an A.P. is $5n^2+4n$. The common difference is:

- A) 9
- B) -4
- C) 10
- D) 8

**Answer:** C

**Solution:**
1. First term:
    $$a_1=S_1=9$$
2. Second term:
    $$a_2=S_2-S_1=28-9=19$$
3. Common difference:
    $$d=19-9=10$$

**Shortcut:** Compare with $S_n=\tfrac d2n^2+\dots$: $d/2=5$. time saved: 20s

**Mistake:** Giving $a_2=19$ or $a_1=9$ as $d$.


---
id: IMUQP-MA42
section: "Maths"
topic: "Matrices"
subtopic: "Determinants"
difficulty: medium
idealSeconds: 60
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q42. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The matrix $\begin{pmatrix}1&2&4\\2&0&-1\\a&-3&2\end{pmatrix}$ is singular if $a=$

- A) $\dfrac{35}{2}$
- B) $-\dfrac{35}{2}$
- C) $17$
- D) $-17$

**Answer:** B

**Solution:**
1. Expand along the first row:
    $$\det=1(0-3)-2(4+a)+4(-6-0)$$
2. Simplify:
    $$\det=-3-8-2a-24=-2a-35$$
3. Singular means $\det=0$:
    $$a=-\dfrac{35}{2}$$

**Shortcut:** Singular means determinant zero. time saved: 25s

**Mistake:** A sign slip in the middle cofactor.


---
id: IMUQP-MA43
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: hard
idealSeconds: 90
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q43. Source option dropped to fit four: $\\tfrac{18}{13}$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** If $\cos(\alpha+\beta)=\dfrac45$ and $\sin(\alpha-\beta)=\dfrac5{13}$ with $\alpha,\beta\in\left(0,\dfrac\pi4\right)$, then $\tan2\alpha=$

- A) $\dfrac{56}{33}$
- B) $\dfrac{25}{16}$
- C) $\dfrac{19}{12}$
- D) $\dfrac{20}{7}$

**Answer:** A

**Solution:**
1. Both angles are acute, so $\tan(\alpha+\beta)=\dfrac34$ and $\tan(\alpha-\beta)=\dfrac5{12}$.
2. Write $2\alpha=(\alpha+\beta)+(\alpha-\beta)$:
    $$\tan2\alpha=\dfrac{\frac34+\frac5{12}}{1-\frac34\cdot\frac5{12}}$$
3. Simplify:
    $$\dfrac{14/12}{33/48}=\dfrac{56}{33}$$

**Shortcut:** Split $2\alpha$ into the two given angles. time saved: 40s

**Mistake:** Using $\tan(\alpha+\beta)=\tfrac45$ by mistake.


---
id: IMUQP-MA44
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 40
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q44. Source option dropped to fit four: 3."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The distance between the parallel lines $2x+2y+2=0$ and $2x+2y+5=0$ is:

- A) $\dfrac32$
- B) $\dfrac{3\sqrt2}{2}$
- C) $\dfrac52$
- D) $\dfrac{3}{2\sqrt2}$

**Answer:** D

**Solution:**
1. For parallel lines with identical $x$ and $y$ coefficients:
    $$d=\dfrac{|c_1-c_2|}{\sqrt{a^2+b^2}}$$
2. Substitute:
    $$d=\dfrac{|5-2|}{\sqrt{4+4}}$$
3. Result:
    $$\dfrac{3}{2\sqrt2}$$

**Shortcut:** Make the coefficients identical first. time saved: 15s

**Mistake:** Dividing by $2$ instead of $\sqrt8$.


---
id: IMUQP-MA45
section: "Maths"
topic: "Conic Sections"
subtopic: "Parabola"
difficulty: medium
idealSeconds: 35
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q45. Source option dropped to fit four: $2x+2=0$."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The equation of the tangent at the vertex of the parabola $y^2-1=2x$ is:

- A) $4x+1=0$
- B) $4x-1=0$
- C) $2x+1=0$
- D) $2x-1=0$

**Answer:** C

**Solution:**
1. Rewrite:
    $$y^2=2\left(x+\tfrac12\right)$$
2. The vertex is $\left(-\tfrac12,0\right)$ and the axis is the $x$-axis.
3. The tangent at the vertex is perpendicular to the axis:
    $$x=-\tfrac12\;\Rightarrow\;2x+1=0$$

**Shortcut:** Tangent at the vertex is perpendicular to the axis. time saved: 15s

**Mistake:** Choosing $4x+1=0$, which is $x=-\tfrac14$.


---
id: IMUQP-MA46
section: "Maths"
topic: "Algebra"
subtopic: "Quadratic equations"
difficulty: medium
idealSeconds: 45
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q46. Both q = 6 and q = -6 are valid; the stem now asks for the negative value. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** One root of $x^2+qx+8=0$ is twice the other. The negative value of $q$ is:

- A) $-5$
- B) $-6$
- C) $-9$
- D) $9$

**Answer:** B

**Solution:**
1. Let the roots be $r$ and $2r$. Product:
    $$2r^2=8\;\Rightarrow\;r=\pm2$$
2. Sum:
    $$3r=-q$$
3. For $r=2$:
    $$q=-6$$

**Shortcut:** Product gives $r$; sum gives $q$. time saved: 20s

**Mistake:** Forgetting that $q=\pm6$ both work.


---
id: IMUQP-MA47
section: "Maths"
topic: "Relations and Functions"
subtopic: "Periodic functions"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q47. Stem now says 'a period of', since 4a need not be the smallest period. Source option dropped to fit four: period indeterminate and non-periodic."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** If $f(x+2a)=f(x-2a)$ for all $x$, then $f(x)$ is periodic with a period of:

- A) $4a$
- B) $2a$
- C) $3a$
- D) $a$

**Answer:** A

**Solution:**
1. Put $t=x-2a$.
2. Then:
    $$f(t+4a)=f(t)$$
3. So $4a$ is a period.

**Shortcut:** Period = difference of the two arguments. time saved: 12s

**Mistake:** Choosing $2a$.


---
id: IMUQP-MA48
section: "Maths"
topic: "Calculus"
subtopic: "Tangents and normals"
difficulty: medium
idealSeconds: 30
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q48. Source option dropped to fit four: none of these."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** The tangent to $y=(x-1)^{1/3}$ at the point $(1,0)$ is:

- A) $x=-1$
- B) $y=1$
- C) $y=-1$
- D) $x=1$

**Answer:** D

**Solution:**
1. Differentiate:
    $$\dfrac{dy}{dx}=\dfrac13(x-1)^{-2/3}$$
2. As $x\to1$ the slope tends to infinity.
3. An infinite slope means a vertical tangent, $x=1$.

**Shortcut:** Infinite derivative means a vertical tangent. time saved: 12s

**Mistake:** Saying there is no tangent.


---
id: IMUQP-MA49
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 10
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q49. Source option (d) was garbled; replaced by -A."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** If $A'$ is the transpose of $A$, the transpose of $A'$ is:

- A) $A'$
- B) $|A|$
- C) $A$
- D) $-A$

**Answer:** C

**Solution:**
1. Transposition swaps rows and columns.
2. Doing it twice returns every entry to its place.
3. So:
    $$(A')'=A$$

**Shortcut:** Transposing twice gives back the matrix. time saved: 5s

**Mistake:** Thinking the transpose is its own transpose.


---
id: IMUQP-MA50
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 15
source: "IMU-CET Sample Question Paper compilation, Mathematics section (File 19), Q50. Source option (d) was garbled; replaced by A' = A^-1."
sourceUrl: https://www.scribd.com/
collectedOn: "2026-11-25"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-25"
  confidence: high
---
**Q.** A square matrix $A$ is skew-symmetric if and only if:

- A) $A'=A$
- B) $A'=-A$
- C) $A=-A$
- D) $A'=A^{-1}$

**Answer:** B

**Solution:**
1. A matrix is symmetric when $A'=A$.
2. It is skew-symmetric when its transpose equals its negative.
3. So:
    $$A'=-A$$

**Shortcut:** Skew means transpose equals negative. time saved: 8s

**Mistake:** Choosing $A=-A$, which holds only for the zero matrix.

