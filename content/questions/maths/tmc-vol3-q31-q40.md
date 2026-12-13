---
id: MATH-TMC3-Q31
section: Maths
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: medium
idealSeconds: 60
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q31"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** If $S_{n}=nP+\tfrac{1}{2}n(n-1)Q$, where $P$ and $Q$ are constants, then the common difference of the A.P. is:

- A) $P$
- B) $Q$
- C) $1$
- D) none of these

**Answer:** B

**Solution:**
1. Recall the standard form:
    $$S_{n}=\dfrac{n}{2}\left[2a+(n-1)d\right]=na+\tfrac{1}{2}n(n-1)d$$
2. Compare coefficients: Match with $S_n=nP+\tfrac12n(n-1)Q$.
    $$a=P,\qquad d=Q$$
3. Cross-check: Use $a_n=S_n-S_{n-1}$.
    $$a_{n}=S_n-S_{n-1}=P+(n-1)Q\ \Rightarrow\ a_{n+1}-a_{n}=Q$$

**Shortcut:** Pattern-match with $S_n=na+\frac12n(n-1)d$ instead of subtracting terms. $P$ is the first term and $Q$ is the common difference. time saved: 40s

**Mistake:** Option A is the first term, not the common difference.

---
id: MATH-TMC3-Q32
section: Maths
topic: "Algebra"
subtopic: "Sequences and series"
difficulty: hard
idealSeconds: 150
source: "TMC Shipping IMU-CET Maths Vol. 3, Q32 (options restated: none of the printed options 22, 21, 20, 15 is correct; the answer is 8 terms)"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** An A.P. has an even number of terms. The sum of the terms in odd positions is $24$, the sum of the terms in even positions is $30$, and the last term exceeds the first by $10\tfrac12$. The number of terms is:

- A) $6$
- B) $8$
- C) $10$
- D) $12$

**Answer:** B

**Solution:**
1. Let there be 2m terms: Each even-position term is $d$ more than the odd-position term before it, so the difference of the two sums is $md$.
    $$30-24=md\ \Rightarrow\ md=6$$
2. Use the last minus first:
    $$(2m-1)d=\dfrac{21}{2}$$
3. Eliminate d: Substitute $d=6/m$.
    $$(2m-1)\cdot\dfrac{6}{m}=\dfrac{21}{2}\ \Rightarrow\ 12-\dfrac{6}{m}=10.5\ \Rightarrow\ m=4$$
4. Check: $n=8$, $d=1.5$, $a=1.5$. The terms are $1.5,\ 3,\ 4.5,\ 6,\ 7.5,\ 9,\ 10.5,\ 12$.
    $$\text{odd positions: }1.5+4.5+7.5+10.5=24,\quad \text{even positions: }3+6+9+12=30$$

**Shortcut:** In a $2m$-term A.P., $S_{\text{even}}-S_{\text{odd}}=md$. That turns the whole problem into two simple equations. time saved: 90s

**Mistake:** Taking $n$ as the number of pairs ($m=4$) instead of the number of terms. The answer asks for the total, $2m=8$.

---
id: MATH-TMC3-Q33
section: Maths
topic: "Calculus"
subtopic: "Limits"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Maths Vol. 3, Q33 (options reconstructed; the printed options were placeholder letters)"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** Evaluate $\displaystyle\lim_{x\to0^{+}}\dfrac{1}{3x}$.

- A) $0$
- B) $+\infty$
- C) $\dfrac{1}{3}$
- D) $-\infty$

**Answer:** B

**Solution:**
1. Look at the denominator: As $x\to0^{+}$, $x$ is a tiny positive number, so $3x$ is also tiny and positive. For example, at $x=0.001$:
    $$3x=0.003$$
2. Take the reciprocal: The reciprocal of a tiny positive number is a huge positive number.
    $$\dfrac{1}{3x}\to+\infty$$
3. Conclude: At $x=0.001$ the value is already about $333$, and it keeps growing as $x$ shrinks.
    $$\lim_{x\to0^{+}}\dfrac{1}{3x}=+\infty$$

**Shortcut:** Positive tiny denominator means positive huge value. Approach from the left and the sign flips: $\lim_{x\to0^{-}}\frac1x=-\infty$. time saved: 15s

**Mistake:** Option D, $-\infty$, is the limit from the left, $x\to0^{-}$.

---
id: MATH-TMC3-Q34
section: Maths
topic: "Calculus"
subtopic: "Limits"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q34"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** $\displaystyle\lim_{x\to1}\dfrac{x^{2}+1}{x+1}=$

- A) $-1$
- B) $1$
- C) $-4$
- D) $-5$

**Answer:** B

**Solution:**
1. Check the denominator: At $x=1$ it is $2$, not zero, so the function is continuous there.
    $$x+1\ne0\ \text{at}\ x=1$$
2. Substitute directly:
    $$\dfrac{1^{2}+1}{1+1}=\dfrac{2}{2}$$
3. Result:
    $$=1$$

**Shortcut:** Always try direct substitution first. Factorising or L'Hôpital is only needed for $\frac00$ or $\frac\infty\infty$. time saved: 20s

**Mistake:** Treating it as a $\frac00$ case and forcing factorisation. Here the denominator is not zero.

---
id: MATH-TMC3-Q35
section: Maths
topic: "Calculus"
subtopic: "Limits"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q35"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** $\displaystyle\lim_{x\to0}\dfrac{2x^{2}+3x+4}{x^{2}+3x+2}=$

- A) $5$
- B) $2$
- C) $6$
- D) $-2$

**Answer:** B

**Solution:**
1. Check the denominator: At $x=0$ it equals $2$, so the limit can be found by substitution.
    $$x^{2}+3x+2=2\ \text{at}\ x=0$$
2. Substitute:
    $$\dfrac{2(0)+3(0)+4}{0+0+2}=\dfrac{4}{2}$$
3. Result:
    $$=2$$

**Shortcut:** As $x\to0$ only the constant terms survive in a polynomial ratio: $\frac42$. time saved: 15s

**Mistake:** Adding the coefficients ($2+3+4$ over $1+3+2$) is the limit as $x\to1$, not $x\to0$.

---
id: MATH-TMC3-Q36
section: Maths
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: easy
idealSeconds: 45
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q36"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** A letter lock has $3$ rings, each marked with $10$ different letters. The number of unsuccessful attempts to open the lock is:

- A) $999$
- B) $978$
- C) $968$
- D) $949$

**Answer:** A

**Solution:**
1. Count all settings: Each ring is chosen independently, so the choices multiply.
    $$10\cdot10\cdot10=1000$$
2. Count the successful setting: Exactly one setting opens the lock.
    $$1$$
3. Subtract:
    $$1000-1=999$$

**Shortcut:** Unsuccessful means total minus one. Complement counting avoids any casework. time saved: 20s

**Mistake:** Answering $1000$ forgets that one of the settings is the correct one.

---
id: MATH-TMC3-Q37
section: Maths
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: easy
idealSeconds: 45
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q37"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** A test has $6$ multiple-choice questions. The first three have $4$ choices each and the next three have $2$ choices each. The number of possible answer sequences is:

- A) $512$
- B) $514$
- C) $515$
- D) $516$

**Answer:** A

**Solution:**
1. Use the multiplication principle: Independent choices multiply.
    $$4\cdot4\cdot4\cdot2\cdot2\cdot2=4^{3}\cdot2^{3}$$
2. Combine the powers:
    $$4^{3}\cdot2^{3}=(4\cdot2)^{3}=8^{3}$$
3. Evaluate:
    $$8^{3}=512$$

**Shortcut:** Pair the powers: $4^{3}\cdot2^{3}=8^{3}=512$. Powers of $2$ are worth memorising ($2^{9}=512$). time saved: 20s

**Mistake:** Adding instead of multiplying: $4\cdot3+2\cdot3=18$ counts something quite different.

---
id: MATH-TMC3-Q38
section: Maths
topic: "Permutations and Combinations"
subtopic: "Counting principles"
difficulty: easy
idealSeconds: 45
source: "TMC Shipping IMU-CET Maths Vol. 3, Q38 (option A restated as (ii) 11; the source misprinted it as 1)"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: corrected
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** There are $5$ Mathematics books and $6$ Physics books. In how many ways can a student buy (i) one Mathematics book and one Physics book, (ii) either one Mathematics book or one Physics book?

- A) (i) $30$, (ii) $11$
- B) (i) $40$, (ii) $0$
- C) (i) $30$, (ii) $15$
- D) none of these

**Answer:** A

**Solution:**
1. Part (i): AND means multiply: Choose a Mathematics book and a Physics book.
    $$5\times6=30$$
2. Part (ii): OR means add: The two choices cannot happen together, so the counts add.
    $$5+6=11$$
3. Match the options: Only option A has $30$ and $11$.

**Shortcut:** Translate the English: 'and' means product, 'or' means sum. This one rule solves most basic counting questions. time saved: 20s

**Mistake:** Option C, $15$, has no basis in either rule. In an 'or' case the counts simply add: $5+6=11$.

---
id: MATH-TMC3-Q39
section: Maths
topic: "Probability"
subtopic: "Classical probability"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q39"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** The probability of throwing a number greater than $2$ with a fair die is:

- A) $\dfrac{3}{5}$
- B) $\dfrac{2}{5}$
- C) $\dfrac{2}{3}$
- D) $\dfrac{1}{3}$

**Answer:** C

**Solution:**
1. List the favourable outcomes: 'Greater than $2$' excludes $2$.
    $$\{3,4,5,6\}\ \Rightarrow\ 4\ \text{outcomes}$$
2. Count all outcomes:
    $$\text{total}=6$$
3. Divide:
    $$P=\dfrac{4}{6}=\dfrac{2}{3}$$

**Shortcut:** Read inequalities carefully. 'Greater than $2$' means $3,4,5,6$. Off-by-one is the classic trap. time saved: 15s

**Mistake:** Option D, $\frac13$, is the probability of a number greater than $4$ (that is, $5$ or $6$).

---
id: MATH-TMC3-Q40
section: Maths
topic: "Probability"
subtopic: "Classical probability"
difficulty: easy
idealSeconds: 30
source: "TMC Shipping IMU-CET Mathematics Sample Questions Vol. 3, Q40"
sourceUrl: https://tmcshipping.in/downloads/imucet/Math-IMU-CET-Sample-Questions-03.pdf
collectedOn: "2026-11-20"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent sympy and brute-force check)"
  reviewedOn: "2026-11-20"
  confidence: high
---
**Q.** One card is drawn from a well-shuffled pack of $52$ cards. The probability that it is an ace is:

- A) $\dfrac{1}{4}$
- B) $\dfrac{1}{13}$
- C) $\dfrac{1}{52}$
- D) $\dfrac{12}{13}$

**Answer:** B

**Solution:**
1. Count the favourable cards: There are $4$ aces in a pack.
    $$4$$
2. Count all cards:
    $$52$$
3. Divide:
    $$P=\dfrac{4}{52}=\dfrac{1}{13}$$

**Shortcut:** Deck facts: $52$ cards, $4$ suits of $13$, $12$ face cards, $26$ red and $26$ black. Any specific rank has probability $\frac{1}{13}$. time saved: 10s

**Mistake:** Option C is the probability of one specific card, such as the ace of spades.
