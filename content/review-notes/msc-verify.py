from sympy import *
import math
t,x,u,r=symbols('t x u r',real=True)
res=[]
def ok(n,c,note=''): res.append((n,bool(c),note))
# Q16 elasticity
ok('Q16 3600 N', abs(6e9*0.003*2e-4-3600)<1e-6)
ok('Q16 trap 10^-2 gives 360000', abs(6e9*0.003*2e-2-360000)<1e-3)
# Q17
ok('Q17 19/42', Rational(1,2)*Rational(2,6)+Rational(1,2)*Rational(4,7)==Rational(19,42))
# Q18 collinear
k=symbols('k'); A=Matrix([5,2,4]);B=Matrix([6,-1,2]);C=Matrix([8,-7,k])
cr=(B-A).cross(C-A); ok('Q18 k=-2', solve(list(cr),k)=={k:-2} or solve(list(cr),k)==[-2], str(solve(list(cr),k)))
ok('Q18 none of 8,4,6,-7 works', all(simplify(cr.subs(k,v)).norm()!=0 for v in (8,4,6,-7)))
# Q19
ok('Q19 0.44', abs((0.2+0.3-0.2*0.3)-0.44)<1e-12)
# Q21 trivial; Q22
I=integrate(integrate(r*sin(u),(r,0,cos(u))),(u,0,pi)); ok('Q22 1/3', simplify(I-Rational(1,3))==0, str(I))
# Q23
xt=2*log(cot(t)); yt=tan(t)+cot(t); dydx=simplify(diff(yt,t)/diff(xt,t))
ok('Q23 cot 2t', simplify(dydx-cot(2*t))==0 , str(dydx))
ok('Q23 numeric', abs(float(dydx.subs(t,0.7))-1/math.tan(1.4))<1e-9)
# Q24
d=diff(sqrt(2-3*x**2),x); ok('Q24 -3x/sqrt', simplify(d+3*x/sqrt(2-3*x**2))==0)
# Q26
ok('Q26 x<3/4', solve(3-4*x>0,x)==(x<Rational(3,4)))
# Q27
ok('Q27', abs(float(diff(log(( x**2+1)**2,10),x).subs(x,1.3))-4*1.3*math.log10(math.e)/(1.69+1))<1e-9)
# Q25, Q36
n1=math.sin(math.radians(40))/math.sin(math.radians(27)); ok('Q25 n=1.416 nearest option 1.5',min([0.6,0.8,1.2,1.5],key=lambda v:abs(v-n1))==1.5,str(n1))
r36=math.degrees(math.asin(0.5/1.5)); ok('Q36 r=19.47 nearest option 18',min([56,46,38,18],key=lambda v:abs(v-r36))==18,str(r36))
# Q28 closed pipe
ok('Q28 200 Hz', 400/2==200)
# Q29
ok('Q29 12.1', abs(10*1.1**2-12.1)<1e-12)
# Q34
ok('Q34 1/6', Rational(1)-Rational(20,24)==Rational(1,6))
# Q35 pendulum
g,a_=9.8,3.0; ok('Q35 T decreases', (g**2+a_**2)**0.5>g)
# Q40
ok('Q40 0.43', abs(220/512-0.4297)<1e-3)
ok('Q40 reflected 292/512=0.57', abs(292/512-0.5703)<1e-3)
# Q41 Columbus etc handled in web checks
for a,c,n in res: print('OK  ' if c else 'FAIL',a,n)
print('FAILURES:',[a for a,c,n in res if not c])
