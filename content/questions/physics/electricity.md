---
id: PHY-ELEC-0001
section: Physics
topic: Electricity
subtopic: Current electricity
difficulty: medium
idealSeconds: 60
source: original
rights: owned
tags: [numerical, formula-based]
---
**Q.** Resistors of $6\,\Omega$ and $3\,\Omega$ are connected in parallel across a $12\,\mathrm{V}$ battery. What total current does the battery supply?

- A) $\tfrac{4}{3}\,\mathrm{A}$
- B) $2\,\mathrm{A}$
- C) $6\,\mathrm{A}$
- D) $12\,\mathrm{A}$

**Answer:** C

**Solution:**
1. Given: The two resistors share the same voltage across them.
    $$R_1 = 6\,\Omega,\quad R_2 = 3\,\Omega,\quad V = 12\,\mathrm{V}$$
2. Formula: Find the equivalent resistance of the parallel pair, then apply Ohm's law.
    $$R_{\text{eq}} = \dfrac{R_1 R_2}{R_1 + R_2},\qquad I = \dfrac{V}{R_{\text{eq}}}$$
3. Substitute and simplify: Work out the resistance, then the current.
    $$\begin{aligned} R_{\text{eq}} &= \dfrac{6 \times 3}{6 + 3} = \dfrac{18}{9} = 2\,\Omega \\ I &= \dfrac{12}{2} = 6\,\mathrm{A} \end{aligned}$$
4. Answer: The battery supplies option C.
    $$\boxed{I = 6\,\mathrm{A}}$$

**Shortcut:** Add the branch currents directly: $\dfrac{12}{6} + \dfrac{12}{3} = 2 + 4 = 6\,\mathrm{A}$. time saved: 20s

**Mistake:** Option A comes from adding the resistors as if they were in series: $12 \div 9$.
