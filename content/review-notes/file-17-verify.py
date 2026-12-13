from fractions import Fraction as F
import math
c=(148+60)/13; assert c==16
assert 30/(75-60)==2
assert F(18+24,60+24)==F(1,2)
x=8; assert x*x*(x/2)==256
N=360; assert N+N/3+2*N+40==1240
assert F(20-16,20)==F(1,5)
a=8; assert sum(a+6*k for k in range(5))==100
assert F(25,75)*100==F(100,3)
assert F(28,5)-F(13,5)==3 and (F(28,5)-F(13,5))/2==F(3,2)
M=3000; assert abs(1.1*M+1.15*(5000-M)-5600)<1e-9
assert (0-0)**2+(-12+12+5-5+15-12-0)**2==9 and (15-12)==3
assert [1+n*(n+1) for n in range(6)]==[1,3,7,13,21,31]; assert 1+6*7==43
assert 10*5/5+0==10 and 2*30+0.5*30==75
assert 12*30/60==6
assert 1530*22==33660
codes={'F':5,'O':1,'R':8,'M':2,'A':6,'E':7}
enc=lambda w:int(''.join(str(codes[ch]) for ch in w))
assert (enc('FORM'),enc('FARM'),enc('MARE'),enc('FROM'))==(5182,5682,2687,5812)
sh=lambda s,d:''.join(chr((ord(ch)-65+d)%26+65) for ch in s)
assert sh('VXUPLVH',-3)=='SURMISE' and sh('SHDVP',-3)=='PEASM'
alt=lambda s:''.join(chr((ord(ch)-65+(-1 if i%2==0 else 1))%26+65) for i,ch in enumerate(s))
assert alt('DDMUQZM')=='CELVPAL' and alt('RBDJK')=='QCCKJ'
print("file 17 checks ok")
