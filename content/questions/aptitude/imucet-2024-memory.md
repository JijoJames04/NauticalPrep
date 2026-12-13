---
id: IMU24-R17
section: "General Aptitude"
topic: "Reasoning"
subtopic: "Analogy"
difficulty: medium
idealSeconds: 45
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), R17."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [conceptual]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** DFH : FHD :: MOQ : ?

- A) OQS
- B) OSQ
- C) OQM
- D) OMQ

**Answer:** C

**Solution:**
1. Compare the letters of the first pair. The same letters appear in a new order:
    $$\text{DFH}\to\text{FHD}$$
2. Positions: the first letter moves to the end, so the code is a left rotation by one place.
3. Apply the same rotation to $MOQ$:
    $$\text{MOQ}\to\text{OQM}$$

**Shortcut:** Same letters, new order: it is a permutation, not a shift. Check positions. time saved: 25s

**Mistake:** Applying a $+2$ letter shift (gives OQS).


---
id: IMU24-R18
section: "General Aptitude"
topic: "Reasoning"
subtopic: "Coding-decoding"
difficulty: hard
idealSeconds: 60
source: "IMUCET 2024 memory-based paper, JMDi Academy Dehradun (File 13), R18."
sourceUrl: https://www.scribd.com/document/848703120/Imucet-Test-Paper-2024
collectedOn: "2026-11-24"
rights: permission-granted
tags: [numerical]
exam: imu-cet
review:
  status: verified
  reviewer: "Claude (independent calculation and web check)"
  reviewedOn: "2026-11-24"
  confidence: high
---
**Q.** If $25\times11=240$ and $22\times11=210$, then $25\times13=$ ?

- A) 286
- B) 388
- C) 328
- D) 288

**Answer:** D

**Solution:**
1. Compare with the true products ($275$ and $242$). The rule must be
    $$a\ast b=(a-1)(b-1)$$
2. Check both given cases:
    $$24\times10=240,\qquad 21\times10=210$$
3. Apply to $25\ast13$:
    $$24\times12=288$$

**Shortcut:** Deficit $=a+b-1$ reveals $(a-1)(b-1)$. time saved: 35s

**Mistake:** Using the true product $325$ or guessing a constant offset.

