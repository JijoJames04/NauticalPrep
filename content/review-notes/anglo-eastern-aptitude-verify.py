from fractions import Fraction as F
sh=lambda w,k:''.join(chr(ord(c)+k) for c in w)
assert sh('NORTH',3)=='QRUWK' and sh('SOUTH',3)=='VRXWK'
assert [n*(n+1) for n in range(1,6)]==[2,6,12,20,30]
assert (90+180-90)%360==180            # east + 180 = west
assert F(1,6)+F(1,8)==F(7,24)
assert 15+225//3==90 and 2400/1.2==2000 and 12*15//10==18
assert (180-120)/(20-15)==12 and (12*15-120)==60
print('ok')
