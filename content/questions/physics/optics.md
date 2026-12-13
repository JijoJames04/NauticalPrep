---
id: PHY-OPT-0001
section: Physics
topic: Optics
subtopic: Lenses
difficulty: medium
idealSeconds: 75
source: original
rights: owned
tags: [numerical, formula-based, sign-convention]
---
**Q.** A convex lens has a focal length of $20\,\mathrm{cm}$. An object is placed $30\,\mathrm{cm}$ in front of the lens. Where is the image formed?

- A) $60\,\mathrm{cm}$ from the lens, on the side opposite to the object
- B) $12\,\mathrm{cm}$ from the lens, on the same side as the object
- C) $30\,\mathrm{cm}$ from the lens, on the side opposite to the object
- D) $12\,\mathrm{cm}$ from the lens, on the side opposite to the object

**Answer:** A

**Solution:**
1. Given: Use the new Cartesian sign convention. The object distance is negative and the focal length of a convex lens is positive.
    $$u = -30\,\mathrm{cm},\quad f = +20\,\mathrm{cm}$$
2. Formula: Use the thin lens formula.
    $$\dfrac{1}{v} - \dfrac{1}{u} = \dfrac{1}{f} \;\Rightarrow\; \dfrac{1}{v} = \dfrac{1}{f} + \dfrac{1}{u}$$
3. Substitute and simplify: Take care with the sign of $u$.
    $$\begin{aligned} \dfrac{1}{v} &= \dfrac{1}{20} + \dfrac{1}{-30} \\ &= \dfrac{3 - 2}{60} \\ &= \dfrac{1}{60} \end{aligned}$$
4. Answer: A positive $v$ means a real image on the opposite side of the lens.
    $$\boxed{v = +60\,\mathrm{cm}}$$

**Shortcut:** The object lies between $f$ and $2f$ ($20$ to $40\,\mathrm{cm}$), so the image must lie beyond $2f$, that is beyond $40\,\mathrm{cm}$ on the other side. Only option A fits. time saved: 30s

**Mistake:** Treating $u$ as $+30$ gives $\dfrac{1}{20} + \dfrac{1}{30}$ and the trap answer $12\,\mathrm{cm}$.
