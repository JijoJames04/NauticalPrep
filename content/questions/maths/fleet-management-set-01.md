---
id: FML-Q13
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: easy
idealSeconds: 30
source: "Fleet Management Limited practice set (imumate.in), Q13"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [formula-based]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** If $x$, $H$, $y$ are in H.P., then $H$ is called the ___ of $x$ and $y$.

- A) arithmetic mean
- B) algebraic mean
- C) harmonic mean
- D) geometric mean

**Answer:** C

**Solution:**
1. Use the definition of H.P.: The reciprocals of terms in H.P. are in A.P.
    $$\dfrac{1}{x},\ \dfrac{1}{H},\ \dfrac{1}{y}\ \text{are in A.P.}$$
2. Solve for H:
    $$\dfrac{2}{H}=\dfrac{1}{x}+\dfrac{1}{y}\ \Rightarrow\ H=\dfrac{2xy}{x+y}$$
3. Name it: This is the harmonic mean.

**Shortcut:** The middle term of an H.P. is the harmonic mean, $H=\dfrac{2xy}{x+y}$. Also $A\ge G\ge H$ and $G^{2}=AH$. time saved: 10s

**Mistake:** Choosing the arithmetic mean. The middle term of an A.P. is the arithmetic mean, not of an H.P.

---
id: FML-Q14
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: easy
idealSeconds: 45
source: "Fleet Management Limited practice set (imumate.in), Q14 (also printed as Q43; kept once)"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The $30$th term of the A.P. $10,\ 7,\ 4,\ \ldots$ is:

- A) $97$
- B) $77$
- C) $-77$
- D) $-87$

**Answer:** C

**Solution:**
1. Find the common difference:
    $$d=7-10=-3$$
2. Use the nth-term formula:
    $$a_{n}=a+(n-1)d$$
3. Substitute:
    $$a_{30}=10+29\times(-3)=10-87=-77$$

**Shortcut:** The common difference is negative. Most errors are sign slips in $d$. time saved: 15s

**Mistake:** Using $d=+3$ gives $97$. Option D comes from using $30$ instead of $29$.

---
id: FML-Q17
section: "Maths"
topic: "Algebra"
subtopic: "Logarithms"
difficulty: easy
idealSeconds: 20
source: "Fleet Management Limited practice set (imumate.in), Q17"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [formula-based]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** $\log_{10}10$ is equal to:

- A) $1$
- B) $-1$
- C) $2$
- D) $-2$

**Answer:** A

**Solution:**
1. Recall the rule: A logarithm of the base itself is $1$.
    $$\log_{a}a=1$$
2. Apply it:
    $$\log_{10}10=1$$

**Shortcut:** $\log_a a=1$ and $\log_a 1=0$. time saved: 5s

**Mistake:** Confusing it with $\log_{10}1=0$.

---
id: FML-Q20
section: "Maths"
topic: "Algebra"
subtopic: "Logarithms"
difficulty: medium
idealSeconds: 60
source: "Fleet Management Limited practice set (imumate.in), Q20"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** Which one of the following is wrong?

- A) $\log 1=0$
- B) $\log_{10}10=1$
- C) $\log(2+3)=\log(2\times3)$
- D) $\log(1+2+3)=\log1+\log2+\log3$

**Answer:** C

**Solution:**
1. Check option C: The left side is $\log5$ and the right side is $\log6$.
    $$\log(2+3)=\log5\ne\log6=\log(2\times3)$$
2. Check option D: $1+2+3=6$ and $1\times2\times3=6$, so this one is true by coincidence.
    $$\log(1+2+3)=\log6=\log(1\cdot2\cdot3)=\log1+\log2+\log3$$
3. Conclude: Options A and B are standard facts. Only C is wrong.

**Shortcut:** There is no rule for $\log(a+b)$. The rule is $\log(ab)=\log a+\log b$. Always test with numbers. time saved: 30s

**Mistake:** Option D looks like the illegal rule but the numbers happen to work, so it is true.

---
id: FML-Q21
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 60
source: "Fleet Management Limited practice set (imumate.in), Q21"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The sum of $n$ terms of the G.P. $4,\ 8,\ 16,\ \ldots$ is $2044$. Then $n=$

- A) $6$
- B) $7$
- C) $8$
- D) $9$

**Answer:** D

**Solution:**
1. Write the sum formula: Here $a=4$ and $r=2$.
    $$S_{n}=\dfrac{a(r^{n}-1)}{r-1}=4(2^{n}-1)$$
2. Set it equal to 2044:
    $$4(2^{n}-1)=2044\ \Rightarrow\ 2^{n}-1=511$$
3. Solve:
    $$2^{n}=512=2^{9}\ \Rightarrow\ n=9$$

**Shortcut:** Memorise powers of $2$ up to $2^{10}=1024$. Spotting $512=2^9$ ends it at once. time saved: 30s

**Mistake:** Stopping at $2^{n}-1=511$ and answering $511$, or reading $2^{8}=256$ as $512$.

---
id: FML-Q28
section: "Maths"
topic: "Trigonometry"
subtopic: "Inverse trigonometric functions"
difficulty: medium
idealSeconds: 45
source: "Fleet Management Limited practice set (imumate.in), Q28 (options restated: the source printed the range as the open interval (0, π), but the correct range is the closed interval [0, π])"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [concept]
exam: fleet-management-dns
company: fleet-management
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The principal value branch of $\cos^{-1}x$ is:

- A) $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$
- B) $\left(0,\dfrac{\pi}{2}\right)$
- C) $[0,\pi]$
- D) $[0,\pi]-\left\{\dfrac{\pi}{2}\right\}$

**Answer:** C

**Solution:**
1. Find the range: $\cos^{-1}$ takes inputs in $[-1,1]$. At $x=1$ it gives $0$ and at $x=-1$ it gives $\pi$, so both end points are included.
    $$\cos^{-1}:[-1,1]\to[0,\pi]$$
2. Match the options: Option A is the range of $\sin^{-1}$ and option D is the range of $\sec^{-1}$. Option B is an open interval that misses the values at both ends.

**Shortcut:** Ranges to memorise: $\sin^{-1}$: $[-\frac\pi2,\frac\pi2]$; $\cos^{-1}$: $[0,\pi]$; $\tan^{-1}$: $(-\frac\pi2,\frac\pi2)$; $\sec^{-1}$: $[0,\pi]-\{\frac\pi2\}$. time saved: 15s

**Mistake:** Picking D, which is the branch of $\sec^{-1}$.

---
id: FML-Q42
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: easy
idealSeconds: 20
source: "Fleet Management Limited practice set (imumate.in), Q42"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** If $a=10$ and $d=10$, the first four terms of the A.P. are:

- A) $10,\ 30,\ 50,\ 60$
- B) $10,\ 20,\ 30,\ 40$
- C) $10,\ 15,\ 20,\ 25$
- D) $10,\ 18,\ 20,\ 30$

**Answer:** B

**Solution:**
1. Write the pattern: The terms are $a,\ a+d,\ a+2d,\ a+3d$.
    $$a,\ a+d,\ a+2d,\ a+3d$$
2. Substitute:
    $$10,\ 10+10,\ 10+20,\ 10+30$$
3. Result:
    $$10,\ 20,\ 30,\ 40$$

**Shortcut:** Add $d$ each time. Each term differs from the previous by exactly $10$, so only option B fits. time saved: 10s

**Mistake:** Option C has a difference of $5$, which is not $d=10$.

---
id: FML-Q44
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 45
source: "Fleet Management Limited practice set (imumate.in), Q44"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The first term of a G.P. is $20$ and the common ratio is $4$. The $5$th term is:

- A) $10240$
- B) $40960$
- C) $5120$
- D) $2560$

**Answer:** C

**Solution:**
1. Use the nth-term formula:
    $$a_{n}=ar^{\,n-1}$$
2. Substitute: The exponent is $5-1=4$.
    $$a_{5}=20\times4^{4}=20\times256$$
3. Result:
    $$a_{5}=5120$$

**Shortcut:** The power of $r$ is one less than the term number. Fifth term means $r^{4}$. time saved: 15s

**Mistake:** Using $r^{5}$ gives $20480$. Option B, $40960$, is another exponent slip.

---
id: FML-Q45
section: "Maths"
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 45
source: "Fleet Management Limited practice set (imumate.in), Q45"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** In the G.P. $4,\ 8,\ 16,\ 32,\ \ldots$ the sum up to the $5$th term is:

- A) $16$
- B) $64$
- C) $128$
- D) $124$

**Answer:** D

**Solution:**
1. List the five terms:
    $$4,\ 8,\ 16,\ 32,\ 64$$
2. Add them:
    $$4+8+16+32+64=124$$
3. Check with the formula:
    $$S_{5}=\dfrac{4(2^{5}-1)}{2-1}=4\times31=124$$

**Shortcut:** Read 'sum' versus 'term'. $64$ is the fifth term, not the sum. time saved: 15s

**Mistake:** Option B, $64$, is the 5th term. Option C is $2^{7}$ and has no link to the question.

---
id: FML-Q46
section: "Maths"
topic: "Probability"
subtopic: "Classical probability"
difficulty: medium
idealSeconds: 60
source: "Fleet Management Limited practice set (imumate.in), Q46"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** Three coins are tossed simultaneously. The probability of getting at least two heads is:

- A) $\dfrac{1}{4}$
- B) $\dfrac{3}{8}$
- C) $\dfrac{1}{2}$
- D) $\dfrac{1}{8}$

**Answer:** C

**Solution:**
1. Count all outcomes:
    $$2^{3}=8$$
2. Count favourable outcomes: Exactly two heads: HHT, HTH, THH. Exactly three heads: HHH.
    $$\binom{3}{2}+\binom{3}{3}=3+1=4$$
3. Divide:
    $$P=\dfrac{4}{8}=\dfrac{1}{2}$$

**Shortcut:** Symmetry: for three fair coins, 'at least two heads' and 'at least two tails' are equally likely and exactly one of them happens. So the answer is $\frac12$. time saved: 30s

**Mistake:** Option B, $\frac38$, counts only 'exactly two heads' and forgets HHH.

---
id: FML-Q47
section: "Maths"
topic: "Calculus"
subtopic: "Indefinite integrals"
difficulty: easy
idealSeconds: 20
source: "Fleet Management Limited practice set (imumate.in), Q47"
sourceUrl: https://imumate.in/50-question-fleet-management-limited/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [formula-based]
exam: fleet-management-dns
company: fleet-management
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** The integral of $\cos x$ is:

- A) $-\sin x$
- B) $\sin x$
- C) $\sin x+\cos x$
- D) none of these

**Answer:** B

**Solution:**
1. Recall the rule:
    $$\int\cos x\,dx=\sin x+C$$
2. Check by differentiating:
    $$\dfrac{d}{dx}(\sin x)=\cos x\ \checkmark$$

**Shortcut:** For sin and cos the integration and differentiation signs are opposite: $\int\sin x=-\cos x$ but $\int\cos x=+\sin x$. time saved: 10s

**Mistake:** Picking $-\sin x$, which is the derivative of $\cos x$, not its integral.
