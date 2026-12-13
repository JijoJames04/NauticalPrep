---
id: IMUS-M01
section: "Maths"
topic: "Number Theory"
subtopic: "Divisibility"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q1. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $n$ is a positive integer, then $n^{3}+2n$ is divisible by:

- A) $2$
- B) $6$
- C) $15$
- D) $3$

**Answer:** D

**Solution:**
1. Rewrite:
    $$n^{3}+2n=(n^{3}-n)+3n=(n-1)n(n+1)+3n$$
2. Divisibility: The product of three consecutive integers is a multiple of $3$, and $3n$ is a multiple of $3$.
    $$3\mid(n-1)n(n+1)+3n$$
3. Eliminate the others: For $n=1$ the value is $3$, which is not divisible by $2$, $6$ or $15$.
    $$n=1\;\Rightarrow\;1+2=3$$

**Shortcut:** Test $n=1$: it gives $3$, which kills $2$, $6$ and $15$. time saved: 25s

**Mistake:** Choosing $6$ after testing only $n=2$, where the value is $12$.


---
id: IMUS-M02
section: "Maths"
topic: "Conic Sections"
subtopic: "Parabola"
difficulty: hard
idealSeconds: 60
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q2. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $x+y=k$ is a normal to the parabola $y^{2}=12x$, then $k$ is:

- A) $3$
- B) $6$
- C) $9$
- D) none of these

**Answer:** C

**Solution:**
1. Parabola: $y^{2}=4ax$ with $a=3$. The normal of slope $m$ is
    $$y=mx-2am-am^{3}$$
2. Slope: $y=-x+k$ gives $m=-1$.
    $$m=-1$$
3. Intercept:
    $$k=-2(3)(-1)-3(-1)^{3}=6+3=9$$

**Shortcut:** Read $m$ from the line and put it in $-2am-am^{3}$. No point of contact is needed. time saved: 40s

**Mistake:** Using $-2am$ alone and getting $6$.


---
id: IMUS-M03
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: easy
idealSeconds: 15
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q3. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The number of proper subsets of $\{1,2,3\}$ is:

- A) $8$
- B) $7$
- C) $6$
- D) $5$

**Answer:** B

**Solution:**
1. Total subsets: A set of $3$ elements has $2^{3}$ subsets.
    $$2^{3}=8$$
2. Proper subsets: Remove the set itself.
    $$8-1=7$$
3. Answer: $7$.

**Shortcut:** Proper subsets of an $n$-element set number $2^{n}-1$. time saved: 10s

**Mistake:** Choosing $8$, the count of all subsets.


---
id: IMUS-M04
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q4. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** In a survey $63\%$ of people like cheese and $76\%$ like apples. If $x\%$ like both, then:

- A) $x=39$
- B) $x=63$
- C) $39\le x\le63$
- D) none of these

**Answer:** C

**Solution:**
1. Lower bound: The union cannot exceed $100\%$.
    $$x\ge 63+76-100=39$$
2. Upper bound: The overlap cannot exceed the smaller group.
    $$x\le\min(63,76)=63$$
3. Range: Both end values can occur.
    $$39\le x\le 63$$

**Shortcut:** Overlap lies between $A+B-100$ and the smaller of $A,B$. time saved: 25s

**Mistake:** Choosing $x=39$ or $x=63$, which are only the ends.


---
id: IMUS-M05
section: "Maths"
topic: "Complex Numbers"
subtopic: "Modulus, conjugate and powers"
difficulty: medium
idealSeconds: 30
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q5. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The conjugate of $\dfrac{1}{2+i}$ is:

- A) $\dfrac{2+i}{5}$
- B) $\dfrac{2-i}{5}$
- C) $\dfrac{5}{2-i}$
- D) $\dfrac{5}{2+i}$

**Answer:** A

**Solution:**
1. Rationalise:
    $$\dfrac{1}{2+i}=\dfrac{2-i}{(2+i)(2-i)}=\dfrac{2-i}{5}$$
2. Conjugate: Change the sign of the imaginary part.
    $$\overline{\left(\dfrac{2-i}{5}\right)}=\dfrac{2+i}{5}$$
3. Check: $\overline{1/z}=z/|z|^{2}$ with $|2+i|^{2}=5$ gives the same.

**Shortcut:** The conjugate of $1/z$ is $z/|z|^{2}$, so $(2+i)/5$. time saved: 20s

**Mistake:** Stopping at $(2-i)/5$, which is the value, not its conjugate.


---
id: IMUS-M06
section: "Maths"
topic: "Complex Numbers"
subtopic: "Modulus, conjugate and powers"
difficulty: medium
idealSeconds: 35
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q6. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $x+x^{-1}=2\cos p$, then $x^{n}+x^{-n}$ equals:

- A) $2\cos np$
- B) $2\sin np$
- C) $\cos np$
- D) $\sin np$

**Answer:** A

**Solution:**
1. Solve for $x$:
    $$x+\dfrac{1}{x}=2\cos p\;\Rightarrow\;x=\cos p\pm i\sin p=e^{\pm ip}$$
2. Power: De Moivre gives
    $$x^{n}=e^{\pm inp}$$
3. Add:
    $$x^{n}+x^{-n}=e^{inp}+e^{-inp}=2\cos np$$

**Shortcut:** If $x+1/x=2\cos\theta$ then $x^{n}+1/x^{n}=2\cos n\theta$. time saved: 25s

**Mistake:** Choosing $\cos np$ and dropping the factor $2$.


---
id: IMUS-M07
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q7. No official key is published; answer derived independently. The line $y=-x+1$ also satisfies the condition but is not offered, so $y=x+1$ is the only listed match."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: medium
---
**Q.** The line through $(0,1)$ that makes with the $y$-axis an angle equal to the inclination of $x-y=4$ with the $x$-axis is:

- A) $y=x+1$
- B) $x=y+1$
- C) $2x=y+2$
- D) none of these

**Answer:** A

**Solution:**
1. Inclination: $x-y=4$ has slope $1$, so its inclination is $45^\circ$.
    $$\tan\theta=1\;\Rightarrow\;\theta=45^\circ$$
2. Required line: It makes $45^\circ$ with the $y$-axis, so it also makes $45^\circ$ with the $x$-axis and has slope $1$ (or $-1$).
3. Through $(0,1)$ with slope $1$:
    $$y=x+1$$

**Shortcut:** Angle with the $y$-axis is $45^\circ$, so the angle with the $x$-axis is also $45^\circ$. time saved: 25s

**Mistake:** Choosing $x=y+1$, which does not pass through $(0,1)$.


---
id: IMUS-M08
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: easy
idealSeconds: 20
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q8. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** $\dfrac{\sin a}{\operatorname{cosec}a}+\dfrac{\cos a}{\sec a}$ equals:

- A) $2$
- B) $1$
- C) $0.5$
- D) $0.4$

**Answer:** B

**Solution:**
1. Replace the reciprocals:
    $$\dfrac{\sin a}{1/\sin a}=\sin^{2}a,\qquad \dfrac{\cos a}{1/\cos a}=\cos^{2}a$$
2. Add:
    $$\sin^{2}a+\cos^{2}a=1$$
3. Answer: $1$.

**Shortcut:** Dividing by a reciprocal multiplies, so you get $\sin^{2}+\cos^{2}$. time saved: 12s

**Mistake:** Cancelling the sines and cosines and getting $2$.


---
id: IMUS-M09
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: easy
idealSeconds: 25
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q9. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The distance between the lines $3x+4y=9$ and $6x+8y=18$ is:

- A) $0$
- B) $3$
- C) $9$
- D) $18$

**Answer:** A

**Solution:**
1. Normalise: Divide the second equation by $2$.
    $$6x+8y=18\;\Rightarrow\;3x+4y=9$$
2. Compare: It is the same line as the first.
3. Distance: A line is at distance zero from itself.
    $$d=0$$

**Shortcut:** Make the $x,y$ coefficients equal first. If the constants match too, the lines coincide. time saved: 20s

**Mistake:** Using $|c_1-c_2|/\sqrt{a^{2}+b^{2}}$ without dividing by $2$, which gives $9/10$.


---
id: IMUS-M10
section: "Maths"
topic: "Algebra"
subtopic: "Quadratic equations"
difficulty: hard
idealSeconds: 90
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q10. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $a$ and $b$ are the roots of $2x^{2}+6x+b=0$ with $b<0$, then $\dfrac{a}{b}+\dfrac{b}{a}$ equals:

- A) $2$
- B) $-2$
- C) $18$
- D) none of these

**Answer:** D

**Solution:**
1. Sum and product: The roots are $a$ and $b$, and the constant term is also $b$.
    $$a+b=-3,\qquad ab=\dfrac{b}{2}$$
2. Find $a$ and $b$: Since $b\ne0$, $ab=b/2$ gives $a=\tfrac12$, and then $b=-3-\tfrac12$.
    $$a=\dfrac{1}{2},\qquad b=-\dfrac{7}{2}$$
3. Value:
    $$\dfrac{a}{b}+\dfrac{b}{a}=\dfrac{1/2}{-7/2}+\dfrac{-7/2}{1/2}=-\dfrac{1}{7}-7=-\dfrac{50}{7}$$
4. Check: $2b^{2}+6b+b=24.5-21-3.5=0$, so $b=-\tfrac72$ is a root. The value $-50/7$ is not among $2,-2,18$.

**Shortcut:** The condition that $b$ is both a root and the constant term fixes $a=\tfrac12$. time saved: 50s

**Mistake:** Applying $a/b+b/a$ without using the condition on $b$.


---
id: IMUS-M11
section: "Maths"
topic: "Algebra"
subtopic: "Quadratic equations"
difficulty: easy
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q11. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The solution set of $x^{4}-26x^{2}+25=0$ is:

- A) $\{-5,-1,1,5\}$
- B) $\{-5,-1\}$
- C) $\{1,5\}$
- D) $\{-5,0,1,5\}$

**Answer:** A

**Solution:**
1. Substitute $y=x^{2}$:
    $$y^{2}-26y+25=0$$
2. Factorise:
    $$(y-1)(y-25)=0\;\Rightarrow\;y=1,\;25$$
3. Back to $x$:
    $$x=\pm1,\;\pm5$$

**Shortcut:** A biquadratic gives four roots: take $\pm$ of each root of the quadratic in $y$. time saved: 25s

**Mistake:** Keeping only the positive roots.


---
id: IMUS-M12
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 35
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q12. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $H$ is the harmonic mean of $P$ and $Q$, then $\dfrac{H}{P}+\dfrac{H}{Q}$ equals:

- A) $\dfrac{PQ}{P+Q}$
- B) $\dfrac{P+Q}{PQ}$
- C) $2$
- D) none of these

**Answer:** C

**Solution:**
1. Harmonic mean:
    $$H=\dfrac{2PQ}{P+Q}$$
2. Substitute:
    $$\dfrac{H}{P}+\dfrac{H}{Q}=H\cdot\dfrac{P+Q}{PQ}$$
3. Simplify:
    $$\dfrac{2PQ}{P+Q}\cdot\dfrac{P+Q}{PQ}=2$$

**Shortcut:** $1/P$, $1/H$, $1/Q$ are in A.P., so $2/H=1/P+1/Q$, which is the same statement. time saved: 25s

**Mistake:** Choosing option A, which is only $H/2$.


---
id: IMUS-M13
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: hard
idealSeconds: 90
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q13. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The first, second and middle terms of an A.P. are $a$, $b$, $c$ respectively. The sum of the A.P. is:

- A) $\dfrac{2(c-a)}{b-a}$
- B) $\dfrac{2c(c-a)}{b-a}+c$
- C) $\dfrac{2c(c-a)}{b-a}$
- D) none of these

**Answer:** B

**Solution:**
1. Common difference and number of terms: $d=b-a$, and the middle term of an odd number of terms is
    $$c=a+\dfrac{n-1}{2}d\;\Rightarrow\;n=1+\dfrac{2(c-a)}{b-a}$$
2. Sum: For an odd number of terms the sum is the number of terms times the middle term.
    $$S=nc=c+\dfrac{2c(c-a)}{b-a}$$
3. Check: For $1,2,3,4,5$, $a=1$, $b=2$, $c=3$, the formula gives $6\cdot... $ which equals the actual sum.
    $$\dfrac{2(3)(2)}{1}+3=15$$

**Shortcut:** Sum of an odd-length A.P. is $n\times$ middle term. time saved: 50s

**Mistake:** Forgetting the extra $c$ and choosing option C.


---
id: IMUS-M15
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 50
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q15. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The number of six-digit numbers that can be formed from the digits $1,2,\ldots,7$ without repetition, with both the first and last digits even, is:

- A) $144$
- B) $72$
- C) $288$
- D) $720$

**Answer:** D

**Solution:**
1. Terminal digits: The even digits are $2,4,6$. The first digit has $3$ choices and the last has $2$.
    $$3\times2=6$$
2. Middle four places: Choose and arrange $4$ of the remaining $5$ digits.
    $${}^{5}P_{4}=120$$
3. Total:
    $$6\times120=720$$

**Shortcut:** Fill the restricted places first, then the free ones. time saved: 30s

**Mistake:** Choosing $144$, which forgets the arrangement of the middle digits.


---
id: IMUS-M16
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 50
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q16. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The number of divisors of $240$ of the form $4n+2$ ($n\ge0$) is:

- A) $4$
- B) $10$
- C) $8$
- D) $9$

**Answer:** A

**Solution:**
1. Form: A number of the form $4n+2$ is $2$ times an odd number.
2. Factorise: $240=2^{4}\times3\times5$, so the odd part is $15$ and its divisors are $1,3,5,15$.
    $$240=2^{4}\cdot3\cdot5$$
3. Divisors: Multiply each odd divisor by $2$.
    $$2,\;6,\;10,\;30$$

**Shortcut:** $4n+2$ means twice an odd number, so count the odd divisors of the odd part. time saved: 30s

**Mistake:** Counting all even divisors, which gives $16$.


---
id: IMUS-M17
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 50
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q17. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** From four married couples a committee of $4$ is chosen so that no husband and wife are both on it. The number of ways is:

- A) $10$
- B) $12$
- C) $14$
- D) $16$

**Answer:** D

**Solution:**
1. Pigeonhole: Four people from four couples with no couple together means exactly one person from each couple.
2. Count: Each couple gives $2$ choices.
    $$2^{4}=16$$
3. Check by inclusion-exclusion:
    $$\binom{8}{4}-\left[\binom{4}{1}\binom{6}{2}-\binom{4}{2}\right]=70-54=16$$

**Shortcut:** One person per couple, two choices each: $2^{4}$. time saved: 35s

**Mistake:** Counting $\binom{4}{4}\times2$ and getting $2$.


---
id: IMUS-M18
section: "Maths"
topic: "Binomial Theorem"
subtopic: "General term"
difficulty: hard
idealSeconds: 90
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q18. No official key is published; answer derived independently. The source prints the fourth term as '1180'. It is restored to $1080$, which gives $n=5$ with whole-number terms."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The second, third and fourth terms in the expansion of $(x+a)^{n}$ are $240$, $720$ and $1080$ respectively. Then $n$ is:

- A) $15$
- B) $20$
- C) $10$
- D) $5$

**Answer:** D

**Solution:**
1. Ratios of terms:
    $$\dfrac{T_{3}}{T_{2}}=\dfrac{n-1}{2}\cdot\dfrac{a}{x}=3,\qquad \dfrac{T_{4}}{T_{3}}=\dfrac{n-2}{3}\cdot\dfrac{a}{x}=\dfrac{3}{2}$$
2. Divide:
    $$\dfrac{2(n-2)}{3(n-1)}=\dfrac{1}{2}\;\Rightarrow\;4n-8=3n-3\;\Rightarrow\;n=5$$
3. Verify: With $x=2$, $a=3$, $n=5$ the terms are
    $$T_{2}=5\cdot16\cdot3=240,\;T_{3}=10\cdot8\cdot9=720,\;T_{4}=10\cdot4\cdot27=1080$$

**Shortcut:** Use $T_{r+1}/T_{r}=\dfrac{n-r+1}{r}\cdot\dfrac{a}{x}$ twice and divide. time saved: 50s

**Mistake:** Mixing up which term is $T_2$ and which is $T_3$.


---
id: IMUS-M19
section: "Maths"
topic: "Binomial Theorem"
subtopic: "General term"
difficulty: hard
idealSeconds: 70
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q19. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The coefficient of $x^{4}$ in $\left(\dfrac{x}{2}-\dfrac{3}{x^{2}}\right)^{10}$ is:

- A) $\dfrac{405}{256}$
- B) $\dfrac{504}{259}$
- C) $\dfrac{2450}{263}$
- D) none of these

**Answer:** A

**Solution:**
1. General term:
    $$T_{r+1}=\binom{10}{r}\left(\dfrac{x}{2}\right)^{10-r}\left(-\dfrac{3}{x^{2}}\right)^{r}\;\propto\;x^{10-3r}$$
2. Power of $x$: $10-3r=4$ gives $r=2$.
    $$r=2$$
3. Coefficient:
    $$\binom{10}{2}\left(\dfrac{1}{2}\right)^{8}(-3)^{2}=45\cdot\dfrac{1}{256}\cdot9=\dfrac{405}{256}$$

**Shortcut:** Find $r$ from the power of $x$ first, then compute the coefficient. time saved: 40s

**Mistake:** Using $r=3$ by forgetting that $x^{-2}$ is raised to $r$.


---
id: IMUS-M20
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: hard
idealSeconds: 80
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q20. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The lines $px+qy+r=0$, $qx+ry+p=0$ and $rx+py+q=0$ are concurrent if:

- A) $pq+qr+rp=0$
- B) $p^{2}+q^{2}+r^{2}=2pqr$
- C) $p^{3}+q^{3}+r^{3}=3pqr$
- D) none of these

**Answer:** C

**Solution:**
1. Condition: Three lines are concurrent when the determinant of their coefficients is zero.
    $$\begin{vmatrix}p&q&r\\q&r&p\\r&p&q\end{vmatrix}=0$$
2. Expand: The determinant equals $3pqr-p^{3}-q^{3}-r^{3}$.
    $$3pqr-p^{3}-q^{3}-r^{3}=0$$
3. Result: $p^{3}+q^{3}+r^{3}=3pqr$, which is also true when $p+q+r=0$.

**Shortcut:** The determinant is a circulant, and $p^{3}+q^{3}+r^{3}-3pqr$ is its negative. time saved: 45s

**Mistake:** Using $p^{2}+q^{2}+r^{2}=2pqr$, which is not the identity.


---
id: IMUS-M21
section: "Maths"
topic: "Matrices"
subtopic: "Determinants"
difficulty: hard
idealSeconds: 90
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q21. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** For what value of $\lambda$ does the system $3x-y+4z=3$, $x+2y-3z=-2$, $6x+5y-\lambda z=-3$ have infinitely many solutions?

- A) $5$
- B) $-5$
- C) $0$
- D) $-1$

**Answer:** A

**Solution:**
1. Determinant: Set the coefficient determinant to zero.
    $$\begin{vmatrix}3&-1&4\\1&2&-3\\6&5&-\lambda\end{vmatrix}=3(15-2\lambda)+(18-\lambda)+4(5-12)=35-7\lambda=0$$
2. Solve:
    $$\lambda=5$$
3. Consistency: The third equation equals the first plus $3$ times the second, on both sides, so the system is dependent and has infinitely many solutions.
    $$3+3(-2)=-3$$

**Shortcut:** Check that equation 3 equals eq1 plus $3\times$eq2. That fixes $\lambda=5$ at once. time saved: 60s

**Mistake:** Stopping at determinant zero without checking that the right-hand sides agree.


---
id: IMUS-M22
section: "Maths"
topic: "Algebra"
subtopic: "Logarithms"
difficulty: hard
idealSeconds: 70
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q22. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $a^{2}+4b^{2}=12ab$ (with $a,b>0$), then $\log(a+2b)$ equals:

- A) $\dfrac{\log a+\log b-\log 2}{2}$
- B) $\log\dfrac{a}{2}+\log\dfrac{b}{2}+\log2$
- C) $\dfrac{\log a+\log b+4\log2}{2}$
- D) $\dfrac{\log a-\log b+4\log2}{2}$

**Answer:** C

**Solution:**
1. Build a square:
    $$(a+2b)^{2}=a^{2}+4b^{2}+4ab=12ab+4ab=16ab$$
2. Take the square root: $a+2b=4\sqrt{ab}$.
3. Take logs:
    $$\log(a+2b)=\log4+\tfrac12(\log a+\log b)=\dfrac{\log a+\log b+4\log2}{2}$$

**Shortcut:** Add $4ab$ to both sides to form $(a+2b)^{2}$. time saved: 45s

**Mistake:** Writing $\log4$ as $\log2$.


---
id: IMUS-M23
section: "Maths"
topic: "Algebra"
subtopic: "Logarithms"
difficulty: medium
idealSeconds: 30
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q23. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The number $\log_{2}7$ is:

- A) an integer
- B) rational
- C) irrational
- D) prime

**Answer:** C

**Solution:**
1. Suppose it is rational: Let $\log_{2}7=p/q$ with positive integers $p,q$. Then
    $$2^{p}=7^{q}$$
2. Contradiction: The left side is even and the right side is odd, so no integers work. Hence $\log_{2}7$ is irrational.

**Shortcut:** A power of $2$ is even and a power of $7$ is odd, so they are never equal. time saved: 20s

**Mistake:** Choosing "rational" because the value looks like a decimal.


---
id: IMUS-M24
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: medium
idealSeconds: 30
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q24. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $A$ is a skew-symmetric matrix of odd order, then $\det A$ is:

- A) $0$
- B) $1$
- C) $-1$
- D) $2$

**Answer:** A

**Solution:**
1. Use transposes:
    $$\det A=\det A^{T}=\det(-A)=(-1)^{n}\det A$$
2. Odd order: For odd $n$ this says $\det A=-\det A$, so $\det A=0$.

**Shortcut:** Skew-symmetric matrices of odd order are always singular. time saved: 20s

**Mistake:** Choosing $1$ by confusing it with the identity.


---
id: IMUS-M25
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: easy
idealSeconds: 20
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q25. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $T$ is the identity matrix of order $3$, then $T^{2}+2T$ equals:

- A) $T$
- B) $2T$
- C) $3T$
- D) $4T$

**Answer:** C

**Solution:**
1. Square: The identity satisfies $T^{2}=T$.
    $$T^{2}=T$$
2. Add:
    $$T^{2}+2T=T+2T$$
3. Result:
    $$3T$$

**Shortcut:** The identity squared is itself, so the sum is $1+2=3$ times $T$. time saved: 12s

**Mistake:** Squaring the number $3$ as well and choosing $4T$.


---
id: IMUS-M26
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q26. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The range of $f(x)=\dfrac{1}{2-\cos 3x}$ is:

- A) $\left[-\dfrac{1}{3},0\right]$
- B) $\mathbb{R}$
- C) $\left[\dfrac{1}{3},1\right]$
- D) none of these

**Answer:** C

**Solution:**
1. Bound the cosine: $-1\le\cos3x\le1$.
2. Denominator:
    $$1\le 2-\cos3x\le3$$
3. Reciprocal: Taking reciprocals reverses the order.
    $$\dfrac{1}{3}\le f(x)\le1$$

**Shortcut:** Bound the trig term, then flip the ends when taking the reciprocal. time saved: 25s

**Mistake:** Forgetting to reverse the inequality.


---
id: IMUS-M27
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: hard
idealSeconds: 60
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q27. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Which of the following is an even function?

- A) $\log\left(x+\sqrt{1+x^{2}}\right)$
- B) $\log\dfrac{1+x}{1-x}$
- C) $\dfrac{x\,(a^{x}+1)}{a^{x}-1}$
- D) $x\sin^{2}x-x^{3}$

**Answer:** C

**Solution:**
1. Test $f(-x)$ for option C:
    $$f(-x)=\dfrac{-x\,(a^{-x}+1)}{a^{-x}-1}=\dfrac{-x\,(1+a^{x})}{1-a^{x}}=\dfrac{x\,(a^{x}+1)}{a^{x}-1}=f(x)$$
2. Others: Option A is $\sinh^{-1}x$, which is odd. Option B changes sign when $x\to-x$, so it is odd, and in D both terms are odd.

**Shortcut:** Multiply top and bottom of $f(-x)$ by $a^{x}$ to see that it equals $f(x)$. time saved: 40s

**Mistake:** Calling $x\cdot(\ldots)$ odd because of the leading $x$.


---
id: IMUS-M28
section: "Maths"
topic: "Calculus"
subtopic: "Limits"
difficulty: hard
idealSeconds: 60
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q28. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** $\displaystyle\lim_{x\to0}\dfrac{\sin x-x+\dfrac{x^{3}}{6}}{x^{5}}$ equals:

- A) $0$
- B) $1$
- C) $\dfrac{1}{60}$
- D) $\dfrac{1}{120}$

**Answer:** D

**Solution:**
1. Series:
    $$\sin x=x-\dfrac{x^{3}}{3!}+\dfrac{x^{5}}{5!}-\cdots$$
2. Numerator: The first terms cancel and leave
    $$\dfrac{x^{5}}{120}-\cdots$$
3. Limit:
    $$\lim_{x\to0}\dfrac{x^{5}/120}{x^{5}}=\dfrac{1}{120}$$

**Shortcut:** Expand $\sin x$ to the $x^{5}$ term. L'Hopital would need five rounds. time saved: 60s

**Mistake:** Using $x^{5}/5$ instead of $x^{5}/5!$.


---
id: IMUS-M29
section: "Maths"
topic: "Calculus"
subtopic: "Differentiation"
difficulty: hard
idealSeconds: 70
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q29. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $y=\sin^{n}x\cos nx$, then $\dfrac{dy}{dx}$ equals:

- A) $n\sin^{n-1}x\cos(n+1)x$
- B) $n\sin^{n-1}x\sin(n+1)x$
- C) $n\sin^{n-1}x\cos(n-1)x$
- D) $n\sin^{n-1}x\cos nx$

**Answer:** A

**Solution:**
1. Product rule:
    $$y^{\prime}=n\sin^{n-1}x\cos x\cos nx-n\sin^{n}x\sin nx$$
2. Factor:
    $$y^{\prime}=n\sin^{n-1}x\left[\cos x\cos nx-\sin x\sin nx\right]$$
3. Identity:
    $$y^{\prime}=n\sin^{n-1}x\cos(n+1)x$$

**Shortcut:** Take out $n\sin^{n-1}x$, and the bracket is $\cos(A+B)$. time saved: 40s

**Mistake:** Using $\cos(x-nx)$ by getting the sign wrong.


---
id: IMUS-M30
section: "Maths"
topic: "Calculus"
subtopic: "Parametric differentiation"
difficulty: medium
idealSeconds: 50
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q30. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $x=a(\cos\theta+\theta\sin\theta)$ and $y=a(\sin\theta-\theta\cos\theta)$, then $\dfrac{dy}{dx}$ equals:

- A) $\cos\theta$
- B) $\tan\theta$
- C) $\sec\theta$
- D) $\operatorname{cosec}\theta$

**Answer:** B

**Solution:**
1. Differentiate $x$:
    $$\dfrac{dx}{d\theta}=a(-\sin\theta+\sin\theta+\theta\cos\theta)=a\theta\cos\theta$$
2. Differentiate $y$:
    $$\dfrac{dy}{d\theta}=a(\cos\theta-\cos\theta+\theta\sin\theta)=a\theta\sin\theta$$
3. Divide:
    $$\dfrac{dy}{dx}=\tan\theta$$

**Shortcut:** The plain trig terms cancel, leaving $a\theta\cos\theta$ and $a\theta\sin\theta$. time saved: 30s

**Mistake:** Dropping the product rule and getting extra terms.


---
id: IMUS-M31
section: "Maths"
topic: "Calculus"
subtopic: "Monotonicity"
difficulty: hard
idealSeconds: 60
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q31. No official key is published; answer derived independently. The exact condition is $k\\ge\\sqrt{2}$. Option C ($k>\\sqrt{2}$) is the closest listed choice, since the other three are wrong."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: medium
---
**Q.** The function $f(x)=\sin x-\cos x-kx+b$ is decreasing for all real $x$. Then:

- A) $k<1$
- B) $k>1$
- C) $k>\sqrt{2}$
- D) $k<\sqrt{2}$

**Answer:** C

**Solution:**
1. Derivative:
    $$f^{\prime}(x)=\cos x+\sin x-k$$
2. Amplitude:
    $$\cos x+\sin x=\sqrt{2}\sin\left(x+\dfrac{\pi}{4}\right)\le\sqrt{2}$$
3. Condition: $f^{\prime}\le0$ for all $x$ needs $k\ge\sqrt{2}$.
    $$k\ge\sqrt{2}$$

**Shortcut:** $a\sin x+b\cos x$ has maximum $\sqrt{a^{2}+b^{2}}$, here $\sqrt{2}$. time saved: 35s

**Mistake:** Using the maximum $2$ instead of $\sqrt{2}$.


---
id: IMUS-M32
section: "Maths"
topic: "Calculus"
subtopic: "Tangents and normals"
difficulty: hard
idealSeconds: 80
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q32. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The curves $x^{3}-3xy^{2}+2=0$ and $3x^{2}y-y^{3}=2$:

- A) cut at right angles
- B) touch each other
- C) cut at $\pi/3$
- D) cut at $\pi/4$

**Answer:** A

**Solution:**
1. Slope of the first curve:
    $$3x^{2}-3y^{2}-6xy\,y^{\prime}=0\;\Rightarrow\;m_{1}=\dfrac{x^{2}-y^{2}}{2xy}$$
2. Slope of the second curve:
    $$6xy+3x^{2}y^{\prime}-3y^{2}y^{\prime}=0\;\Rightarrow\;m_{2}=-\dfrac{2xy}{x^{2}-y^{2}}$$
3. Product: $m_{1}m_{2}=-1$ at every common point.
    $$m_{1}m_{2}=-1$$

**Shortcut:** These are the real and imaginary parts of $(x+iy)^{3}$, so they are orthogonal. time saved: 45s

**Mistake:** Differentiating only one curve.


---
id: IMUS-M33
section: "Maths"
topic: "Calculus"
subtopic: "Approximations"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q33. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The radius of a circle increases from $5\,\mathrm{cm}$ to $5.06\,\mathrm{cm}$. The approximate increase in area is:

- A) $0.88\,\mathrm{cm^{2}}$
- B) $1.88\,\mathrm{cm^{2}}$
- C) $2.88\,\mathrm{cm^{2}}$
- D) none of these

**Answer:** B

**Solution:**
1. Differential:
    $$A=\pi r^{2}\;\Rightarrow\;dA=2\pi r\,dr$$
2. Substitute: $r=5$, $dr=0.06$.
    $$dA=2\pi(5)(0.06)=0.6\pi$$
3. Value:
    $$0.6\pi\approx1.88\,\mathrm{cm^{2}}$$

**Shortcut:** Approximate change means use $dA=2\pi r\,dr$, not the exact difference. time saved: 25s

**Mistake:** Using $\pi r\,dr$ and getting $0.94$.


---
id: IMUS-M34
section: "Maths"
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: hard
idealSeconds: 60
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q34. No official key is published; answer derived independently. The source uses 'log' for the natural logarithm."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $\displaystyle\int\dfrac{2^{x}}{\sqrt{1-4^{x}}}\,dx=k\sin^{-1}(2^{x})+C$, then $k$ equals (with $\log$ the natural logarithm):

- A) $\log2$
- B) $\tfrac12\log2$
- C) $\tfrac12$
- D) $\dfrac{1}{\log2}$

**Answer:** D

**Solution:**
1. Substitute $u=2^{x}$:
    $$du=2^{x}\ln2\,dx$$
2. Integral:
    $$\int\dfrac{2^{x}dx}{\sqrt{1-4^{x}}}=\dfrac{1}{\ln2}\int\dfrac{du}{\sqrt{1-u^{2}}}$$
3. Result:
    $$\dfrac{1}{\ln2}\sin^{-1}u+C\;\Rightarrow\;k=\dfrac{1}{\ln2}$$

**Shortcut:** $d(2^{x})=2^{x}\ln2\,dx$, so divide by $\ln2$. time saved: 35s

**Mistake:** Multiplying by $\ln2$ instead of dividing.


---
id: IMUS-M35
section: "Maths"
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: medium
idealSeconds: 50
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q35. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** $\displaystyle\int(1-\cos x)\operatorname{cosec}^{2}x\,dx$ equals:

- A) $\tan\dfrac{x}{2}+C$
- B) $\cot\dfrac{x}{2}+C$
- C) $\tfrac12\tan\dfrac{x}{2}+C$
- D) $2\tan\dfrac{x}{2}+C$

**Answer:** A

**Solution:**
1. Simplify:
    $$\dfrac{1-\cos x}{\sin^{2}x}=\dfrac{1-\cos x}{(1-\cos x)(1+\cos x)}=\dfrac{1}{1+\cos x}$$
2. Half angle:
    $$\dfrac{1}{1+\cos x}=\dfrac{1}{2\cos^{2}(x/2)}=\tfrac12\sec^{2}\dfrac{x}{2}$$
3. Integrate:
    $$\int\tfrac12\sec^{2}\dfrac{x}{2}\,dx=\tan\dfrac{x}{2}+C$$

**Shortcut:** Write $\sin^{2}x=(1-\cos x)(1+\cos x)$ and cancel. time saved: 30s

**Mistake:** Forgetting that integrating $\sec^{2}(x/2)$ gives a factor $2$.


---
id: IMUS-M36
section: "Maths"
topic: "Calculus"
subtopic: "Area under curves"
difficulty: medium
idealSeconds: 60
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q36. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The area bounded by $y=2x-x^{2}$ and $y=-x$ is:

- A) $\dfrac{9}{2}$
- B) $\dfrac{43}{6}$
- C) $\dfrac{35}{6}$
- D) none of these

**Answer:** A

**Solution:**
1. Intersections:
    $$2x-x^{2}=-x\;\Rightarrow\;x=0,\;3$$
2. Integrand: The parabola is the upper curve.
    $$(2x-x^{2})-(-x)=3x-x^{2}$$
3. Area:
    $$\int_{0}^{3}(3x-x^{2})\,dx=\left[\dfrac{3x^{2}}{2}-\dfrac{x^{3}}{3}\right]_{0}^{3}=\dfrac{27}{2}-9=\dfrac{9}{2}$$

**Shortcut:** Intersection points are the limits, and the area is $\int(\text{upper}-\text{lower})$. time saved: 35s

**Mistake:** Integrating $2x-x^{2}$ alone and getting $9/2-9/2$ cancellations.


---
id: IMUS-M37
section: "Maths"
topic: "Calculus"
subtopic: "Area under curves"
difficulty: hard
idealSeconds: 100
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q37. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The area bounded by $y=\tan x$, the tangent to it at $x=\dfrac{\pi}{4}$ and the $x$-axis is:

- A) $\log\sqrt{2}$
- B) $\log\sqrt{2}+\dfrac{1}{4}$
- C) $\log\sqrt{2}-\dfrac{1}{4}$
- D) $\dfrac{1}{4}$

**Answer:** C

**Solution:**
1. Tangent: The slope at $x=\pi/4$ is $\sec^{2}(\pi/4)=2$, and the point is $(\pi/4,1)$.
    $$y-1=2\left(x-\dfrac{\pi}{4}\right)$$
2. Where it meets the $x$-axis: $x=\pi/4-\tfrac12$. The triangle under the tangent has base $\tfrac12$ and height $1$.
    $$\text{triangle}=\tfrac12\cdot\tfrac12\cdot1=\tfrac14$$
3. Area: Area under the curve minus the triangle.
    $$\int_{0}^{\pi/4}\tan x\,dx-\dfrac{1}{4}=\ln\sqrt{2}-\dfrac{1}{4}$$

**Shortcut:** Area under $\tan x$ from $0$ to $\pi/4$ is $\ln\sqrt2$. The tangent triangle removes $\tfrac14$. time saved: 60s

**Mistake:** Adding the triangle instead of subtracting it.


---
id: IMUS-M38
section: "Maths"
topic: "Differential Equations"
subtopic: "Linear equations"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q38. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The integrating factor of $x\log x\,\dfrac{dy}{dx}+y=2\log x$ is:

- A) $x$
- B) $e^{x}$
- C) $\log x$
- D) $\log(\log x)$

**Answer:** C

**Solution:**
1. Standard form:
    $$\dfrac{dy}{dx}+\dfrac{1}{x\log x}\,y=\dfrac{2}{x}$$
2. Integrating factor:
    $$\mathrm{IF}=e^{\int\frac{dx}{x\log x}}=e^{\ln(\log x)}$$
3. Result:
    $$\mathrm{IF}=\log x$$

**Shortcut:** $\int\dfrac{dx}{x\log x}=\log(\log x)$, so the exponential removes the outer log. time saved: 30s

**Mistake:** Choosing $\log(\log x)$, which is the exponent.


---
id: IMUS-M39
section: "Maths"
topic: "Differential Equations"
subtopic: "Order and degree"
difficulty: hard
idealSeconds: 90
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q39. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The differential equation of the family of curves $y^{2}=2c\left(x+\sqrt{c}\right)$, $c>0$, has:

- A) order $1$, degree $3$
- B) order $2$, degree $2$
- C) order $3$, degree $3$
- D) order $4$, degree $4$

**Answer:** A

**Solution:**
1. Differentiate once:
    $$2yy^{\prime}=2c\;\Rightarrow\;c=yy^{\prime}$$
2. Eliminate $c$:
    $$y^{2}=2xyy^{\prime}+2(yy^{\prime})^{3/2}$$
3. Clear the radical: Isolate it and square.
    $$(y^{2}-2xyy^{\prime})^{2}=4(yy^{\prime})^{3}$$
4. Order and degree: Only $y^{\prime}$ appears, so the order is $1$, and its highest power is $3$, so the degree is $3$.

**Shortcut:** One constant means one differentiation, so order $1$. Count the highest power of $y^{\prime}$ after squaring. time saved: 50s

**Mistake:** Reading the degree as $3/2$ before clearing the radical.


---
id: IMUS-M40
section: "Maths"
topic: "Differential Equations"
subtopic: "Variable separable"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q40. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The solution of $(1+x^{2})\dfrac{dy}{dx}+1+y^{2}=0$ is:

- A) $\tan^{-1}x-\tan^{-1}y=\tan^{-1}c$
- B) $\tan^{-1}y-\tan^{-1}x=\tan^{-1}c$
- C) $\tan^{-1}x-\tan^{-1}y=\tan c$
- D) $\tan^{-1}x+\tan^{-1}y=\tan^{-1}c$

**Answer:** D

**Solution:**
1. Separate:
    $$\dfrac{dy}{1+y^{2}}=-\dfrac{dx}{1+x^{2}}$$
2. Integrate:
    $$\tan^{-1}y=-\tan^{-1}x+C$$
3. Result: Write $C=\tan^{-1}c$.
    $$\tan^{-1}x+\tan^{-1}y=\tan^{-1}c$$

**Shortcut:** The minus sign moves $\tan^{-1}x$ to the left with a plus. time saved: 25s

**Mistake:** Missing the minus sign and choosing option A.


---
id: IMUS-M41
section: "Maths"
topic: "Differential Equations"
subtopic: "Applications"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q41. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The differential equation of a simple harmonic oscillator of period $\dfrac{2\pi}{n}$ is:

- A) $\dfrac{d^{2}x}{dt^{2}}+nx=0$
- B) $\dfrac{d^{2}x}{dt^{2}}+n^{2}x=0$
- C) $\dfrac{d^{2}x}{dt^{2}}-n^{2}x=0$
- D) $\dfrac{d^{2}x}{dt^{2}}+\dfrac{x}{n^{2}}=0$

**Answer:** B

**Solution:**
1. Angular frequency:
    $$T=\dfrac{2\pi}{\omega}=\dfrac{2\pi}{n}\;\Rightarrow\;\omega=n$$
2. SHM equation:
    $$\dfrac{d^{2}x}{dt^{2}}=-\omega^{2}x$$
3. Result:
    $$\dfrac{d^{2}x}{dt^{2}}+n^{2}x=0$$

**Shortcut:** SHM always reads $\ddot{x}+\omega^{2}x=0$. time saved: 25s

**Mistake:** Choosing $+nx$ and forgetting to square $\omega$.


---
id: IMUS-M42
section: "Maths"
topic: "Conic Sections"
subtopic: "Circle"
difficulty: hard
idealSeconds: 70
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q42. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The values of $p$ for which the line $x\cos\phi+y\sin\phi=p$ touches the circle $x^{2}+y^{2}-2qx\cos\phi-2qy\sin\phi=0$ are:

- A) $0$ and $q$
- B) $q$ and $2q$
- C) $0$ and $2q$
- D) $q$

**Answer:** C

**Solution:**
1. Circle: Centre $(q\cos\phi,\,q\sin\phi)$ and radius $q$.
2. Distance from the centre to the line:
    $$\left|q\cos^{2}\phi+q\sin^{2}\phi-p\right|=|q-p|$$
3. Tangency: The distance equals the radius.
    $$|q-p|=q\;\Rightarrow\;p=0\;\text{or}\;2q$$

**Shortcut:** The line is at distance $|q-p|$ from the centre, so $p=q\pm q$. time saved: 40s

**Mistake:** Choosing $q$ by solving only $q-p=0$.


---
id: IMUS-M43
section: "Maths"
topic: "Conic Sections"
subtopic: "Circle"
difficulty: easy
idealSeconds: 30
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q43. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** One end of a diameter of the circle $x^{2}+y^{2}-8x-4y+c=0$ is $(-3,2)$. The other end is:

- A) $(5,3)$
- B) $(6,2)$
- C) $(1,-8)$
- D) $(11,2)$

**Answer:** D

**Solution:**
1. Centre:
    $$\left(-\dfrac{-8}{2},\,-\dfrac{-4}{2}\right)=(4,2)$$
2. Midpoint: The centre is the midpoint of the diameter.
    $$\dfrac{-3+x_{2}}{2}=4,\quad\dfrac{2+y_{2}}{2}=2$$
3. Other end:
    $$(x_{2},y_{2})=(11,2)$$

**Shortcut:** Other end $=2\times$centre minus the given end. time saved: 20s

**Mistake:** Using the centre as the other end.


---
id: IMUS-M44
section: "Maths"
topic: "Conic Sections"
subtopic: "Parabola"
difficulty: medium
idealSeconds: 40
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q44. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The line $y=mx+1$ is a tangent to the parabola $y^{2}=4x$ if:

- A) $m=1$
- B) $m=2$
- C) $m=4$
- D) $m=3$

**Answer:** A

**Solution:**
1. Condition: $y=mx+c$ touches $y^{2}=4ax$ when $c=a/m$. Here $a=1$ and $c=1$.
    $$c=\dfrac{a}{m}\;\Rightarrow\;1=\dfrac{1}{m}$$
2. Solve:
    $$m=1$$
3. Check: $(mx+1)^{2}=4x$ gives $m^{2}x^{2}+(2m-4)x+1=0$, and the discriminant zero gives
    $$(2m-4)^{2}=4m^{2}\;\Rightarrow\;m=1$$

**Shortcut:** Tangent condition $c=a/m$ with $a=1$, $c=1$. time saved: 25s

**Mistake:** Using $c=am$ and getting $m=1$ only by luck on other problems.


---
id: IMUS-M45
section: "Maths"
topic: "Conic Sections"
subtopic: "Hyperbola"
difficulty: medium
idealSeconds: 50
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q45. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The equation $x^{2}-4y^{2}-2x+16y-24=0$ represents:

- A) a pair of straight lines
- B) an ellipse
- C) a hyperbola
- D) a parabola

**Answer:** C

**Solution:**
1. Complete the squares:
    $$(x-1)^{2}-4(y-2)^{2}=9$$
2. Standard form:
    $$\dfrac{(x-1)^{2}}{9}-\dfrac{(y-2)^{2}}{9/4}=1$$
3. Type: Opposite signs on the squares with a non-zero right side mean a hyperbola.

**Shortcut:** Opposite signs on $x^{2}$ and $y^{2}$, and the right side is not zero, so a hyperbola. time saved: 30s

**Mistake:** Calling it a line pair, which needs a zero right side.


---
id: IMUS-M46
section: "Maths"
topic: "Conic Sections"
subtopic: "Ellipse"
difficulty: hard
idealSeconds: 70
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q46. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The eccentricity of the ellipse $9x^{2}+5y^{2}-30y=0$ is:

- A) $\dfrac{1}{3}$
- B) $\dfrac{2}{3}$
- C) $\dfrac{3}{4}$
- D) none of these

**Answer:** B

**Solution:**
1. Complete the square:
    $$9x^{2}+5(y-3)^{2}=45\;\Rightarrow\;\dfrac{x^{2}}{5}+\dfrac{(y-3)^{2}}{9}=1$$
2. Axes: The larger denominator $9$ is $a^{2}$ (vertical major axis) and $b^{2}=5$.
3. Eccentricity:
    $$e=\sqrt{1-\dfrac{b^{2}}{a^{2}}}=\sqrt{1-\dfrac{5}{9}}=\dfrac{2}{3}$$

**Shortcut:** Always put the larger denominator as $a^{2}$. time saved: 40s

**Mistake:** Using $a^{2}=5$ and getting an imaginary value.


---
id: IMUS-M47
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: hard
idealSeconds: 90
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q47. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The points with position vectors $7\hat{i}-4\hat{j}+7\hat{k}$, $\hat{i}-6\hat{j}+10\hat{k}$, $-\hat{i}-3\hat{j}+4\hat{k}$ and $5\hat{i}-\hat{j}+\hat{k}$ are the vertices of a:

- A) square
- B) rectangle
- C) parallelogram
- D) rhombus

**Answer:** D

**Solution:**
1. Sides: Take $A(7,-4,7)$, $B(1,-6,10)$, $C(-1,-3,4)$, $D(5,-1,1)$.
    $$\vec{AB}=(-6,-2,3),\;\vec{BC}=(-2,3,-6),\;\vec{CD}=(6,2,-3),\;\vec{DA}=(2,-3,6)$$
2. Lengths: Every side has length $\sqrt{36+4+9}=7$.
    $$|AB|=|BC|=|CD|=|DA|=7$$
3. Right angle test:
    $$\vec{AB}\cdot\vec{BC}=12-6-18=-12\ne0$$
4. Conclusion: Equal sides and no right angle make it a rhombus.

**Shortcut:** Equal sides means rhombus or square. One dot product that is not zero rules out the square. time saved: 50s

**Mistake:** Calling it a square after seeing four equal sides.


---
id: IMUS-M48
section: "Maths"
topic: "Statistics"
subtopic: "Variance"
difficulty: medium
idealSeconds: 50
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q48. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** A set of $5$ numbers has mean $8$ and variance $24$. Another set of $3$ numbers has mean $8$ and variance $24$. The variance of the combined $8$ numbers is:

- A) $42$
- B) $24$
- C) $20$
- D) $25$

**Answer:** B

**Solution:**
1. Combined mean: Both means are $8$, so the combined mean is $8$ and each group mean differs from it by $0$.
    $$d_{1}=d_{2}=0$$
2. Formula:
    $$\sigma^{2}=\dfrac{n_{1}(\sigma_{1}^{2}+d_{1}^{2})+n_{2}(\sigma_{2}^{2}+d_{2}^{2})}{n_{1}+n_{2}}$$
3. Substitute:
    $$\sigma^{2}=\dfrac{5(24)+3(24)}{8}=24$$

**Shortcut:** Same means and same variance give the same variance. time saved: 30s

**Mistake:** Adding the two variances.


---
id: IMUS-M49
section: "Maths"
topic: "Probability"
subtopic: "Total probability"
difficulty: hard
idealSeconds: 70
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q49. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Bag $A$ has $2$ white and $3$ red balls. Bag $B$ has $4$ white and $5$ red balls. A bag is chosen at random and a red ball is drawn. The probability that it came from bag $B$ is:

- A) $\dfrac{5}{9}$
- B) $\dfrac{4}{9}$
- C) $\dfrac{25}{52}$
- D) none of these

**Answer:** C

**Solution:**
1. Bayes:
    $$P(B\mid R)=\dfrac{P(B)P(R\mid B)}{P(A)P(R\mid A)+P(B)P(R\mid B)}$$
2. Substitute:
    $$=\dfrac{\tfrac12\cdot\tfrac59}{\tfrac12\cdot\tfrac35+\tfrac12\cdot\tfrac59}=\dfrac{5/9}{52/45}$$
3. Simplify:
    $$\dfrac{5}{9}\cdot\dfrac{45}{52}=\dfrac{25}{52}$$

**Shortcut:** Compare the two red-ball probabilities, $5/9$ and $3/5$, and take the share: $\tfrac{25}{25+27}$. time saved: 40s

**Mistake:** Choosing $5/9$, the chance of red from bag $B$ alone.


---
id: IMUS-M50
section: "Maths"
topic: "Probability"
subtopic: "Independent events"
difficulty: easy
idealSeconds: 30
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q50. No official key is published; answer derived independently."
sourceUrl: https://www.imu.edu.in/
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The probability that $A$ solves a problem is $\dfrac{2}{3}$ and that $B$ solves it is $\dfrac{3}{4}$. If both try independently, the probability that the problem is solved is:

- A) $\dfrac{11}{12}$
- B) $\dfrac{7}{12}$
- C) $\dfrac{5}{12}$
- D) $\dfrac{9}{12}$

**Answer:** A

**Solution:**
1. Complement: The problem stays unsolved only if both fail.
    $$P(\text{both fail})=\dfrac{1}{3}\cdot\dfrac{1}{4}=\dfrac{1}{12}$$
2. Solved:
    $$1-\dfrac{1}{12}=\dfrac{11}{12}$$
3. Answer: $11/12$.

**Shortcut:** "At least one" equals $1-$ "none". time saved: 20s

**Mistake:** Multiplying $\tfrac23\cdot\tfrac34$ and getting $\tfrac12$.

---
id: IMUS-M14
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: hard
idealSeconds: 70
source: "IMU UG (except BBA) CET official sample paper (File 11-B), Maths Q14. Printed options were corrupted; correct count (mn)!/(n!)^m is now offered and the sections are stated to be different."
sourceUrl: https://www.imu.edu.in/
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
**Q.** In how many ways can $mn$ students be divided equally among $m$ different sections of $n$ students each?

- A) $\dfrac{(mn)!}{m!\,n!}$
- B) $\dfrac{(m!)^{n}}{n!}$
- C) $(mn)^{m}$
- D) $\dfrac{(mn)!}{(n!)^{m}}$

**Answer:** D

**Solution:**
1. Choose $n$ students for the first section, then $n$ of the rest, and so on:
    $$\binom{mn}{n}\binom{mn-n}{n}\cdots\binom{n}{n}$$
2. Write each combination with factorials; the intermediate terms cancel:
    $$\dfrac{(mn)!}{n!\,(mn-n)!}\cdot\dfrac{(mn-n)!}{n!\,(mn-2n)!}\cdots\dfrac{n!}{n!\,0!}$$
3. Result (check: $m=n=2$ gives $\binom42=6$):
    $$\dfrac{(mn)!}{(n!)^{m}}$$

**Shortcut:** Different sections means a multinomial: $(mn)!/(n!)^m$. Identical sections would also divide by $m!$. time saved: 40s

**Mistake:** Dividing by $m!$ when the sections are different.

