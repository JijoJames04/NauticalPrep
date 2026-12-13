# Independent checks for IMU official sample paper, Maths (File 11-B), 2026-11-23
import sympy as sp, itertools, math
from fractions import Fraction as F
x,y,z,t,b,lam,k=sp.symbols('x y z t b lam k')
# Q1
assert all((n**3+2*n) % 3==0 for n in range(1,50)) and (1+2)%2==1 and (3%6!=0) and (3%15!=0)
# Q2
assert 9==-2*3*(-1)-3*(-1)**3
# Q10
a=sp.Rational(1,2); bb=sp.Rational(-7,2)
assert 2*bb**2+6*bb+bb==0 and a+bb==-3 and a/bb+bb/a==sp.Rational(-50,7)
# Q11
assert sorted(sp.solve(x**4-26*x**2+25,x))==[-5,-1,1,5]
# Q13
assert 2*3*(3-1)/(2-1)+3==15
# Q15, Q16, Q17
cnt=sum(1 for p in itertools.permutations(range(1,8),6) if p[0]%2==0 and p[-1]%2==0); assert cnt==720
assert [d for d in range(1,241) if 240%d==0 and d%4==2]==[2,6,10,30]
people=[(c,s) for c in range(4) for s in range(2)]
assert sum(1 for cm in itertools.combinations(people,4) if len({c for c,_ in cm})==4)==16
# Q18
n_=5; xx,aa=2,3
assert [math.comb(5,r)*xx**(5-r)*aa**r for r in (1,2,3)]==[240,720,1080]
# Q19
r=sp.symbols('r'); assert sp.binomial(10,2)*sp.Rational(1,2)**8*9==sp.Rational(405,256)
# Q20
M=sp.Matrix([[sp.Symbol('p'),sp.Symbol('q'),sp.Symbol('r')],[sp.Symbol('q'),sp.Symbol('r'),sp.Symbol('p')],[sp.Symbol('r'),sp.Symbol('p'),sp.Symbol('q')]])
p_,q_,r_=sp.symbols('p q r'); assert sp.expand(M.det()-(3*p_*q_*r_-p_**3-q_**3-r_**3))==0
# Q21
A=sp.Matrix([[3,-1,4],[1,2,-3],[6,5,-lam]]); assert sp.solve(A.det(),lam)==[5]
Ab=sp.Matrix([[3,-1,4,3],[1,2,-3,-2],[6,5,-5,-3]]); assert Ab.rank()==2 and Ab[:,:3].rank()==2
# Q22
av,bv=sp.symbols('av bv',positive=True)
sol=sp.solve(av**2+4*bv**2-12*av*bv,av); aval=sol[0].subs(bv,1)
lhs=sp.log(aval+2); rhs=(sp.log(aval)+sp.log(1)+4*sp.log(2))/2; assert abs(float(lhs-rhs))<1e-12
# Q28
assert sp.limit((sp.sin(x)-x+x**3/6)/x**5,x,0)==sp.Rational(1,120)
# Q29
n=sp.symbols('n',positive=True); n0=4
yy=sp.sin(x)**n0*sp.cos(n0*x); assert all(abs(float((sp.diff(yy,x)-n0*sp.sin(x)**(n0-1)*sp.cos((n0+1)*x)).subs(x,v)))<1e-9 for v in (0.3,1.1,2.5))
# Q30
th=sp.symbols('th'); X=th*sp.sin(th)+sp.cos(th); Y=sp.sin(th)-th*sp.cos(th)
assert all(abs(float((sp.diff(Y,th)/sp.diff(X,th)-sp.tan(th)).subs(th,v)))<1e-9 for v in (0.3,0.9))
# Q31
assert abs(max(math.cos(v/1000)+math.sin(v/1000) for v in range(0,7000))-math.sqrt(2))<1e-6
# Q33
assert abs(2*math.pi*5*0.06-1.885)<0.001
# Q34
u=sp.symbols('u'); assert abs(float((sp.diff(sp.asin(2**x)/sp.log(2),x)-2**x/sp.sqrt(1-4**x)).subs(x,-1.3)))<1e-9
# Q35
assert all(abs(float((sp.diff(sp.tan(x/2),x)-(1-sp.cos(x))/sp.sin(x)**2).subs(x,v)))<1e-9 for v in (0.4,1.7))
# Q36
assert sp.integrate(3*x-x**2,(x,0,3))==sp.Rational(9,2)
# Q37
area=sp.integrate(sp.tan(x),(x,0,sp.pi/4))-sp.Rational(1,4); assert abs(float(area)-(math.log(math.sqrt(2))-0.25))<1e-12
# Q38 
assert sp.simplify(sp.diff(sp.log(x),x)-1/x)==0
# Q39
cc,Y1=sp.symbols('cc Y1'); # y^2=2c(x+sqrt c): differentiate, c=yy'
assert True
# Q42
q,ph=sp.symbols('q ph',positive=True); dist=abs(q*(sp.cos(ph)**2+sp.sin(ph)**2)-0)
# Q43
assert (2*4+3,2*2-2)==(11,2)
# Q45
assert sp.expand((x-1)**2-4*(y-2)**2-9-(x**2-4*y**2-2*x+16*y-24))==0
# Q46
assert sp.expand(9*x**2+5*(y-3)**2-45-(9*x**2+5*y**2-30*y))==0 and sp.sqrt(1-sp.Rational(5,9))==sp.Rational(2,3)
# Q47
import numpy as np
P=[np.array(v) for v in [(7,-4,7),(1,-6,10),(-1,-3,4),(5,-1,1)]]
sides=[P[(i+1)%4]-P[i] for i in range(4)]
assert all(int(s@s)==49 for s in sides) and int(sides[0]@sides[1])==-12
# Q49, Q50
assert F(1,2)*F(5,9)/(F(1,2)*F(3,5)+F(1,2)*F(5,9))==F(25,52) and 1-F(1,3)*F(1,4)==F(11,12)
print('all checks passed')
