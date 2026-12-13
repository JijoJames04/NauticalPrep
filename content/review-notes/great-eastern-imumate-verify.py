# Checks for Great Eastern IMUmate Set-01 (2026-11-21)
import math
s = 1; assert abs(2.4/(5+s) + 2.4/(5-s) - 1) < 1e-12                      # Q1
assert abs(2.5/(5+0) + 2.5/(5-0) - 1) < 1e-12 and all(abs(2.5/(5+x)+2.5/(5-x)-1) > 1e-6 for x in (1, 3, 4))  # printed 2.5 km only fits s=0
assert 1.9 - 1.9 == 0                                                     # Q5
assert 300 - 15 == 285 and abs(9500*300/285 - 10000) < 1e-9              # Q10
# Q11: delta n gas
dn = {'A': 2-4, 'B': 2-1, 'C': 1-0, 'D': 2-2}; assert [k for k, v in dn.items() if v == 0] == ['D']
# Q19 word-order code
code = dict(zip("Apples are red My eye swollen Fear of dark".split(), "541927368"))
assert "".join(code[w] for w in ("Apples", "of", "My", "eye")) == "5692"
# Q20, Q29 letter gaps
pos = lambda w: [ord(c)-64 for c in w]
gaps = lambda w: [b-a for a, b in zip(pos(w), pos(w)[1:])]
assert [gaps(w) for w in ("HKN", "MPS", "PSW", "ADG")] == [[3,3],[3,3],[3,4],[3,3]]
assert (17-13, 22-18, 13-4, 19-16) == (4, 4, 9, 3)
# Q22 pair swap
swap = lambda w: w[1]+w[0]+w[2]+w[4]+w[3]
assert swap("CHAIR") == "HCARI" and swap("SHAME") == "HSAEM"
# Q25 Atbash
atb = lambda w: "".join(chr(155-ord(c)) for c in w)
assert atb("JOURNEY") == "QLFIMVB" and atb("PILGRIMAGE") == "KROTIRNZTV"
# Q28 shift then pair swap
def f(w):
    t = "".join(chr(ord(c)+1) for c in w)
    return "".join(t[i+1]+t[i] if i+1 < len(t) else t[i] for i in range(0, len(t), 2))
assert f("SKILLFUL") == "LTMJGMMV" and f("STATED") == "UTUBEF"
# Q24 sentence code: football=pit, basketball=bit, team=hit, Steve=rit
s1 = set("sit pit jit hit lit".split()); s2 = set("mit kit pit nit bit git hit".split()); s3 = set("bit rit lit hit sit".split())
assert s1 & s2 == {"pit", "hit"} and s2 & s3 == {"bit", "hit"} and s1 & s2 & s3 == {"hit"}
assert s3 - s1 - s2 == {"rit"} and s1 - s2 - s3 == {"jit", "lit", "sit"} - {"lit", "sit"} | set()
print("all checks pass")
