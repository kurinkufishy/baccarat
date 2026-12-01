# Keep only what stands near the Shutoko loop from an osmium geojsonseq export; write compact gzipped JSON lines.
import json, gzip, math, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
R = json.load(open(os.path.join(HERE, 'route_ll.json')))
C0 = 111320 * math.cos(math.radians(35.64))
def xz(lon, lat): return ((lon - 139.76) * C0, -(lat - 35.64) * 111320)
pts = [xz(lon, lat) for ch in R['chunks'] for lat, lon in ch]
G = 100; cells = {}
for (ax, az), (bx, bz) in zip(pts, pts[1:]):
    L = math.hypot(bx - ax, bz - az)
    for q in range(int(L // 20) + 1):
        t = min(1, q * 20 / max(L, 1e-6)); x, z = ax + (bx - ax) * t, az + (bz - az) * t
        cells.setdefault((int(x // G), int(z // G)), []).append((x, z))
def dist(x, z, lim):
    gx, gz = int(x // G), int(z // G); r = int(lim // G) + 1; best = 1e9
    for dx in range(-r, r + 1):
        for dz in range(-r, r + 1):
            for (px, pz) in cells.get((gx + dx, gz + dz), ()):
                d = math.hypot(px - x, pz - z)
                if d < best: best = d
    return best
KEEP = {'building': 360, 'building:part': 360, 'water': 900, 'waterway': 900, 'railway': 600, 'park': 600, 'tower': 1500, 'road': 300}
def kind(p):
    if 'building' in p: return 'building'
    if 'building:part' in p: return 'building:part'
    if p.get('natural') == 'water' or p.get('waterway') in ('riverbank', 'dock'): return 'water'
    if p.get('waterway'): return 'waterway'
    if p.get('railway'): return 'railway'
    if p.get('man_made') in ('tower', 'lighthouse', 'chimney'): return 'tower'
    if p.get('leisure') or p.get('landuse') or p.get('natural'): return 'park'
    if p.get('highway'): return 'road'
    return None
TAGS = ('building', 'building:part', 'height', 'building:levels', 'min_height', 'building:min_level', 'roof:shape', 'name', 'natural', 'waterway', 'railway', 'bridge', 'tunnel', 'layer', 'leisure', 'landuse', 'man_made', 'highway', 'lanes', 'service', 'usage', 'level')
src, dst = sys.argv[1], sys.argv[2]
n = k = 0
with open(src, encoding='utf-8') as f, gzip.open(dst, 'wt', encoding='utf-8') as o:
    for line in f:
        line = line.strip().lstrip('\x1e')
        if not line: continue
        n += 1
        ft = json.loads(line); p = ft.get('properties', {}); kd = kind(p)
        if not kd: continue
        g = ft['geometry']; t = g['type']; c = g['coordinates']
        if t == 'Point': rings = [[c]]
        elif t == 'LineString': rings = [c]
        elif t == 'Polygon': rings = c
        elif t == 'MultiPolygon': rings = [r for poly in c for r in poly]
        elif t == 'MultiLineString': rings = c
        else: continue
        xs = [xz(lon, lat) for r in rings for lon, lat in r]
        cx = sum(x for x, z in xs) / len(xs); cz = sum(z for x, z in xs) / len(xs)
        lim = KEEP[kd]
        if dist(cx, cz, lim) > lim and min(dist(x, z, lim) for x, z in xs[::max(1, len(xs) // 8)]) > lim: continue
        geo = [[[round(x, 1), round(z, 1)] for x, z in (xz(lon, lat) for lon, lat in r)] for r in (c if t == 'Polygon' else [r for poly in c for r in poly[:1]] if t == 'MultiPolygon' else rings)]
        o.write(json.dumps({'k': kd, 't': {a: p[a] for a in TAGS if a in p}, 'g': geo, 'gt': t}, ensure_ascii=False, separators=(',', ':')) + '\n'); k += 1
print('features', n, 'kept', k)
