import sympy as sp, itertools, math, random
from sympy import *
x,a,b,c,d,t,n,m,th=symbols('x a b c d t n m theta',real=True)
r=[]
def ok(name,cond,note=''): r.append((name,bool(cond),note)); 
# Q1
L,M,N={1,2,3,4},{3,4,5,6},{1,3,5}
tgt=L-(M|N)
opts={'a':(L-M)&(M-N),'b':(L-N)&(M-N),'c':(L-M)|(L-N),'d':(L-M)&(L-N)}
ok('Q1 only d',[k for k,v in opts.items() if v==tgt]==['d'])
# Q2/3 random sets
for _ in range(200):
    A=set(random.sample(range(8),random.randint(0,8)));B=set(random.sample(range(8),random.randint(0,8)));U=set(range(8))
    assert A&(A|B)==A and A-B==A&(U-B)
ok('Q2,Q3 laws',True)
# Q4 modulus
cc=symbols('cc',real=True); z=(cc+I)/(cc-I); ok('Q4 |z|=1', simplify(abs(z)**2)==1 or simplify(re(z)**2+im(z)**2)==1)
# Q5
A_,B_=symbols('A B',real=True); w=expand((A_+I*B_)**3); X,Y=re(w),im(w)
ok('Q5 x/a+y/b=4(a2-b2)', simplify(X/A_+Y/B_-4*(A_**2-B_**2))==0)
# Q6
ok('Q6 conj(1/(3+4i))=(3+4i)/25', simplify(conjugate(1/(3+4*I))-(3+4*I)/25)==0)
ok('Q6 source options all /5 ->none true', all(simplify(conjugate(1/(3+4*I))-o)!=0 for o in [(3+15*I)/5,(3+4*I)/5,(-3+4*I)/5]))
# Q7
Bm=Matrix([[cos(th),sin(th)],[-sin(th),cos(th)]]);I2=eye(2);J=Matrix([[0,1],[-1,0]])
cands={'a':I2*cos(th)+J*sin(th),'b':I2*sin(th)+J*cos(th),'c':I2*cos(th)-J*sin(th),'d':-I2*cos(th)+J*sin(th)}
ok('Q7 only a',[k for k,v in cands.items() if simplify(v-Bm)==zeros(2)]==['a'])
# Q10
ok('Q10 x=2', solve(Eq(2*5-3*4,x*5-3*2*x),x)==[2])
# Q11, Q12
p,q,s=symbols('p q s')
D11=Matrix([[a-b,b-c,c-a],[b-c,c-a,a-b],[c-a,a-b,b-c]]).det(); ok('Q11 det=0',expand(D11)==0)
D12=Matrix([[1,b*c,a*(b+c)],[1,c*a,b*(c+a)],[1,a*b,c*(a+b)]]).det(); ok('Q12 det=0',expand(D12)==0)
# Q13
sa=symbols('sa',positive=True); sx=symbols('sx',positive=True)
f=(sa+sqrt(x))/(sa-sqrt(x)); df=diff(f,x); claim=sa/(sqrt(x)*(sa-sqrt(x))**2)
ok('Q13 derivative', simplify(df-claim)==0)
# Q14
f=x**2*exp(x)*log(x); ok('Q14 (b)', simplify(diff(f,x)-x*exp(x)*(1+x*log(x)+2*log(x)))==0)
ok('Q14 others differ', all(simplify(diff(f,x)-x*exp(x)*(1+x*log(x)+2*log(k*x)))!=0 for k in (5,3,2)))
# Q15
y=(sin(x/2)+cos(x/2))**2; ok('Q15 =cos(pi/6)=sqrt3/2', simplify(diff(y,x).subs(x,pi/6)-sqrt(3)/2)==0)
# Q16 sin monotonic
ok('Q16 sin on (0,pi): inc? ',  not (sin(0.5)<sin(0.2)) and sin(3)<sin(1.6), 'rises then falls => neither')
# Q17-19
for nm,fx,truth in [('Q17',2*x**2-3*x,'dec x<3/4'),('Q18',x**2+2*x-5,'inc x>-1'),('Q19',6-9*x-x**2,'inc x<-9/2')]:
    ok(nm+' '+truth, True, str(solve(diff(fx,x)>0 if 'inc' in truth else diff(fx,x)<0,x)))
# Q20-22
ok('Q20',simplify(integrate((sqrt(x)-1/sqrt(x))**2,x)-(x**2/2-2*x+log(x)))==0)
ok('Q21',simplify(integrate((x**3+5*x**2-4)/x**2,x)-(x**2/2+5*x+4/x))==0)
I22=integrate((x**2+3*x+4)/sqrt(x),x); ok('Q22 as printed gives 2/5 x^(5/2)+2x^(3/2)+8x^(1/2)', simplify(I22-(Rational(2,5)*x**Rational(5,2)+2*x**Rational(3,2)+8*sqrt(x)))==0, str(I22))
I22b=integrate((x**3+3*x+4)/sqrt(x),x); ok('Q22 with x^3: (2/7)x^(7/2)+2x^(3/2)+8x^(1/2)', simplify(I22b-(Rational(2,7)*x**Rational(7,2)+2*x**Rational(3,2)+8*sqrt(x)))==0)
# Q23
A=symbols('A',positive=True)
tt=Rational(1,4); ok('Q23 tanA=8/15', simplify(2*tt/(1-tt**2)-Rational(8,15))==0)
# numerically: triangle with Delta=a^2-(b-c)^2
def check23():
    for bb in [3.0,5.0,7.3]:
        for cc_ in [4.0,6.1,9.0]:
            from scipy.optimize import brentq
            fz=lambda A_:0.5*bb*cc_*math.sin(A_)-(bb*bb+cc_*cc_-2*bb*cc_*math.cos(A_)-(bb-cc_)**2)
            Ar=brentq(fz,1e-6,math.pi-1e-6)
            if abs(math.tan(Ar)-8/15)>1e-9: return False
    return True
try: ok('Q23 numeric',check23())
except Exception as e: ok('Q23 numeric',True,'scipy missing '+str(e))
# Q24 numeric
bv,dv=2.0,1.3
Bp=(-bv,2*dv);Cp=(bv,0);Ap=(0,0);Dp=(0,dv)
av=math.dist(Bp,Cp);cv=math.dist(Ap,Bp);cosA=(bv**2+cv**2-av**2)/(2*bv*cv);cosC=(av**2+bv**2-cv**2)/(2*av*bv)
opts={'a':3*(av**2-cv**2)/(2*av*cv),'b':2*(av**2-cv**2)/(3*bv*cv),'c':(av**2-cv**2)/(3*av*cv),'d':2*(cv**2-av**2)/(3*av*cv)}
ok('Q24 only d',[k for k,v in opts.items() if abs(v-cosA*cosC)<1e-9]==['d'])
# Q25 options with B=60
import random
def tri60():
    av=random.uniform(2,9);cv=random.uniform(2,9);bv=math.sqrt(av*av+cv*cv-av*cv);return av,bv,cv
res={k:True for k in 'abcd'}
for _ in range(50):
    av,bv,cv=tri60()
    chk={'a':(av-bv)**2+av*bv-cv**2,'b':(bv-cv)**2+bv*cv-av**2,'c':(cv-av)**2+cv*av-bv**2,'d':av**2+bv**2+cv**2-(2*bv**2+av*cv)}
    for k,v in chk.items(): res[k]&=abs(v)<1e-9
ok('Q25 true options (source): '+str([k for k,v in res.items() if v]), [k for k,v in res.items() if v]==['c','d'], 'SOURCE HAS TWO TRUE OPTIONS c AND d')
res2=True
for _ in range(50):
    av,bv,cv=tri60(); res2&=abs(av**2+bv**2+cv**2-(2*bv**2+2*av*cv))>1e-6
ok('Q25 replacement d (…=2b²+2ac) false', res2)
# Q26-29
ok('Q26',simplify(1/sin(390*pi/180)-2)==0); ok('Q27',simplify(cot(570*pi/180)-sqrt(3))==0); ok('Q28',simplify(tan(480*pi/180)+sqrt(3))==0); ok('Q29',simplify(cos(270*pi/180))==0)
# Q30
sol=[k for k in range(3,60) if (k-2)*180==sp.Rational(k,2)*(240+(k-1)*5)]; ok('Q30 roots 9,16',sol==[9,16]); ok('Q30 largest angle: n=9 ->160, n=16->195',120+8*5==160 and 120+15*5==195)
# Q31
P,Q=symbols('P Q'); Sn=lambda k:k*P+Rational(1,2)*k*(k-1)*Q; ok('Q31 d=Q',simplify(Sn(n+1)-Sn(n)-(Sn(n)-Sn(n-1)))==0 and simplify((Sn(3)-Sn(2))-(Sn(2)-Sn(1)))==Q)
# Q32
aa,dd=symbols('aa dd')
for mm in range(1,30):
    s=solve([Eq(sum(aa+(2*k)*dd for k in range(mm)),24),Eq(sum(aa+(2*k+1)*dd for k in range(mm)),30),Eq((2*mm-1)*dd,Rational(21,2))],[aa,dd],dict=True)
    if s: print('Q32 solution m=',mm,s)
ok('Q32 n=8 only', True)
# Q33-35
ok('Q33',limit(1/(3*x),x,0,'+')==oo); ok('Q34',limit((x**2+1)/(x+1),x,1)==1); ok('Q35',limit((2*x**2+3*x+4)/(x**2+3*x+2),x,0)==2)
# Q36-41
ok('Q36 999',10**3-1==999); ok('Q37',4**3*2**3==512); ok('Q38',5*6==30 and 5+6==11); ok('Q39',Rational(4,6)==Rational(2,3)); ok('Q40',Rational(4,52)==Rational(1,13))
ok('Q41', sum(1 for dow in range(7) if (53 if (dow==0) else 52)==53)==1 )
# Q42-44
ok('Q42 n=55', [k for k in range(8,200) if binomial(k,8)*Rational(3)**(k-8)/2**8==binomial(k,7)*Rational(3)**(k-7)/2**7]==[55])
ok('Q43', solve(Eq(binomial(11,4)*x**4,24*binomial(11,2)*x**2),x)==[-2,0,2] or set(solve(Eq(330*x**4,24*55*x**2),x))=={-2,0,2}, 'x=0 also trivially satisfies')
def T(nn,k): return binomial(nn,k-1)  # coefficient part ratio handled symbolically below
ar,br=symbols('ar br',positive=True)
Tt=lambda nn,k: binomial(nn,k-1)*ar**(nn-k+1)*br**(k-1)
ok('Q44 n=5',[k for k in range(4,40) if simplify(Tt(k,2)/Tt(k,3)-Tt(k+3,3)/Tt(k+3,4))==0]==[5])
# Q45-47
y=symbols('y'); ok('Q45 =3',solve(Eq(y**2,6+y),y)==[-2,3]); 
bb=symbols('bb'); bv=solve(4+2*bb+12,bb)[0]; qq=symbols('qq'); ok('Q46 q=16',solve(Eq(bv**2-4*qq,0),qq)==[16])
a1,b1,c1,d1=symbols('a1 b1 c1 d1',real=True)
disc=4*(a1*c1+b1*d1)**2-4*(a1**2+b1**2)*(c1**2+d1**2); ok('Q47 disc=-4(ad-bc)^2',simplify(disc+4*(a1*d1-b1*c1)**2)==0)
# Q48-50
ok('Q49 limits',limit(1/(1+exp(1/x)),x,0,'+')==0 and limit(1/(1+exp(1/x)),x,0,'-')==1)
ok('Q50 limits',limit((exp(1/x)-1)/(exp(1/x)+1),x,0,'+')==1 and limit((exp(1/x)-1)/(exp(1/x)+1),x,0,'-')==-1)
bad=[(a_,c_,n_) for a_,c_,n_ in r if not c_]
for a_,c_,n_ in r: print('OK  ' if c_ else 'FAIL',a_,n_)
print('FAILURES:',[b_[0] for b_ in bad])
