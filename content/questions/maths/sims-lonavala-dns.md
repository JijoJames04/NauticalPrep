---
id: SIMLV-M01
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: easy
idealSeconds: 20
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M1."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [conceptual]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** The scalar triple product $[\mathbf{A}\,\mathbf{B}\,\mathbf{C}]$ equals:

- A) $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$
- B) $\mathbf{A}\times(\mathbf{B}\times\mathbf{C})$
- C) $\mathbf{A}\cdot(\mathbf{B}\cdot\mathbf{C})$
- D) none of these

**Answer:** A

**Solution:**
1. The scalar triple product is defined as $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$.
2. $\mathbf{A}\times(\mathbf{B}\times\mathbf{C})$ is the vector triple product, and $\mathbf{A}\cdot(\mathbf{B}\cdot\mathbf{C})$ is meaningless because $\mathbf{B}\cdot\mathbf{C}$ is a scalar.
3. It is unchanged by a cyclic shift of the three vectors and equals the volume of the parallelepiped.

**Shortcut:** Dot of the first with the cross of the other two. Time saved: 5s

**Mistake:** Choosing the vector triple product.

---
id: SIMLV-M02
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: medium
idealSeconds: 45
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M2."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** The value of $\sin^{2}x\cos^{2}x\,(\sec^{2}x+\operatorname{cosec}^{2}x)$ is:

- A) $0$
- B) $2$
- C) $1$
- D) $4$

**Answer:** C

**Solution:**
1. Write the secant and cosecant as reciprocals: $\sec^{2}x=1/\cos^{2}x$ and $\operatorname{cosec}^{2}x=1/\sin^{2}x$.
2. Distribute: $$\sin^{2}x\cos^{2}x\left(\dfrac{1}{\cos^{2}x}+\dfrac{1}{\sin^{2}x}\right)=\sin^{2}x+\cos^{2}x$$
3. This equals $1$ for every $x$.

**Shortcut:** The product simplifies to sin squared plus cos squared. Time saved: 5s

**Mistake:** Cancelling only one of the two terms.

---
id: SIMLV-M03
section: "Maths"
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: easy
idealSeconds: 25
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M3."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** $\int e^{ax+b}\,dx$ equals:

- A) $a\,e^{ax+b}+C$
- B) $\dfrac{e^{ax+b}}{ax+b}+C$
- C) $(ax+b)\,e^{ax+b}+C$
- D) $\dfrac{e^{ax+b}}{a}+C$

**Answer:** D

**Solution:**
1. Substitute $u=ax+b$, so $du=a\,dx$.
2. Compute: $$\int e^{u}\,\dfrac{du}{a}=\dfrac{e^{u}}{a}+C$$
3. Replace $u$: the result is $\dfrac{e^{ax+b}}{a}+C$.

**Shortcut:** Divide by the coefficient of x. Time saved: 5s

**Mistake:** Multiplying by a instead of dividing.

---
id: SIMLV-M04
section: "Maths"
topic: "Complex Numbers"
subtopic: "Equality and algebra"
difficulty: hard
idealSeconds: 60
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M4."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** All the square roots of the complex number $-7-24i$ are:

- A) $\pm(3-4i)$
- B) $3+4i$ only
- C) $3-4i$ only
- D) none of these

**Answer:** A

**Solution:**
1. Let $\sqrt{-7-24i}=a+bi$. Squaring gives $a^{2}-b^{2}=-7$ and $2ab=-24$, so $ab=-12$.
2. Try $a=3,\ b=-4$: $$a^{2}-b^{2}=9-16=-7\ \checkmark\qquad ab=-12\ \checkmark$$
3. Every non-zero complex number has two square roots, which are negatives of each other, so they are $\pm(3-4i)$.

**Shortcut:** Solve a squared minus b squared and 2ab, then include the minus sign. Time saved: 5s

**Mistake:** Giving only one root.

---
id: SIMLV-M05
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: easy
idealSeconds: 20
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M5."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** A number is chosen at random from $1$ to $5$. The probability that it is even is:

- A) $\tfrac35$
- B) $\tfrac25$
- C) $\tfrac15$
- D) $\tfrac45$

**Answer:** B

**Solution:**
1. The even numbers from $1$ to $5$ are $2$ and $4$.
2. There are $5$ equally likely outcomes.
3. Compute: $$P=\dfrac{2}{5}$$

**Shortcut:** Count the evens and divide by five. Time saved: 5s

**Mistake:** Counting 3 evens.

---
id: SIMLV-M06
section: "Maths"
topic: "Conic Sections"
subtopic: "Parabola"
difficulty: medium
idealSeconds: 45
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M6."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** The parabola $y^{2}=4ax$ passes through $(2,-8)$. The length of its latus rectum is:

- A) $18$
- B) $48$
- C) $32$
- D) $64$

**Answer:** C

**Solution:**
1. Substitute the point: $(-8)^{2}=4a(2)$, so $64=8a$ and $a=8$.
2. The latus rectum of $y^{2}=4ax$ is $4a$.
3. Compute: $$4a=4\times8=32$$

**Shortcut:** The latus rectum is the coefficient of x in the equation. Time saved: 5s

**Mistake:** Giving a equal to 8 as the answer.

---
id: SIMLV-M07
section: "Maths"
topic: "Calculus"
subtopic: "Differentiation"
difficulty: easy
idealSeconds: 15
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M7."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** $\dfrac{d}{dx}(\cot x)$ equals:

- A) $\log|\sec x|$
- B) $\tan x\sec x$
- C) $\sec^{2}x$
- D) $-\operatorname{cosec}^{2}x$

**Answer:** D

**Solution:**
1. Write $\cot x=\cos x/\sin x$ and use the quotient rule.
2. Compute: $$\dfrac{-\sin^{2}x-\cos^{2}x}{\sin^{2}x}=-\dfrac{1}{\sin^{2}x}$$
3. So the derivative is $-\operatorname{cosec}^{2}x$. Remember that every "co" function has a minus sign.

**Shortcut:** The co-functions carry a minus. Time saved: 5s

**Mistake:** Choosing sec squared, which is the derivative of tan.

---
id: SIMLV-M08
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: easy
idealSeconds: 20
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M8."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** If $\tan\theta=\tfrac43$ and $\theta$ is acute, then $\sin\theta$ equals:

- A) $\tfrac45$
- B) $\tfrac34$
- C) $\tfrac35$
- D) none of these

**Answer:** A

**Solution:**
1. $\tan\theta=\dfrac{\text{opposite}}{\text{adjacent}}=\dfrac43$, so the sides are $4$ and $3$.
2. The hypotenuse is $\sqrt{4^{2}+3^{2}}=5$.
3. Compute: $$\sin\theta=\dfrac{\text{opposite}}{\text{hypotenuse}}=\dfrac45$$

**Shortcut:** It is a 3-4-5 triangle. Time saved: 5s

**Mistake:** Using adjacent over hypotenuse, which gives cos.

---
id: SIMLV-M09
section: "Maths"
topic: "Conic Sections"
subtopic: "Circle"
difficulty: medium
idealSeconds: 30
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M9."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** The area of the circle with centre $(1,2)$ that passes through $(4,6)$ is:

- A) $5\pi$
- B) $25\pi$
- C) $10\pi$
- D) none of these

**Answer:** B

**Solution:**
1. The radius is the distance from the centre to the point: $r^{2}=(4-1)^{2}+(6-2)^{2}=9+16=25$.
2. The area uses $r^{2}$, so no square root is needed.
3. Compute: $$A=\pi r^{2}=25\pi$$

**Shortcut:** The area needs r squared, which you already have. Time saved: 5s

**Mistake:** Taking the square root and giving 5 pi.

---
id: SIMLV-M10
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: medium
idealSeconds: 45
source: "Samundra Institute of Maritime Studies (SIMS), Lonavala, DNS Entrance Exam sample questions (File 31), item M10."
collectedOn: "2026-11-28"
rights: permission-granted
tags: [numerical]
exam: sims-lonavala-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-28"
  confidence: high
---
**Q.** The value of $\sin^{6}x+\cos^{6}x+3\sin^{2}x\cos^{2}x$ is:

- A) $0$
- B) $2$
- C) $1$
- D) $3$

**Answer:** C

**Solution:**
1. Cube the identity $\sin^{2}x+\cos^{2}x=1$: $$(\sin^{2}x+\cos^{2}x)^{3}=\sin^{6}x+\cos^{6}x+3\sin^{2}x\cos^{2}x\,(\sin^{2}x+\cos^{2}x)$$
2. The last bracket is $1$, so the right side is exactly the given expression.
3. The left side is $1^{3}=1$, so the value is $1$.

**Shortcut:** It is the expansion of (sin squared plus cos squared) cubed. Time saved: 5s

**Mistake:** Forgetting the factor sin squared plus cos squared.
