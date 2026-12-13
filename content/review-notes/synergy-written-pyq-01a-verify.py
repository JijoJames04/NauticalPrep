# Numerical checks for Synergy written PYQ part A (2026-11-21)
assert 0.5 * 2 * 3**2 / 0.5 == 18          # Q3 KE factor
assert 9/5*0 + 32 == 32                     # Q24 freezing point in F
assert 120/3 == 40                          # Q26 average speed
assert 12 - 6 == 6                          # Q42 neutrons
assert round(9.8/6, 1) == 1.6               # Q15 moon g
import math; assert math.ceil(180*99/200) == 90  # scaled duration of the 99-question set
print("all checks pass")
# Part B checks
assert 180/3 == 60 and 25*4 == 100 and 100//5 == 20 and 12+15 == 27 and 64-37 == 27 and 7*9 == 63 and 90//3 == 30
assert 29+8 == 37 and 40-15 == 25 and 7*10+4 == 74 and 123+456 == 579 and 500-200 == 300 and 1.5*60 == 90
assert 0.10*200 == 20 and 0.75*100 == 75 and 6**2 == 36 and 2*(5+3) == 16
from fractions import Fraction; assert Fraction(3, 5+3) == Fraction(3, 8)
assert sorted("LATOT") == sorted("TOTAL")
# coding: concatenation, block reversal, +1 shift
pos = lambda w: "".join(str(ord(ch)-64) for ch in w)
assert pos("CAT") == "3120" and pos("BAT") == "2120" and pos("RAT") == "18120" and pos("DOG") == "4157" and pos("GOD") == "7154"
assert "".join(chr(ord(ch)+1) for ch in "TABLE") == "UBCMF" and "".join(chr(ord(ch)+1) for ch in "CHAIR") == "DIBJS"
# direction: N4, E3, S4 -> (3,0); N10, E5, S10 -> (5,0)
assert (0+3, 4-4) == (3, 0) and (5, 10-10) == (5, 0)
print("part B checks pass")
