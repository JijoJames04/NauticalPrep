---
id: SIMS5-S1Q04
section: "Maths"
topic: "Quantitative Arithmetic"
subtopic: "Speed and distance"
difficulty: easy
idealSeconds: 40
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 01 Q4."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** Two boys start from the same place walking at 5 km/h and 5.5 km/h in the same direction. How long will they take to be 8.5 km apart?

- A) 17 hr
- B) 14 hr
- C) 12 hr
- D) 19 hr

**Answer:** A

**Solution:**
1. Walking in the same direction, the gap grows at the difference of their speeds.
2. The relative speed is $5.5-5=0.5\,\mathrm{km/h}$.
3. Time to be $8.5\,\mathrm{km}$ apart:
$$t=\frac{8.5}{0.5}=17\ \text{hours}$$

**Shortcut:** Same direction: subtract speeds, then divide the gap by it. Time saved: 5s

**Mistake:** Adding the speeds (as for opposite directions) and getting 0.8 hr.

---
id: SIMS5-S1Q05
section: "Maths"
topic: "Binomial Theorem"
subtopic: "General term"
difficulty: medium
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 01 Q5. Corrected: the stem was printed as $((x-3)/x)^9$ = $(1-3/x)^9$, which has no $x^1$ term; the intended expression is $(x-3/x)^9$, whose $x^1$ coefficient 10206 is one of the options."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** Find the coefficient of $x$ in the expansion of $\left(x-\dfrac{3}{x}\right)^{9}$.

- A) 10050
- B) 10206
- C) 12100
- D) 10500

**Answer:** B

**Solution:**
1. The general term is $T_{k+1}=\binom{9}{k}x^{9-k}\left(-\dfrac{3}{x}\right)^{k}=\binom{9}{k}(-3)^{k}x^{9-2k}$.
2. For the power $x^{1}$ we need $9-2k=1$, so $k=4$.
3. Coefficient:
$$\binom{9}{4}(-3)^{4}=126\times81=10206$$

**Shortcut:** Set the power $9-2k$ equal to 1 to find $k$, then evaluate $\binom{9}{k}3^{k}$. Time saved: 120s

**Mistake:** Leaving the $-3$ sign out, or choosing $k=5$ and getting a negative value.

---
id: SIMS5-S1Q10
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 01 Q10."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** A bookshelf has 6 fiction and 6 non-fiction books. If two books are drawn at random, find the probability that one is fiction and the other is non-fiction.

- A) 5/11
- B) 3/11
- C) 6/11
- D) None of these

**Answer:** C

**Solution:**
1. Total ways to draw 2 books from 12: $\binom{12}{2}=66$.
2. Favourable ways (one of each kind): $6\times6=36$.
3. Probability:
$$P=\frac{36}{66}=\frac{6}{11}$$

**Shortcut:** Choose one of each: $6\times6$, divide by $\binom{12}{2}$. Time saved: 5s

**Mistake:** Using $\frac{6}{12}\times\frac{6}{11}=\frac{3}{11}$ and forgetting the second order.

---
id: SIMS5-S1Q16
section: "Maths"
topic: "Complex Numbers"
subtopic: "Modulus, conjugate and powers"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 01 Q16."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If $z$ is a complex number such that $|z+\bar z|=|z-\bar z|$, the locus of $z$ is:

- A) A pair of straight lines
- B) A line
- C) A circle
- D) An ellipse

**Answer:** A

**Solution:**
1. Write $z=x+iy$. Then $z+\bar z=2x$ and $z-\bar z=2iy$.
2. So $|2x|=|2iy|$, which gives $|x|=|y|$.
3. Compute: $$x^{2}=y^{2}\ \Rightarrow\ y=x\ \text{or}\ y=-x$$
4. These are two straight lines through the origin.

**Shortcut:** $|x|=|y|$ means the lines $y=\pm x$. Time saved: 5s

**Mistake:** Forgetting that $|x|=|y|$ gives two lines, not one.

---
id: SIMS5-S1Q18
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: easy
idealSeconds: 40
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 01 Q18."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The slope of a line perpendicular to $-5x+4y+7=0$ is:

- A) $5/4$
- B) $-5/4$
- C) $-4/5$
- D) $4/5$

**Answer:** C

**Solution:**
1. Rewrite as $4y=5x-7$, so $y=\frac54x-\frac74$ and the slope is $m=\frac54$.
2. A perpendicular line has slope $-1/m$.
3. Compute: $$m_\perp=-\frac{1}{5/4}=-\frac45$$

**Shortcut:** Perpendicular slope is the negative reciprocal. Time saved: 5s

**Mistake:** Taking the slope of the given line (5/4) as the answer.

---
id: SIMS5-S1Q19
section: "Maths"
topic: "Trigonometry"
subtopic: "Ratios of any angle"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 01 Q19."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The value of $x$ in $0^{\circ}<x<180^{\circ}$ that satisfies $\sqrt3\tan x+1=0$ is:

- A) $-30^{\circ}$
- B) $30^{\circ}$
- C) $150^{\circ}$
- D) $60^{\circ}$

**Answer:** C

**Solution:**
1. $\tan x=-\dfrac{1}{\sqrt3}$, so the reference angle is $30^{\circ}$.
2. The tangent is negative in the second quadrant, so $x=180^{\circ}-30^{\circ}$.
3. Compute: $$x=150^{\circ}$$
4. (it lies in $0^{\circ}<x<180^{\circ}$, while $-30^{\circ}$ does not).

**Shortcut:** Negative tan in $(0,180)$ means the second quadrant: $180-30$. Time saved: 5s

**Mistake:** Choosing $-30^{\circ}$, which is outside the interval.

---
id: SIMS5-S1Q31
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: easy
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 01 Q31."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The equation of the line passing through $(1,4)$ and $(-2,3)$ is:

- A) $x+3y-11=0$
- B) $x-3y+11=0$
- C) $3x-y+11=0$
- D) $3x+y=11$

**Answer:** B

**Solution:**
1. Slope: $m=\dfrac{3-4}{-2-1}=\dfrac{1}{3}$.
2. Point-slope form through $(1,4)$: $y-4=\tfrac13(x-1)$, which becomes $3y-12=x-1$.
3. Compute: $$x-3y+11=0$$
4. Check with $(-2,3)$: $-2-9+11=0$. So option B.

**Shortcut:** Check each option with both points. Time saved: 5s

**Mistake:** A sign slip in the slope, giving $m=-\frac13$.

---
id: SIMS5-S2Q01
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: medium
idealSeconds: 50
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q1."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The maximum value of $3\cos\theta+4\sin\theta$ is:

- A) 7
- B) 5
- C) 3
- D) 4

**Answer:** B

**Solution:**
1. An expression $a\cos\theta+b\sin\theta$ can be written as $R\cos(\theta-\alpha)$ with $R=\sqrt{a^{2}+b^{2}}$.
2. Here $R=\sqrt{3^{2}+4^{2}}$.
3. Compute: $$R=\sqrt{9+16}=5$$
4. The maximum of a cosine is 1, so the maximum value is 5.

**Shortcut:** Maximum of $a\cos\theta+b\sin\theta$ is $\sqrt{a^2+b^2}$. Time saved: 5s

**Mistake:** Adding the coefficients and getting 7.

---
id: SIMS5-S2Q02
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q2."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** How many five-digit numbers are possible with 1 in the units place?

- A) 9001
- B) 10000
- C) 9000
- D) 120

**Answer:** C

**Solution:**
1. The units digit is fixed as 1.
2. The first digit can be any of $1$ to $9$ (9 ways, since it cannot be 0), and each of the middle three digits can be any of $0$ to $9$ (10 ways each).
3. Compute: $$9\times10\times10\times10\times1=9000$$

**Shortcut:** $9\times10^{3}$: first digit not zero. Time saved: 5s

**Mistake:** Allowing 0 as the first digit and getting 10000.

---
id: SIMS5-S2Q13
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Distance and section formulas"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q13."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The Cartesian coordinates of the point whose polar coordinates are $(5,3\pi/2)$ are:

- A) $(0,-5)$
- B) $(-1,\sqrt3)$
- C) $(1,-1)$
- D) $(0,4)$

**Answer:** A

**Solution:**
1. The conversion is $x=r\cos\theta$ and $y=r\sin\theta$.
2. With $r=5$, $\theta=3\pi/2$: $\cos(3\pi/2)=0$ and $\sin(3\pi/2)=-1$.
3. Compute: $$(x,y)=(5\times0,\ 5\times(-1))=(0,-5)$$

**Shortcut:** $3\pi/2$ points straight down the negative $y$-axis. Time saved: 5s

**Mistake:** Taking $\sin(3\pi/2)=+1$.

---
id: SIMS5-S2Q14
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q14."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The area of the triangle formed by the lines $y=x$, $y=-x$ and $y=5$ is:

- A) 25
- B) 4
- C) 8
- D) 10

**Answer:** A

**Solution:**
1. The lines $y=x$ and $y=-x$ meet at $(0,0)$. They meet $y=5$ at $(5,5)$ and $(-5,5)$.
2. The base along $y=5$ has length $10$ and the height from the origin is $5$.
3. Compute: $$A=\tfrac12\times10\times5=25$$

**Shortcut:** Vertices $(0,0),(5,5),(-5,5)$: base 10, height 5. Time saved: 5s

**Mistake:** Using base 5 and height 5 and getting 12.5.

---
id: SIMS5-S2Q15
section: "Maths"
topic: "Conic Sections"
subtopic: "Parabola"
difficulty: hard
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q15."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If the line $x+y=1$ touches the parabola $y^{2}-y+x=0$, the point of contact is:

- A) $(0,1)$
- B) $(1,0)$
- C) $(1,-2)$
- D) $(-2,1)$

**Answer:** A

**Solution:**
1. Substitute $x=1-y$ from the line into the parabola: $y^{2}-y+(1-y)=0$.
2. This simplifies to $y^{2}-2y+1=0$, i.e. $(y-1)^{2}=0$, a double root, so the line touches the curve at $y=1$.
3. Compute: $$y=1,\quad x=1-y=0$$
4. The point of contact is $(0,1)$.

**Shortcut:** A tangent gives a perfect square after substitution. Time saved: 45s

**Mistake:** Picking $(1,0)$, which does not lie on the parabola.

---
id: SIMS5-S2Q20
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q20."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If you save 1 paisa today, 2 paise the next day, 4 paise the day after, and so on, the total saving in two weeks is:

- A) Rs. 160
- B) Rs. 180
- C) Rs. 80.5
- D) Rs. 163.83

**Answer:** D

**Solution:**
1. The daily savings are $1, 2, 4, \ldots$ paise: a geometric series with $a=1$, $r=2$ and $n=14$ days.
2. Sum: $S=\dfrac{2^{14}-1}{2-1}=16383$ paise.
3. Compute: $$16383\ \text{paise}=\text{Rs. }163.83$$

**Shortcut:** Sum $=2^{n}-1$ paise; divide by 100 for rupees. Time saved: 5s

**Mistake:** Stopping at $2^{13}$ instead of summing, or forgetting to convert paise to rupees.

---
id: SIMS5-S2Q29
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q29."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If the angle between $\mathbf b$ and $\mathbf c$ is $\pi/3$ and $\mathbf a=\mathbf b+4\mathbf c$, then $a^{2}=$

- A) $b^{2}+bc+c^{2}$
- B) $b^{2}+4bc+c^{2}$
- C) $b^{2}+4bc+16c^{2}$
- D) $b^{2}+8bc+16c^{2}$

**Answer:** C

**Solution:**
1. $a^{2}=\mathbf a\cdot\mathbf a=b^{2}+8\,\mathbf b\cdot\mathbf c+16c^{2}$.
2. With the angle $\pi/3$: $\mathbf b\cdot\mathbf c=bc\cos\frac{\pi}{3}=\frac{bc}{2}$.
3. Compute: $$a^{2}=b^{2}+8\cdot\frac{bc}{2}+16c^{2}=b^{2}+4bc+16c^{2}$$

**Shortcut:** $\cos60^{\circ}=\tfrac12$ halves the middle term. Time saved: 5s

**Mistake:** Forgetting the factor $\cos(\pi/3)$ and choosing option D.

---
id: SIMS5-S2Q32
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q32."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If $|\mathbf A|=2$, $|\mathbf B|=5$ and $|\mathbf A\cdot\mathbf B|=8$, then $|\mathbf A\times\mathbf B|$ equals:

- A) 6
- B) 2
- C) 20
- D) 8

**Answer:** A

**Solution:**
1. $|\mathbf A\cdot\mathbf B|=AB|\cos\theta|$, so $|\cos\theta|=\dfrac{8}{10}=0.8$.
2. Then $|\sin\theta|=\sqrt{1-0.64}=0.6$.
3. Compute: $$|\mathbf A\times\mathbf B|=AB|\sin\theta|=10\times0.6=6$$

**Shortcut:** $(A\cdot B)^2+|A\times B|^2=A^2B^2$: $64+x^{2}=100$. Time saved: 5s

**Mistake:** Taking the cross product as $AB\cos\theta=8$.

---
id: SIMS5-S2Q38
section: "Maths"
topic: "Conic Sections"
subtopic: "Ellipse"
difficulty: hard
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q38."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The equation of the normal at the point $P(2,3)$ on the ellipse $9x^{2}+16y^{2}=180$ is:

- A) $3y=8x-10$
- B) $3y-8x+7=0$
- C) $8y+3x+7=0$
- D) $3x+2y+7=0$

**Answer:** B

**Solution:**
1. Check that $P$ is on the ellipse: $9(4)+16(9)=36+144=180$.
2. The gradient of $9x^{2}+16y^{2}$ at $P$ is $(18x,32y)=(36,96)$, so the normal has direction $(36,96)\propto(3,8)$, which means slope $8/3$.
3. Normal: $y-3=\tfrac83(x-2)$, i.e. $3y-9=8x-16$.
$$3y-8x+7=0$$

**Shortcut:** The normal points along the gradient $(9x,16y)$. Time saved: 45s

**Mistake:** Using the tangent slope $-3/8$ instead of the normal.

---
id: SIMS5-S2Q39
section: "Maths"
topic: "Probability"
subtopic: "Independent events"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q39."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** Tom speaks the truth in 30% of cases and Dick in 25% of cases. What is the probability that they contradict each other?

- A) 0.325
- B) 0.075
- C) 0.925
- D) 0.400

**Answer:** D

**Solution:**
1. They contradict each other when exactly one of them speaks the truth.
2. $P=P(\text{Tom true})P(\text{Dick false})+P(\text{Tom false})P(\text{Dick true})$.
3. Compute: $$P=0.3\times0.75+0.7\times0.25=0.225+0.175=0.400$$

**Shortcut:** Exactly one truthful: add the two cross products. Time saved: 5s

**Mistake:** Adding only 0.3 + 0.25 - 0.3 x 0.25 (at least one true).

---
id: SIMS5-S2Q40
section: "Maths"
topic: "Matrices"
subtopic: "Types of matrices"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q40."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** Matrix $A$ has $x$ rows and $x+5$ columns. Matrix $B$ has $y$ rows and $11-y$ columns. Both $AB$ and $BA$ exist. What are the values of $x$ and $y$ respectively?

- A) 8 and 3
- B) 3 and 4
- C) 4 and 3
- D) 3 and 8

**Answer:** D

**Solution:**
1. $AB$ exists when the number of columns of $A$ equals the number of rows of $B$: $x+5=y$.
2. $BA$ exists when the columns of $B$ equal the rows of $A$: $11-y=x$.
3. Substitute $y=x+5$ into $11-y=x$.
4. Compute: $$11-(x+5)=x\ \Rightarrow\ 2x=6\ \Rightarrow\ x=3,\quad y=x+5=8$$

**Shortcut:** Set columns of the first equal to rows of the second, both ways. Time saved: 5s

**Mistake:** Forgetting one of the two conditions.

---
id: SIMS5-S2Q41
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q41."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** What is the equation of the straight line passing through the point $(4,3)$ and making equal intercepts on the coordinate axes?

- A) $x+y=7$
- B) $x-y=1$
- C) $3x+4y=7$
- D) None

**Answer:** A

**Solution:**
1. A line with equal intercepts $a$ on both axes has the form $\dfrac{x}{a}+\dfrac{y}{a}=1$, i.e. $x+y=a$.
2. It passes through $(4,3)$, so $a=4+3=7$.
3. Compute: $$x+y=7$$

**Shortcut:** Equal intercepts: $x+y=a$; put in the point. Time saved: 5s

**Mistake:** Choosing $x-y=1$, which has unequal intercepts.

---
id: SIMS5-S2Q62
section: "Maths"
topic: "Quantitative Arithmetic"
subtopic: "Profit and loss"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q62. Corrected: the source options were printed as decimals (0.13 to 0.16) for a 'gain percent'; they are shown as percentages."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** A dealer sold $3/4$ of his articles at a gain of 20% and the rest at cost price. His gain percent in the whole transaction is:

- A) 13%
- B) 14%
- C) 15%
- D) 16%

**Answer:** C

**Solution:**
1. Let the total cost price be 100. Cost of the $\frac34$ sold at a gain is $75$, and the rest costs $25$.
2. Gain on the first part: $20\%$ of $75=15$; the rest gives no gain.
3. Compute: $$\text{Gain}\ \%=\frac{15}{100}\times100=15\%$$

**Shortcut:** $\frac34\times20\%=15\%$. Time saved: 5s

**Mistake:** Averaging 20% and 0% as 10%.

---
id: SIMS5-S2Q63
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q63."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** A die is thrown and the number turned up is taken as the value of $c$ in $x^{2}+2x+c=0$. The probability that its roots are not real is:

- A) 0
- B) $1/6$
- C) $5/6$
- D) 1

**Answer:** C

**Solution:**
1. The roots are not real when the discriminant is negative: $4-4c<0$, i.e. $c>1$.
2. On a die, $c=2,3,4,5,6$ satisfy this (5 values); $c=1$ gives a repeated real root.
3. Compute: $$P=\frac56$$

**Shortcut:** Discriminant $4-4c<0$ means $c>1$. Time saved: 5s

**Mistake:** Counting $c=1$ (equal roots are real).

---
id: SIMS5-S2Q70
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 50
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q66."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [conceptual]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If the points $(p,0)$, $(0,q)$ and $(1,1)$ are collinear, then $\dfrac1p+\dfrac1q$ is equal to:

- A) -1
- B) 2
- C) 0
- D) 1

**Answer:** D

**Solution:**
1. The line through $(p,0)$ and $(0,q)$ is the intercept form $\dfrac xp+\dfrac yq=1$.
2. The point $(1,1)$ lies on it when $\dfrac1p+\dfrac1q=1$.
3. So the value is 1, option D.

**Shortcut:** Intercept form: put $(1,1)$ in. Time saved: 5s

**Mistake:** Choosing 2 by adding the coordinates.

---
id: SIMS5-S2Q72
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: hard
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q69. Corrected: the source gave no options; four were written."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** $\dfrac{1+\sin A}{1-\sin A}-\dfrac{1-\sin A}{1+\sin A}$ is equal to:

- A) $2\sec^{2}A$
- B) $4\tan A\sec A$
- C) $2\tan A$
- D) $4\sin A\cos A$

**Answer:** B

**Solution:**
1. Take the common denominator: $\dfrac{(1+\sin A)^{2}-(1-\sin A)^{2}}{1-\sin^{2}A}$.
2. The numerator is $4\sin A$ and the denominator is $\cos^{2}A$.
3. Compute: $$\frac{4\sin A}{\cos^{2}A}=4\cdot\frac{\sin A}{\cos A}\cdot\frac{1}{\cos A}=4\tan A\sec A$$

**Shortcut:** Difference of squares: $(1+s)^2-(1-s)^2=4s$. Time saved: 40s

**Mistake:** Forgetting that $1-\sin^2A=\cos^2A$.

---
id: SIMS5-S2Q75
section: "Maths"
topic: "Conic Sections"
subtopic: "Hyperbola"
difficulty: hard
idealSeconds: 70
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q73. Corrected: the source gave no options; four were written."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [conceptual]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** The foci of the hyperbola $9x^{2}-16y^{2}=144$ are:

- A) $(\pm5,0)$
- B) $(\pm4,0)$
- C) $(0,\pm5)$
- D) $(\pm3,0)$

**Answer:** A

**Solution:**
1. Divide by 144 to get the standard form $\dfrac{x^{2}}{16}-\dfrac{y^{2}}{9}=1$, so $a^{2}=16$ and $b^{2}=9$.
2. For a hyperbola $c^{2}=a^{2}+b^{2}=16+9=25$, so $c=5$.
3. The foci lie on the $x$-axis at $(\pm c,0)=(\pm5,0)$.

**Shortcut:** $c^2=a^2+b^2$ for a hyperbola. Time saved: 5s

**Mistake:** Using $c^2=a^2-b^2$ (ellipse) and getting $\sqrt7$.

---
id: SIMS5-S2Q76
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: hard
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q74. Corrected: the source gave no options; four were written."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** The vector of magnitude 3 that is perpendicular to both $\mathbf i+\mathbf j$ and $\mathbf j+\mathbf k$ is:

- A) $\sqrt3(\mathbf i+\mathbf j-\mathbf k)$
- B) $3(\mathbf i-\mathbf j)$
- C) $\sqrt3(\mathbf i-\mathbf j+\mathbf k)$
- D) $3(\mathbf i+\mathbf j+\mathbf k)$

**Answer:** C

**Solution:**
1. A vector perpendicular to both is along their cross product: $(\mathbf i+\mathbf j)\times(\mathbf j+\mathbf k)=\mathbf i-\mathbf j+\mathbf k$.
2. Its magnitude is $\sqrt{1+1+1}=\sqrt3$, so a vector of magnitude 3 is $3/\sqrt3=\sqrt3$ times it.
3. Compute: $$\sqrt3\,(\mathbf i-\mathbf j+\mathbf k)$$

**Shortcut:** Cross product, then scale the unit vector by 3. Time saved: 45s

**Mistake:** Forgetting to scale (taking $\mathbf i-\mathbf j+\mathbf k$).

---
id: SIMS5-S2Q77
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: easy
idealSeconds: 35
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q75. Corrected: the source gave no options; four were written."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** There are 10 balls numbered 1 to 10 in a box. One is selected at random. The probability that the number on the ball is an odd number greater than 4 is:

- A) 1/5
- B) 3/10
- C) 1/2
- D) 2/5

**Answer:** B

**Solution:**
1. Odd numbers greater than 4 in 1 to 10 are $5, 7, 9$: three outcomes.
2. There are 10 equally likely balls.
3. Compute: $$P=\frac{3}{10}$$

**Shortcut:** List the favourable numbers: 5, 7, 9. Time saved: 5s

**Mistake:** Counting 4 or 10 as odd.

---
id: SIMS5-S2Q87
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: easy
idealSeconds: 40
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q86. Corrected: the source gave no options; four were written."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** The slope of the line perpendicular to $x-2y+7=0$ is:

- A) $-2$
- B) $2$
- C) $-1/2$
- D) $1/2$

**Answer:** A

**Solution:**
1. Write the line as $2y=x+7$, so its slope is $\tfrac12$.
2. The perpendicular slope is the negative reciprocal.
3. Compute: $$m_\perp=-\frac{1}{1/2}=-2$$

**Shortcut:** Negative reciprocal of $\frac12$. Time saved: 5s

**Mistake:** Choosing $-\frac12$ (only the sign changed).

---
id: SIMS5-S2Q88
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q87. Corrected: the source gave no options; four were written."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** The lines $3x+5y-12=0$ and $15x-9y-11=0$ are:

- A) neither parallel nor perpendicular
- B) perpendicular
- C) parallel
- D) coincident

**Answer:** B

**Solution:**
1. The slopes are $m_1=-\dfrac35$ and $m_2=\dfrac{15}{9}=\dfrac53$.
2. Compute: $$m_1m_2=-\frac35\times\frac53=-1$$
3. The product of the slopes is $-1$, so the lines are perpendicular.

**Shortcut:** Product of slopes $=-1$. Time saved: 5s

**Mistake:** Comparing only the signs of the slopes.

---
id: SIMS5-S2Q89
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 50
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q88. Corrected: the source gave no options; four were written."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** Everybody in a room shakes hands with everybody else. The total number of handshakes is 66. The number of people in the room is:

- A) 13
- B) 10
- C) 12
- D) 11

**Answer:** C

**Solution:**
1. Handshakes among $n$ people: $\binom n2=\dfrac{n(n-1)}{2}$.
2. Set it equal to 66: $n(n-1)=132$.
3. Compute: $$n^{2}-n-132=0\ \Rightarrow\ (n-12)(n+11)=0\ \Rightarrow\ n=12$$

**Shortcut:** $\binom{12}{2}=66$. Time saved: 5s

**Mistake:** Choosing 11, thinking each of 11 others shakes hands with someone.

---
id: SIMS5-S2Q90
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 02 Q89. Corrected: the source gave no options; four were written."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** Three identical dice are rolled. The probability that the same number appears on each of them is:

- A) 1/216
- B) 1/6
- C) 1/18
- D) 1/36

**Answer:** D

**Solution:**
1. There are $6^{3}=216$ equally likely outcomes.
2. The favourable outcomes are $(1,1,1),(2,2,2),\ldots,(6,6,6)$: six outcomes.
3. Compute: $$P=\frac{6}{216}=\frac1{36}$$

**Shortcut:** First die free; the other two must match: $\frac16\times\frac16$. Time saved: 5s

**Mistake:** Forgetting the first die can be anything and answering $1/216$.

---
id: SIMS5-S3Q05
section: "Maths"
topic: "Conic Sections"
subtopic: "Circle"
difficulty: medium
idealSeconds: 50
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 03 Q5."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The circle $x^{2}+y^{2}-3x-4y+2=0$ cuts the $x$-axis at:

- A) $(1,0),(2,0)$
- B) $(-3,0),(2,0)$
- C) $(3,0),(4,0)$
- D) $(1,0),(-1,0)$

**Answer:** A

**Solution:**
1. On the $x$-axis, $y=0$, so the equation becomes $x^{2}-3x+2=0$.
2. Compute: $$(x-1)(x-2)=0\ \Rightarrow\ x=1\ \text{or}\ x=2$$
3. So the circle cuts the $x$-axis at $(1,0)$ and $(2,0)$.

**Shortcut:** Put $y=0$ and solve. Time saved: 5s

**Mistake:** Putting $x=0$ by mistake (the $y$-axis).

---
id: SIMS5-S3Q06
section: "Maths"
topic: "Quantitative Arithmetic"
subtopic: "Speed and distance"
difficulty: hard
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 03 Q6."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** Two boys A and B are at diametrically opposite points of a circle. At one instant they start running on the circle: A anticlockwise at constant speed $v$ and B clockwise at constant speed $2v$. They pass each other for the first time after 2 minutes. How much later will they pass each other for the second time?

- A) 1 minute
- B) 2 minutes
- C) 3 minutes
- D) 4 minutes

**Answer:** D

**Solution:**
1. Running in opposite directions, they close the gap at the sum of their speeds, $v+2v=3v$.
2. For the first meeting they cover half the circumference together: $\tfrac C2=3v\times2$, so $C=12v$.
3. For the next meeting they must cover a full circumference together:
$$t=\frac{C}{3v}=\frac{12v}{3v}=4\ \text{minutes}$$

**Shortcut:** First meeting: half a lap; each later meeting: a full lap, i.e. twice as long. Time saved: 45s

**Mistake:** Answering 2 minutes (repeating the first interval).

---
id: SIMS5-S3Q08
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: hard
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 03 Q8."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** A student must answer 10 out of 13 questions in an examination, choosing at least 4 from the first five questions. The number of choices available to him is:

- A) 346
- B) 280
- C) 210
- D) 196

**Answer:** D

**Solution:**
1. Case 1: exactly 4 from the first five and 6 from the other eight: $\binom54\binom86=5\times28=140$.
2. Case 2: all 5 from the first five and 5 from the other eight: $\binom55\binom85=1\times56=56$.
3. Compute: $$140+56=196$$

**Shortcut:** Split into "exactly 4" and "all 5" from the first five. Time saved: 45s

**Mistake:** Counting only the first case.

---
id: SIMS5-S3Q13
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: easy
idealSeconds: 40
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 03 Q13."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The equation of the straight line passing through the point $(3,2)$ and perpendicular to the line $y=x$ is:

- A) $x+5y=5$
- B) $x+y=1$
- C) $x+y=5$
- D) $x-y=5$

**Answer:** C

**Solution:**
1. The line $y=x$ has slope 1, so the perpendicular has slope $-1$.
2. Through $(3,2)$: $y-2=-(x-3)$, so $y=-x+5$.
3. Compute: $$x+y=5$$

**Shortcut:** Perpendicular slope $-1$; use the point. Time saved: 5s

**Mistake:** Using slope $+1$ and getting $x-y=1$.

---
id: SIMS5-S4Q11
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 04 Q11."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** What is the sum of the numbers lying between 107 and 253 which are divisible by 5?

- A) 5000
- B) 5210
- C) 5220
- D) 5250

**Answer:** C

**Solution:**
1. The multiples of 5 in the range are $110,115,\ldots,250$, an A.P. with $a=110$, $d=5$, $l=250$.
2. Number of terms: $n=\dfrac{250-110}{5}+1=29$.
3. Compute: $$S=\frac{n}{2}(a+l)=\frac{29}{2}(110+250)=29\times180=5220$$

**Shortcut:** Count the terms, then use $S=\frac n2(a+l)$. Time saved: 40s

**Mistake:** Starting from 105 or ending at 255, which lie outside the range.

---
id: SIMS5-S4Q12
section: "Maths"
topic: "Quantitative Arithmetic"
subtopic: "Fractions and ratio"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 04 Q12."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If $x$ varies inversely as the square root of $y$, and $x=8$ when $y=4$, find $x$ when $y=64$.

- A) 2
- B) $\sqrt2$
- C) $4\sqrt2$
- D) 16

**Answer:** A

**Solution:**
1. Inverse variation gives $x=\dfrac{k}{\sqrt y}$.
2. From $x=8$ at $y=4$: $8=k/2$, so $k=16$.
3. Compute: $$x=\frac{16}{\sqrt{64}}=\frac{16}{8}=2$$

**Shortcut:** $x\sqrt y$ is constant: $8\times2=16$. Time saved: 35s

**Mistake:** Using $y$ instead of $\sqrt y$ and getting 0.5.

---
id: SIMS5-S4Q13
section: "Maths"
topic: "Conic Sections"
subtopic: "Hyperbola"
difficulty: hard
idealSeconds: 75
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 04 Q13."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If the line $2x-y=4$ touches the hyperbola $4x^{2}-3y^{2}=24$, the point of contact is:

- A) $(1,2)$
- B) $(2,3)$
- C) $(3,2)$
- D) $(-2,-3)$

**Answer:** C

**Solution:**
1. The tangent to $4x^{2}-3y^{2}=24$ at $(x_1,y_1)$ is $4xx_1-3yy_1=24$. Since the line is given to be a tangent, the point of contact is the option that lies on both the line and the hyperbola.
2. $(3,2)$ lies on the hyperbola: $4(9)-3(4)=36-12=24$, and on the line: $2(3)-2=4$.
3. Compute: $$\text{Tangent at }(3,2):\ 12x-6y=24\ \Rightarrow\ 2x-y=4$$

**Shortcut:** Check which option lies on both curves, then confirm the tangent. Time saved: 45s

**Mistake:** Picking $(2,3)$: it is on neither the line nor the curve.

---
id: SIMS5-S4Q14
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 04 Q14."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** A four-digit number is formed from the digits 1, 2, 3, 4, 5, 6, 7, 8, 9 without repetition. The probability that it is an odd number is:

- A) $4/9$
- B) $2/9$
- C) $5/9$
- D) $7/9$

**Answer:** C

**Solution:**
1. The number is odd when its units digit is odd. Among the nine digits, 5 are odd (1, 3, 5, 7, 9).
2. By symmetry every digit is equally likely to be in the units place, so the units digit is odd with chance $5/9$.
3. Compute: $$P=\frac{5\times8\times7\times6}{9\times8\times7\times6}=\frac59$$

**Shortcut:** Only the units digit matters: 5 odd out of 9. Time saved: 35s

**Mistake:** Using 4/9 (even digits) by mistake.

---
id: SIMS5-S4Q15
section: "Maths"
topic: "Vectors"
subtopic: "Dot and cross product"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 04 Q15."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** If $\mathbf a$, $\mathbf b$ and $\mathbf c$ are three mutually perpendicular vectors of equal magnitude $a$, then $|\mathbf a+\mathbf b+\mathbf c|$ is equal to:

- A) $a$
- B) $3a$
- C) $\sqrt3\,a$
- D) none of these

**Answer:** C

**Solution:**
1. Mutually perpendicular means all pairwise dot products are zero, so the cross terms vanish.
2. $|\mathbf a+\mathbf b+\mathbf c|^{2}=a^{2}+a^{2}+a^{2}+2(0+0+0)=3a^{2}$.
3. Compute: $$|\mathbf a+\mathbf b+\mathbf c|=\sqrt3\,a$$

**Shortcut:** Pythagoras in 3D: diagonal of a cube of side $a$. Time saved: 30s

**Mistake:** Adding magnitudes to get $3a$.

---
id: SIMS5-S4Q16
section: "Maths"
topic: "Matrices"
subtopic: "Determinants"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 04 Q16."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** What is the value of the determinant $\begin{vmatrix}\sin10^{\circ}&-\cos10^{\circ}\\ \sin80^{\circ}&\cos80^{\circ}\end{vmatrix}$?

- A) 0
- B) 1
- C) $-1$
- D) $1/2$

**Answer:** B

**Solution:**
1. Expand: $\sin10^{\circ}\cos80^{\circ}-(-\cos10^{\circ})\sin80^{\circ}=\sin10^{\circ}\cos80^{\circ}+\cos10^{\circ}\sin80^{\circ}$.
2. This is $\sin(10^{\circ}+80^{\circ})$.
3. Compute: $$\sin90^{\circ}=1$$

**Shortcut:** Determinant becomes $\sin(A+B)$. Time saved: 30s

**Mistake:** Missing the sign change from the minus entry.

---
id: SIMS5-S4Q18
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 45
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 04 Q18."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The area of the triangle with vertices $(4,5)$, $(1,-1)$ and $(2,1)$ is:

- A) 0
- B) 1
- C) 2
- D) none of these

**Answer:** A

**Solution:**
1. Use the area formula $\tfrac12|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)|$.
2. $4(-1-1)+1(1-5)+2(5+1)=-8-4+12=0$.
3. Compute: $$\text{Area}=\tfrac12|0|=0$$
4. So the three points are collinear.

**Shortcut:** Area 0 means collinear: check the slopes, both are 2. Time saved: 35s

**Mistake:** Forgetting the absolute value and halving to get a negative number.

---
id: SIMS5-S5Q09
section: "Maths"
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: medium
idealSeconds: 60
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 05 Q9. Corrected: the source reads 'greater than 70000', which makes no sense for a 4-digit number; it was corrected to 7000."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: corrected
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: medium
---
**Q.** How many 4-digit numbers greater than 7000 can be formed from the digits 3, 5, 7, 8, 9 if repetition of digits is not allowed?

- A) 24
- B) 48
- C) 72
- D) 50

**Answer:** C

**Solution:**
1. The number is above 7000 only if the first digit is 7, 8 or 9, which gives 3 choices.
2. The other three places are filled from the 4 remaining digits in order: $4\times3\times2$ ways.
3. Compute: $$3\times4\times3\times2=72$$

**Shortcut:** First digit 7, 8 or 9, then arrange the rest. Time saved: 40s

**Mistake:** Counting 5 choices for the first digit.

---
id: SIMS5-S5Q12
section: "Maths"
topic: "Conic Sections"
subtopic: "Ellipse"
difficulty: hard
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 05 Q12."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The equation of the ellipse whose distance between the foci is 8 and distance between the directrices is 18 is:

- A) $5x^{2}-9y^{2}=180$
- B) $9x^{2}+5y^{2}=180$
- C) $x^{2}+9y^{2}=180$
- D) $5x^{2}+9y^{2}=180$

**Answer:** D

**Solution:**
1. Distance between the foci $=2ae=8$, so $ae=4$. Distance between the directrices $=2a/e=18$, so $a/e=9$.
2. Multiply: $a^{2}=ae\times\dfrac ae=4\times9=36$. Then $b^{2}=a^{2}(1-e^{2})=a^{2}-(ae)^{2}=36-16=20$.
3. Compute: $$\frac{x^{2}}{36}+\frac{y^{2}}{20}=1\ \Rightarrow\ 5x^{2}+9y^{2}=180$$

**Shortcut:** $a^2=(ae)(a/e)$ and $b^2=a^2-(ae)^2$. Time saved: 50s

**Mistake:** Mixing $2ae$ with $ae$ and getting wrong values.

---
id: SIMS5-S5Q13
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: easy
idealSeconds: 30
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 05 Q13."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The expression $\cos(A-B)\cos(A+B)-\sin(A-B)\sin(A+B)$ is equal to:

- A) $2\sin A\cos B$
- B) $\cos2A$
- C) $\sin2A$
- D) $2\cos A\sin B$

**Answer:** B

**Solution:**
1. It has the form $\cos X\cos Y-\sin X\sin Y=\cos(X+Y)$ with $X=A-B$ and $Y=A+B$.
2. $X+Y=2A$.
3. Compute: $$\cos2A$$

**Shortcut:** Spot the $\cos(X+Y)$ pattern. Time saved: 5s

**Mistake:** Mistaking it for $\cos(X-Y)$.

---
id: SIMS5-S5Q14
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: medium
idealSeconds: 75
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 05 Q14."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The lines $x+y-4=0$, $3x+y-4=0$ and $x+3y-4=0$ form a triangle which is:

- A) isosceles
- B) right angled
- C) equilateral
- D) none of these

**Answer:** A

**Solution:**
1. Vertices: the first two lines meet at $(0,4)$, the first and third at $(4,0)$, and the last two at $(1,1)$.
2. Side lengths: $(0,4)$ to $(4,0)$ is $4\sqrt2$; $(0,4)$ to $(1,1)$ is $\sqrt{10}$; $(4,0)$ to $(1,1)$ is $\sqrt{10}$.
3. Compute: $$10+10=20\ne32$$
4. So it is not right angled, and two sides are equal: isosceles.

**Shortcut:** Find the three vertices and compare side lengths. Time saved: 45s

**Mistake:** Assuming a right angle because of the symmetric lines.

---
id: SIMS5-S5Q15
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Straight lines"
difficulty: hard
idealSeconds: 90
source: "Source: SIMS Practice Sets (DOC-20261103-WA0006.pdf), supplied as SIMS_Practice_Sets.md. Set 05 Q15."
collectedOn: "2026-12-06"
rights: permission-granted
tags: [numerical]
exam: sims-dns
company: sims
review:
  status: verified
  reviewer: "Claude (independent calculation and reference check)"
  reviewedOn: "2026-12-06"
  confidence: high
---
**Q.** The sides of a triangle are $x+y-5=0$, $x-y+1=0$ and $y-1=0$. The coordinates of the circumcentre are:

- A) $(2,1)$
- B) $(1,2)$
- C) $(2,-2)$
- D) $(1,-2)$

**Answer:** A

**Solution:**
1. Vertices: $x+y=5$ with $x-y=-1$ gives $(2,3)$; $x+y=5$ with $y=1$ gives $(4,1)$; $x-y=-1$ with $y=1$ gives $(0,1)$.
2. The vectors from $(2,3)$ are $(2,-2)$ and $(-2,-2)$, whose dot product is $-4+4=0$, so the right angle is at $(2,3)$.
3. The circumcentre of a right triangle is the midpoint of the hypotenuse: $$\left(\frac{4+0}{2},\frac{1+1}{2}\right)=(2,1)$$

**Shortcut:** Right triangle: circumcentre is the midpoint of the hypotenuse. Time saved: 5s

**Mistake:** Using the centroid $(2,\tfrac53)$ instead.
