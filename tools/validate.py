import json,sys
p=json.load(open(sys.argv[1]))
ids={o['id'] for o in p['objects']}
assert len(ids)==len(p['objects'])
assert p['duration']>0
for tr in p.get('tracks',[]):
 assert tr['id'] in ids|{'$camera'}
 assert tr['property'] in ('position','rotation','scale','target')
 ts=[k['t'] for k in tr['keys']]
 assert ts and ts==sorted(set(ts)) and min(ts)>=0 and max(ts)<=p['duration']
 assert all(len(k['v'])==3 for k in tr['keys'])
print('PASS scene schema')
