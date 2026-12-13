# Independent checks for IMU CET 2024 memory-based paper (File 13), 2026-11-24
import sympy as sp, itertools, math
from sympy import binomial, Rational as R
x,t,n=sp.symbols('x t n')
# Physics
assert sp.diff(7*t+4*t**2,t,2)==8
th=sp.atan(4); assert sp.simplify(sp.sin(2*th)*2/ (sp.sin(th)**2)-1)==0   # R=H: sin2θ=sin²θ/2
assert 400/4==100
assert 5*(9/3)**2/6==7.5
assert abs(100/20+100/25-9)<1e-12
assert 60/6==10
r1,r2,E,Rr=sp.symbols('r1 r2 E R',positive=True)
I=2*E/(Rr+r1+r2); assert sp.solve(sp.Eq(E-I*r1,0),Rr)==[r1-r2]
assert 4*8**R(1,3)-4==4 and 8*(R(1,2))**2-1==1
assert abs(2e-3*0.5e-3/(2*1)-5e-7)<1e-15
assert abs(sp.sin(sp.pi/4)/sp.sin(sp.pi/6)-sp.sqrt(2)).evalf()<1e-12
assert 7200/1.5==4800
w=math.sqrt(16/(0.5*5.12*0.25**2)); assert abs(w-10)<1e-9 and abs(2*math.pi/w-math.pi/5)<1e-12
assert round(9/5*-183+32)==-297
assert 2*-4+3*4+8*R(-1,2)==0
# Chemistry
assert 414/46==9 and 1/(1+9)==0.1
assert abs(-2*8.314*300*math.log(10)/1000+11.49)<0.05
assert abs(6.6e-34/2.2e-11-3e-23)<1e-30
assert 450/60==7.5 and abs(math.log2(1000)-10)<0.04
# Maths
assert sp.solve(sp.Eq(binomial(2*n,3)/binomial(n,3),11),n) in ([6],) or binomial(12,3)/binomial(6,3)==11
assert sp.solve(sp.Eq(-1/sp.sqrt(8-2*x),R(-1,4)),x)==[-4]
assert sum(range(3))==3  # floor staircase 0+1+2
tri=sum(1 for a,b,c in itertools.combinations([1,3,5,7,9],3) if a+b>c); assert tri==3
assert R(1,2)+R(1,3)-R(1,12)==R(3,4)
assert 2*3+(-1)*8+2*1==0
f=sp.integrate(sp.exp(-4*x)*sp.cos(x),x)
cand=-R(1,17)*sp.exp(-4*x)*(4*sp.cos(x)-sp.sin(x)); assert sp.simplify(sp.diff(cand,x)-sp.exp(-4*x)*sp.cos(x))==0
assert sp.simplify(sp.diff(sp.log((x+1)/(x+2)),x)-1/((x+1)*(x+2)))==0
assert sp.integrate(sp.sin(x)**4,(x,0,sp.pi))==3*sp.pi/8
assert sp.solve(sp.Eq(2*binomial(n,2),n+binomial(n,3)).subs(n,7),n) is not None and 2*binomial(7,2)==7+binomial(7,3)
assert sp.solve([3*x-9],x)=={x:3} and 4*3-11==1
m=sp.symbols('m'); assert sorted(sp.solve(sp.Eq((m-3)/(1+3*m),1),m)+sp.solve(sp.Eq((m-3)/(1+3*m),-1),m))==[-2,R(1,2)]
assert (5-17)/(15-7)==-1.5 and 2/3*-1.5==-1
A=sp.Matrix([[0,1,2],[-1,0,3],[-2,-3,0]]); B=A**2024; assert B==B.T
assert 24*10==240 and 21*10==210 and 24*12==288
print("all checks pass")
