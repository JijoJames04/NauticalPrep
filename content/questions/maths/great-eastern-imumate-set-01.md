---
id: GEI-Q01
section: "Maths"
topic: "Quantitative Arithmetic"
subtopic: "Boats and streams"
difficulty: medium
idealSeconds: 45
source: "Great Eastern IMUmate Set-01 (File 06), Q1. The printed distance 2.5 km gives a stream speed of 0, which is not an option, so the classic value 2.4 km is used."
sourceUrl: https://imumate.in/the-great-eastern-shipping-co-quiz/
collectedOn: "2026-11-21"
rights: permission-granted
tags: [numerical, formula-based]
exam: great-eastern-dns
company: great-eastern
review:
  status: corrected
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-21"
  confidence: high
---
**Q.** A man rows a boat at 5 km/hr in still water. It takes him 1 hour to row to a place 2.4 km away and return. Find the speed of the river.

- A) 1 km/hr
- B) 6 km/hr
- C) 3 km/hr
- D) 4 km/hr

**Answer:** A

**Solution:**
1. Set up the round trip: Let the stream speed be $s$. The man goes at $5+s$ downstream and $5-s$ upstream, and the total time is 1 hour.
    $$\dfrac{2.4}{5+s}+\dfrac{2.4}{5-s}=1$$
2. Combine: Put the fractions over $25-s^{2}$.
    $$\dfrac{2.4\times 10}{25-s^{2}}=1\;\Rightarrow\;25-s^{2}=24$$
3. Solve:
    $$s^{2}=1\;\Rightarrow\;s=1\,\mathrm{km/hr}$$

**Shortcut:** Option B is above the boat's own speed, so the boat could not go upstream. Try $s=1$: $0.4+0.6=1$. time saved: 15s

**Mistake:** Choosing 6 or 4 km/hr, which make one leg impossible or too long.
