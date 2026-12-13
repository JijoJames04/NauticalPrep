# Numerical checks for the Great Eastern pre-assessment sample (2026-11-21)
from fractions import Fraction as F
assert F(3,4)+F(5,6)-F(2,3) == F(11,12)
assert 44//11*4 == 16 and 44//11*7 == 28 and 16/28 == 4/7
assert 36/3 == 12 and 24/4 == 6 and (12-6)/2 == 3
assert 7**2 - 2*7 + 1 == 36
assert round((1 - 20/25)*100) == 20          # loss percent
assert 180-(45+65) == 70 and 180-(40+60) == 80
assert sum(1 for n in range(1,101) if n%3==0 or n%5==0) == 47
a, b = 7, 3; assert a+b == 10 and a*b == 21 and a*a+b*b == 58
assert 10/2 == 5 and 60/4 == 15 and 5+12-1 == 16 and 180-30 == 150
assert 3e8/1.5 == 2e8
print("all checks pass")
