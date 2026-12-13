# English items need no calculation; this script checks the jumbled-proverb digit strings.
def build(words,order): return ' '.join(words[i-1] for i in map(int,order))
assert build(["death","before","times","their","cowards","many","die"],"5763241")=="cowards die many times before their death"
assert build(["memory","liar","a","a","good","needs"],"326451")=="a liar needs a good memory"
assert build(["burnt","fire","a","child","dreads","the"],"314562")=="a burnt child dreads the fire"
assert build(["of","mind","face","is","index","the"],"345162")=="face is index of the mind"
print("file 22 checks ok")
