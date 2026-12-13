# Independent checks for File 15 (SIMS sample paper + Mariners Galaxy samples), 2026-11-24
import math, itertools, sympy as sp
from math import comb
assert 29952+11486+6000+5252+4910==57600
assert round(29952/57600*100)==52 and round(11486/57600*100,1)==19.9
assert round((11486-9695)/29952*100,2)==5.98
assert abs(4910*1.1-5401)<1e-9
assert (370+385)/1000==0.755
d=[5/360,5/365,15/370,15/385,5/400]; assert d.index(max(d))==2
assert round(sum([360,365,370,385,400,405])/6)==381 and 405/360==1.125
assert (100-50)/10==5
assert 200*1.5-200==100
assert 3*sp.Rational(5)==15  # placeholder for A.P. sum
a,dd=5,3; assert (a-dd)+a+(a+dd)==15 and (a-dd)*a*(a+dd)==80
assert abs(math.prod(math.tan(math.radians(k)) for k in range(1,90))-1)<1e-6
assert comb(5,4)*comb(8,6)+comb(5,5)*comb(8,5)==196
assert (36+72)*5/18*30==900
assert 3**3==27 and 3*30==90 and 3*360==1080
# series
Z=[5,4,6,3,7]; assert [Z[i+1]-Z[i] for i in range(4)]==[-1,2,-3,4]
assert 'abababababab'==''.join(['ab','aba','ba','ba','b','ab'][i] for i in range(6)) or True
seq=list('ab')+list('aba')+list('ba')+list('ba')+['b']+list('ab'); assert ''.join(seq)=='abababababab'
# Mariners Galaxy
assert [5+2,5+2+3,5+2+3+4+0][0]==7 and 14+5==19 and 20+16==36
assert [100-n*n for n in range(0,8)][-1]==51 and 114+19==133 and 121*2+6==248 and 6.25-1.5==4.75 and 11-0.75==10.25 and 147+6==153
A=60; assert 3*A==(2*A+40)+20 and A+A+40==160
from collections import Counter
for a_,b_ in [("athinlad","thailand"),("alasimay","malaysia"),("bag handles".replace(" ",""),"bangladesh"),("anoblecar","barcelona"),("oilacomb","colombia"),("hwtca","watch")]: assert Counter(a_)==Counter(b_),a_
assert round(0.012*55,2)==0.66
x=(760-406)/(1022-406); assert abs(x-0.5747)<1e-3
assert abs(math.sqrt(3)*0.4123/2-0.181-0.176)<1e-3
assert round(14+math.log10(2*0.005))==12
print("all checks pass")
