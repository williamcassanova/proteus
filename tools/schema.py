"""Shared scene validation for Studio and AI."""
import math
TYPES={'gltf','mesh','box','sphere','cylinder','cone','plane','light','character','rigCharacter','brain','group','pointLight','spotLight','ambientLight'}
def number(x):
    return type(x) in (int,float) and math.isfinite(x)
def vector(x):
    return isinstance(x,list) and len(x)==3 and all(map(number,x))
def validate(d):
    if not number(d.get('duration')) or not 0<d['duration']<=3600: raise ValueError('Invalid duration')
    for k in ('width','height'):
        if k in d and (type(d[k]) is not int or not 1<=d[k]<=8192): raise ValueError(k)
    objects=d['objects']
    ids={o['id']:o for o in objects}
    if len(ids)!=len(objects) or '$camera' in ids: raise ValueError('Duplicate or reserved ID')
    for o in objects:
        if not isinstance(o['id'],str) or not o['id'] or o['type'] not in TYPES: raise ValueError('Invalid object')
        for k in ('position','rotation','scale'):
            if k in o and not vector(o[k]): raise ValueError(k)
        if o['type']=='mesh':
            m=o.get('mesh',{});vs=m.get('vertices',[]);fs=m.get('faces',[])
            if not 3<=len(vs)<=100000 or not all(map(vector,vs)) or not fs: raise ValueError('Invalid mesh')
            if any(len(f)<3 or any(type(i) is not int or not 0<=i<len(vs) for i in f) for f in fs): raise ValueError('Invalid mesh face')
        seen={o['id']}; parent=o.get('parent')
        while parent is not None:
            if parent in seen or parent not in ids: raise ValueError('Invalid hierarchy')
            seen.add(parent);parent=ids[parent].get('parent')
        if 'activeRange' in o:
            r=o['activeRange']
            if len(r)!=2 or not all(map(number,r)) or r[0]>r[1]: raise ValueError('Invalid active range')
    for tr in d.get('tracks',[]):
        if tr['id'] not in ids and tr['id']!='$camera': raise ValueError('Unknown track object')
        if tr['property'] not in ('position','rotation','scale','target'): raise ValueError('Invalid property')
        keys=tr['keys'];ts=[k['t'] for k in keys]
        if not ts or not all(map(number,ts)) or ts!=sorted(set(ts)) or min(ts)<0 or max(ts)>d['duration']: raise ValueError('Invalid keyframe times')
        if not all(vector(k['v']) for k in keys): raise ValueError('Invalid keyframe vector')
