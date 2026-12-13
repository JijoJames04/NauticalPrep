import math
assert abs(1/(4*math.pi*8.85e-12)-9e9)/9e9<0.01
k=10/0.05; assert k==200
assert math.isclose(0.1*9.8/0.10,9.8)
I=10*0.5**2; w=2*math.pi*300/60
assert math.isclose(0.5*I*w**2,1233.7,rel_tol=1e-3); assert 0.5*2.5*100*10==1250   # pi^2 = 10
assert math.isclose(0.5*I*(2*math.pi*30/60)**2,12.34,rel_tol=1e-3)               # source stem (30 rpm)
assert math.hypot(3,4)==5
assert math.isclose(math.sqrt(3/0.03),10)
assert 8*(2*math.pi/2)==8*math.pi
assert math.isclose(3.3*1.6e-19/6.6e-34,8e14)
assert math.isclose((1/math.sqrt(8))/(1/math.sqrt(1)),1/math.sqrt(8))
assert 2/0.25==8 and 12/3==4
assert math.isclose(2.5e-3/25e-6,100)
# Wheatstone: needs P/Q = R/S = 1
par=lambda a,b:a*b/(a+b)
assert par(10,10)/5==1 and 10/(5+5)==1 and 20/5!=1 and 10/par(5,5)!=1
assert (20/par(5,5))!=1
print("file 18 checks ok")
