import math
from fractions import Fraction as F
assert 1-300/500==0.4
dn=lambda p,r:p-r
assert [dn(2,1),dn(2,4),dn(2,3),dn(2,2)]==[1,-2,-1,0]
assert F(3,9)*45==15
assert 3**2==9 and 15*3==45 and 2**-3==1/8
assert math.isclose(-math.log10(math.sqrt(1e-5*0.1)),3)
assert math.isclose(4e-4*1000/0.02,20)
assert 3.0/6.0==0.5
assert math.isclose(96500/96500*58.5/2,29.25)
s=(4e-9/4)**(1/3); assert math.isclose(s,1e-3,rel_tol=1e-9)
assert math.isclose((4e-9)**(1/3),1.587e-3,rel_tol=1e-3)
print("file 20 checks ok")
