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
            with urllib.request.urlopen(req, timeout=900) as r:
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
            time.sleep(30 + attempt * 20)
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

# 2) everything beside the road, chunk by chunk along the loop
for k, ch in enumerate(R['chunks']):
    line = ','.join(f'{a},{b}' for a, b in ch)
    run(f'''[out:json][timeout:900][maxsize:1073741824];
(way["building"](around:320,{line});
 relation["building"](around:320,{line});
 way["building:part"](around:320,{line});
 way["natural"="water"](around:700,{line});
 relation["natural"="water"](around:700,{line});
 way["waterway"~"^(river|canal|riverbank|dock)$"](around:700,{line});
 way["railway"~"^(rail|subway|light_rail|monorail)$"](around:500,{line});
 way["leisure"~"^(park|garden|pitch|golf_course)$"](around:500,{line});
 way["landuse"~"^(grass|forest|recreation_ground|cemetery)$"](around:500,{line});
 way["natural"~"^(wood|scrub)$"](around:500,{line});
 nwr["man_made"~"^(tower|lighthouse|chimney)$"](around:800,{line});
 way["highway"~"^(primary|secondary|tertiary|trunk|unclassified|residential)$"](around:250,{line});
);
out tags geom;''', f'area_{k:02d}')
print('done')
