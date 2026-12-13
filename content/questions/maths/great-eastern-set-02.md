---
id: GE2-M80
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: medium
idealSeconds: 45
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M80."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Two finite sets have $m$ and $n$ elements. The first set has $112$ more subsets than the second. Then $m$ and $n$ are respectively:

- A) $5,2$
- B) $4,7$
- C) $7,4$
- D) $2,5$

**Answer:** C

**Solution:**
1. Subsets: A set with $k$ elements has $2^{k}$ subsets, so the condition is $2^{m}-2^{n}=112$.
2. Factorise: Take out the smaller power of $2$ and write $112$ as a power of $2$ times an odd number.
    $$2^{n}\left(2^{m-n}-1\right)=112=2^{4}\times 7=2^{4}\left(2^{3}-1\right)$$
3. Match: The odd factor $7=2^{3}-1$, so $n=4$ and $m-n=3$.
    $$n=4,\quad m=7$$
4. Check:
    $$2^{7}-2^{4}=128-16=112$$

**Shortcut:** Split $112$ as $2^{4}\times 7$ and spot $7=2^{3}-1$. That gives $n=4$, $m=n+3$ in one line. time saved: 30s

**Mistake:** Choosing $4,7$ by reading the pair in the wrong order.


---
id: GE2-M82
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: easy
idealSeconds: 25
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M82."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Let $X\cup\{3,4\}=\{1,2,3,4,5,6\}$. Which statement is true?

- A) Smallest $X=\{1,2,5,6\}$
- B) Smallest $X=\{1,2,3,5,6\}$
- C) Smallest $X=\{1,2,3,4\}$
- D) Greatest $X=\{1,2,3,4\}$

**Answer:** A

**Solution:**
1. Smallest set: $\{3,4\}$ already supplies $3$ and $4$, so $X$ only has to supply the remaining elements $1,2,5,6$.
2. Greatest set: $X$ may also contain $3$ and $4$, so the largest choice is the whole set $\{1,2,3,4,5,6\}$, which rules out option D.

**Shortcut:** Subtract what $\{3,4\}$ already gives. What is left is the smallest $X$. time saved: 15s

**Mistake:** Including $3$ and $4$ in the smallest set, although the union gets them for free.


---
id: GE2-M83
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: medium
idealSeconds: 30
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M83."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Sets $A$ and $B$ have $43$ elements in common. The number of elements common to $A\times B$ and $B\times A$ is:

- A) $43^{2}$
- B) $2^{43}$
- C) $43^{43}$
- D) $286$

**Answer:** A

**Solution:**
1. Identity: An ordered pair $(x,y)$ lies in both products only if $x\in A\cap B$ and $y\in A\cap B$.
    $$(A\times B)\cap(B\times A)=(A\cap B)\times(A\cap B)$$
2. Count: The product of a $43$-element set with itself has $43\times43$ pairs.
    $$43\times 43=43^{2}$$
3. Value: $43^{2}=1849$, which is option A.

**Shortcut:** Both coordinates must come from the common part, so the answer is $(\text{common})^{2}$. time saved: 20s

**Mistake:** Choosing $2^{43}$, which counts subsets, not ordered pairs.


---
id: GE2-M84
section: "Maths"
topic: "Quantitative Arithmetic"
subtopic: "Counting"
difficulty: medium
idealSeconds: 40
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M84. The word 'exact' is added to the stem because options C and D are also true of $n=25$."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Each of $400$ students reads $5$ papers and each paper is read by exactly $80$ students. The exact number of papers is:

- A) $25$
- B) at most $20$
- C) at most $25$
- D) at least $25$

**Answer:** A

**Solution:**
1. Count readings: Count the same quantity in two ways, by students and by papers.
2. Students side: There are $400\times5$ readings in total.
    $$400\times 5=2000$$
3. Papers side: If there are $n$ papers, each read by $80$ students, the total is $80n$.
    $$80n=2000\;\Rightarrow\;n=25$$

**Shortcut:** Students $\times$ papers each equals papers $\times$ readers each. Divide $2000$ by $80$. time saved: 25s

**Mistake:** Picking "at most" or "at least" $25$, which are weaker than the exact value.


---
id: GE2-M85
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: easy
idealSeconds: 30
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M85."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $n(A)=6$ and $n(B)=4$, the minimum value of $n(A-B)$ is:

- A) $2$
- B) $7$
- C) $6$
- D) $4$

**Answer:** A

**Solution:**
1. Idea: $A-B$ loses the most elements when the overlap with $B$ is as large as possible.
2. Largest overlap: $B\subseteq A$ is possible because $4\le6$, so $n(A\cap B)=4$.
    $$n(A\cap B)_{\max}=4$$
3. Result:
    $$n(A-B)_{\min}=n(A)-n(A\cap B)=6-4=2$$

**Shortcut:** Smallest difference means $B$ sits fully inside $A$, so $6-4$. time saved: 20s

**Mistake:** Choosing $6$, which is the maximum, reached when the sets are disjoint.


---
id: GE2-M86
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: medium
idealSeconds: 40
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M86."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** $B-(B-A)$ equals:

- A) $(A-B)-B$
- B) $A-(A-B)$
- C) $A$
- D) $B$

**Answer:** B

**Solution:**
1. Simplify: $B-A=B\cap A'$, so removing it from $B$ leaves the part of $B$ that is inside $A$.
    $$B-(B-A)=A\cap B$$
2. Compare: In the same way $A-(A-B)=A\cap B$, so the two expressions are equal.
    $$A-(A-B)=A\cap B$$
3. Others: $(A-B)-B=A-B$, and $A$ or $B$ alone are not $A\cap B$.

**Shortcut:** Taking away the part of $B$ outside $A$ leaves the overlap, and so does the mirror expression. time saved: 25s

**Mistake:** Choosing $B$ because the expression starts with $B$.


---
id: GE2-M87
section: "Maths"
topic: "Relations and Functions"
subtopic: "Relations"
difficulty: medium
idealSeconds: 45
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M87."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Let $A$ be the set of even natural numbers less than $8$ and $B$ the set of primes less than $7$. The number of relations from $A$ to $B$ is:

- A) $2^{9}$
- B) $9^{2}$
- C) $32$
- D) $2^{9}-1$

**Answer:** A

**Solution:**
1. List the sets: $A=\{2,4,6\}$ and $B=\{2,3,5\}$, each with $3$ elements.
2. Size of the product: $|A\times B|=3\times3=9$.
    $$|A\times B|=9$$
3. Relations: Every subset of $A\times B$ is a relation, including the empty one.
    $$2^{9}=512$$

**Shortcut:** Number of relations is $2^{|A|\cdot|B|}$. Here $2^{9}$. time saved: 30s

**Mistake:** Choosing $2^{9}-1$, which wrongly removes the empty relation.


---
id: GE2-M88
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: easy
idealSeconds: 25
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M88."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** The number of onto functions from $\{1,2,\ldots,n\}$ to itself is:

- A) $n$
- B) $n!$
- C) $2^{n}$
- D) $n^{2}$

**Answer:** B

**Solution:**
1. Finite sets: For a function from a finite set to itself, onto and one-one mean the same thing.
2. Count: Onto therefore means bijection, and bijections of an $n$-element set are the permutations, $n!$ in number.

**Shortcut:** Onto from a finite set to itself means a rearrangement, so $n!$. time saved: 15s

**Mistake:** Choosing $n^{n}$-style thinking and counting all functions, not only the onto ones.


---
id: GE2-M89
section: "Maths"
topic: "Relations and Functions"
subtopic: "Relations"
difficulty: hard
idealSeconds: 60
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M89."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Let $R=\{(a,b),(b,c)\}$ on $\{a,b,c\}$. The minimum number of ordered pairs to add so that $R$ becomes an equivalence relation is:

- A) $5$
- B) $6$
- C) $7$
- D) $8$

**Answer:** C

**Solution:**
1. Closure: Reflexive adds $(a,a),(b,b),(c,c)$. Symmetric adds $(b,a),(c,b)$.
2. Transitive: $(a,b)$ and $(b,c)$ force $(a,c)$, and then symmetry forces $(c,a)$.
    $$3+2+2=7$$
3. Shortcut view: The closure joins $a,b,c$ into one class, which is all $3\times3$ pairs.
    $$9-2=7$$

**Shortcut:** The smallest equivalence relation containing $R$ is the full relation on $3$ elements, $9$ pairs. Subtract the $2$ you already have. time saved: 40s

**Mistake:** Forgetting that symmetry has to be applied again after transitivity adds $(a,c)$.


---
id: GE2-M90
section: "Maths"
topic: "Relations and Functions"
subtopic: "Relations"
difficulty: hard
idealSeconds: 60
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M90."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** On $\mathbb{N}\times\mathbb{N}$ define $(a,b)\,R\,(c,d)$ if $a+d=b+c$. Then $R$ is:

- A) reflexive only
- B) symmetric only
- C) transitive only
- D) an equivalence relation

**Answer:** D

**Solution:**
1. Reflexive: $(a,b)R(a,b)$ needs $a+b=b+a$, which is true.
2. Symmetric: From $a+d=b+c$ we get $c+b=d+a$, so $(c,d)R(a,b)$.
3. Transitive: Given $a+d=b+c$ and $c+f=d+e$, add them and cancel $c+d$.
    $$a+f=b+e$$
4. Meaning: All three hold, so $R$ is an equivalence relation. It is the way integers are built from naturals, since $(a,b)$ stands for $a-b$.

**Shortcut:** The condition is the same as $a-b=c-d$, and equality of differences is always an equivalence. time saved: 40s

**Mistake:** Testing only reflexive and symmetric and stopping before transitive.


---
id: GE2-M91
section: "Maths"
topic: "Relations and Functions"
subtopic: "Relations"
difficulty: medium
idealSeconds: 40
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M91."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** On the natural numbers, $m\,R\,n$ means $m$ is a multiple of $n$. The relation $R$ is:

- A) reflexive and symmetric
- B) reflexive and transitive
- C) symmetric and transitive
- D) an equivalence relation

**Answer:** B

**Solution:**
1. Reflexive: $m=m\times1$, so every $m$ is a multiple of itself.
2. Transitive: If $m=kn$ and $n=lp$ then $m=(kl)p$.
    $$m=kn,\;n=lp\;\Rightarrow\;m=(kl)p$$
3. Not symmetric: $6$ is a multiple of $3$, but $3$ is not a multiple of $6$.

**Shortcut:** One counter-example kills symmetry: $6R3$ but not $3R6$. time saved: 20s

**Mistake:** Calling it an equivalence relation after checking only reflexivity.


---
id: GE2-M92
section: "Maths"
topic: "Relations and Functions"
subtopic: "Relations"
difficulty: medium
idealSeconds: 40
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M92."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** Let $A=\{1,2,3\}$. The number of equivalence relations on $A$ that contain $(1,2)$ is:

- A) $1$
- B) $2$
- C) $3$
- D) $8$

**Answer:** B

**Solution:**
1. Link to partitions: Each equivalence relation on $A$ corresponds to one partition of $A$ into blocks.
2. Condition: $(1,2)$ forces $1$ and $2$ into the same block, so $3$ is either alone or joins them.
3. List: The partitions are $\{1,2\},\{3\}$ and $\{1,2,3\}$, which gives $2$ relations.
    $$\{1,2\}\{3\}\quad\text{and}\quad\{1,2,3\}$$

**Shortcut:** Count partitions where $1$ and $2$ stay together. Only $3$ is free. time saved: 25s

**Mistake:** Counting all $5$ partitions of a $3$-element set and ignoring the condition.


---
id: GE2-M93
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: medium
idealSeconds: 40
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M93."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $f(x)=\dfrac{1-x}{1+x}$, then $f(f(\cos 2A))$ equals:

- A) $\tan 2A$
- B) $\sec 2A$
- C) $\cos 2A$
- D) $\cot 2A$

**Answer:** C

**Solution:**
1. Compose: Put $f(x)$ into $f$.
    $$f(f(x))=\dfrac{1-\dfrac{1-x}{1+x}}{1+\dfrac{1-x}{1+x}}$$
2. Simplify: Multiply top and bottom by $1+x$.
    $$f(f(x))=\dfrac{(1+x)-(1-x)}{(1+x)+(1-x)}=\dfrac{2x}{2}=x$$
3. Result: $f$ undoes itself, so $f(f(\cos 2A))=\cos 2A$.

**Shortcut:** Test one value: $f(0)=1$ and $f(1)=0$, so $f(f(0))=0$. This suggests $f(f(x))=x$. time saved: 30s

**Mistake:** Substituting $\cos 2A$ at the first step and getting lost in the trig.


---
id: GE2-M94
section: "Maths"
topic: "Algebra"
subtopic: "Polynomials"
difficulty: medium
idealSeconds: 45
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M94."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** A polynomial $P(x)$ leaves remainders $10$ and $6$ when divided by $(x-3)$ and $(x-5)$ respectively. The remainder when it is divided by $(x-3)(x-5)$ is:

- A) $-2x+16$
- B) $16$
- C) $2x-16$
- D) $60$

**Answer:** A

**Solution:**
1. Form: The divisor is quadratic, so the remainder is $ax+b$.
2. Remainder theorem: $P(3)=10$ and $P(5)=6$ give two equations.
    $$3a+b=10,\qquad 5a+b=6$$
3. Solve: Subtract to get $2a=-4$.
    $$a=-2,\quad b=16$$
4. Remainder: $-2x+16$.

**Shortcut:** Check which option gives $10$ at $x=3$ and $6$ at $x=5$. Only $-2x+16$ does. time saved: 30s

**Mistake:** Using $60$, the product of the remainders.


---
id: GE2-M97
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: easy
idealSeconds: 25
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M97."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [conceptual]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** For any function $f$, the function $g(x)=f(x)+f(-x)$ is:

- A) an even function
- B) an odd function
- C) not a function
- D) none of these

**Answer:** A

**Solution:**
1. Test: Replace $x$ by $-x$.
    $$g(-x)=f(-x)+f(x)=g(x)$$
2. Conclusion: $g(-x)=g(x)$ is the definition of an even function. Likewise $f(x)-f(-x)$ is odd.

**Shortcut:** Adding a function to its mirror image gives a function that is symmetric about the $y$-axis. time saved: 15s

**Mistake:** Choosing odd because of the minus sign inside $f(-x)$.


---
id: GE2-M98
section: "Maths"
topic: "Relations and Functions"
subtopic: "Functions and inverses"
difficulty: medium
idealSeconds: 50
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M98."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-23"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-23"
  confidence: high
---
**Q.** If $f(x)=\dfrac{2x+1}{1-3x}$, then $f^{-1}(x)$ is:

- A) $\dfrac{x-1}{3x+2}$
- B) $\dfrac{3x+2}{x-1}$
- C) $\dfrac{x+1}{3x-2}$
- D) $\dfrac{2x+1}{1-3x}$

**Answer:** A

**Solution:**
1. Set $y=f(x)$:
    $$y(1-3x)=2x+1$$
2. Collect $x$ terms:
    $$y-1=x(3y+2)$$
3. Solve for $x$ and rename:
    $$x=\dfrac{y-1}{3y+2}\;\Rightarrow\;f^{-1}(x)=\dfrac{x-1}{3x+2}$$

**Shortcut:** For $f(x)=\dfrac{ax+b}{cx+d}$ the inverse is $\dfrac{dx-b}{-cx+a}$. Here $a=2$, $b=1$, $c=-3$, $d=1$. time saved: 30s

**Mistake:** Choosing option D, the function itself, which would only be right if $f$ were self-inverse.

---
id: GE2-M81
section: "Maths"
topic: "Sets"
subtopic: "Set operations"
difficulty: medium
idealSeconds: 45
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M81. The keyed option used strict inequalities; the correct inclusive range 52 <= x <= 70 is now offered."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: great-eastern-dns
company: great-eastern
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** In a group, $70\%$ like mangoes and $82\%$ like apples. If $x\%$ like both, then:

- A) $52<x<70$
- B) $x=70$
- C) $70<x<82$
- D) $52\le x\le70$

**Answer:** D

**Solution:**
1. The union cannot exceed $100\%$, which gives a lower bound:
    $$x\ge70+82-100=52$$
2. The overlap cannot exceed the smaller set, which gives an upper bound:
    $$x\le\min(70,82)=70$$
3. Both endpoints can occur ($52$ if everyone likes at least one, $70$ if all mango lovers like apples):
    $$52\le x\le70$$

**Shortcut:** $\max(0,A+B-100)\le A\cap B\le\min(A,B)$. time saved: 25s

**Mistake:** Excluding the endpoints with strict inequalities.


---
id: GE2-M99
section: "Maths"
topic: "Algebra"
subtopic: "Logarithms"
difficulty: easy
idealSeconds: 15
source: "Great Eastern Sponsorship Exam Set-2 (File 10), M99. Option A did not survive extraction; it was restored as 'undefined'."
sourceUrl: https://www.scribd.com/document/763418267/Great-Eastern-Sponsorship-Exam-Set-2
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: great-eastern-dns
company: great-eastern
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** The value of $\log 0$ is:

- A) $0$
- B) $1$
- C) $2$
- D) undefined (it tends to $-\infty$ as $x\to0^{+}$)

**Answer:** D

**Solution:**
1. $\log x$ is the power to which the base must be raised to give $x$.
2. No power of $10$ equals $0$, so $\log 0$ has no value.
3. As $x$ approaches $0$ from the right:
    $$\log x\to-\infty$$

**Shortcut:** Log is defined only for positive numbers. time saved: 8s

**Mistake:** Answering $0$ because $\log 1=0$.

