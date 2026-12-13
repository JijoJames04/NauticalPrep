---
id: SYNNV-R01
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Navigation"
difficulty: medium
idealSeconds: 90
source: "Original practice question written for NauticalPrep to show sea-route maps (waypoints are illustrative, not a recommended routeing)."
collectedOn: "2026-11-26"
rights: owned
tags: [numerical]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent calculation)"
  reviewedOn: "2026-11-26"
  confidence: high
route:
  title: "Mumbai to Colombo, kept clear of the Malabar coast"
  mode: rhumb
  waypoints:
    - { name: "Mumbai", lat: 18.9333, lon: 72.8333, role: port }
    - { name: "WP1", lat: 12.0, lon: 73.5 }
    - { name: "WP2", lat: 7.5, lon: 76.0 }
    - { name: "Colombo", lat: 6.95, lon: 79.8333, role: port }
---
**Q.** A ship steams from Mumbai to Colombo along the route drawn on the chart, using rhumb-line legs through WP1 and WP2. The total distance is about:

- A) $840\,\mathrm{NM}$
- B) $960\,\mathrm{NM}$
- C) $1080\,\mathrm{NM}$
- D) $1200\,\mathrm{NM}$

**Answer:** B

**Solution:**
1. Split the passage into three rhumb-line legs: the route is Mumbai to WP1, WP1 to WP2 and WP2 to Colombo.
2. Work each leg by Mercator sailing: use $\tan C = d\text{long}/\text{DMP}$, then distance $= d\text{lat}\times\sec C$.
   $$\text{Mumbai}\to\text{WP1}:\ 418\,\mathrm{NM},\qquad \text{WP1}\to\text{WP2}:\ 308\,\mathrm{NM},\qquad \text{WP2}\to\text{Colombo}:\ 231\,\mathrm{NM}$$
3. Add the legs:
   $$418+308+231=957\,\mathrm{NM}\approx960\,\mathrm{NM}$$

**Shortcut:** On a mostly north-south leg the distance is close to $60\,\mathrm{NM}$ per degree of latitude, so the first leg is about $6.9\times60=416\,\mathrm{NM}$. Time saved: 40s

**Mistake:** Using the straight line from Mumbai to Colombo, which would cut across the southern tip of India.

---
id: SYNNV-R02
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Navigation"
difficulty: hard
idealSeconds: 120
source: "Original practice question written for NauticalPrep to show sea-route maps (same route as SYNNV-R01)."
collectedOn: "2026-11-26"
rights: owned
tags: [numerical]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent calculation)"
  reviewedOn: "2026-11-26"
  confidence: high
route:
  title: "Mumbai to Colombo, kept clear of the Malabar coast"
  mode: rhumb
  waypoints:
    - { name: "Mumbai", lat: 18.9333, lon: 72.8333, role: port }
    - { name: "WP1", lat: 12.0, lon: 73.5 }
    - { name: "WP2", lat: 7.5, lon: 76.0 }
    - { name: "Colombo", lat: 6.95, lon: 79.8333, role: port }
---
**Q.** On the route shown, WP2 is at $07^\circ30'\mathrm{N}\ 076^\circ00'\mathrm{E}$ and Colombo is at $06^\circ57'\mathrm{N}\ 079^\circ50'\mathrm{E}$. The rhumb-line course from WP2 to Colombo is about:

- A) $082^\circ$
- B) $278^\circ$
- C) $098^\circ$
- D) $262^\circ$

**Answer:** C

**Solution:**
1. Find the differences: Colombo lies to the south and to the east of WP2.
   $$d\text{lat}=33'\ \text{S},\qquad d\text{long}=230'\ \text{E}$$
2. Convert dlat to meridional parts: at a mean latitude near $7^\circ$, $\text{DMP}\approx d\text{lat}\times\sec(7.2^\circ)\approx33.3'$.
   $$\tan C=\frac{d\text{long}}{\text{DMP}}=\frac{230}{33.3}\approx6.9\ \Rightarrow\ C\approx\text{S}\,82^\circ\text{E}$$
3. Convert the quadrant to a true course: south-easterly courses are $180^\circ-82^\circ$.
   $$C=098^\circ$$

**Shortcut:** The ship goes far more east than south, so the course is just a little more than $090^\circ$: only $098^\circ$ is in that range with an easterly set. Time saved: 40s

**Mistake:** Giving $082^\circ$, which is the angle from south, not the true course.

---
id: SYNNV-R03
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Navigation"
difficulty: hard
idealSeconds: 90
source: "Original practice question written for NauticalPrep to show great-circle tracks on a map; distances computed in code on a sphere of 3440.065 NM radius."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (independent calculation)"
  reviewedOn: "2026-11-26"
  confidence: medium
route:
  title: "Cape Point to Fremantle along the great circle"
  mode: great-circle
  waypoints:
    - { name: "Cape Point", lat: 34.35, lon: 18.5, role: port }
    - { name: "Fremantle", lat: 32.05, lon: 115.7333, role: port }
---
**Q.** The curved track on the chart is the great circle from Cape Point to Fremantle. Compared with the rhumb line between the same two points, the great circle is:

- A) about $215\,\mathrm{NM}$ shorter, but it goes much further south and the course keeps changing
- B) about $215\,\mathrm{NM}$ longer, but the course never changes
- C) the same length, but it needs no course changes
- D) about $215\,\mathrm{NM}$ shorter and it keeps the same course throughout

**Answer:** A

**Solution:**
1. Compare the two tracks: the rhumb line crosses every meridian at the same angle, so it is a constant course but not the shortest path.
2. Work out the distances on the sphere, using a nautical mile as one minute of arc.
   $$\text{rhumb}\approx4886\,\mathrm{NM},\qquad \text{great circle}\approx4671\,\mathrm{NM}$$
3. The saving is $4886-4671\approx215\,\mathrm{NM}$. The great circle bends towards the pole (here to about $45^\circ\mathrm{S}$), so its course changes continuously and it meets high-latitude weather; ships often use composite sailing with a limiting latitude.

**Shortcut:** Great circle means shorter but changing course; rhumb means constant course but longer. Only A pairs the true properties. Time saved: 20s

**Mistake:** Thinking the straight line on a Mercator chart is the shortest track.

---
id: SYNNV-F01
section: "General Knowledge"
topic: "Maritime General Knowledge"
subtopic: "Buoyage"
difficulty: medium
idealSeconds: 30
source: "Original practice question written for NauticalPrep to show picture questions (IALA cardinal marks)."
collectedOn: "2026-11-26"
rights: owned
tags: [conceptual]
exam: synergy-dns
company: synergy
review:
  status: verified
  reviewer: "Claude (checked against the IALA cardinal mark rules)"
  reviewedOn: "2026-11-26"
  confidence: high
figure:
  src: /img/questions/cardinal-mark-a.svg
  alt: "A buoy with a body of two bands, black on top and yellow below, and a topmark of two black cones one above the other, both pointing upwards."
  caption: "Buoy seen in daylight"
  width: 200
  height: 260
solutionFigure:
  src: /img/solutions/cardinal-marks-all.svg
  alt: "The four cardinal marks side by side: north has black over yellow and two up cones; east has black, yellow, black and cones base to base; south has yellow over black and two down cones; west has yellow, black, yellow and cones point to point."
  caption: "The four cardinal marks: N, E, S, W"
  width: 640
  height: 262
---
**Q.** Identify the buoy shown in the picture.

- A) South cardinal mark
- B) East cardinal mark
- C) West cardinal mark
- D) North cardinal mark

**Answer:** D

**Solution:**
1. Read the topmark: two cones, one above the other, both pointing up. Cones pointing up mean north.
2. Read the colours: black on top and yellow below. North is black over yellow.
3. Both clues agree. A cardinal mark is named after the side on which the safe water lies, so pass to the north of this mark.

**Shortcut:** The cones point towards the black band. Both point up and the black is on top, so the mark is north. Time saved: 10s

**Mistake:** Mixing up east and west, whose topmarks are base to base (east) and point to point (west).
