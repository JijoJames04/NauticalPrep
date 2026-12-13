# Independent checks for NauTutor Free Mock Test No. 1 (File 12), 2026-11-24
import sympy as sp, itertools, math
from fractions import Fraction as F
x,y=sp.symbols('x y')
assert abs(24800*1.15**2-32798)<1e-6
assert 360*6==2160 and [3,6,18,72,360]==[3,3*2,3*2*3,3*2*3*4,3*2*3*4*5]
assert sum(3*k for k in range(1,16))==360
assert 100-50==50 and 2*24==48 and 121%7==2 and 6*8/4==12
assert F(1,12)+F(1,15)+F(1,20)==F(1,5) and 1/(F(1,5)/2)==10 and 18*7/9==14
assert 1100/(60*5/18)==66
assert math.hypot(3*4,0.5*(4/2)*16)==20
assert 60*(10+2)==720
assert abs((78.4*25+96-69)/25-79.48)<1e-9
s=sp.solve([2*x-3*y-5,3*x-4*y-7],[x,y]); assert s=={x:1,y:-1}
assert F(154)*7/22==49
h=F(25,6); assert 9+16-6*h==0
assert math.comb(10,2)*9==405
k=sp.symbols('k'); assert sp.solve(3*(15-k)-2*k,k)==[9]
L={1,2,3,4};M={3,4,5,6};N={1,3,5}
assert L-(M|N)=={2} and ((L-M)&(L-N))=={2} and ((L-N)&(M-N))!={2} and ((L-M)|(L-N))!={2} and ((L-M)&(M-N))!={2}
assert sp.expand((y-1)**2+6*(x+2)-(y**2+6*x-2*y+13))==0
assert abs(abs(2-4*3+3)/math.sqrt(17)*2-14/math.sqrt(17))<1e-12
assert F(1,math.factorial(9))+F(1,math.factorial(10))==F(121,math.factorial(11))
assert 13*12==156
print('all checks passed')
