# Independent checks for File 14 (Synergy deck cadet model paper + IMU CET 2025 maths), 2026-11-24
import sympy as sp, math, itertools
from sympy import Rational as R, binomial, factorial
x,y,t=sp.symbols('x y t')
# Maritime numerics
assert (17-310)%360==67
assert abs(17+0.6-17.6)<1e-9
assert (270+30)%360==300
V=math.pi*2**2*7; assert abs(V*0.8-70.37)<0.01 and abs(math.pi*4*8*0.8-80.42)<0.01
assert 250*(1025-1015)/25==100
assert abs(970*(0.7870+0.0009*5)-767.755)<1e-6
assert abs(1000*9.81/1000-9.81)<1e-12
# Maths
assert sp.limit((x*sp.Abs(x))/x,x,0,'+')==0 and sp.limit((x*sp.Abs(x))/x,x,0,'-')==0
assert R(1,2)*0+ (R(3,10)/R(8,10))==R(3,8)
assert (3*sp.eye(3))**4==27*(3*sp.eye(3))
assert sp.simplify(sp.diff(sp.tan(x)-x,x)-sp.tan(x)**2)==0
assert sp.simplify((2-sp.sqrt(2))-((sp.sqrt(2)-1)+2*(R(3,2)-sp.sqrt(2))))==0
assert 2*4*6*3+16*-4==80
f=sp.log(sp.log(sp.log(x**2)))
assert sp.simplify(sp.diff(f,x)-2/(x*sp.log(x**2)*sp.log(sp.log(x**2))))==0
assert sp.diff((2*y).subs(y,(3-x**2)/2)+x**2,x)==0
assert 3*5**3==375 and 3*4*3*2==72
assert 4**2 + 0 == 16 and sp.simplify(sp.cos(sp.pi/3)**2+sp.cos(sp.pi/4)**2+R(1,4)-1)==0
assert 1-R(1,2)*R(2,3)*R(3,4)==R(3,4)
F=-sp.exp(x)*sp.cot(x/2)
assert all(abs(float((sp.diff(F,x)-sp.exp(x)*(1-sp.sin(x))/(1-sp.cos(x))).subs(x,v)))<1e-9 for v in (0.7,1.3,2.5))
assert sp.simplify(sp.integrate(sp.cos(x)-sp.sin(x),(x,0,sp.pi/4))-(sp.sqrt(2)-1))==0
assert factorial(8)-2*factorial(7)==30240
assert 10**2==100
sol=sp.sqrt(1-x**2)*sp.Function('y')(x)
Y=sp.Function('y'); ysol=(sp.asin(x)+sp.Symbol('C'))/sp.sqrt(1-x**2)
assert sp.simplify((1-x**2)*sp.diff(ysol,x)-x*ysol-1)==0
assert sp.integrate(sp.sqrt(16-x**2),(x,-4,4))==8*sp.pi
assert R(18,1140)==R(3,190)
K=sp.Symbol('K'); I=sp.integrate(sp.exp(t)/(1+t)**2,(t,0,1)) if False else None
import mpmath as mp
Kn=mp.quad(lambda s:mp.e**s/(1+s),[0,1]); In=mp.quad(lambda s:mp.e**s/(1+s)**2,[0,1]); assert abs(In-(Kn+1-mp.e/2))<1e-10
assert 4**9==262144
D2=sp.expand(2*y+(y-2)**2); assert sp.solve(sp.diff(D2,y),y)==[1] and D2.subs(y,1)==3
m=-3*x**2+6*x+12; assert sp.solve(sp.diff(m,x),x)==[1] and m.subs(x,1)==15
assert (x**2-4*x+5).subs(x,2)==1
print("all checks pass")
