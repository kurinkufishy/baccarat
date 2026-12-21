import * as T from "./three.js";
import { team, clamp } from "./sim.js";
const V = T.Vector3,
  pi = Math.PI;
const rand = (scale = 1) => (Math.random() - 0.5) * 2 * scale;
function flare() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d"),
    gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, a] of [
    [0, 1],
    [0.09, 1],
    [0.22, 0.52],
    [0.45, 0.18],
    [1, 0],
  ])
    gradient.addColorStop(r, "rgba(255,255,255," + a + ")");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(canvas);
}
// One vertex-coloured hull per fighter, assembled from tapered sections.
function hull(red) {
  const points = [],
    colors = [];
  function triangle(a, b, c, color) {
    points.push(...a, ...b, ...c);
    const col = new T.Color(color);
    for (let i = 0; i < 3; i++) colors.push(...col.toArray());
  }
  function loft(color, sections) {
    let last;
    for (const [z, x, y, w, h] of sections) {
      const ring = [
        [-0.6, 1],
        [0.6, 1],
        [1, 0.25],
        [0.88, -0.65],
        [0.48, -1],
        [-0.48, -1],
        [-0.88, -0.65],
        [-1, 0.25],
      ].map(([u, v]) => [x + u * w, y + v * h, z]);
      for (let i = 0; i < 8; i++) {
        const j = (i + 1) % 8;
        if (last) {
          triangle(last[i], last[j], ring[j], color);
          triangle(last[i], ring[j], ring[i], color);
        }
        if (sections[0][0] === z || sections.at(-1)[0] === z) triangle([x, y, z], ring[i], ring[j], color);
      }
      last = ring;
    }
  }
  const white = red ? 0x8a97b2 : 0xe5f3ff,
    blue = red ? 0xe51735 : 0x1553d6,
    dark = 0x101927,
    metal = 0x495779;
  loft(white, [
    [-4.6, 0, 0, 0.05, 0.05],
    [-1, 0, 0, 0.89, 0.45],
    [1.5, 0, 0, 1.02, 0.45],
    [2.55, 0, 0, 0.46, 0.22],
  ]);
  loft(blue, [
    [-4.62, 0, 0, 0.06, 0.06],
    [-3.55, 0, 0, 0.31, 0.18],
  ]);
  loft(dark, [
    [-2.8, 0, 0.24, 0.13, 0.05],
    [-1.1, 0, 0.49, 0.52, 0.46],
    [-0.15, 0, 0.55, 0.51, 0.33],
    [0.46, 0, 0.38, 0.38, 0.14],
  ]);
  loft(0x2078ad, [
    [-2.45, 0, 0.38, 0.08, 0.02],
    [-1.1, 0, 0.86, 0.34, 0.12],
    [-0.35, 0, 0.77, 0.32, 0.12],
  ]);
  loft(blue, [
    [-0.45, 0, 0.59, 0.38, 0.25],
    [1, 0, 0.48, 0.47, 0.19],
    [2.51, 0, 0.25, 0.25, 0.07],
  ]);
  for (const s of [-1, 1]) {
    loft(white, [
      [-1.5, s * 0.85, 0, 0.22, 0.09],
      [1.35, s * 2.58, 0, 1.63, 0.14],
      [2.44, s * 4.16, 0.05, 0.36, 0.07],
    ]);
    loft(blue, [
      [-0.75, s * 1.71, 0.03, 0.14, 0.13],
      [1.62, s * 3.63, 0.05, 0.47, 0.135],
      [2.41, s * 4.19, 0.08, 0.34, 0.09],
    ]);
    loft(dark, [
      [1.32, s * 2.36, 0, 1.32, 0.146],
      [1.69, s * 2.77, 0, 1.09, 0.091],
    ]);
    loft(blue, [
      [0.96, s * 3.95, 0, 0.09, 0.05],
      [2.45, s * 4.49, 0.41, 0.055, 0.49],
    ]);
    loft(0xff8425, [
      [1.91, s * 4.3, 0.27, 0.09, 0.13],
      [2.16, s * 4.4, 0.36, 0.075, 0.17],
    ]);
    loft(metal, [
      [-2.45, s * 1.11, 0, 0.18, 0.11],
      [-0.35, s * 1.24, 0, 0.64, 0.47],
      [2.56, s * 1.24, 0, 0.61, 0.54],
    ]);
    loft(white, [
      [-2.16, s * 1.08, 0.12, 0.27, 0.12],
      [-0.31, s * 1.25, 0.2, 0.63, 0.43],
      [1.16, s * 1.25, 0.24, 0.67, 0.43],
      [1.64, s * 1.25, 0.24, 0.59, 0.33],
    ]);
    loft(blue, [
      [-1.82, s * 1.14, 0.24, 0.13, 0.07],
      [0.05, s * 1.27, 0.52, 0.32, 0.18],
      [1.38, s * 1.28, 0.59, 0.24, 0.1],
    ]);
    loft(blue, [
      [0.07, s * 1.66, 0.39, 0.12, 0.1],
      [1.94, s * 2.13, 1.23, 0.075, 0.82],
      [2.26, s * 2.12, 0.94, 0.052, 0.48],
    ]);
    loft(white, [
      [1.53, s * 2.06, 1.19, 0.094, 0.21],
      [1.89, s * 2.14, 1.49, 0.09, 0.22],
    ]);
    for (let i = 0; i < 5; i++) {
      const z = 1.6 + i * 0.23;
      loft(i % 2 ? metal : dark, [
        [z, s * 1.24, 0, 0.65, 0.59],
        [z + 0.18, s * 1.24, 0, 0.64, 0.58],
      ]);
    }
    loft(0xffffff, [
      [2.7, s * 1.24, 0, 0.48, 0.43],
      [2.76, s * 1.24, 0, 0.44, 0.41],
    ]);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}
export function createScene(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(64, 1, 0.3, 9000);
  const tex = new T.TextureLoader(),
    glow = flare();
  const texture = (file) => {
    const t = tex.load("orbit/" + file);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  };
  function mesh(parent, g, m, x = 0, y = 0, z = 0) {
    const obj = new T.Mesh(g, m);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  function light(parent, color, size, x, y, z) {
    const o = new T.Sprite(
      new T.SpriteMaterial({
        map: glow,
        color,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    o.position.set(x, y, z);
    o.scale.setScalar(size);
    parent.add(o);
    return o;
  }
  const backdrop = new T.Group();
  scene.add(backdrop);
  mesh(
    backdrop,
    new T.SphereGeometry(7000, 48, 32),
    new T.MeshBasicMaterial({ map: texture("sky.jpg"), side: T.BackSide }),
  );
  const stars = [];
  for (let i = 0; i < 9400; i++) stars.push(...new V().randomDirection().multiplyScalar(5800).toArray());
  const starGeo = new T.BufferGeometry();
  starGeo.setAttribute("position", new T.Float32BufferAttribute(stars, 3));
  backdrop.add(
    new T.Points(starGeo, new T.PointsMaterial({ color: 0xd8eeff, size: 1.45, sizeAttenuation: false })),
  );
  const earth = new T.Group();
  earth.position.set(540, -2870, -950);
  earth.rotation.z = 0.32;
  backdrop.add(earth);
  const sphere = new T.SphereGeometry(1, 144, 96);
  mesh(
    earth,
    sphere,
    new T.MeshPhongMaterial({ map: texture("earth.jpg"), color: 0x4775b9, shininess: 9 }),
  ).scale.setScalar(2736);
  mesh(
    earth,
    sphere,
    new T.MeshLambertMaterial({ map: texture("clouds.png"), transparent: true, opacity: 0.51 }),
  ).scale.setScalar(2740);
  mesh(
    earth,
    sphere,
    new T.ShaderMaterial({
      vertexShader:
        "varying float rim; void main(){vec4 p=modelViewMatrix*vec4(position,1.);rim=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));gl_Position=projectionMatrix*p;}",
      fragmentShader: "varying float rim; void main(){gl_FragColor=vec4(.12,.58,1.,pow(1.-rim,3.)*.98);}",
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  ).scale.setScalar(2749);
  const sun = new T.DirectionalLight(0xffefda, 3.3);
  sun.position.set(4, 5, -7);
  scene.add(sun, new T.HemisphereLight(0xd9edff, 0x4866bf, 1.65));
  light(backdrop, 0xffd7ab, 1350, 1760, 790, -3000);
  light(backdrop, 0xffffff, 530, 1760, 790, -3000).scale.x = 2400;
  const rockMat = new T.MeshStandardMaterial({ color: 0x525065, flatShading: true, roughness: 1 });
  const rocks = [];
  for (let n = 0; n < 4; n++) {
    const g = new T.IcosahedronGeometry(1, 3),
      a = g.attributes.position;
    for (let j = 0; j < a.count; j++) {
      const v = new V().fromBufferAttribute(a, j);
      v.multiplyScalar(
        1 + 0.13 * Math.sin(7 * v.x + v.y) * Math.cos(6 * v.z) + 0.06 * Math.sin(v.z * 22 + v.y * 14),
      );
      a.setXYZ(j, v.x, v.y, v.z);
    }
    rocks.push(g);
  }
  for (let i = 0; i < 126; i++) {
    const a = rand(pi),
      r = 310 + Math.random() * 540,
      h = rand(156) + Math.sin(a * 2) * 65;
    const o = mesh(scene, rocks[i % 4], rockMat, r * Math.sin(a), h, r * Math.cos(a));
    o.rotation.set(rand(3), rand(3), rand(3));
    o.scale.set(1, 0.8, 1.34).multiplyScalar(2 + Math.random() ** 4 * 42);
  }
  const hulls = [hull(false), hull(true)],
    ships = [];
  const jet = new T.ConeGeometry(0.38, 3, 12);
  jet.rotateX(pi / 2);
  for (let i = 0; i < 8; i++) {
    const o = mesh(
      scene,
      hulls[team(i)],
      new T.MeshPhongMaterial({ vertexColors: true, side: T.DoubleSide, shininess: 28 }),
    );
    const color = team(i) ? 0xff273d : 0x13cfff;
    for (const s of [-1, 1]) {
      light(o, color, 4, s * 1.24, 0, 2.92);
      light(o, 0xffffff, 1.4, s * 1.24, 0, 2.94);
      mesh(
        o,
        jet,
        new T.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.78,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
        s * 1.24,
        0,
        4.2,
      );
      light(o, color, 1.3, s * 4.45, 0.4, 2.45);
    }
    ships.push(o);
  }
  // Fading engine wakes in world space, updated without allocating new geometry.
  const wakes = ships.map((_, i) => {
    const geo = new T.BufferGeometry(),
      n = 24;
    const xyz = new T.BufferAttribute(new Float32Array(6 * n), 3);
    const rgb = new T.BufferAttribute(new Float32Array(6 * n), 3);
    for (let j = 0; j < n; j++) {
      const a = (1 - j / n) ** 2;
      for (let k = 0; k < 2; k++)
        rgb.setXYZ(j * 2 + k, ...(team(i) ? [a, 0.12 * a, 0.15 * a] : [0.03 * a, 0.6 * a, a]));
      if (j === 0)
        geo.setIndex(
          Array.from({ length: n - 1 }, (_, m) => [m * 2, m * 2 + 2, m * 2 + 1, m * 2 + 3]).flat(),
        );
    }
    geo.setAttribute("position", xyz);
    geo.setAttribute("color", rgb);
    const mat = new T.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: T.AdditiveBlending,
    });
    const o = new T.LineSegments(geo, mat);
    scene.add(o);
    o.frustumCulled = false;
    return { o, xyz, prev: new V(999, 999, 999), n };
  });
  const debris = new T.BufferGeometry(),
    coords = new Float32Array(480 * 3);
  for (let i = 0; i < coords.length; i++) coords[i] = rand(92);
  debris.setAttribute("position", new T.BufferAttribute(coords, 3));
  const dust = new T.Points(
    debris,
    new T.PointsMaterial({ color: 0x91caff, size: 0.12, transparent: true, opacity: 0.7 }),
  );
  dust.frustumCulled = false;
  scene.add(dust);
  let localTeam = 0;
  const beam = new T.BoxGeometry(1, 1, 1),
    effects = [];
  function burst(v, color, life, width, velocity) {
    const o = light(scene, color, width, ...v.toArray());
    effects.push({ o, life, max: life, velocity });
  }
  function event(e) {
    const [kind, i, a, b, c, d] = e;
    if (kind === "kill") {
      const pos = new V(b, c, d);
      burst(pos, 0xff8426, 1, 41);
      burst(pos, 0xffffba, 0.42, 28);
      for (let k = 0; k < 25; k++)
        burst(
          pos,
          0xffba5c,
          0.4 + Math.random() * 0.66,
          3 + rand(2),
          new V().randomDirection().multiplyScalar(14 + rand(10)),
        );
    } else {
      const dest = new V(a, b, c),
        origin = ships[i ^ localTeam].localToWorld(new V(rand() > 0 ? 2 : -2, 0, -1));
      const o = mesh(
        scene,
        beam,
        new T.MeshBasicMaterial({
          color: team(i) !== localTeam ? 0xff385b : 0x44faff,
          transparent: true,
          depthWrite: false,
        }),
      );
      o.position.lerpVectors(origin, dest, 0.5);
      o.lookAt(dest);
      o.scale.set(0.15, 0.15, origin.distanceTo(dest));
      effects.push({ o, life: 0.12, max: 0.12 });
      if (d >= 0) burst(dest, 0xffdc81, 0.2, 9);
    }
  }
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75, Math.sqrt(2400000 / (w * h))));
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  resize();
  function draw(g, id, dt) {
    const me = g.ships[id];
    localTeam = team(id);
    // Keep enemy models consistent with the red targeting reticle on either team.
    const model = (id) => ships[id ^ localTeam];
    cam.fov += ((me.boost ? 79 : 64) - cam.fov) * Math.min(1, dt * 5);
    cam.updateProjectionMatrix();
    cam.rotation.set(me.pitch, -me.yaw, me.bank * 0.085, "YXZ");
    cam.position
      .set(0, 5.55, Math.max(19, 16 / cam.aspect))
      .applyQuaternion(cam.quaternion)
      .add(me.p);
    backdrop.position.copy(cam.position);
    for (const s of g.ships) {
      const o = model(s.i);
      o.visible = s.wait <= 0;
      o.position.copy(s.p);
      o.rotation.set(s.pitch, -s.yaw, s.bank, "YXZ");
      o.material.emissive.setHex(s.shield > 0 ? 0x061728 : 0x000000);
      const wake = wakes[s.i ^ localTeam],
        { xyz, n, prev } = wake;
      const reset = prev.distanceTo(s.p) > 12 || !o.visible;
      wake.o.visible = o.visible;
      if (reset || prev.distanceTo(s.p) > 0.62) {
        if (!reset) xyz.array.copyWithin(6, 0, xyz.array.length - 6);
        for (let k = 0; k < 2; k++) {
          const point = o.localToWorld(new V(k ? 1.24 : -1.24, 0, 3));
          for (let j = 0; j < (reset ? n : 1); j++) xyz.setXYZ(j * 2 + k, point.x, point.y, point.z);
        }
        xyz.needsUpdate = true;
        prev.copy(s.p);
      }
      wake.o.material.opacity = s.boost ? 0.72 : 0.32;
      for (const part of o.children)
        if (part.geometry === jet) {
          part.scale.z = (s.boost ? 2.8 : 1) + rand(0.16);
          part.position.z = 2.7 + 1.5 * part.scale.z;
        }
    }
    for (let i = 0; i < coords.length; i++) {
      const offset = coords[i] - cam.position.getComponent(i % 3);
      if (Math.abs(offset) > 92) coords[i] -= Math.round(offset / 184) * 184;
    }
    debris.attributes.position.needsUpdate = true;
    for (let i = effects.length - 1; i >= 0; i--) {
      const fx = effects[i];
      fx.life -= dt;
      if (fx.life <= 0) {
        scene.remove(fx.o);
        fx.o.material.dispose();
        effects.splice(i, 1);
        continue;
      }
      if (fx.velocity) fx.o.position.addScaledVector(fx.velocity, dt);
      fx.o.material.opacity = clamp((fx.life / fx.max) * 1.6, 0, 1);
    }
    renderer.render(scene, cam);
  }
  return { draw, event, resize, cam };
}
