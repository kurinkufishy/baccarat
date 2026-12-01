# Fetch OpenStreetMap data around the Shutoko loop (C1 / Haneda / Wangan / Daiba) for the game.
# Runs in GitHub Actions; writes gzipped Overpass JSON into data/osm_shutoko/.
import json, gzip, os, sys, time, urllib.request, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'data', 'osm_shutoko')
os.makedirs(OUT, exist_ok=True)
R = json.load(open(os.path.join(HERE, 'route_ll.json')))
S, W, N, E = R['bbox']
EPS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter']


def run(q, name):
    path = os.path.join(OUT, name + '.json.gz')
    if os.path.exists(path):
        print('have', name); return
    for attempt in range(8):
        ep = EPS[attempt % len(EPS)]
        try:
            req = urllib.request.Request(ep, data=urllib.parse.urlencode({'data': q}).encode(), headers={'User-Agent': 'shutoko-game-data/1.0 (github.com/kurinkufishy/baccarat)'})
            with urllib.request.urlopen(req, timeout=330) as r:
                body = r.read()
            j = json.loads(body)
            if 'remark' in j and not j.get('elements'):
                raise RuntimeError(j['remark'])
            with gzip.open(path, 'wb') as f:
                f.write(body)
            print(name, ep, len(j.get('elements', [])), 'elements', len(body) // 1024, 'KB'); sys.stdout.flush()
            time.sleep(5)
            return
        except Exception as e:
            print('retry', name, ep, e); sys.stdout.flush()
            time.sleep(20 + attempt * 15)
    raise SystemExit('failed ' + name)


bb = f'{S},{W},{N},{E}'
# 1) the expressway network: every carriageway and ramp with full tags and node ids, junctions, toll gates
run(f'''[out:json][timeout:600];
(way["highway"~"^(motorway|motorway_link|trunk|trunk_link)$"]({bb});
 node["highway"~"^(motorway_junction|toll_gantry)$"]({bb});
 node["barrier"="toll_booth"]({bb});
 way["bridge"]["man_made"="bridge"]({bb});
);
out body geom;''', 'roads')

# 2) everything beside the road: 700 m tiles touching a 330 m corridor round the loop (bbox queries are quick)
import math, subprocess
C0 = 111320 * math.cos(math.radians(35.64))
pts = [((lon - 139.76) * C0, -(lat - 35.64) * 111320) for ch in R['chunks'] for lat, lon in ch]
T = 700; tiles = set()
for k in range(len(pts) - 1):
    (ax, az), (bx, bz) = pts[k], pts[k + 1]; L = math.hypot(bx - ax, bz - az)
    for q in range(int(L // 40) + 1):
        t = min(1, q * 40 / max(L, 1e-6)); x, z = ax + (bx - ax) * t, az + (bz - az) * t
        for dx in (-330, 0, 330):
            for dz in (-330, 0, 330): tiles.add((math.floor((x + dx) / T), math.floor((z + dz) / T)))
tiles = sorted(tiles); print('tiles', len(tiles)); sys.stdout.flush()
def commit():
    subprocess.run('git add data/osm_shutoko && git -c user.name=osm-data-bot -c user.email=actions@users.noreply.github.com commit -qm "[data] OSM shutoko" && git push -q', shell=True, cwd=os.path.join(HERE, '..', '..'))
for k, (ix, iz) in enumerate(tiles):
    x0, z0 = ix * T, iz * T
    s_, n_ = 35.64 - (z0 + T) / 111320, 35.64 - z0 / 111320
    w_, e_ = 139.76 + x0 / C0, 139.76 + (x0 + T) / C0
    b = f'{s_:.6f},{w_:.6f},{n_:.6f},{e_:.6f}'
    run(f'''[out:json][timeout:240];
(way["building"]({b}); relation["building"]({b}); way["building:part"]({b});
 way["natural"="water"]({b}); relation["natural"="water"]({b}); way["waterway"~"^(river|canal|riverbank|dock)$"]({b});
 way["railway"~"^(rail|subway|light_rail|monorail)$"]({b});
 way["leisure"~"^(park|garden|pitch|golf_course)$"]({b}); way["landuse"~"^(grass|forest|recreation_ground|cemetery)$"]({b}); way["natural"~"^(wood|scrub)$"]({b});
 nwr["man_made"~"^(tower|lighthouse|chimney)$"]({b});
 way["highway"~"^(primary|secondary|tertiary|trunk|unclassified|residential)$"]({b});
);
out tags geom;''', f'tile_{ix}_{iz}')
    if k % 6 == 5: commit()
commit()
print('done')
