import math
# Q3 Torricelli
v=math.sqrt(2*10*5); assert v==10; assert abs(1e-4*v-1e-3)<1e-12
# Q6 collinear (3,6),(-5,7),(43,1)
assert (7-6)*(43-3)==(1-6)*(-5-3)
print("file 16 checks ok")
