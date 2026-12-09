import json,subprocess,sys
def show(ref,p):
    return subprocess.run(["git","show",f"{ref}:{p}"],capture_output=True,text=True).stdout
def merge_lines(base,ours,theirs):
    # row-level merge for markdown table: key = first cell
    def rows(t): return t.split("\n")
    b,o,t=rows(base),rows(ours),rows(theirs)
    tset=set(t); bset=set(b)
    out=list(o)
    # rows changed in theirs: lines in t not in b; rows removed in theirs: lines in b not in t
    def key(l): return l.split("|")[1].strip() if l.startswith("|") else None
    removed={key(l):l for l in b if l not in tset and key(l)}
    added=[l for l in t if l not in bset]
    for a in added:
        k=key(a)
        if k and k in [key(x) for x in out]:
            i=[key(x) for x in out].index(k); out[i]=a
        elif k:
            # insert after previous line in theirs
            j=t.index(a); prev=t[j-1] if j>0 else None
            i=out.index(prev)+1 if prev in out else len(out); out.insert(i,a)
    return "\n".join(out)
def merge_json(base,ours,theirs):
    B,O,T=json.loads(base),json.loads(ours),json.loads(theirs)
    def m(b,o,t):
        if isinstance(o,dict) and isinstance(t,dict):
            r={}
            keys=list(o.keys())+[k for k in t if k not in o]
            for k in keys:
                bv=b.get(k) if isinstance(b,dict) else None
                if k in o and k in t: r[k]=m(bv,o[k],t[k])
                elif k in o:
                    if bv is not None and k not in t: continue  # removed in theirs
                    r[k]=o[k]
                else:
                    if bv is not None: continue  # removed in ours
                    r[k]=t[k]
            return r
        if isinstance(o,list) and isinstance(t,list):
            bl=b if isinstance(b,list) else []
            enc=lambda x: json.dumps(x,sort_keys=True)
            bs={enc(x) for x in bl}; ts={enc(x) for x in t}; os_={enc(x) for x in o}
            r=[x for x in o if not (enc(x) in bs and enc(x) not in ts)]
            r+=[x for x in t if enc(x) not in bs and enc(x) not in os_]
            return r
        if o==t: return o
        if o==b: return t
        return o
    return json.dumps(m(B,O,T),indent=2,ensure_ascii=False)+"\n"
for p in sys.argv[1:]:
    base,ours,theirs=show(":1",p),show(":2",p),show(":3",p)
    if p.endswith(".json"): open(p,"w").write(merge_json(base,ours,theirs))
    else: open(p,"w").write(merge_lines(base,ours,theirs))
    subprocess.run(["git","add",p])
