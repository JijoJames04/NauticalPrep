---
id: SYNBP-P01
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Time and sailings"
difficulty: easy
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P01; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Departure (in nautical miles) is related to the difference of longitude by:

- A) $\text{Dep}=d\text{long}\times\cos(\text{lat})$
- B) $\text{Dep}=d\text{long}\times\sin(\text{lat})$
- C) $\text{Dep}=d\text{long}/\cos(\text{lat})$
- D) $\text{Dep}=d\text{long}\times\tan(\text{lat})$

**Answer:** A

**Solution:**
1. Parallels of latitude shrink towards the poles in proportion to $\cos(\text{lat})$.
2. At the equator $1'$ of longitude is $1\,\mathrm{NM}$; at $60^\circ$ it is $\cos 60^\circ = 0.5\,\mathrm{NM}$.
3. So departure $=d\text{long}\times\cos(\text{lat})$, and the companion form for parallel sailing is $d\text{long}=\text{Dep}\times\sec(\text{lat})$.

**Shortcut:** Departure is always the smaller number than dlong in minutes, so multiply by cos. Time saved: 15s

**Mistake:** Dividing by cos (option C) instead of multiplying.


---
id: SYNBP-P02
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Time and sailings"
difficulty: easy
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P02; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** In plane sailing, with course $C$ and distance $D$, the components are:

- A) $d\text{lat}=D\sin C,\ \text{Dep}=D\cos C$
- B) $d\text{lat}=D\cos C,\ \text{Dep}=D\sin C$
- C) $d\text{lat}=D\tan C,\ \text{Dep}=D\sec C$
- D) $d\text{lat}=D,\ \text{Dep}=C$

**Answer:** B

**Solution:**
1. Course is measured from north, so the north-south component (change of latitude) is the side adjacent to $C$.
2. Adjacent side gives cosine: $d\text{lat}=D\cos C$.
3. The east-west component is opposite: $\text{Dep}=D\sin C$.

**Shortcut:** Course is from north, so dlat takes cos. Time saved: 15s

**Mistake:** Swapping sin and cos because school trigonometry measures angles from the x-axis.


---
id: SYNBP-P03
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Time and sailings"
difficulty: medium
idealSeconds: 35
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P03; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Mercator sailing uses DMP. What does DMP stand for, and what is it used to find?

- A) Departure Mean Position; the distance
- B) Dead-reckoning Mean Position; the drift
- C) Difference of Meridional Parts; the course
- D) Datum Meridian Point; the longitude

**Answer:** C

**Solution:**
1. Mercator stretches latitude, so ordinary $d\text{lat}$ cannot be paired with $d\text{long}$.
2. The stretched equivalent is the difference of meridional parts (DMP).
3. Course: $$\tan C=\frac{d\text{long}}{\text{DMP}}$$ then distance $=d\text{lat}\times\sec C$.

**Shortcut:** dlong over DMP gives tan of the course; dlat is only for distance. Time saved: 20s

**Mistake:** Using Dep instead of dlong with DMP, which mixes plane and Mercator methods.


---
id: SYNBP-P04
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Time and sailings"
difficulty: easy
idealSeconds: 20
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P04; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The shortest track between two points on the Earth's surface is:

- A) a rhumb line
- B) a parallel of latitude
- C) a loxodrome with constant course
- D) a great circle

**Answer:** D

**Solution:**
1. A great circle is the intersection of the sphere with a plane through its centre; it is the shortest surface path.
2. A rhumb line (loxodrome) cuts every meridian at the same angle: easy to steer but longer.
3. Composite sailing follows a great circle but is limited by a maximum latitude to avoid ice and weather.

**Shortcut:** Shortest means great circle; constant course means rhumb line. Time saved: 10s

**Mistake:** Treating the rhumb line as shortest because it is the straight line on a Mercator chart.


---
id: SYNBP-P05
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Navigation"
difficulty: easy
idealSeconds: 20
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P05; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** On a Mercator chart, a straight line represents:

- A) a rhumb line
- B) a great circle
- C) a parallel only
- D) a meridian only

**Answer:** A

**Solution:**
1. Meridians are parallel straight lines on Mercator, so a line crossing them all at one angle is straight.
2. That is exactly a rhumb line, a track of constant course.
3. Great circles plot as curves, convex towards the nearer pole.

**Shortcut:** Straight on Mercator means constant course. Time saved: 10s

**Mistake:** Assuming the straight line is the shortest route.


---
id: SYNBP-P06
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Navigation"
difficulty: easy
idealSeconds: 20
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P06; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A gnomonic chart is used mainly because:

- A) rhumb lines appear as straight lines
- B) great circles appear as straight lines
- C) it is conformal
- D) it shows the poles with no distortion

**Answer:** B

**Solution:**
1. On a gnomonic projection every great circle is a straight line.
2. Standard practice: plot the great circle on the gnomonic chart and read off waypoints.
3. Transfer the waypoints to a Mercator chart and steer rhumb lines between them.

**Shortcut:** Gnomonic gives great circles, Mercator gives rhumb lines. Time saved: 10s

**Mistake:** Mixing up which chart straightens which track.


---
id: SYNBP-P07
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Time and sailings"
difficulty: easy
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P07; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A ship is at longitude $075^\circ\mathrm{E}$. The relation between LMT and GMT is:

- A) LMT = GMT - 5 h
- B) LMT = GMT + 7 h 30 min
- C) LMT = GMT + 5 h
- D) LMT = GMT - 7 h 30 min

**Answer:** C

**Solution:**
1. The Earth turns $360^\circ$ in $24\,\mathrm{h}$, so $15^\circ=1\,\mathrm{h}$.
2. $75^\circ\div15^\circ=5\,\mathrm{h}$.
3. East longitude is ahead of Greenwich, so LMT $=$ GMT $+5\,\mathrm{h}$.

**Shortcut:** Divide by 15; east adds (longitude east, GMT least). Time saved: 15s

**Mistake:** Dividing by 10 or subtracting for east longitude.


---
id: SYNBP-P08
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Time and sailings"
difficulty: medium
idealSeconds: 45
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P08; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Convert a longitude of $042^\circ30'$ into time.

- A) 2 h 42 min 30 s
- B) 4 h 15 min
- C) 1 h 30 min
- D) 2 h 50 min

**Answer:** D

**Solution:**
1. Use $1^\circ=4\,\mathrm{min}$ and $1'=4\,\mathrm{s}$.
2. $42\times4=168\,\mathrm{min}$ and $30\times4=120\,\mathrm{s}=2\,\mathrm{min}$.
3. $168+2=170\,\mathrm{min}=2\,\mathrm{h}\,50\,\mathrm{min}$.

**Shortcut:** Degrees times 4 gives minutes; arc minutes times 4 gives seconds. Time saved: 20s

**Mistake:** Writing $42^\circ30'$ as $42.30^\circ$ instead of $42.5^\circ$.


---
id: SYNBP-P09
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Time and sailings"
difficulty: medium
idealSeconds: 40
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P09; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: corrected
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A ship keeps zone time based on the $030^\circ\mathrm{W}$ meridian. Her zone description (ZD) is:

- A) +2
- B) -2
- C) +30
- D) -30

**Answer:** A

**Solution:**
1. Zone description is the number of whole hours to add to zone time to get GMT; it is positive for west longitude and negative for east.
2. $30^\circ\div15^\circ=2$, and the longitude is west, so ZD $=+2$.
3. Then ZT $=$ GMT $-$ ZD $=$ GMT $-2\,\mathrm{h}$.

**Shortcut:** West is plus: ZT = GMT minus ZD. Time saved: 20s

**Mistake:** Using the everyday east-is-plus sign convention. (The source wording "keeps LMT" was replaced by "keeps zone time".)


---
id: SYNBP-P10
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Time and sailings"
difficulty: easy
idealSeconds: 25
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P10; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: corrected
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** On crossing the International Date Line heading east, you:

- A) skip a date (add one day)
- B) repeat a date (subtract one day)
- C) change nothing
- D) advance the clock by 12 hours

**Answer:** B

**Solution:**
1. The date line separates two calendar dates: the side to the east is one day behind the side to the west.
2. Crossing eastward, the calendar must be put back one day, so the same date is repeated.
3. Crossing westward, one date is skipped.

**Shortcut:** East repeats, west skips. Time saved: 10s

**Mistake:** Reversing the rule. (The source explanation "you gain time" was reworded for accuracy.)


---
id: SYNBP-P11
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Stability and construction"
difficulty: easy
idealSeconds: 20
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P11; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The initial metacentric height $GM$ equals:

- A) $KB-KG$
- B) $KM-KB$
- C) $KM-KG$
- D) $KG-KM$

**Answer:** C

**Solution:**
1. $K$ is the keel, $M$ the metacentre and $G$ the centre of gravity.
2. $GM=KM-KG$, and since $KM=KB+BM$, $GM=KB+BM-KG$.
3. Positive $GM$ is stable, zero is neutral and negative is unstable; $BM=I/\nabla$.

**Shortcut:** GM is the gap between M and G, so KM minus KG. Time saved: 10s

**Mistake:** Using KB instead of KM.


---
id: SYNBP-P12
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Stability and construction"
difficulty: medium
idealSeconds: 40
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P12; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A ship floating at an angle of loll:

- A) has a positive GM and is upright
- B) is listing because of off-centre weight with positive GM
- C) is trimmed by the head
- D) has a negative GM and rests where G and B are in the same vertical line

**Answer:** D

**Solution:**
1. Loll is caused by a negative $GM$ (an unstable upright condition).
2. She heels until the righting arm is again zero, with $G$ and $B$ vertically aligned.
3. List differs: off-centre weight, $GM$ still positive. To cure loll, lower $G$ by filling low double-bottom tanks, starting on the low side.

**Shortcut:** Loll means negative GM and it can flop either way; list means positive GM and one side only. Time saved: 20s

**Mistake:** Calling a list a loll and shifting weights to the high side, which can make her flop over.


---
id: SYNBP-P13
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Stability and construction"
difficulty: hard
idealSeconds: 50
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P13; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The wall-sided formula for the righting lever $GZ$ is:

- A) $GZ=\sin\theta\left(GM+\tfrac12 BM\tan^2\theta\right)$
- B) $GZ=GM\sin\theta$
- C) $GZ=GM\tan\theta$
- D) $GZ=BM\sin\theta$

**Answer:** A

**Solution:**
1. For a wall-sided ship, $GZ=\sin\theta\left(GM+\tfrac12 BM\tan^2\theta\right)$.
2. It is valid until the deck edge immerses or the bilge emerges.
3. At small angles $\tan^2\theta\approx0$, so $GZ\approx GM\sin\theta$, the initial-stability form.

**Shortcut:** If the choice has a tan squared term inside brackets, it is the wall-sided formula. Time saved: 20s

**Mistake:** Using the small-angle form beyond about $10^\circ$.


---
id: SYNBP-P14
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Stability and construction"
difficulty: medium
idealSeconds: 40
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P14; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A slack tank has a free surface. The effect on stability is that it:

- A) lowers G and increases GM
- B) virtually raises G and reduces GM
- C) has no effect on GM
- D) affects trim only

**Answer:** B

**Solution:**
1. Liquid shifts as the ship heels, which acts as a virtual rise of $G$ (free surface correction).
2. $$FSC=\frac{i\,\rho_{liquid}}{\nabla\,\rho_{water}}$$ where $i$ is the second moment of the free surface and $\nabla$ the volume of displacement.
3. $i$ depends on the tank breadth cubed and not on the quantity of liquid in a slack tank; a longitudinal division cuts it sharply.

**Shortcut:** Slack tank means GM down; width cubed hurts most. Time saved: 15s

**Mistake:** Believing a fuller tank always has more free surface effect.


---
id: SYNBP-P15
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Stability and construction"
difficulty: easy
idealSeconds: 20
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P15; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** MCTC stands for:

- A) Maximum Cargo Tonnage Capacity
- B) Mean Centre of Trim Calculation
- C) Moment to Change Trim one Centimetre
- D) Metacentric Constant of Trim

**Answer:** C

**Solution:**
1. MCTC is the trimming moment that changes trim by $1\,\mathrm{cm}$.
2. Formula: $$MCTC=\frac{\Delta\, GM_L}{100\,L}$$
3. Change of trim $=$ trimming moment $\div$ MCTC, shared between the drafts about the centre of flotation.

**Shortcut:** Moment to change trim one centimetre. Time saved: 5s

**Mistake:** Confusing it with TPC, tonnes per centimetre immersion.


---
id: SYNBP-P16
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Stability and construction"
difficulty: easy
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P16; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A ship passes from salt water (relative density $1.025$) to fresh water ($1.000$). She will:

- A) rise
- B) stay at the same draft
- C) trim by the head only
- D) sink deeper

**Answer:** D

**Solution:**
1. Her displacement (mass) is unchanged.
2. Less dense water means a larger volume must be displaced.
3. So the draft increases. Fresh water allowance: $$FWA\,(\mathrm{mm})=\frac{W}{4\,TPC}$$ and $DWA=FWA\times\frac{1025-\rho}{25}$.

**Shortcut:** Less dense water: sinks more. Time saved: 10s

**Mistake:** Thinking a lighter liquid supports the ship better.


---
id: SYNBP-P17
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Collision regulations"
difficulty: easy
idealSeconds: 25
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P17; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** At night, a vessel not under command shows:

- A) two all-round red lights in a vertical line
- B) three all-round red lights in a vertical line
- C) a red light over a white light
- D) two all-round green lights in a vertical line

**Answer:** A

**Solution:**
1. Rule 27(a): two all-round red lights in a vertical line where they can best be seen.
2. By day: two black balls in a vertical line.
3. If making way she also shows sidelights and a sternlight.

**Shortcut:** Red over red, the captain is dead. Time saved: 10s

**Mistake:** Choosing three reds, which is constrained by draught.


---
id: SYNBP-P18
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Collision regulations"
difficulty: medium
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P18; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A vessel restricted in her ability to manoeuvre shows at night:

- A) three all-round red lights
- B) red, white, red all-round lights in a vertical line
- C) green, white, green all-round lights
- D) two yellow lights

**Answer:** B

**Solution:**
1. Rule 27(b): three all-round lights in a vertical line, the highest and lowest red and the middle one white.
2. Day shape: ball, diamond, ball.
3. Three reds is constrained by draught (cylinder by day).

**Shortcut:** Red-white-red with ball-diamond-ball by day. Time saved: 10s

**Mistake:** Confusing RAM with CBD.


---
id: SYNBP-P19
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Collision regulations"
difficulty: medium
idealSeconds: 35
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P19; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: corrected
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A vessel aground shows:

- A) two all-round red lights only
- B) three balls only
- C) two all-round red lights plus the anchor light(s)
- D) a flashing yellow light

**Answer:** C

**Solution:**
1. Rule 30(d): the anchor light(s) of Rule 30(a) or (b) and, in addition, two all-round red lights in a vertical line.
2. By day: three black balls in a vertical line.
3. She shows both the anchor and the not-under-command lights.

**Shortcut:** Aground: anchor lights plus two reds; three balls by day. Time saved: 15s

**Mistake:** Forgetting the anchor lights. (The source reasoning "aground is NUC and at anchor" was dropped in favour of the Rule 30(d) text.)


---
id: SYNBP-P20
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Collision regulations"
difficulty: medium
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P20; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** In restricted visibility, a power-driven vessel making way sounds:

- A) two prolonged blasts at intervals of not more than 2 minutes
- B) one prolonged and two short blasts
- C) a rapid bell for 5 seconds
- D) one prolonged blast at intervals of not more than 2 minutes

**Answer:** D

**Solution:**
1. Rule 35(a): power-driven vessel making way sounds one prolonged blast at intervals of not more than 2 minutes.
2. Rule 35(b): underway but stopped and making no way: two prolonged blasts, about 2 seconds apart.
3. One prolonged plus two short is for vessels like NUC, RAM, CBD, sailing, fishing and towing (Rule 35(c)).

**Shortcut:** Making way is one, stopped is two. Time saved: 15s

**Mistake:** Mixing up with the two-prolonged signal for a stopped vessel.


---
id: SYNBP-P21
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Collision regulations"
difficulty: medium
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P21; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The sternlight is white and shows over an arc of:

- A) 135 degrees
- B) 112.5 degrees
- C) 225 degrees
- D) 360 degrees

**Answer:** A

**Solution:**
1. Rule 21(c): a sternlight shows $135^\circ$, $67.5^\circ$ each side from right aft.
2. Masthead light $225^\circ$; each sidelight $112.5^\circ$.
3. Check: $112.5+112.5+135=360$, so the arcs cover the horizon exactly.

**Shortcut:** Masthead 225 plus sternlight 135 makes the full 360. Time saved: 15s

**Mistake:** Choosing 225 for the sternlight, the masthead arc.


---
id: SYNBP-P22
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Collision regulations"
difficulty: easy
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P22; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** In a crossing situation under Rule 15, the give-way vessel should preferably:

- A) alter to port and cross ahead
- B) alter to starboard and pass astern of the other vessel
- C) stop engines only
- D) sound five short blasts and hold on

**Answer:** B

**Solution:**
1. The vessel with the other on her own starboard side keeps out of the way and, if possible, avoids crossing ahead.
2. Alteration to starboard passes astern of the stand-on vessel.
3. Rule 17: the stand-on vessel keeps course and speed but must act if the give-way vessel does not.

**Shortcut:** Give way: starboard, astern. Time saved: 10s

**Mistake:** Altering to port, which tends to cross ahead.


---
id: SYNBP-P23
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Safety and pollution"
difficulty: easy
idealSeconds: 25
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P23; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: corrected
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Which SOLAS chapter deals with life-saving appliances and arrangements?

- A) Chapter II-2
- B) Chapter V
- C) Chapter III
- D) Chapter IX

**Answer:** C

**Solution:**
1. Chapter III is Life-Saving Appliances and Arrangements (LSA Code).
2. Chapter II-2 is fire protection, V safety of navigation and IX management for the safe operation of ships (ISM).
3. The source's "14 chapters" is out of date: SOLAS now runs I to XV (with II-1, II-2, XI-1 and XI-2).

**Shortcut:** Chapter III is Life-saving, II-2 is Fire. Time saved: 10s

**Mistake:** Choosing II-2 (fire) or V (navigation).


---
id: SYNBP-P24
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Safety and pollution"
difficulty: easy
idealSeconds: 25
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P24; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: corrected
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** MARPOL Annex VI deals with:

- A) oil pollution
- B) noxious liquid substances in bulk
- C) sewage
- D) air pollution from ships

**Answer:** D

**Solution:**
1. The annexes: I oil, II noxious liquid substances, III packaged harmful substances, IV sewage, V garbage, VI air pollution.
2. Annex VI headline: global sulphur cap $0.50\%$ m/m from 1 January 2020; $0.10\%$ in emission control areas.
3. ECAs for sulphur: Baltic, North Sea, North American, US Caribbean and (since 1 May 2025) the Mediterranean; the Canadian Arctic and Norwegian Sea ECAs have the $0.10\%$ limit from 1 March 2027.

**Shortcut:** VI is the sixth and last: air. Time saved: 10s

**Mistake:** Quoting a four-area ECA list; it is now longer. (The source list was updated.)


---
id: SYNBP-P25
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Safety and pollution"
difficulty: medium
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P25; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** EEDI stands for, and applies to:

- A) Energy Efficiency Design Index; new ships
- B) Engine Efficiency Data Index; existing ships
- C) Emission Estimation Daily Index; tankers only
- D) Energy Efficiency Design Indicator; all ships

**Answer:** A

**Solution:**
1. EEDI is the Energy Efficiency Design Index, grams of $\mathrm{CO_2}$ per tonne-nautical mile at design capacity.
2. It is a design-phase requirement for new ships.
3. For existing ships, EEXI (technical) and CII (operational rating A to E) apply from 2023.

**Shortcut:** Design means new; EEXI is existing. Time saved: 10s

**Mistake:** Applying EEDI to all ships.


---
id: SYNBP-P26
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Safety and pollution"
difficulty: medium
idealSeconds: 35
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P26; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Under MARPOL Annex V, the discharge of plastics into the sea is:

- A) allowed beyond 12 NM
- B) prohibited everywhere without exception
- C) allowed beyond 25 NM in special areas
- D) allowed if comminuted

**Answer:** B

**Solution:**
1. Annex V (2013 revision) prohibits all discharge of garbage except specified categories.
2. Plastics, synthetic ropes and fishing gear may never be discharged.
3. Comminuted food waste may go at $3\,\mathrm{NM}$ or more and other food waste at $12\,\mathrm{NM}$ or more, with tighter limits in special areas.

**Shortcut:** Plastic is never allowed. Time saved: 10s

**Mistake:** Applying the food waste distances to plastics.


---
id: SYNBP-P27
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Life-saving and firefighting"
difficulty: easy
idealSeconds: 25
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P27; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The fire tetrahedron adds which element to the fire triangle?

- A) fuel
- B) oxygen
- C) an uninhibited chemical chain reaction
- D) heat

**Answer:** C

**Solution:**
1. The triangle: fuel, oxygen and heat.
2. The tetrahedron adds the uninhibited chemical chain reaction.
3. Dry powder and halon-type agents work by interrupting this chain reaction.

**Shortcut:** Fourth side of the shape is the chain reaction. Time saved: 5s

**Mistake:** Choosing one of the original three.


---
id: SYNBP-P28
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Life-saving and firefighting"
difficulty: hard
idealSeconds: 40
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P28; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** Lifeboat launching arrangements must work with the ship trimmed by up to ___ and listed up to ___ either way.

- A) 5 degrees; 10 degrees
- B) 20 degrees; 10 degrees
- C) 15 degrees; 15 degrees
- D) 10 degrees; 20 degrees

**Answer:** D

**Solution:**
1. SOLAS III and the LSA Code require launching with an adverse trim of up to $10^\circ$ and a list of up to $20^\circ$ either way.
2. Drills: abandon-ship drill within $24\,\mathrm{h}$ if more than $25\%$ of the crew have not taken part in drills on board in the previous month.
3. Lifeboats are launched and manoeuvred in the water at least every $3$ months; free-fall lifeboats at least every $6$ months.

**Shortcut:** Trim 10, list 20: list is bigger. Time saved: 10s

**Mistake:** Swapping the two numbers.


---
id: SYNBP-P29
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Meteorology"
difficulty: easy
idealSeconds: 25
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P29; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** In the northern hemisphere, wind around a low-pressure centre circulates:

- A) anticlockwise and inward
- B) clockwise and inward
- C) clockwise and outward
- D) anticlockwise and outward

**Answer:** A

**Solution:**
1. In the northern hemisphere a low is anticlockwise and converging (cyclone); a high is clockwise and diverging.
2. The southern hemisphere reverses both.
3. Buys Ballot: face the wind and the low is on your right; the dangerous semicircle of a tropical cyclone is the right-hand one in the north.

**Shortcut:** Low means anticlockwise in the north. Time saved: 10s

**Mistake:** Reversing for the southern hemisphere.


---
id: SYNBP-P30
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Stability and construction"
difficulty: medium
idealSeconds: 35
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P30; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** "Panting" in ship construction refers to:

- A) slamming of the bow bottom on the water
- B) in-and-out flexing of shell plating at the ends due to changing water pressure
- C) rotation about the transverse axis
- D) corrosion of the bilge strake

**Answer:** B

**Solution:**
1. Panting is the in-and-out movement of the plating at the ends caused by pressure changes as the ship pitches.
2. It is resisted by panting beams, panting stringers and extra framing in the peaks.
3. Slamming is the bow-bottom impact; racking is transverse deformation from rolling.

**Shortcut:** Panting is breathing in and out. Time saved: 10s

**Mistake:** Calling slamming panting.


---
id: SYNBP-P31
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Safety and pollution"
difficulty: medium
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part C), P31; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** SOLAS Chapter XV, in force since 1 July 2024, covers:

- A) polar waters
- B) bulk carriers
- C) ships carrying industrial personnel
- D) maritime security

**Answer:** C

**Solution:**
1. Chapter XV, Safety measures for ships carrying industrial personnel, came into force on 1 July 2024 with the IP Code.
2. Chapter XIV is polar waters, XII bulk carriers and XI-2 maritime security.
3. So SOLAS has chapters I to XV.

**Shortcut:** The newest chapter is the highest number. Time saved: 10s

**Mistake:** Remembering only fourteen chapters.


---
id: SYNBP-B01
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Buoyage"
difficulty: medium
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part B), B01; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The topmark of an IALA cardinal buoy marking the north side of a danger is:

- A) two cones, both pointing down
- B) two cones base to base
- C) two cones point to point
- D) two cones, both pointing up

**Answer:** D

**Solution:**
1. North: two cones both pointing up.
2. South: both pointing down; east: base to base; west: point to point.
3. Cones point towards the black band or bands.

**Shortcut:** North up, south down. Time saved: 10s

**Mistake:** Mixing up east and west.


---
id: SYNBP-B02
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Buoyage"
difficulty: medium
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part B), B02; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A cardinal buoy has a yellow band at the top and a black band at the bottom. It is:

- A) a south cardinal mark
- B) a north cardinal mark
- C) an east cardinal mark
- D) a west cardinal mark

**Answer:** A

**Solution:**
1. North: black over yellow; south: yellow over black.
2. East: black-yellow-black; west: yellow-black-yellow.
3. Yellow over black is south, with cones pointing down.

**Shortcut:** Cones follow the black, so black at the bottom means south. Time saved: 15s

**Mistake:** Reading it as a north mark.


---
id: SYNBP-B03
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Buoyage"
difficulty: hard
idealSeconds: 35
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part B), B03; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The light of a west cardinal mark is:

- A) three quick flashes in a group (Q(3) 10 s)
- B) nine quick flashes in a group (Q(9) 15 s)
- C) six quick flashes plus a long flash (Q(6)+LFl 15 s)
- D) continuous quick (Q)

**Answer:** B

**Solution:**
1. Clock face: east is 3, south is 6, west is 9 flashes; north is continuous.
2. West: $Q(9)\ 15\,\mathrm{s}$ or $VQ(9)\ 10\,\mathrm{s}$.
3. South adds a long flash after the six to distinguish it from the east group.

**Shortcut:** Clock face: 3, 6, 9, and north is continuous. Time saved: 15s

**Mistake:** Counting six flashes for west.


---
id: SYNBP-B04
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Buoyage"
difficulty: medium
idealSeconds: 30
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part B), B04; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** A ship should pass to the ___ of a north cardinal mark.

- A) south
- B) east
- C) north
- D) west

**Answer:** C

**Solution:**
1. A cardinal mark is named after the side of the mark on which the safe water lies.
2. So the safe water is north of a north mark.
3. The danger lies on the opposite side.

**Shortcut:** Pass on the side that has the same name. Time saved: 5s

**Mistake:** Passing south of it, the side where the danger is.


---
id: SYNBP-B05
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Buoyage"
difficulty: hard
idealSeconds: 35
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part B), B05; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The quick-flashing light group of an east cardinal mark is:

- A) six flashes plus a long flash
- B) nine flashes
- C) continuous
- D) three flashes (Q(3) 10 s or VQ(3) 5 s)

**Answer:** D

**Solution:**
1. Think of a clock face: east is the 3 o'clock position.
2. So east has 3 flashes.
3. West is 9, south is 6 plus a long flash and north is continuous.

**Shortcut:** East equals 3 o'clock equals three flashes. Time saved: 10s

**Mistake:** Remembering nine for east.


---
id: SYNBP-B06
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Buoyage"
difficulty: hard
idealSeconds: 35
source: "Original practice question written to the Synergy DNS knowledge-paper blueprint (File 23, Part B), B06; answer and explanation re-checked."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent check and web verification)"
  reviewedOn: "2026-11-26"
  confidence: high
---
**Q.** The bands of a west cardinal mark are:

- A) yellow-black-yellow
- B) black-yellow-black
- C) black over yellow
- D) yellow over black

**Answer:** A

**Solution:**
1. West has points together on the topmark, towards the middle black band.
2. The body is yellow, black, yellow.
3. East is the reverse: black, yellow, black.

**Shortcut:** West has the black in the middle with cones pointing at it. Time saved: 10s

**Mistake:** Reversing east and west.
