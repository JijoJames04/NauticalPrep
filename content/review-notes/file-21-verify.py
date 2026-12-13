import math
from fractions import Fraction as F
sh=lambda s,d:''.join(chr((ord(c)-65+d)%26+65) for c in s)
assert sh("CRICKET",-1)=="BQHBJDS" and sh("HOCKEY",-1)=="GNBJDX"
assert sh("PARROT",1)=="QBSSPU" and sh("CATERPILLAR",1)=="DBUFSQJMMBS"
assert [n*n+1 for n in range(2,8)]==[5,10,17,26,37,50]
assert 15+11-1==25
assert abs(22*0.9144-20.1168)<1e-9
assert math.isclose(11.2*math.sqrt(10/0.1),112)
assert math.isclose(math.sqrt(2)*7.9,11.2,rel_tol=0.01)
assert math.isclose(1**2+(2**0.5)**2,3)
assert F(1,2)*F(1,2)==F(1,4)
assert 128/8==16 and 256/4==64
import sympy as sp
t,u=sp.symbols('t u'); s=3*t**2+u*t
assert sp.diff(s,t).subs(t,5)==30+u and sp.diff(s,t,2)==6
# tautology check
import itertools
assert all(p or (not p) for p in (True,False)) and not all(p and (not p) for p in (True,False))
print("file 21 checks ok")
