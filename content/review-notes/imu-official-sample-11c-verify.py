# Independent numerical checks for IMU official sample paper, Physics and Chemistry (File 11-C), 2026-11-23
import math
assert round(5700*1000/(12*3600))==132
assert math.hypot(3,4)==5                                   # P3 (90 degrees)
assert 3*2+2*1+4*(-2)==0                                    # P4
assert 3*2**2-2**3==4 and 6-6*0==6                          # P6: x(2)=4, a(0)=6
assert abs((0.1*14)-1.4)<1e-12 and (-4-10)/2==-7            # P9
assert math.isclose(40/math.sin(math.radians(30)),80.0)
assert math.hypot(7,24)==25 and 25/5*2==10                  # P14
assert math.isclose((5/4)/(3/2),5/6)                        # P18
assert math.isclose(6.67e-11/100,6.67e-13)                  # P19
assert sorted(x for x in range(-20,21) if x*x-8*x+12==0)==[2,6]   # P22 (sum 8, product 12)
h=500; assert abs(math.sqrt(2*h/10)+h/330-11.5)<0.05       # P25
assert all(abs(math.sqrt(2*h2/10)+h2/330-11.5)>0.4 for h2 in (100,150,1000))
assert math.isclose(0.01/(1.4e5*3),2.38e-8,rel_tol=1e-2)    # P26
assert math.isclose(math.sqrt((1+4+9+16)/4),math.sqrt(7.5))  # P28
W=3*8.314*300*math.log(0.5); assert abs(W+5186)<2           # P29
e=5/(5.67e-8*5e-4*1000**4); assert abs(e-0.176)<0.001       # P30
assert math.isclose(1/(1/-12-1/-8*-1) if False else 1/(-1/12+1/8),24) # P31
assert abs(84*435.8/62-590.4)<0.1                           # P32
assert abs(10*math.sqrt(2)/math.sqrt(2)-10)<1e-9            # P33
import numpy as np
xs=np.linspace(0.01,50,200001); E=xs/(xs**2+(10*math.sqrt(2))**2)**1.5
assert abs(xs[E.argmax()]-10)<0.01
assert min(8*20,16*80)==160                                 # P37
assert 120/15==8 and 8**2*6==384                            # P39
assert 10*2**2==40                                          # P40
I=2*0.05*0.70e-4/(4*math.pi*1e-7); assert abs(I-5.57)<0.01  # P41
assert math.isclose(1e-7*6*5*5/0.1**4,0.15)                 # P43
assert math.isclose(2*2.5*0.2,1.0)                          # P44
assert math.isclose(abs(12*0.25-5),2) and math.isclose(2/10,0.2)
assert 8/(4/0.05)==0.1                                      # P46
assert math.isclose(100/20/math.sqrt(2),5/math.sqrt(2))     # P47
assert 1240/600<2.3                                         # P48
assert 2*math.pi*9==3*(6*math.pi)                           # P49
# Chemistry
assert math.isclose(1/(1+14/28),2/3)                        # C1
assert 300*4**2==4800                                       # C2
R=8.314; Ea=math.log(4)*R/(1/293-1/313); assert abs(Ea/1000-52.849)<0.01  # C5
assert abs(100/60-1.667)<0.001                              # C6
assert 3*1+(+3)+6*(-1)==0                                   # C13
assert 96/3==32                                             # C9
assert abs((0.35+0.42)-0.77)<1e-12                          # C8
print('all checks passed')
