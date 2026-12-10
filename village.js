// Next Level · Unit village: the world inside one island of the Level Map.
// A low-poly island with one cute house per lesson (x.1 … x.4) and a windmill for the Review, joined by a
// stone path. Grass, trees, flowers, a pond, sheep that wander and graze, birds circling overhead, clouds.
// Taught lessons have warm lit windows; the house a group teaches next has its pawn at the door and smoke.
// Look rules (DESIGN.md): soft clay materials, flat-shaded low poly, warm key light, motion that settles.
// Renders only while visible; ~30 fps when nobody is touching it.
import * as THREE from './vendor/three/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/three/addons/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/three/addons/RoomEnvironment.js';

const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const hsl = (h, s, l) => new THREE.Color().setHSL(((h % 360) + 360) % 360 / 360, s, l, THREE.SRGBColorSpace);
const easeOutBack = t => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const CAM_DIR = new THREE.Vector3(1, 0.86, 1).normalize();
const U = new THREE.Vector3(-1, 0, -1).normalize();   // up the screen
const V = new THREE.Vector3(1, 0, -1).normalize();    // across the screen
const at = (v, u) => new THREE.Vector3().addScaledVector(V, v).addScaledVector(U, u);
const R = 4.7;   // island radius
const shore = a => 1 + 0.07 * Math.sin(3 * a + 1.3) + 0.05 * Math.sin(5 * a + 0.4) + 0.03 * Math.sin(8 * a + 2);

// where things stand (screen-across, screen-up)
const SPOTS = [at(-1.75, -2.35), at(1.45, -1.65), at(-1.95, 0.35), at(1.55, 0.95), at(-0.15, 2.75)];
const POND = at(2.55, -0.45), MEADOW = at(1.05, 2.45);

function islandGeo(r1, r2, h, segs, y, jitter = 0) {
  const g = new THREE.CylinderGeometry(r1, r2, h, segs, jitter ? 3 : 1); g.translate(0, y, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); if (r < 0.01) continue;
    const f = shore(Math.atan2(z, x)) * (jitter ? 1 + (hash(i) - 0.5) * jitter : 1); p.setX(i, x * f); p.setZ(i, z * f); }
  const ng = g.toNonIndexed(); ng.computeVertexNormals(); return ng;
}

/**
 * mount(el, { unit:{n,t,hue}, lessons:[{c,t,done,review,cafe}], pawns:[{c,color}], dark, onPick(c), onReady() })
 * Returns { destroy(), update({dark}), leave(cb) }.
 */
export function mount(el, opts) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  el.appendChild(renderer.domElement); renderer.domElement.className = 'vg-canvas';
  const labels = document.createElement('div'); labels.className = 'vg-labels'; el.appendChild(labels);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const hemi = new THREE.HemisphereLight(0xfff4e8, 0xb8a58c, 0.6); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe2c2, 2.8);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.025;
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 50 });
  key.position.set(-6, 12, 5); scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(0xbfd4ff, 0.4); fill.position.set(8, 4, -6); scene.add(fill);

  const world = new THREE.Group(); scene.add(world);
  const mats = [];
  const mat = (color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0, envMapIntensity: 0.5, ...o }); mats.push(m); return m; };
  const mesh = (geo, m, cast = true, recv = false) => { const x = new THREE.Mesh(geo, m); x.castShadow = cast; x.receiveShadow = recv; return x; };

  const houses = [], sheep = [], birds = [], smokes = [], drifters = [], windows = [], pawns = [];
  let blades = null;

  function build() {
    const dark = opts.dark, uh = opts.unit.hue;
    // ---------- ground: grass cap, soil band, rocky underside ----------
    const grassC = dark ? hsl(130, 0.22, 0.26) : hsl(98, 0.42, 0.56);
    world.add(mesh(islandGeo(R, R * 0.98, 0.34, 22, -0.17), mat(grassC, { flatShading: true, roughness: 0.9 }), false, true));
    world.add(mesh(islandGeo(R * 0.97, R * 0.9, 0.5, 22, -0.59), mat(dark ? hsl(25, 0.25, 0.2) : hsl(28, 0.38, 0.42), { flatShading: true })));
    const rock = islandGeo(R * 0.9, 0.7, 3.2, 11, -2.44, 0.22);
    world.add(mesh(rock, mat(dark ? hsl(230, 0.08, 0.22) : hsl(30, 0.14, 0.5), { flatShading: true, roughness: 0.95 })));
    // a little hanging grass at the rim
    const lip = new THREE.ConeGeometry(0.16, 0.36, 4); lip.rotateX(Math.PI); const lipM = mat(grassC.clone().offsetHSL(0, 0, -0.06), { flatShading: true });
    for (let k = 0; k < 26; k++) { const a = k / 26 * Math.PI * 2 + hash(k) * 0.2, r = R * shore(a) * 0.97;
      const m = mesh(lip, lipM, false); m.position.set(Math.cos(a) * r, -0.42, Math.sin(a) * r); m.scale.setScalar(0.7 + hash(k + 3) * 0.6); world.add(m); }

    // ---------- path: stepping stones from house to house ----------
    const stoneG = new RoundedBoxGeometry(0.3, 0.06, 0.24, 2, 0.03), stoneM = mat(dark ? 0x6b6458 : 0xe9dcc2, { roughness: 0.9 });
    const door = k => SPOTS[k].clone().add(new THREE.Vector3(k === 4 ? 0.65 : 0.2, 0, k === 4 ? 0.65 : 0.88));
    for (let k = 0; k < 4; k++) { const a = door(k), b = door(k + 1), d = a.distanceTo(b), n = Math.floor(d / 0.42);
      const mid = a.clone().lerp(b, 0.5).addScaledVector(V, (k % 2 ? -1 : 1) * 0.45);
      for (let j = 1; j < n; j++) { const f = j / n, p = new THREE.Vector3().copy(a).multiplyScalar((1 - f) ** 2).addScaledVector(mid, 2 * f * (1 - f)).addScaledVector(b, f * f);
        const s = mesh(stoneG, stoneM, false, true); s.position.set(p.x, 0.02, p.z); s.rotation.y = hash(k * 31 + j) * 3; s.scale.setScalar(0.8 + hash(j + k) * 0.4); world.add(s); } }

    // ---------- pond ----------
    const pond = mesh(islandGeo(0.78, 0.78, 0.04, 14, 0.005), mat(dark ? 0x1f3a5c : 0x7cc4e8, { roughness: 0.15, metalness: 0.1, envMapIntensity: 1.2 }), false, true);
    pond.position.copy(POND); pond.scale.set(1.2, 1, 0.9); world.add(pond);
    const rimM = mat(dark ? 0x5c574e : 0xd9d0bf, { flatShading: true }); const peb = new THREE.DodecahedronGeometry(0.09, 0);
    for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, m = mesh(peb, rimM); m.position.set(POND.x + Math.cos(a) * 0.98, 0.03, POND.z + Math.sin(a) * 0.74); m.scale.setScalar(0.7 + hash(k + 40) * 0.7); world.add(m); }
    const lily = new THREE.CircleGeometry(0.09, 8); lily.rotateX(-Math.PI / 2); const lilyM = mat(dark ? 0x2d5a3a : 0x5fae5a, { side: THREE.DoubleSide });
    [[0.3, 0.1], [-0.35, -0.15], [0.05, -0.3]].forEach(([x, z]) => { const m = mesh(lily, lilyM, false); m.position.set(POND.x + x, 0.035, POND.z + z); world.add(m); });

    // ---------- houses (x.1 … x.4) and the windmill (Review) ----------
    const body = new RoundedBoxGeometry(0.9, 0.62, 0.8, 2, 0.05);
    const tri = new THREE.Shape(); tri.moveTo(-0.58, 0); tri.lineTo(0.58, 0); tri.lineTo(0, 0.5); tri.closePath();
    const roof = new THREE.ExtrudeGeometry(tri, { depth: 0.96, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 1 }); roof.translate(0, 0, -0.48);
    const found = new RoundedBoxGeometry(1.02, 0.1, 0.92, 2, 0.03);
    const doorG = new RoundedBoxGeometry(0.2, 0.32, 0.05, 2, 0.02), winG = new RoundedBoxGeometry(0.17, 0.17, 0.04, 1, 0.015), winS = new RoundedBoxGeometry(0.04, 0.17, 0.17, 1, 0.015);
    const chim = new RoundedBoxGeometry(0.15, 0.34, 0.15, 1, 0.02), puff = new THREE.IcosahedronGeometry(0.09, 1);
    const roofHues = [0, 38, -36, 72];
    opts.lessons.forEach((L, k) => {
      const g = new THREE.Group(); g.position.copy(SPOTS[k]); g.userData = { c: L.c, k, done: L.done };
      const lit = L.done;
      const winM = mat(lit ? 0xffd27a : (dark ? 0x2b3346 : 0xa9c7dc), lit ? { emissive: 0xffb74a, emissiveIntensity: dark ? 1.6 : 0.35, roughness: 0.3 } : { roughness: 0.2, metalness: 0.1 });
      windows.push(winM);
      if (L.review) {   // windmill
        const tw = new THREE.CylinderGeometry(0.3, 0.44, 1.35, 8); tw.translate(0, 0.72, 0);
        g.add(mesh(tw, mat(dark ? 0xb9b1a3 : 0xf6efe2, { flatShading: true }), true, true));
        const cone = new THREE.ConeGeometry(0.42, 0.5, 8); cone.translate(0, 1.64, 0); g.add(mesh(cone, mat(hsl(uh, 0.55, dark ? 0.42 : 0.55), { flatShading: true })));
        const d = mesh(doorG, mat(dark ? 0x4a3526 : 0x8a5e3c)); d.position.set(0.27, 0.2, 0.27); d.rotation.y = Math.PI / 4; g.add(d);
        const w = mesh(winG, winM); w.position.set(0.24, 0.85, 0.24); w.rotation.y = Math.PI / 4; g.add(w);
        blades = new THREE.Group(); blades.position.set(0.36, 1.32, 0.36); blades.rotation.y = Math.PI / 4;
        const bladeM = mat(dark ? 0xd8cfc0 : 0xfffaf0, { roughness: 0.7 }), armM = mat(dark ? 0x5a4434 : 0x9a7454);
        for (let b = 0; b < 4; b++) { const arm = new THREE.Group(); arm.rotation.z = b * Math.PI / 2;
          const a = mesh(new THREE.BoxGeometry(0.035, 0.78, 0.03), armM); a.position.y = 0.39;
          const s = mesh(new THREE.BoxGeometry(0.16, 0.56, 0.015), bladeM); s.position.set(0.09, 0.46, 0); arm.add(a, s); blades.add(arm); }
        blades.add(mesh(new THREE.SphereGeometry(0.07, 12, 8), armM)); g.add(blades);
        if (lit) { const pole = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.4, 6), mat(0xe9e2d4)); pole.position.set(0, 2.05, 0);
          const fl = new THREE.Shape(); fl.moveTo(0, 0); fl.lineTo(0.22, -0.06); fl.lineTo(0, -0.13);
          const flag = mesh(new THREE.ShapeGeometry(fl), mat(hsl(uh, 0.8, 0.55), { side: THREE.DoubleSide })); flag.position.set(0.012, 2.24, 0); g.add(pole, flag); g.userData.flag = flag; }
      } else {
        const fo = mesh(found, mat(dark ? 0x6e675c : 0xd8ccb6), true, true); fo.position.y = 0.05; g.add(fo);
        const wall = hsl(32 + k * 14, dark ? 0.12 : 0.42, dark ? 0.62 : 0.9);
        const b = mesh(body, mat(wall), true, true); b.position.y = 0.1 + 0.31; g.add(b);
        const r = mesh(roof, mat(hsl(uh + roofHues[k], dark ? 0.4 : 0.58, dark ? 0.38 : 0.56), { flatShading: true }), true, true); r.position.y = 0.72; g.add(r);
        const d = mesh(doorG, mat(dark ? 0x4a3526 : 0x8a5e3c)); d.position.set(-0.12, 0.27, 0.41); g.add(d);
        const w1 = mesh(winG, winM); w1.position.set(0.22, 0.47, 0.41); g.add(w1);
        [-0.2, 0.2].forEach(z => { const w = mesh(winS, winM); w.position.set(0.46, 0.45, z); g.add(w); });
        const ch = mesh(chim, mat(dark ? 0x7a5a4a : 0xb86e52)); ch.position.set(0.24, 1.0, -0.22); g.add(ch);
        if (L.cafe) {   // Café Hub: a striped awning and a little table
          const aw = new THREE.Group(); aw.position.set(-0.12, 0.5, 0.48); aw.rotation.x = 0.5;
          for (let s = 0; s < 4; s++) { const st = mesh(new THREE.BoxGeometry(0.1, 0.02, 0.26), mat(s % 2 ? 0xfffaf0 : hsl(uh + 180, 0.6, 0.55))); st.position.x = -0.15 + s * 0.1; aw.add(st); }
          g.add(aw);
          const tb = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 12), mat(0xfffaf0)); tb.position.set(0.3, 0.24, 0.72); const lg = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), mat(0x6b5a4a)); lg.position.set(0.3, 0.12, 0.72); g.add(tb, lg);
        }
        if (lit) {   // flowers by the door of a taught lesson
          const fg = new THREE.SphereGeometry(0.035, 6, 4);
          for (let f = 0; f < 5; f++) { const m = mesh(fg, mat(hsl([350, 45, 280, 15, 200][f], 0.75, 0.62)), false); m.position.set(0.12 + f * 0.07, 0.07, 0.52 + hash(f + k) * 0.06); g.add(m); }
        }
        g.userData.chimney = new THREE.Vector3(0.24, 1.2, -0.22);
      }
      g.userData.base = 0; g.userData.sz = L.review ? 1.45 : 1.4; g.scale.setScalar(pop ? 0.001 : g.userData.sz);
      world.add(g); houses.push(g);
    });
    // smoke from the houses a group teaches next
    (opts.pawns || []).forEach(p => { const h = houses.find(x => x.userData.c === p.c); if (!h || !h.userData.chimney || h.userData.smoke) return; h.userData.smoke = 1;
      const sm = mat(dark ? 0x8a8e99 : 0xffffff, { transparent: true, opacity: 0.8, roughness: 1 });
      for (let j = 0; j < 4; j++) { const m = mesh(puff, sm.clone(), false); mats.push(m.material); m.userData = { o: h.userData.chimney.clone(), ph: j / 4 }; h.add(m); smokes.push(m); } });
    // pawns at the door
    const prof = [[0, 0], [0.2, 0], [0.22, 0.03], [0.2, 0.06], [0.12, 0.1], [0.09, 0.2], [0.075, 0.3], [0.11, 0.33], [0, 0.36]].map(([x, y]) => new THREE.Vector2(x, y));
    const pawnG = new THREE.LatheGeometry(prof, 24), headG = new THREE.SphereGeometry(0.11, 20, 14); headG.translate(0, 0.45, 0);
    (opts.pawns || []).forEach((p, j) => { const h = houses.find(x => x.userData.c === p.c); if (!h) return;
      const pg = new THREE.Group(), m = mat(p.color, { roughness: 0.32, envMapIntensity: 0.9 }); pg.add(mesh(pawnG, m), mesh(headG, m));
      const rev = h.userData.c && opts.lessons[h.userData.k].review;
      pg.position.copy(h.position).add(new THREE.Vector3(rev ? 0.95 : 0.3 + j * 0.25, 0, rev ? 0.7 + j * 0.22 : 1.15)); pg.scale.setScalar(0.62); pg.userData = { ph: j * 1.7 };
      world.add(pg); pawns.push(pg); });

    // ---------- trees, bushes, rocks ----------
    const free = (p, d) => SPOTS.every(s => s.distanceTo(p) > d * 1.25) && p.distanceTo(POND) > 1.35 && p.distanceTo(MEADOW) > 0.95;
    const trunk = new THREE.CylinderGeometry(0.05, 0.07, 0.3, 6); trunk.translate(0, 0.15, 0);
    const pine = [new THREE.ConeGeometry(0.34, 0.5, 7), new THREE.ConeGeometry(0.26, 0.42, 7), new THREE.ConeGeometry(0.17, 0.34, 7)]; pine.forEach((c, i) => c.translate(0, 0.42 + i * 0.24, 0));
    const round = new THREE.IcosahedronGeometry(0.3, 0); round.translate(0, 0.5, 0); const round2 = new THREE.IcosahedronGeometry(0.2, 0); round2.translate(0.08, 0.74, 0.02);
    const trunkM = mat(dark ? 0x4a3a2c : 0x8e6a4c);
    const treeAt = (p, s, k) => { const t = new THREE.Group(); t.position.set(p.x, 0, p.z); t.scale.setScalar(s); t.rotation.y = hash(k) * 6;
      t.add(mesh(trunk, trunkM)); const gc = hsl(100 + hash(k + 1) * 50, dark ? 0.25 : 0.42, dark ? 0.26 + hash(k) * 0.06 : 0.38 + hash(k + 2) * 0.1);
      if (hash(k + 5) < 0.5) pine.forEach((c, i) => t.add(mesh(c, mat(gc.clone().offsetHSL(0, 0, i * 0.035), { flatShading: true }))));
      else { t.add(mesh(round, mat(gc, { flatShading: true }))); t.add(mesh(round2, mat(gc.clone().offsetHSL(0, 0, 0.05), { flatShading: true }))); }
      t.userData = { ph: hash(k) * 6 }; world.add(t); drifters.push(t); };
    let n = 0;
    for (let k = 0; k < 34 && n < 22; k++) { const a = k / 34 * 6.283 + hash(k) * 0.15, r = R * shore(a) * (0.78 + hash(k + 9) * 0.13);
      const p = new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r); if (free(p, 1.05)) { treeAt(p, 0.8 + hash(k + 2) * 0.55, k); n++; } }
    [at(-0.3, -0.9), at(0.2, 1.1), at(-2.9, 1.5), at(0.1, -3.1)].forEach((p, k) => free(p, 0.9) && treeAt(p, 0.75, 90 + k));
    const bush = new THREE.IcosahedronGeometry(0.14, 0), bushM = mat(dark ? hsl(120, 0.2, 0.24) : hsl(110, 0.4, 0.42), { flatShading: true });
    for (let k = 0; k < 18; k++) { const a = hash(k + 200) * 6.283, r = Math.sqrt(hash(k + 300)) * R * 0.85; const p = new THREE.Vector3(Math.cos(a) * r, 0.06, Math.sin(a) * r);
      if (!free(p, 0.8)) continue; const m = mesh(bush, bushM); m.position.copy(p); m.scale.set(1.2, 0.8, 1); world.add(m); }
    const rockG = new THREE.DodecahedronGeometry(0.16, 0), rockM = mat(dark ? 0x6a665e : 0xbdb5a6, { flatShading: true });
    for (let k = 0; k < 6; k++) { const a = hash(k + 500) * 6.283, r = R * (0.6 + hash(k + 501) * 0.3); const p = new THREE.Vector3(Math.cos(a) * r, 0.04, Math.sin(a) * r);
      if (!free(p, 0.8)) continue; const m = mesh(rockG, rockM); m.position.copy(p); m.scale.set(1 + hash(k), 0.6, 1); m.rotation.y = hash(k) * 3; world.add(m); }

    // ---------- grass tufts + flowers (instanced) ----------
    const tuft = new THREE.ConeGeometry(0.035, 0.16, 3); tuft.translate(0, 0.08, 0);
    const tufts = new THREE.InstancedMesh(tuft, mat(grassC.clone().offsetHSL(0.02, 0.05, dark ? 0.06 : -0.08), { flatShading: true }), 240);
    const flowerG = new THREE.SphereGeometry(0.03, 5, 4); const flowers = new THREE.InstancedMesh(flowerG, mat(0xffffff, { roughness: 0.6 }), 70);
    const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(); let ti = 0, fi = 0;
    for (let k = 0; ti < 240 && k < 900; k++) { const a = hash(k + 1000) * 6.283, r = Math.sqrt(hash(k + 2000)) * R * 0.94; const p = new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
      if (!SPOTS.every(s => s.distanceTo(p) > 0.95) || p.distanceTo(POND) < 1.05) continue;
      q.setFromEuler(new THREE.Euler((hash(k) - 0.5) * 0.4, hash(k + 1) * 6, (hash(k + 2) - 0.5) * 0.4)); sc.setScalar(0.7 + hash(k + 3) * 0.8);
      for (let j = 0; j < 3 && ti < 240; j++) { mtx.compose(p.clone().add(new THREE.Vector3((hash(k * 3 + j) - 0.5) * 0.12, 0, (hash(k * 7 + j) - 0.5) * 0.12)), q, sc); tufts.setMatrixAt(ti++, mtx); }
      if (fi < 70 && hash(k + 77) < 0.35) { mtx.compose(p.clone().add(new THREE.Vector3(0.05, 0.1, 0.03)), q, sc.setScalar(1)); flowers.setMatrixAt(fi, mtx);
        flowers.setColorAt(fi++, hsl([350, 48, 285, 200, 20][Math.floor(hash(k + 9) * 5)], 0.8, dark ? 0.5 : 0.66)); } }
    tufts.count = ti; flowers.count = fi; tufts.receiveShadow = true; world.add(tufts, flowers);

    // ---------- sheep ----------
    const wool = new THREE.IcosahedronGeometry(0.17, 1), headS = new RoundedBoxGeometry(0.12, 0.12, 0.13, 2, 0.03), leg = new THREE.CylinderGeometry(0.022, 0.022, 0.13, 5);
    const woolM = mat(dark ? 0xc9c6c0 : 0xfffdf7, { flatShading: true, roughness: 1 }), faceM = mat(0x3a3330), legM = mat(0x3a3330);
    for (let k = 0; k < 5; k++) {
      const s = new THREE.Group(), b = mesh(wool, woolM); b.scale.set(1.3, 0.95, 1); b.position.y = 0.26; s.add(b);
      const tuftTop = mesh(new THREE.IcosahedronGeometry(0.09, 1), woolM); tuftTop.position.set(0.05, 0.4, 0); s.add(tuftTop);
      const hd = new THREE.Group(); hd.position.set(0.22, 0.3, 0); const h = mesh(headS, faceM); h.position.x = 0.05; hd.add(h);
      [-1, 1].forEach(sd => { const e = mesh(new THREE.BoxGeometry(0.04, 0.02, 0.07), faceM); e.position.set(0.03, 0.04, sd * 0.08); e.rotation.x = sd * 0.5; hd.add(e); });
      s.add(hd);
      [[0.12, 0.08], [0.12, -0.08], [-0.12, 0.08], [-0.12, -0.08]].forEach(([x, z]) => { const l = mesh(leg, legM); l.position.set(x, 0.065, z); s.add(l); });
      const a = k * 1.3, p = MEADOW.clone().add(new THREE.Vector3(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6));
      s.position.copy(p); s.scale.setScalar(k === 4 ? 0.95 : 1.3); s.userData = { head: hd, to: p.clone(), wait: hash(k) * 3, ph: k * 2.1, speed: 0.22 + hash(k + 4) * 0.1 };
      world.add(s); sheep.push(s);
    }
    // a little fence around the meadow
    const postG = new THREE.CylinderGeometry(0.025, 0.03, 0.24, 5); postG.translate(0, 0.12, 0); const postM = mat(dark ? 0x6b5444 : 0xc49a72);
    for (let k = 0; k < 11; k++) { const a = 2.1 + k * 0.33, p = MEADOW.clone().add(new THREE.Vector3(Math.cos(a) * 1.45, 0, Math.sin(a) * 1.45)); if (!free(p, 0.6) && p.distanceTo(MEADOW) < 1) continue;
      const m = mesh(postG, postM); m.position.copy(p); world.add(m);
      if (k) { const pa = MEADOW.clone().add(new THREE.Vector3(Math.cos(a - 0.33) * 1.45, 0, Math.sin(a - 0.33) * 1.45)); const len = pa.distanceTo(p);
        const rail = mesh(new THREE.BoxGeometry(len, 0.03, 0.025), postM); rail.position.copy(pa.clone().lerp(p, 0.5)).setY(0.17); rail.rotation.y = -Math.atan2(p.z - pa.z, p.x - pa.x); world.add(rail); } }

    // ---------- birds ----------
    const wing = new THREE.Shape(); wing.moveTo(0, 0); wing.lineTo(0.06, 0.22); wing.lineTo(-0.08, 0.18); wing.closePath();
    const wingG = new THREE.ShapeGeometry(wing); wingG.rotateX(-Math.PI / 2);
    const birdM = mat(dark ? 0xc8cbd6 : 0x3d4250, { side: THREE.DoubleSide, roughness: 0.6 });
    const bodyG = new THREE.ConeGeometry(0.04, 0.2, 5); bodyG.rotateZ(-Math.PI / 2);
    for (let k = 0; k < 6; k++) {
      const b = new THREE.Group(), bd = mesh(bodyG, birdM, false), wl = mesh(wingG, birdM, false), wr = mesh(wingG, birdM, false); wr.scale.z = -1;
      b.add(bd, wl, wr); b.scale.setScalar(k === 5 ? 0.75 : 1);
      b.userData = { wl, wr, r: 2.6 + hash(k + 60) * 2, h: 3.0 + hash(k + 61) * 1.2, w: (0.25 + hash(k + 62) * 0.12) * (k % 3 ? 1 : 1), ph: k * 0.42 + hash(k) * 0.3, cx: (hash(k + 63) - 0.5) * 1.2, cz: (hash(k + 64) - 0.5) * 1.2 };
      world.add(b); birds.push(b);
    }

    // ---------- clouds around and below ----------
    const cg = new THREE.IcosahedronGeometry(0.5, 2), cm = mat(dark ? 0x4a5068 : 0xffffff, { roughness: 1, transparent: true, opacity: dark ? 0.5 : 0.95, envMapIntensity: 0.3 });
    [[-6.2, -1.2, 1.5, 1.2], [5.8, -1.6, -2.5, 1.4], [1.5, -2.6, 6.2, 1.1], [-3.5, 3.8, -5.5, 0.8], [6.5, 2.8, 3.5, 0.7], [-2.5, -3.2, -6.5, 1.3]].forEach(([x, y, z, s], k) => {
      const c = new THREE.Group(); [[0, 0, 0, 1], [0.55, -0.08, 0.1, 0.78], [-0.5, -0.1, -0.05, 0.72], [0.15, 0.25, -0.12, 0.7], [-0.2, 0.15, 0.3, 0.6]].forEach(([a, b, d, f]) => { const m = mesh(cg, cm, false); m.position.set(a, b, d); m.scale.set(f * 1.25, f * 0.78, f); c.add(m); });
      c.position.set(x, y, z); c.scale.setScalar(s); c.userData = { base: c.position.clone(), ph: hash(k + 80) * 6, cloud: 1 }; scene.add(c); drifters.push(c); });

    // ---------- labels ----------
    labels.innerHTML = opts.lessons.map(L => `<button class="vl ${L.done ? 'done' : ''}" data-c="${L.c}"><b>${L.review ? 'R' : L.c}</b><span>${L.t}</span>${L.done ? '<i></i>' : ''}</button>`).join('');
    labels.querySelectorAll('.vl').forEach(b => b.onclick = () => pick(houses.find(h => h.userData.c === b.dataset.c)));
  }

  function applyTheme() {
    const dark = opts.dark;
    hemi.color.set(dark ? 0x7f8cb8 : 0xfff6ea); hemi.groundColor.set(dark ? 0x1e2230 : 0xb9a888); hemi.intensity = dark ? 0.55 : 0.7;
    key.color.set(dark ? 0xaebcff : 0xffe6c8); key.intensity = dark ? 1.3 : 2.7;
    fill.color.set(dark ? 0xff9f7a : 0xbfd8ff); fill.intensity = dark ? 0.35 : 0.45;
    renderer.toneMappingExposure = dark ? 1.05 : 1.0; scene.environmentIntensity = dark ? 0.22 : 0.45;
  }

  // ---------- camera ----------
  const target = new THREE.Vector3(0, 0.2, 0), look = target.clone();
  const pop = !still && !(opts.from > 1);
  let zoomFrom = still ? 1 : (opts.from || 0.42), zoom = zoomFrom, zoomTo = 1, zoomT0 = performance.now(), zoomDur = opts.from > 1 ? 800 : 1500, zoomEase = easeOut;
  let spin = pop ? -0.7 : 0, spinV = 0, leaving = null;
  function resize() {
    const w = el.clientWidth || 300, h = el.clientHeight || 300; renderer.setSize(w, h, false);
    const asp = w / h, hw = Math.max(4.55, 4.7 * asp), hh = hw / asp;
    cam.left = -hw; cam.right = hw; cam.top = hh; cam.bottom = -hh; cam.updateProjectionMatrix();
    target.y = asp < 0.8 ? 0.6 : 0.3;
  }

  // ---------- input: drag sideways to turn the island, tap a house or its label ----------
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null, moved = 0, lastX = 0;
  const cv = renderer.domElement; cv.style.touchAction = 'none';
  cv.addEventListener('pointerdown', e => { if (leaving) return; down = { x: e.clientX, y: e.clientY }; lastX = e.clientX; moved = 0; spinV = 0; cv.setPointerCapture(e.pointerId); fast(); });
  cv.addEventListener('pointermove', e => { if (!down) return; moved = Math.max(moved, Math.abs(e.clientX - down.x), Math.abs(e.clientY - down.y));
    const dx = e.clientX - lastX; lastX = e.clientX; spin += dx * 0.009; spinV = dx * 0.009; fast(); });
  cv.addEventListener('pointerup', e => { if (!down) return; down = null; if (moved >= 8) return;
    const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, cam); const hit = ray.intersectObjects(houses, true)[0];
    if (hit) { let o = hit.object; while (o && !o.userData.c) o = o.parent; if (o) pick(o); return; }
    const sh = ray.intersectObjects(sheep, true)[0]; if (sh) { let o = sh.object; while (o && !o.userData.head) o = o.parent; if (o) { o.userData.hop = performance.now(); opts.onBaa && opts.onBaa(); } } });
  function pick(h) { if (!h || leaving) return; h.userData.bounce = performance.now(); fast();
    // walk in: the camera dives to the door, then the lesson page opens
    const p = new THREE.Vector3(); h.getWorldPosition(p); p.y += 0.45;
    leaving = { from: look.clone(), to: p, t0: performance.now() + 140, dur: 520 };
    zoomFrom = zoom; zoomTo = 3.4; zoomT0 = leaving.t0; zoomDur = 520; zoomEase = easeInOut;
    setTimeout(() => opts.onPick && opts.onPick(h.userData.c), 560); }

  // ---------- loop ----------
  let raf = 0, visible = true, lastFrame = 0, fastUntil = 0, ready = false; const t0 = performance.now();
  function fast() { fastUntil = performance.now() + 1500; if (!raf && visible) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0; if (!visible) return;
    if (now > fastUntil && now - lastFrame < 33) { raf = requestAnimationFrame(frame); return; }
    const dt = Math.min(0.05, (now - (lastFrame || now)) / 1000); lastFrame = now; const t = (now - t0) / 1000;
    // camera zoom (entering the world / walking into a house)
    const zk = Math.min(1, Math.max(0, (now - zoomT0) / zoomDur)); zoom = zoomFrom + (zoomTo - zoomFrom) * zoomEase(zk);
    if (cam.zoom !== zoom) { cam.zoom = zoom; cam.updateProjectionMatrix(); }
    if (leaving) { const k = Math.min(1, Math.max(0, (now - leaving.t0) / leaving.dur)); look.copy(leaving.from).lerp(leaving.to, easeInOut(k)); }
    else look.copy(target);
    cam.position.copy(look).addScaledVector(CAM_DIR, 30); cam.lookAt(look);
    // turn: settle back towards a resting angle range, with inertia
    if (!down) { spin += spinV; spinV *= 0.92; if (!leaving && t < 2 && pop) spin += (0 - spin) * 0.045; }
    world.rotation.y = spin;
    houses.forEach((h, k) => { const e = !pop ? 1 : easeOutBack(Math.min(1, Math.max(0, (t - 0.35 - k * 0.12) / 0.6)));
      let y = 0; if (h.userData.bounce) { const b = (now - h.userData.bounce) / 420; if (b < 1) y = Math.sin(b * Math.PI) * 0.16 * (1 - b); else h.userData.bounce = 0; }
      h.position.y = y; h.scale.setScalar(Math.max(0.001, e * h.userData.sz));
      if (h.userData.flag && !still) h.userData.flag.rotation.y = Math.sin(t * 2.4 + k) * 0.3; });
    if (blades && !still) blades.rotation.z = -t * 0.9;
    smokes.forEach(m => { const f = ((t * 0.35 + m.userData.ph) % 1); m.position.copy(m.userData.o).add(new THREE.Vector3(f * 0.18, f * 0.9, -f * 0.1)); m.scale.setScalar(0.5 + f * 1.4); m.material.opacity = 0.75 * (1 - f) * Math.min(1, f * 6); });
    pawns.forEach(p => { if (still) return; const hop = Math.max(0, Math.sin(t * 2.4 + p.userData.ph)); p.position.y = Math.pow(hop, 3) * 0.1; p.rotation.y = t * 0.6 + p.userData.ph; });
    if (!still) {
      sheep.forEach(s => { const u = s.userData;
        if (u.hop) { const b = (now - u.hop) / 500; s.position.y = b < 1 ? Math.sin(b * Math.PI) * 0.2 : 0; if (b >= 1) u.hop = 0; }
        if (u.wait > 0) { u.wait -= dt; u.head.rotation.z = -0.55 + Math.sin(t * 5 + u.ph) * 0.06; if (u.wait <= 0) { const a = hash(t * 13 + u.ph) * 6.283, r = 0.25 + hash(t * 7 + u.ph) * 1.05; u.to.copy(MEADOW).add(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); } return; }
        const d = u.to.clone().sub(s.position); d.y = 0; const dist = d.length(); u.head.rotation.z += (0 - u.head.rotation.z) * 0.1;
        if (dist < 0.05) { u.wait = 2 + hash(t + u.ph) * 4; return; }
        const want = -Math.atan2(d.z, d.x); let dr = want - s.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); s.rotation.y += dr * 0.08;
        if (Math.abs(dr) < 0.6) { s.position.addScaledVector(d.normalize(), Math.min(dist, u.speed * dt)); if (!u.hop) s.position.y = Math.abs(Math.sin(t * 9 + u.ph)) * 0.025; } });
      birds.forEach(b => { const u = b.userData, a = t * u.w + u.ph * 6.283 / 6 * 1.4;
        b.position.set(u.cx + Math.cos(a) * u.r, u.h + Math.sin(t * 0.7 + u.ph * 4) * 0.25, u.cz + Math.sin(a) * u.r);
        b.rotation.set(Math.sin(t * 0.7 + u.ph * 4) * 0.15, -a - Math.PI, -0.25);
        const fl = Math.sin(t * 9 + u.ph * 10); u.wl.rotation.x = fl * 0.7; u.wr.rotation.x = -fl * 0.7; });
      drifters.forEach(d => { if (d.userData.cloud) d.position.x = d.userData.base.x + Math.sin(t * 0.08 + d.userData.ph) * 0.8; else d.rotation.z = Math.sin(t * 1.1 + d.userData.ph) * 0.02; });
    }
    if (opts.dark) windows.forEach((m, k) => { if (m.emissiveIntensity > 1) m.emissiveIntensity = 1.5 + Math.sin(t * 1.7 + k) * 0.12; });
    key.position.set(-6, 12, 5); key.target.position.set(0, 0, 0);
    renderer.render(scene, cam);
    // labels float above their houses
    const w = el.clientWidth, hgt = el.clientHeight, v = new THREE.Vector3();
    labels.querySelectorAll('.vl').forEach((b, k) => { const h = houses[k]; if (!h) return; h.getWorldPosition(v); v.y += (h.userData.k === 4 ? 1.05 : 0.98) * h.userData.sz; v.project(cam);
      const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * hgt, show = h.scale.x > 0.85 * h.userData.sz && !leaving;
      b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; b.style.opacity = show ? 1 : 0; b.style.pointerEvents = show ? 'auto' : 'none'; });
    if (!ready) { ready = true; opts.onReady && opts.onReady(); }
    raf = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) fast(); }); io.observe(el);
  const ro = new ResizeObserver(resize); ro.observe(el);
  const onVis = () => { visible = document.visibilityState === 'visible'; if (visible) fast(); }; document.addEventListener('visibilitychange', onVis);

  applyTheme(); build(); resize(); fast(); fastUntil = performance.now() + 2600;

  return {
    update(o) { Object.assign(opts, o); world.clear(); scene.children.filter(c => c.userData && c.userData.cloud).forEach(c => scene.remove(c));
      houses.length = sheep.length = birds.length = smokes.length = drifters.length = windows.length = pawns.length = 0; blades = null;
      applyTheme(); build(); houses.forEach(h => h.scale.setScalar(1)); fast(); },
    /* zoom out and away (going back to the map) */
    leave(cb) { zoomFrom = zoom; zoomTo = 0.45; zoomT0 = performance.now(); zoomDur = 600; zoomEase = easeInOut; fast(); setTimeout(cb, 380); },
    destroy() { cancelAnimationFrame(raf); raf = 0; visible = false; io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', onVis);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); mats.forEach(m => m.dispose()); renderer.dispose(); pmrem.dispose(); el.innerHTML = ''; },
  };
}
