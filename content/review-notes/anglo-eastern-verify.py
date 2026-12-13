# Checks for Anglo-Eastern Budding Mariners Set-01 (2026-11-22)
import math
from fractions import Fraction as F
# M1-M4 calculus
assert 1 - 8/2**3 == 0 and 2 + 4/4 == 3
x = F(75, 23); y = (5 - 3*x)/2
assert y == F(-55, 23) and x*x + 2*x - 3*y*y == 0 and 1 + 2 - 3 == 0   # M2 on curve, quadrant IV
f = lambda t: 2*t**3 - 9*t**2 + 12*t + 6
assert (f(0), f(1), f(2)) == (6, 11, 10)                                # M4
assert math.isclose(math.sin(math.asin(3*(1/3)/2)), 0.5)                # M5
assert math.isclose(300 - 300*math.tan(math.radians(30))/math.tan(math.radians(60)), 200)  # M6
assert (2*0 + 1*2 + (-1)*0) == 2                                         # M10
assert math.isclose(2 - 2*math.cos(math.pi/3), 1)                        # M12
assert 2 + 12 - 4 == 10 and 2**3 - 2 - 6 == 0                            # M13
assert 25*10*10 == 2500                                                  # M11 as printed
# physics
assert (4 - 2.4)/4*100 == 40 and math.isclose(11*math.sqrt(10/0.1), 110)
# chemistry
assert 2*1 + 2*6 + 6*(-2) + 2*(-1) == 0                                  # C1: x=+6
assert [(6-2)//2, (4-2)//2, (5-3)//2, (8-2)//2] == [2, 1, 1, 3]
assert 58 - 3 == 54 + 1
# aptitude
assert 9*4 == 12*3
assert math.isclose(7500*1.04**2, 8112) and math.isclose(0.15*1.5*640, 144)
assert math.isclose(2000*(1.1**4 - 1.2**2), 48.20) and math.isclose(20000*(1.1**4 - 1.2**2), 482)
assert math.isclose(2*(0.14*(13900-6400) + 0.11*6400), 3508)
r = F(1, 15); assert r*r*(3 + r)*13500 == 184
assert math.isclose(8000*1.1**2, 9680) and 698 + 3*39 == 815 and 698 + 4*39 == 854
print("all checks pass")
