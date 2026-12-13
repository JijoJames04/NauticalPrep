---
id: TMIPYQ-Q011
section: "Maths"
topic: "Linear Programming"
subtopic: "Feasible region and objective"
difficulty: easy
idealSeconds: 20
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q11; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** In a linear programming problem, the feasible region is the set of points that satisfy:

- A) only one constraint
- B) the objective function only
- C) some of the constraints
- D) all the constraints

**Answer:** D

**Solution:**
1. Each constraint is a half-plane.
2. The feasible region is their common part (intersection).
3. So a feasible point satisfies every constraint, including $x,y\ge0$.

**Shortcut:** Feasible means every constraint holds. Time saved: 5s

**Mistake:** Choosing some of the constraints.


---
id: TMIPYQ-Q022
section: "Maths"
topic: "Linear Programming"
subtopic: "Feasible region and objective"
difficulty: easy
idealSeconds: 20
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q22; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The objective function of a linear programming problem is:

- A) a linear function to be maximised or minimised
- B) a constraint
- C) a relation between decision variables
- D) the equation of a line only

**Answer:** A

**Solution:**
1. The objective function is the quantity like profit or cost that is to be optimised.
2. Constraints are the inequalities restricting the variables.
3. So it is the function to be maximised or minimised.

**Shortcut:** Objective means what you maximise or minimise. Time saved: 5s

**Mistake:** Calling it a constraint.


---
id: TMIPYQ-Q023
section: "Maths"
topic: "Linear Programming"
subtopic: "Corner point theorem"
difficulty: easy
idealSeconds: 20
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q23; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** For a linear programming problem with a bounded feasible region, the maximum value of the objective function occurs:

- A) at the centre of the region
- B) at a vertex (corner point) of the feasible region
- C) at $(-1,-1)$
- D) at $(0,0)$ always

**Answer:** B

**Solution:**
1. Corner point theorem: an optimum of a linear objective lies at a corner of the feasible region.
2. The objective is linear, so it changes steadily across the region.
3. Hence evaluate it at each vertex and compare.

**Shortcut:** Check the corners only. Time saved: 15s

**Mistake:** Choosing the origin.


---
id: TMIPYQ-Q019
section: "Maths"
topic: "Linear Programming"
subtopic: "Feasible region and objective"
difficulty: easy
idealSeconds: 20
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q19; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The region defined by $3x-4y\le12$, $x\le1$, $x\ge0$, $y\ge0$ lies entirely in the:

- A) second quadrant
- B) third quadrant
- C) first quadrant
- D) fourth quadrant

**Answer:** C

**Solution:**
1. $x\ge0$ and $y\ge0$ restrict the points to the first quadrant.
2. The other constraints only trim the region further.
3. So it lies in the first quadrant.

**Shortcut:** Non-negativity constraints fix the quadrant. Time saved: 5s

**Mistake:** Ignoring the sign conditions.


---
id: TMIPYQ-Q025
section: "Maths"
topic: "Linear Programming"
subtopic: "Feasible region and objective"
difficulty: medium
idealSeconds: 25
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q25; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The solution set of the inequality $x>0$ in the plane is:

- A) the right half-plane including the $y$-axis
- B) the upper half-plane
- C) the left half-plane
- D) the right half-plane excluding the $y$-axis

**Answer:** D

**Solution:**
1. $x>0$ means points to the right of the $y$-axis.
2. The inequality is strict, so the line $x=0$ is not included.
3. So it is the right half-plane without the boundary.

**Shortcut:** Strict inequality leaves out the boundary line. Time saved: 10s

**Mistake:** Including the axis.


---
id: TMIPYQ-Q015
section: "Maths"
topic: "Linear Programming"
subtopic: "Corner point theorem"
difficulty: hard
idealSeconds: 70
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q15; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: medium
---
**Q.** Maximise $Z=x+y$ subject to $x+2y\le75$, $2x+y\le90$, $x\ge0$, $y\ge0$. The maximum occurs at:

- A) $(35,20)$
- B) $(45,0)$
- C) $(0,37.5)$
- D) $(20,35)$

**Answer:** A

**Solution:**
1. The corners are $(0,0)$, $(45,0)$, $(0,37.5)$ and the intersection of the two lines.
2. Solving $x+2y=75$ and $2x+y=90$ gives $(35,20)$.
3. $Z$ at the corners: $0$, $45$, $37.5$ and $55$. The maximum is $55$ at $(35,20)$. (In the source all four options violated $x+2y\le70$; the constraint was restored to $75$, which makes $(35,20)$ the corner.)

**Shortcut:** Solve the two boundary lines, then compare Z at all the corners. Time saved: 30s

**Mistake:** Choosing a point that is not feasible, such as $(20,35)$.


---
id: TMIPYQ-Q016
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Binary operations"
difficulty: medium
idealSeconds: 35
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q16; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A binary operation is defined by $a\oplus b=3a^{b}+5$. Then $8\oplus3=$

- A) $1458$
- B) $1541$
- C) $1448$
- D) $1547$

**Answer:** B

**Solution:**
1. Substitute $a=8$, $b=3$: $3\cdot8^3+5$.
2. $8^3=512$, so $3\times512=1536$.
3. $1536+5=1541$. (The source lost the superscript and printed $3ab+5$, which gives $77$.)

**Shortcut:** Cube the 8 first. Time saved: 15s

**Mistake:** Computing 3ab + 5 as 77.


---
id: TMIPYQ-Q024
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Binary operations"
difficulty: easy
idealSeconds: 30
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q24; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [numerical]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** If $a*b=a-b+ab^2$, then $4*5=$

- A) $98$
- B) $88$
- C) $99$
- D) $9$

**Answer:** C

**Solution:**
1. Substitute $a=4$, $b=5$.
2. Compute: $$4*5=4-5+4\times25$$
3. $=-1+100=99$.

**Shortcut:** Square b before multiplying. Time saved: 10s

**Mistake:** Using $(ab)^2$.


---
id: TMIPYQ-Q020
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Binary operations"
difficulty: medium
idealSeconds: 30
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q20; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The operation $a*b=6a^4-9b^4$ on the integers is:

- A) commutative
- B) commutative only for positive integers
- C) associative
- D) not commutative

**Answer:** D

**Solution:**
1. Compute $b*a=6b^4-9a^4$.
2. This differs from $a*b=6a^4-9b^4$ in general.
3. For example $1*2=6-144=-138$ but $2*1=96-9=87$.

**Shortcut:** Swap the numbers once to test. Time saved: 15s

**Mistake:** Assuming that any formula in a and b is commutative.


---
id: TMIPYQ-Q031
section: "Maths"
topic: "Abstract Algebra"
subtopic: "Binary operations"
difficulty: easy
idealSeconds: 20
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q31; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Which of the following is NOT a property of a binary operation?

- A) Transitive
- B) Associative
- C) Commutative
- D) Closure

**Answer:** A

**Solution:**
1. Closure, associativity, commutativity, identity and inverse are properties of a binary operation.
2. Transitivity belongs to relations.
3. So transitive is the odd one out.

**Shortcut:** Transitive goes with relations. Time saved: 5s

**Mistake:** Choosing closure.


---
id: TMIPYQ-Q017
section: "Maths"
topic: "Algebra"
subtopic: "Systems of equations"
difficulty: easy
idealSeconds: 25
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q17; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The system $x+y=2$, $2x+2y=3$ has:

- A) exactly one solution
- B) no solution
- C) infinitely many solutions
- D) a finite number of solutions greater than one

**Answer:** B

**Solution:**
1. Divide the second equation by $2$: $x+y=1.5$.
2. This contradicts $x+y=2$.
3. The lines are parallel, so there is no solution.

**Shortcut:** Halve the second equation and compare. Time saved: 15s

**Mistake:** Assuming that two equations always have a solution.


---
id: TMIPYQ-Q039
section: "Maths"
topic: "Mathematical Logic"
subtopic: "Statements and truth values"
difficulty: medium
idealSeconds: 30
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q39; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Which of these statements is FALSE?

- A) $2$ is the only even prime number
- B) $2+2=4$
- C) Mumbai is not in Maharashtra
- D) The sum of the angles of a triangle is $180^\circ$

**Answer:** C

**Solution:**
1. A logical statement has a definite truth value, true or false.
2. The last three are true.
3. "Mumbai is not in Maharashtra" is false, but it is still a statement. (The source asked for a non-statement, and all of its options were statements, so the question was recast.)

**Shortcut:** Mumbai is in Maharashtra. Time saved: 5s

**Mistake:** Thinking a false sentence is not a statement.


---
id: TMIPYQ-Q050
section: "Maths"
topic: "Mathematical Logic"
subtopic: "Statements and truth values"
difficulty: medium
idealSeconds: 45
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q50; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Which of these is TRUE?

- A) $3+7=4$ or $3-7=4$
- B) If Pune is in Maharashtra, then Hyderabad is in West Bengal
- C) The square of any odd integer is even
- D) It is false that $12$ is not divisible by $3$

**Answer:** D

**Solution:**
1. "12 is not divisible by 3" is false, so its negation is true.
2. $3+7=4$ is false and $3-7=4$ is false, so the 'or' is false.
3. True implies false is false, and the square of an odd integer is odd.

**Shortcut:** Negation of a false statement is true. Time saved: 20s

**Mistake:** Reading the double negative wrongly.


---
id: TMIPYQ-Q018
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: hard
idealSeconds: 50
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q18; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [numerical]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The foot of the perpendicular from the origin to the plane $2x+y-2z=18$ is:

- A) $(4,2,-4)$
- B) $(4,2,4)$
- C) $(-4,2,4)$
- D) $(4,-2,4)$

**Answer:** A

**Solution:**
1. The normal is $\mathbf n=(2,1,-2)$ with $|\mathbf n|^2=9$.
2. Compute: $$\text{foot}=\frac{d}{|\mathbf n|^2}\mathbf n=\frac{18}{9}(2,1,-2)$$
3. $=(4,2,-4)$. Check: $8+2+8=18$.

**Shortcut:** Divide d by the squared length of the normal, then scale n. Time saved: 25s

**Mistake:** Not checking the point in the plane equation.


---
id: TMIPYQ-Q021
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: hard
idealSeconds: 50
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q21; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The direction ratios of the line $3x+1=6y-2=1-z$ are:

- A) $2,\,1,\,6$
- B) $2,\,1,\,-6$
- C) $-2,\,1,\,6$
- D) $2,\,-1,\,6$

**Answer:** B

**Solution:**
1. Write each term as a coefficient times a shifted variable: $3\left(x+\tfrac13\right)=6\left(y-\tfrac13\right)=-(z-1)$.
2. Dividing, the denominators are $\tfrac13,\ \tfrac16,\ -1$.
3. Multiplying by $6$ gives the direction ratios $2,\,1,\,-6$.

**Shortcut:** 1 minus z flips the sign of the z ratio. Time saved: 25s

**Mistake:** Missing the minus sign on z.


---
id: TMIPYQ-Q027
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: easy
idealSeconds: 15
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q27; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The equations of the $x$-axis in space are:

- A) $x=0,\ y=0$
- B) $y=z$
- C) $y=0,\ z=0$
- D) $x=y=z$

**Answer:** C

**Solution:**
1. Every point on the $x$-axis has the form $(x,0,0)$.
2. So $y=0$ and $z=0$.
3. The conditions $x=0,\ y=0$ describe the $z$-axis.

**Shortcut:** The axis name is the free coordinate. Time saved: 5s

**Mistake:** Choosing the z-axis equations.


---
id: TMIPYQ-Q040
section: "Maths"
topic: "Coordinate Geometry"
subtopic: "Three-dimensional geometry"
difficulty: hard
idealSeconds: 60
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q40; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The plane through the points $(1,-1,1)$ and $(3,2,4)$ and parallel to the $y$-axis is:

- A) $3x+2z=2$
- B) $3x+2z-1=0$
- C) $3x+2z+1=0$
- D) $3x-2z=1$

**Answer:** D

**Solution:**
1. A plane parallel to the $y$-axis has no $y$ term: $ax+cz=d$.
2. The points give $a+c=d$ and $3a+4c=d$, so $2a+3c=0$.
3. Take $a=3$, $c=-2$, so $d=1$. Check the second point: $9-8=1$.

**Shortcut:** Drop the y term and use the two points. Time saved: 30s

**Mistake:** Keeping a y term.


---
id: TMIPYQ-Q055
section: "Maths"
topic: "Conic Sections"
subtopic: "Circle"
difficulty: medium
idealSeconds: 40
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q55; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [numerical]
exam: tmi-dns
company: tmi
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A circle with its centre at the origin touches the line $5x+12y=13$. Its equation is:

- A) $x^2+y^2=1$
- B) $x^2+y^2=16$
- C) $x^2+y^2=5$
- D) $x^2+y^2=25$

**Answer:** A

**Solution:**
1. Radius = perpendicular distance from the centre to the tangent.
2. Compute: $$r=\frac{|13|}{\sqrt{5^2+12^2}}=\frac{13}{13}=1$$
3. So the circle is $x^2+y^2=1$. (The source printed the line as $x+12y=13$, which gives no clean radius, so the missing 5 was restored.)

**Shortcut:** Use the 5-12-13 triple. Time saved: 20s

**Mistake:** Using the line as printed in the source.


---
id: TMIPYQ-Q012
section: "Maths"
topic: "Trigonometry"
subtopic: "Angles and radian measure"
difficulty: easy
idealSeconds: 15
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q12; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** When the initial side and the terminal side of an angle coincide without any rotation, the angle is:

- A) $90^\circ$
- B) $0^\circ$
- C) $180^\circ$
- D) $270^\circ$

**Answer:** B

**Solution:**
1. An angle is the amount of rotation from the initial side to the terminal side.
2. With no rotation the sides overlap.
3. So the angle is zero.

**Shortcut:** No rotation means zero. Time saved: 5s

**Mistake:** Choosing 360 degrees.


---
id: TMIPYQ-Q014
section: "Maths"
topic: "Trigonometry"
subtopic: "Angles and radian measure"
difficulty: easy
idealSeconds: 15
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q14; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** One radian is approximately equal to:

- A) $17.46^\circ$
- B) $54.48^\circ$
- C) $57.3^\circ$
- D) $180^\circ$

**Answer:** C

**Solution:**
1. $\pi$ radians $=180^\circ$.
2. $1\ \text{rad}=\dfrac{180^\circ}{\pi}$.
3. $=57.2958^\circ\approx57^\circ17'45''$. (The source option 57.16 was replaced by 57.3.)

**Shortcut:** 180 over pi, about 57.3. Time saved: 5s

**Mistake:** Choosing 180.


---
id: TMIPYQ-Q026
section: "Maths"
topic: "Trigonometry"
subtopic: "Angles and radian measure"
difficulty: medium
idealSeconds: 30
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q26; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** $4$ radians equals:

- A) $240^\circ51'53''$
- B) $233^\circ11'48''$
- C) $720^\circ$
- D) $229^\circ10'59''$

**Answer:** D

**Solution:**
1. Convert: $4\times\dfrac{180^\circ}{\pi}=229.1831^\circ$.
2. The decimal part $0.1831\times60=10.99'$.
3. $0.99'\times60\approx59''$, so the angle is $229^\circ10'59''$.

**Shortcut:** Multiply by 57.3 and convert the fraction. Time saved: 20s

**Mistake:** Multiplying by 180 instead of dividing by pi.


---
id: TMIPYQ-Q053
section: "Maths"
topic: "Trigonometry"
subtopic: "Angles and radian measure"
difficulty: medium
idealSeconds: 30
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q53; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [numerical]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** An arc subtends an angle of $60^\circ$ at the centre of a circle of radius $18\,\mathrm{cm}$. Its length is about:

- A) $18.84\,\mathrm{cm}$
- B) $45\,\mathrm{cm}$
- C) $15.04\,\mathrm{cm}$
- D) $20\,\mathrm{cm}$

**Answer:** A

**Solution:**
1. Convert to radians: $60^\circ=\dfrac\pi3$.
2. Compute: $$s=r\theta=18\times\frac\pi3$$
3. $=6\pi\approx18.84\,\mathrm{cm}$ (using $\pi=3.14$).

**Shortcut:** Sixty degrees is a sixth of the circumference. Time saved: 15s

**Mistake:** Using the angle in degrees.


---
id: TMIPYQ-Q052
section: "Maths"
topic: "Trigonometry"
subtopic: "Angles and radian measure"
difficulty: medium
idealSeconds: 40
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q52; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [numerical]
exam: tmi-dns
company: tmi
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The second hand of a watch is $2\,\mathrm{cm}$ long. The distance its tip moves in $40\,\mathrm{s}$ is:

- A) $12.56\,\mathrm{cm}$
- B) $8.38\,\mathrm{cm}$
- C) $6.28\,\mathrm{cm}$
- D) $4.19\,\mathrm{cm}$

**Answer:** B

**Solution:**
1. The second hand turns $360^\circ$ in $60\,\mathrm{s}$, so in $40\,\mathrm{s}$ it turns $240^\circ=\dfrac{4\pi}3$.
2. Compute: $$s=r\theta=2\times\frac{4\pi}{3}$$
3. $s\approx8.38\,\mathrm{cm}$. (The source options did not include this; $12.56$ is a full minute.)

**Shortcut:** Two thirds of a full circle. Time saved: 20s

**Mistake:** Using the full circumference.


---
id: TMIPYQ-Q069
section: "Maths"
topic: "Trigonometry"
subtopic: "Identities and ratios"
difficulty: hard
idealSeconds: 60
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q69; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [numerical]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** If $\operatorname{cosec}A+\cot A=\dfrac{11}2$, then $\tan A=$

- A) $\dfrac{11}{2}$
- B) $15$
- C) $\dfrac{44}{117}$
- D) $\dfrac{117}{44}$

**Answer:** C

**Solution:**
1. Use $\operatorname{cosec}^2A-\cot^2A=1$: $(\operatorname{cosec}A-\cot A)(\operatorname{cosec}A+\cot A)=1$, so $\operatorname{cosec}A-\cot A=\dfrac2{11}$.
2. Subtract: $2\cot A=\dfrac{11}2-\dfrac2{11}=\dfrac{117}{22}$, so $\cot A=\dfrac{117}{44}$.
3. Compute: $$\tan A=\frac{44}{117}$$

**Shortcut:** Use the conjugate identity and never solve for A. Time saved: 40s

**Mistake:** Giving cot A as the answer.


---
id: TMIPYQ-Q057
section: "Maths"
topic: "Quantitative Arithmetic"
subtopic: "Averages and mixtures"
difficulty: medium
idealSeconds: 50
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q57; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [numerical]
exam: tmi-dns
company: tmi
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The average salary of sales representatives and managers together is ₹1,25,000. Six managers earn ₹2,45,000 each and the representatives average ₹95,000. The number of representatives is:

- A) $30$
- B) $20$
- C) $22$
- D) $24$

**Answer:** D

**Solution:**
1. Let there be $n$ representatives: $\dfrac{95000n+245000\times6}{n+6}=125000$.
2. Compute: $$95000n+1470000=125000n+750000$$
3. $30000n=720000$, so $n=24$. (Alligation: $120:30=4:1$, so $4\times6=24$.)

**Shortcut:** Alligation gives 4 to 1. Time saved: 30s

**Mistake:** Taking the deviations the wrong way round.


---
id: TMIPYQ-Q071
section: "Maths"
topic: "Quantitative Arithmetic"
subtopic: "Identities and expressions"
difficulty: easy
idealSeconds: 20
source: "TMI DNS Written PYQ, Mariners Assemble (File 25), Q71; repeats merged."
collectedOn: "2026-11-26"
rights: permission-granted
tags: [conceptual]
exam: tmi-dns
company: tmi
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-26"
  confidence: medium
---
**Q.** If $196+\sqrt k=216$, then $k=$

- A) $400$
- B) $20$
- C) $4$
- D) $8$

**Answer:** A

**Solution:**
1. Subtract: $\sqrt k=216-196=20$.
2. Square both sides.
3. $k=400$. (The source keyed 20, which is $\sqrt k$, not $k$.)

**Shortcut:** Square after isolating the root. Time saved: 10s

**Mistake:** Stopping at the value of the root.
