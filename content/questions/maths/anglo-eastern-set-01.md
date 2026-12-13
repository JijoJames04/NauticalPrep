---
id: AE-M01
section: "Maths"
topic: "Calculus"
subtopic: "Tangents and normals"
difficulty: medium
idealSeconds: 60
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M1."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** The equation of the tangent to $y=x+\dfrac{4}{x^{2}}$ that is parallel to the $x$-axis is:

- A) $y=1$
- B) $y=2$
- C) $y=3$
- D) $y=0$

**Answer:** C

**Solution:**
1. Slope condition: A tangent parallel to the $x$-axis has slope zero, so set $\dfrac{dy}{dx}=0$.
    $$\dfrac{dy}{dx}=1-\dfrac{8}{x^{3}}$$
2. Find the point: Solve for $x$.
    $$1-\dfrac{8}{x^{3}}=0\;\Rightarrow\;x^{3}=8\;\Rightarrow\;x=2$$
3. Find $y$: Substitute $x=2$ into the curve.
    $$y=2+\dfrac{4}{4}=3$$
4. Write the tangent: A horizontal line through the point has the form $y=\text{constant}$.
    $$y=3$$

**Shortcut:** Horizontal tangent just means a stationary point: set the derivative to zero and read off $y$. time saved: 20s

**Mistake:** Writing $y=2$, which is the value of $x$ at the stationary point.


---
id: AE-M02
section: "Maths"
topic: "Calculus"
subtopic: "Tangents and normals"
difficulty: hard
idealSeconds: 120
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M2."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** The normal to the curve $x^{2}+2x-3y^{2}=0$ at $(1,1)$:

- A) does not meet the curve again
- B) meets the curve again in the second quadrant
- C) meets the curve again in the third quadrant
- D) meets the curve again in the fourth quadrant

**Answer:** D

**Solution:**
1. Slope of the tangent: Differentiate implicitly and put $(1,1)$ in.
    $$2x+2-6y\dfrac{dy}{dx}=0\;\Rightarrow\;\dfrac{dy}{dx}=\dfrac{x+1}{3y}=\dfrac{2}{3}$$
2. Equation of the normal: The normal slope is $-\tfrac{3}{2}$.
    $$y-1=-\dfrac{3}{2}(x-1)\;\Rightarrow\;y=\dfrac{5-3x}{2}$$
3. Meet the curve again: Substitute into the curve. $x=1$ is already a root, so factor it out.
    $$23x^{2}-98x+75=0\;\Rightarrow\;(x-1)(23x-75)=0$$
4. Locate the point: Take $x=\tfrac{75}{23}$ and find $y$.
    $$x=\dfrac{75}{23}>0,\quad y=\dfrac{5-3x}{2}=-\dfrac{55}{23}<0$$
5. Quadrant: Positive $x$ and negative $y$ lie in the fourth quadrant.

**Shortcut:** Since $(1,1)$ is on both curve and normal, $(x-1)$ is a guaranteed factor, so divide instead of using the quadratic formula. time saved: 40s

**Mistake:** Using the tangent slope $\tfrac{2}{3}$ instead of the normal slope $-\tfrac{3}{2}$.


---
id: AE-M03
section: "Maths"
topic: "Calculus"
subtopic: "Maxima and minima"
difficulty: easy
idealSeconds: 30
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M3."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** The local minimum value of $f(x)=x+\dfrac{1}{x}$ for $x>0$ is:

- A) $2$
- B) $-2$
- C) $4$
- D) $5$

**Answer:** A

**Solution:**
1. Stationary point: Set $f'(x)=0$.
    $$f'(x)=1-\dfrac{1}{x^{2}}=0\;\Rightarrow\;x=1$$
2. Second derivative test: It is positive at $x=1$, so this is a minimum.
    $$f''(x)=\dfrac{2}{x^{3}}>0$$
3. Value: Substitute $x=1$.
    $$f(1)=1+1=2$$

**Shortcut:** AM-GM: for $x>0$, $x+\dfrac{1}{x}\ge 2\sqrt{x\cdot\dfrac{1}{x}}=2$, with equality at $x=1$. time saved: 25s

**Mistake:** Choosing $-2$, which is the local maximum when $x<0$.


---
id: AE-M04
section: "Maths"
topic: "Calculus"
subtopic: "Maxima and minima"
difficulty: medium
idealSeconds: 90
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M4."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** The global maximum and global minimum (in that order) of $f(x)=2x^{3}-9x^{2}+12x+6$ on $[0,2]$ are:

- A) $(11,\,6)$
- B) $(6,\,11)$
- C) $(-6,\,11)$
- D) $(-11,\,6)$

**Answer:** A

**Solution:**
1. Critical points: Differentiate and factor.
    $$f'(x)=6x^{2}-18x+12=6(x-1)(x-2)$$
2. Evaluate: Test the critical points and both endpoints.
    $$f(0)=6,\quad f(1)=11,\quad f(2)=10$$
3. Compare: The largest value is 11 and the smallest is 6.
    $$(\max,\min)=(11,\,6)$$

**Shortcut:** On a closed interval, always test the endpoints as well as the critical points. time saved: 30s

**Mistake:** Ignoring the endpoint $x=0$, which gives a minimum of 10 instead of 6.


---
id: AE-M05
section: "Maths"
topic: "Trigonometry"
subtopic: "Properties of triangles"
difficulty: easy
idealSeconds: 30
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M5. B = 150 degrees also satisfies the sine rule (since b > a); only pi/6 is offered."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** In $\triangle ABC$, $a=2$, $b=3$ and $\sin A=\dfrac{1}{3}$. Then $B=$

- A) $\dfrac{\pi}{4}$
- B) $\dfrac{\pi}{6}$
- C) $\dfrac{\pi}{2}$
- D) $\dfrac{\pi}{3}$

**Answer:** B

**Solution:**
1. Sine rule: Write $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}$.
    $$\sin B=\dfrac{b\sin A}{a}$$
2. Substitute: Put in the values.
    $$\sin B=\dfrac{3\times\frac{1}{3}}{2}=\dfrac{1}{2}$$
3. Angle: $\sin B=\tfrac12$ gives $B=30^{\circ}$ or $150^{\circ}$. Only $30^{\circ}$ is offered.
    $$B=\dfrac{\pi}{6}$$

**Shortcut:** $\sin B=\tfrac{1}{2}$ at once suggests $30^{\circ}$, so look for $\tfrac{\pi}{6}$ among the options. time saved: 10s

**Mistake:** Forgetting that $150^{\circ}$ also satisfies the equation. It is simply not offered here.


---
id: AE-M06
section: "Maths"
topic: "Trigonometry"
subtopic: "Heights and distances"
difficulty: medium
idealSeconds: 75
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M6."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** From the top of a $300\,\mathrm{m}$ lighthouse, the angles of depression of the top and the bottom of a tower are $30^{\circ}$ and $60^{\circ}$. The height of the tower is:

- A) $300\,\mathrm{m}$
- B) $100\,\mathrm{m}$
- C) $200\,\mathrm{m}$
- D) $50\,\mathrm{m}$

**Answer:** C

**Solution:**
1. Horizontal distance: The bottom is seen at $60^{\circ}$ depression, so use the full height $300$.
    $$\tan 60^{\circ}=\dfrac{300}{d}\;\Rightarrow\;d=100\sqrt{3}\,\mathrm{m}$$
2. Upper part: The top is seen at $30^{\circ}$, and the drop to it is $300-h$.
    $$\tan 30^{\circ}=\dfrac{300-h}{d}\;\Rightarrow\;300-h=\dfrac{100\sqrt{3}}{\sqrt{3}}=100$$
3. Tower height:
    $$h=200\,\mathrm{m}$$

**Shortcut:** Both triangles share the base $d$, so $\dfrac{300-h}{300}=\dfrac{\tan30^{\circ}}{\tan60^{\circ}}=\dfrac{1}{3}$, which gives $h=200$. time saved: 20s

**Mistake:** Taking $300-h$ as the tower height, which is the part of the lighthouse above the tower top.


---
id: AE-M07
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: medium
idealSeconds: 30
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M7. Source key (coplanar) kept. Parallel is the meaningful consequence but is not offered; any two vectors are coplanar, so the keyed option is true though weak."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [conceptual]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: medium
---
**Q.** Two non-zero vectors have a zero cross product. Then the vectors are:

- A) coplanar
- B) equal
- C) having their origin at one point
- D) having the same ending point

**Answer:** A

**Solution:**
1. Use the magnitude: $|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta=0$ with both magnitudes non-zero, so $\sin\theta=0$.
2. Conclude: So $\theta=0^{\circ}$ or $180^{\circ}$: the vectors are parallel or anti-parallel, hence along one line and certainly coplanar.

**Shortcut:** Remember the pair: $\vec a\times\vec b=\vec 0\iff$ parallel, and $\vec a\cdot\vec b=0\iff$ perpendicular. time saved: 10s

**Mistake:** Choosing "equal". Parallel vectors need not have the same magnitude or direction.


---
id: AE-M08
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: easy
idealSeconds: 30
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M8. Source options were garbled; reconstructed as |x||y|, 0, >0, <0."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [conceptual]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: medium
---
**Q.** $\vec x$ and $\vec y$ are non-zero vectors with $\vec x=k\vec y$ and $k<0$. Then $\vec x\cdot\vec y$ is:

- A) $|\vec x||\vec y|$
- B) $0$
- C) greater than $0$
- D) less than $0$

**Answer:** D

**Solution:**
1. Substitute: Replace $\vec x$ by $k\vec y$.
    $$\vec x\cdot\vec y=(k\vec y)\cdot\vec y=k|\vec y|^{2}$$
2. Sign: Here $|\vec y|^{2}>0$ and $k<0$, so the product is negative.

**Shortcut:** $k<0$ means the vectors point opposite ways ($\theta=180^{\circ}$), so $\cos\theta=-1$ and the dot product is negative. time saved: 10s

**Mistake:** Picking $|\vec x||\vec y|$, which is the value only when $\theta=0^{\circ}$.


---
id: AE-M09
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: medium
idealSeconds: 30
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M9."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [conceptual]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** For vectors $\vec x,\vec y,\vec z$, the expression $(\vec x\cdot\vec y)\cdot\vec z$ is:

- A) a vector
- B) a scalar
- C) a unit vector
- D) None of these

**Answer:** D

**Solution:**
1. Evaluate the bracket: $\vec x\cdot\vec y$ is a scalar.
2. Dot with $\vec z$: A dot product needs two vectors. "Scalar $\cdot$ vector" is undefined, so the expression has no type.

**Shortcut:** Compare $(\vec x\cdot\vec y)\,\vec z$ (no dot), which is a vector along $\vec z$. The dot placement is the whole question. time saved: 10s

**Mistake:** Reading the bracket as a scalar multiplier and calling the result a vector.


---
id: AE-M10
section: "Maths"
topic: "Vectors"
subtopic: "Work done"
difficulty: easy
idealSeconds: 45
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M10."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** A force $\vec F=(2,1,-1)$ displaces a particle from $A(2,-1,0)$ to $B(2,1,0)$. The work done is:

- A) $2$
- B) $4$
- C) $6$
- D) $8$

**Answer:** A

**Solution:**
1. Displacement: Subtract the position vectors.
    $$\vec d=\overrightarrow{AB}=B-A=(0,\,2,\,0)$$
2. Work: Work is the dot product $\vec F\cdot\vec d$.
    $$W=2(0)+1(2)+(-1)(0)$$
3. Result:
    $$W=2$$

**Shortcut:** The displacement has only a $y$-component, so $W=F_y\times d_y=1\times 2$. time saved: 20s

**Mistake:** Using the force magnitude times the distance, which ignores the angle.


---
id: AE-M11
section: "Maths"
topic: "Vectors"
subtopic: "Work done"
difficulty: hard
idealSeconds: 60
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M11. Printed key (125 J) fits no consistent reading of the stem. As printed, the work is 2500 J, so 'None of these' is correct. Treat the source as unreliable."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: medium
---
**Q.** A $25\,\mathrm{kg}$ box is shifted through $10\,\mathrm{m}$ along a slope making an angle $\dfrac{\pi}{2}$ with the horizontal. The work done (take $g=10\,\mathrm{m/s^{2}}$) is:

- A) $125\,\mathrm{J}$
- B) $125\sqrt{3}\,\mathrm{J}$
- C) $250\,\mathrm{J}$
- D) None of these

**Answer:** D

**Solution:**
1. Formula: Work against gravity along a smooth incline is $mgL\sin\theta$.
2. Substitute: With $\theta=\dfrac{\pi}{2}$, $\sin\theta=1$.
    $$W=25\times10\times10\times\sin\dfrac{\pi}{2}=2500\,\mathrm{J}$$
3. Compare: $2500\,\mathrm{J}$ matches none of the first three options, so the answer is "None of these". With $g=9.8$ it is $2450\,\mathrm{J}$, also not listed.

**Shortcut:** Work $=mgL\sin\theta$. A vertical lift of $10\,\mathrm{m}$ costs $mgh=2500\,\mathrm{J}$ at once. time saved: 20s

**Mistake:** Choosing 125, which would need a much smaller mass, length or angle.


---
id: AE-M12
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: medium
idealSeconds: 60
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M12."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** The difference of two unit vectors is also a unit vector. The angle between them is:

- A) $\dfrac{\pi}{2}$
- B) $\dfrac{\pi}{3}$
- C) $\dfrac{\pi}{4}$
- D) $\dfrac{2\pi}{3}$

**Answer:** B

**Solution:**
1. Expand the square: Use $|\vec a|=|\vec b|=1$.
    $$|\vec a-\vec b|^{2}=|\vec a|^{2}+|\vec b|^{2}-2\vec a\cdot\vec b=2-2\cos\theta$$
2. Set it to 1: The difference is a unit vector.
    $$2-2\cos\theta=1\;\Rightarrow\;\cos\theta=\dfrac{1}{2}$$
3. Angle:
    $$\theta=\dfrac{\pi}{3}$$

**Shortcut:** Memorise the pair: difference unit gives $60^{\circ}$; sum unit gives $120^{\circ}$. time saved: 30s

**Mistake:** Choosing $\tfrac{2\pi}{3}$, which is the answer when the sum is a unit vector.


---
id: AE-M13
section: "Maths"
topic: "Calculus"
subtopic: "Area under curves"
difficulty: medium
idealSeconds: 90
source: "Anglo-Eastern Budding Mariners Exam Set (File 07), M13."
sourceUrl: https://www.scribd.com/document/763418007/Anglo-Eastern-EXAM-QUESTIONS
collectedOn: "2026-11-22"
rights: permission-granted
tags: [numerical]
exam: anglo-eastern-dns
company: anglo-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-22"
  confidence: high
---
**Q.** The area bounded by $y=x^{3}$, $y=x+6$ and $x=0$ is:

- A) $11$
- B) $14$
- C) $15$
- D) $10$

**Answer:** D

**Solution:**
1. Intersection: Solve $x^{3}=x+6$. Try small integers: $x=2$ works.
    $$x^{3}-x-6=(x-2)(x^{2}+2x+3)=0$$
2. Which curve is on top: The quadratic factor has no real roots, so the only meeting point is $x=2$. On $[0,2]$ the line is above the cubic.
3. Integrate:
    $$A=\int_{0}^{2}\left(x+6-x^{3}\right)dx=\left[\dfrac{x^{2}}{2}+6x-\dfrac{x^{4}}{4}\right]_{0}^{2}=2+12-4=10$$

**Shortcut:** Cubics in exams nearly always have a small integer root, so test $\pm1,\pm2,\pm3$ first. time saved: 40s

**Mistake:** Integrating $x^{3}-(x+6)$ and getting a negative area.

