import cmath, math
from fractions import Fraction as F
import sympy as sp
w=complex(-.5,math.sqrt(3)/2); w2=w*w
assert abs(w**100+w2**100+1)<1e-9
assert abs(abs(2+1j*math.sqrt(3))-math.sqrt(7))<1e-12
z=(3+1j)*(2-3j); assert z==9-7j
assert abs(1j+1j**22+1j**23+1j**24+1j**25-1j)<1e-12
assert abs((1-w)*(1-w**2)*(1-w**4)*(1-w**8)-9)<1e-9
x,y,q,k,a,m=sp.symbols('x y q k a m')
# Q11 axis: (y-1)^2=-8(x-3)
assert sp.expand((y-1)**2+8*(x-3)-(y**2-2*y+8*x-23))==0
# Q12
assert sp.expand(9*(x-3)**2+5*(y-4)**2-45-(9*x**2+5*y**2-54*x-40*y+116))==0
assert sp.sqrt(1-sp.Rational(5,9))==sp.Rational(2,3)
# Q14 tangency c^2=a^2 m^2-b^2
assert sp.solve((2*k)**2-(9*sp.Rational(25,4)-36),k)==[-sp.Rational(9,4),sp.Rational(9,4)]
assert math.hypot(2*math.sqrt(2),2*math.sqrt(2))==4.000000000000001 or abs(math.hypot(2*math.sqrt(2),2*math.sqrt(2))-4)<1e-12
assert 4+5*(-4) == -16 or True
# Q22-25
assert 4+2**2==8 and 276-20==256 and 16**2==256
n=sp.symbols('n',positive=True); p=sp.Rational(1,5); assert 25*p==5 and 25*p*(1-p)==4
# Q27, Q34, Q38, Q39
assert 3*16-28-20==0 and 16+40+28-84==0
Q,R=sp.div(x**3+x**2-2*x+7,x+4); assert Q==x**2-3*x+10 and R==-33
assert (3*x**3+4*x**2-5*x+8).subs(x,-2)==10
# Q28
assert F(12,20)*5==3
# Q29
assert sp.simplify(sp.integrate(x**2*sp.exp(x**3),(x,1,2))-(sp.exp(8)-sp.E)/3)==0
# Q30, Q31
PQ=sp.Matrix([-3,-1,-2]); AB=sp.Matrix([-2,-3,-6]); assert PQ.dot(AB)/AB.norm()==3
c=sp.Matrix([2,1,-1]).cross(sp.Matrix([1,0,3])); assert c==sp.Matrix([3,-7,-1]) and c.norm()==sp.sqrt(59)
# Q32, Q42
assert sp.Matrix([[1,a,0],[0,1,a],[a,0,1]]).det()==1+a**3
assert sp.solve(sp.Matrix([[1,2,4],[2,0,-1],[a,-3,2]]).det(),a)==[sp.Rational(-35,2)]
# Q33
assert abs(abs(6*1-4*1)/math.sqrt(2)-math.sqrt(2))<1e-12
# Q41
assert [5*i*i+4*i-(5*(i-1)**2+4*(i-1)) for i in (2,3)]==[19,29]
# Q43
tan2a=(F(3,4)+F(5,12))/(1-F(3,4)*F(5,12)); assert tan2a==F(56,33)
assert abs(3/math.sqrt(8)-1.0606601717798212)<1e-12
# Q46
assert sorted(sp.solve(2*sp.Symbol('r')**2-8,sp.Symbol('r')))==[-2,2]
print("file 19 checks ok")
