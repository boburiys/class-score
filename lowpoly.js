// Next Level · low-poly kit shared by the Level Map (world.js) and the unit villages (village.js).
// Ground, houses, the windmill, trees, sheep, street lamps and clouds. Geometries are cached and shared;
// every material goes through the caller's mat() so each scene can dispose its own.
import * as THREE from './vendor/three/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/three/addons/RoundedBoxGeometry.js';

export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const hsl = (h, s, l) => new THREE.Color().setHSL(((h % 360) + 360) % 360 / 360, s, l, THREE.SRGBColorSpace);
export const shore = (a, seed = 0) => 1 + 0.07 * Math.sin(3 * a + 1.3 + seed) + 0.05 * Math.sin(5 * a + 0.4 + seed * 2) + 0.03 * Math.sin(8 * a + 2 + seed * 3);
export const ROOF_HUES = [0, 38, -36, 72];

export function islandGeo(r1, r2, h, segs, y, jitter = 0, seed = 0) {
  const g = new THREE.CylinderGeometry(r1, r2, h, segs, jitter ? 3 : 1); g.translate(0, y, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); if (r < 0.01) continue;
    const f = shore(Math.atan2(z, x), seed) * (jitter ? 1 + (hash(i + seed * 17) - 0.5) * jitter : 1); p.setX(i, x * f); p.setZ(i, z * f); }
  const ng = g.toNonIndexed(); ng.computeVertexNormals(); return ng;
}

const G = {};
function geos() {
  if (G.body) return G;
  G.body = new RoundedBoxGeometry(0.9, 0.62, 0.8, 2, 0.05);
  const tri = new THREE.Shape(); tri.moveTo(-0.58, 0); tri.lineTo(0.58, 0); tri.lineTo(0, 0.5); tri.closePath();
  G.roof = new THREE.ExtrudeGeometry(tri, { depth: 0.96, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 1 }); G.roof.translate(0, 0, -0.48);
  G.found = new RoundedBoxGeometry(1.02, 0.1, 0.92, 2, 0.03);
  G.door = new RoundedBoxGeometry(0.2, 0.32, 0.05, 2, 0.02); G.win = new RoundedBoxGeometry(0.17, 0.17, 0.04, 1, 0.015); G.winS = new RoundedBoxGeometry(0.04, 0.17, 0.17, 1, 0.015);
  G.chim = new RoundedBoxGeometry(0.15, 0.34, 0.15, 1, 0.02);
  G.tower = new THREE.CylinderGeometry(0.3, 0.44, 1.35, 8); G.tower.translate(0, 0.72, 0);
  G.cone = new THREE.ConeGeometry(0.42, 0.5, 8); G.cone.translate(0, 1.64, 0);
  G.arm = new THREE.BoxGeometry(0.035, 0.78, 0.03); G.arm.translate(0, 0.39, 0); G.sail = new THREE.BoxGeometry(0.16, 0.56, 0.015); G.sail.translate(0.09, 0.46, 0);
  G.hub = new THREE.SphereGeometry(0.07, 12, 8);
  G.pole = new THREE.CylinderGeometry(0.012, 0.012, 0.4, 6); const fl = new THREE.Shape(); fl.moveTo(0, 0); fl.lineTo(0.22, -0.06); fl.lineTo(0, -0.13); G.flag = new THREE.ShapeGeometry(fl);
  G.trunk = new THREE.CylinderGeometry(0.05, 0.07, 0.3, 6); G.trunk.translate(0, 0.15, 0);
  G.pine = [new THREE.ConeGeometry(0.34, 0.5, 7), new THREE.ConeGeometry(0.26, 0.42, 7), new THREE.ConeGeometry(0.17, 0.34, 7)]; G.pine.forEach((c, i) => c.translate(0, 0.42 + i * 0.24, 0));
  G.round = new THREE.IcosahedronGeometry(0.3, 0); G.round.translate(0, 0.5, 0); G.round2 = new THREE.IcosahedronGeometry(0.2, 0); G.round2.translate(0.08, 0.74, 0.02);
  G.wool = new THREE.IcosahedronGeometry(0.17, 1); G.woolTop = new THREE.IcosahedronGeometry(0.09, 1); G.face = new RoundedBoxGeometry(0.12, 0.12, 0.13, 2, 0.03);
  G.ear = new THREE.BoxGeometry(0.04, 0.02, 0.07); G.leg = new THREE.CylinderGeometry(0.022, 0.022, 0.13, 5);
  G.lampPost = new THREE.CylinderGeometry(0.022, 0.03, 0.62, 6); G.lampPost.translate(0, 0.31, 0);
  G.lampBase = new THREE.CylinderGeometry(0.05, 0.06, 0.05, 8); G.lampBase.translate(0, 0.025, 0);
  G.lampArm = new THREE.BoxGeometry(0.16, 0.02, 0.02); G.lampArm.translate(0.06, 0.6, 0);
  G.lampHead = new THREE.CylinderGeometry(0.04, 0.06, 0.08, 6); G.lampHead.translate(0.13, 0.55, 0);
  G.lampCap = new THREE.ConeGeometry(0.075, 0.05, 6); G.lampCap.translate(0.13, 0.615, 0);
  G.bulb = new THREE.SphereGeometry(0.035, 10, 8); G.bulb.translate(0.13, 0.52, 0);
  G.cloud = new THREE.IcosahedronGeometry(0.5, 2);
  G.stone = new RoundedBoxGeometry(0.3, 0.06, 0.24, 2, 0.03);
  G.pebble = new THREE.DodecahedronGeometry(0.09, 0);
  G.lip = new THREE.ConeGeometry(0.16, 0.36, 4); G.lip.rotateX(Math.PI);
  G.flower = new THREE.SphereGeometry(0.035, 6, 4);
  G.post = new THREE.CylinderGeometry(0.025, 0.03, 0.24, 5); G.post.translate(0, 0.12, 0);
  G.glow = new THREE.PlaneGeometry(1, 1);
  return G;
}

let glowTex = null;
export function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,214,140,1)'); g.addColorStop(0.25, 'rgba(255,190,100,.55)'); g.addColorStop(0.6, 'rgba(255,170,80,.14)'); g.addColorStop(1, 'rgba(255,160,70,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); glowTex = new THREE.CanvasTexture(c); glowTex.colorSpace = THREE.SRGBColorSpace; return glowTex;
}

const M = (mat, geo, m, cast = true, recv = false) => { const x = new THREE.Mesh(geo, m); x.castShadow = cast; x.receiveShadow = recv; return x; };

/** grass cap + soil band + rocky underside + hanging grass, radius R, top at y = 0 */
export function makeGround(mat, { R, dark, seed = 0, grass, segs = 22, lips = 26, depth = 3.2 }) {
  const g = new THREE.Group(), gr = grass || (dark ? hsl(130, 0.22, 0.26) : hsl(98, 0.42, 0.56)), s = R / 4.7;
  g.add(M(mat, islandGeo(R, R * 0.98, 0.34 * s + 0.06, segs, -(0.17 * s + 0.03), 0, seed), mat(gr, { flatShading: true, roughness: 0.9 }), false, true));
  g.add(M(mat, islandGeo(R * 0.97, R * 0.9, 0.5 * s + 0.06, segs, -(0.34 * s + 0.06) - (0.25 * s + 0.03), 0, seed), mat(dark ? hsl(25, 0.25, 0.2) : hsl(28, 0.38, 0.42), { flatShading: true })));
  const top = -(0.34 * s + 0.06) - (0.5 * s + 0.06);
  g.add(M(mat, islandGeo(R * 0.9, R * 0.15, depth * s + 0.3, Math.max(9, segs / 2 | 0), top - (depth * s + 0.3) / 2, 0.22, seed), mat(dark ? hsl(230, 0.08, 0.22) : hsl(30, 0.14, 0.5), { flatShading: true, roughness: 0.95 })));
  const lipM = mat(gr.clone().offsetHSL(0, 0, -0.06), { flatShading: true }); geos();
  for (let k = 0; k < lips; k++) { const a = k / lips * Math.PI * 2 + hash(k + seed) * 0.2, r = R * shore(a, seed) * 0.97;
    const m = M(mat, G.lip, lipM, false); m.position.set(Math.cos(a) * r, -(0.42 * s + 0.05), Math.sin(a) * r); m.scale.setScalar((0.7 + hash(k + 3 + seed) * 0.6) * Math.max(0.45, s)); g.add(m); }
  g.userData.grass = gr; return g;
}

/** a cute house, 0.9 wide; door on +z, windows on +x and front. lit = warm windows */
export function makeHouse(mat, { dark, k = 0, hue = 200, lit, cafe, flowers = true, simple = false }) {
  geos(); const g = new THREE.Group();
  const winM = mat(lit ? 0xffd27a : (dark ? 0x2b3346 : 0xa9c7dc), lit ? { emissive: 0xffb74a, emissiveIntensity: dark ? 1.6 : 0.35, roughness: 0.3 } : { roughness: 0.2, metalness: 0.1 });
  const fo = M(mat, G.found, mat(dark ? 0x6e675c : 0xd8ccb6), !simple, true); fo.position.y = 0.05; g.add(fo);
  const b = M(mat, G.body, mat(hsl(32 + k * 14, dark ? 0.12 : 0.42, dark ? 0.62 : 0.9)), true, true); b.position.y = 0.41; g.add(b);
  const r = M(mat, G.roof, mat(hsl(hue + ROOF_HUES[k % 4], dark ? 0.4 : 0.58, dark ? 0.38 : 0.56), { flatShading: true }), true, !simple); r.position.y = 0.72; g.add(r);
  const d = M(mat, G.door, mat(dark ? 0x4a3526 : 0x8a5e3c), false); d.position.set(-0.12, 0.27, 0.41); g.add(d);
  const w1 = M(mat, G.win, winM, false); w1.position.set(0.22, 0.47, 0.41); g.add(w1);
  [-0.2, 0.2].forEach(z => { const w = M(mat, G.winS, winM, false); w.position.set(0.46, 0.45, z); g.add(w); });
  const ch = M(mat, G.chim, mat(dark ? 0x7a5a4a : 0xb86e52)); ch.position.set(0.24, 1.0, -0.22); g.add(ch);
  if (cafe && !simple) {
    const aw = new THREE.Group(); aw.position.set(-0.12, 0.5, 0.48); aw.rotation.x = 0.5;
    for (let s = 0; s < 4; s++) { const st = M(mat, new THREE.BoxGeometry(0.1, 0.02, 0.26), mat(s % 2 ? 0xfffaf0 : hsl(hue + 180, 0.6, 0.55))); st.position.x = -0.15 + s * 0.1; aw.add(st); }
    g.add(aw);
    const tb = M(mat, new THREE.CylinderGeometry(0.12, 0.12, 0.03, 12), mat(0xfffaf0)); tb.position.set(0.3, 0.24, 0.72); const lg = M(mat, new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), mat(0x6b5a4a)); lg.position.set(0.3, 0.12, 0.72); g.add(tb, lg);
  }
  if (lit && flowers && !simple) for (let f = 0; f < 5; f++) { const m = M(mat, G.flower, mat(hsl([350, 45, 280, 15, 200][f], 0.75, 0.62)), false); m.position.set(0.12 + f * 0.07, 0.07, 0.52 + hash(f + k) * 0.06); g.add(m); }
  g.userData.winM = winM; g.userData.chimney = new THREE.Vector3(0.24, 1.2, -0.22);
  return g;
}

/** the Review windmill; blades face the camera. done = flag on top */
export function makeWindmill(mat, { dark, hue = 200, lit, simple = false }) {
  geos(); const g = new THREE.Group();
  const winM = mat(lit ? 0xffd27a : (dark ? 0x2b3346 : 0xa9c7dc), lit ? { emissive: 0xffb74a, emissiveIntensity: dark ? 1.6 : 0.35, roughness: 0.3 } : { roughness: 0.2, metalness: 0.1 });
  g.add(M(mat, G.tower, mat(dark ? 0xb9b1a3 : 0xf6efe2, { flatShading: true }), true, true));
  g.add(M(mat, G.cone, mat(hsl(hue, 0.55, dark ? 0.42 : 0.55), { flatShading: true })));
  const d = M(mat, G.door, mat(dark ? 0x4a3526 : 0x8a5e3c), false); d.position.set(0.27, 0.2, 0.27); d.rotation.y = Math.PI / 4; g.add(d);
  const w = M(mat, G.win, winM, false); w.position.set(0.24, 0.85, 0.24); w.rotation.y = Math.PI / 4; g.add(w);
  const blades = new THREE.Group(); blades.position.set(0.36, 1.32, 0.36); blades.rotation.y = Math.PI / 4;
  const bladeM = mat(dark ? 0xd8cfc0 : 0xfffaf0, { roughness: 0.7 }), armM = mat(dark ? 0x5a4434 : 0x9a7454);
  for (let b = 0; b < 4; b++) { const arm = new THREE.Group(); arm.rotation.z = b * Math.PI / 2; arm.add(M(mat, G.arm, armM, !simple), M(mat, G.sail, bladeM, !simple)); blades.add(arm); }
  blades.add(M(mat, G.hub, armM, false)); g.add(blades);
  if (lit) { const pole = M(mat, G.pole, mat(0xe9e2d4)); pole.position.set(0, 2.05, 0);
    const flag = M(mat, G.flag, mat(hsl(hue, 0.8, 0.55), { side: THREE.DoubleSide })); flag.position.set(0.012, 2.24, 0); g.add(pole, flag); g.userData.flag = flag; }
  g.userData.blades = blades; g.userData.winM = winM; return g;
}

export function makeTree(mat, { dark, k = 0 }) {
  geos(); const t = new THREE.Group(); t.rotation.y = hash(k) * 6;
  t.add(M(mat, G.trunk, mat(dark ? 0x4a3a2c : 0x8e6a4c)));
  const gc = hsl(100 + hash(k + 1) * 50, dark ? 0.25 : 0.42, dark ? 0.26 + hash(k) * 0.06 : 0.38 + hash(k + 2) * 0.1);
  if (hash(k + 5) < 0.5) G.pine.forEach((c, i) => t.add(M(mat, c, mat(gc.clone().offsetHSL(0, 0, i * 0.035), { flatShading: true }))));
  else { t.add(M(mat, G.round, mat(gc, { flatShading: true }))); t.add(M(mat, G.round2, mat(gc.clone().offsetHSL(0, 0, 0.05), { flatShading: true }))); }
  t.userData.ph = hash(k) * 6; return t;
}

export function makeSheep(mat, { dark }) {
  geos(); const s = new THREE.Group(), woolM = mat(dark ? 0xc9c6c0 : 0xfffdf7, { flatShading: true, roughness: 1 }), faceM = mat(0x3a3330);
  const b = M(mat, G.wool, woolM); b.scale.set(1.3, 0.95, 1); b.position.y = 0.26; s.add(b);
  const tt = M(mat, G.woolTop, woolM, false); tt.position.set(0.05, 0.4, 0); s.add(tt);
  const hd = new THREE.Group(); hd.position.set(0.22, 0.3, 0); const h = M(mat, G.face, faceM, false); h.position.x = 0.05; hd.add(h);
  [-1, 1].forEach(sd => { const e = M(mat, G.ear, faceM, false); e.position.set(0.03, 0.04, sd * 0.08); e.rotation.x = sd * 0.5; hd.add(e); });
  s.add(hd);
  [[0.12, 0.08], [0.12, -0.08], [-0.12, 0.08], [-0.12, -0.08]].forEach(([x, z]) => { const l = M(mat, G.leg, faceM, false); l.position.set(x, 0.065, z); s.add(l); });
  s.userData.head = hd; return s;
}

/** a street lamp. At night the bulb glows and a soft warm pool of light sits on the grass under it.
 *  light: also add a real (unshadowed) point light: use for a few lamps only */
export function makeLamp(mat, { dark, light = false, glowSize = 1, halo: withHalo = true }) {
  geos(); const g = new THREE.Group(), metal = mat(dark ? 0x2c2f38 : 0x3d4250, { roughness: 0.5, metalness: 0.3 });
  g.add(M(mat, G.lampBase, metal), M(mat, G.lampPost, metal), M(mat, G.lampArm, metal, false), M(mat, G.lampHead, mat(dark ? 0xffe2a0 : 0xe8e0c8, dark ? { emissive: 0xffb040, emissiveIntensity: 1.3 } : { transparent: true, opacity: 0.9 }), false), M(mat, G.lampCap, metal, false));
  const bulb = M(mat, G.bulb, mat(dark ? 0xffe2a0 : 0xfff3d6, dark ? { emissive: 0xffc566, emissiveIntensity: 3 } : { emissive: 0xffe6b0, emissiveIntensity: 0.15 }), false); g.add(bulb);
  if (dark) {
    const tex = glowTexture();
    const halo = new THREE.Mesh(G.glow, new THREE.MeshBasicMaterial({ map: tex, color: 0xffcf7a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    const pq = new THREE.Quaternion(); halo.onBeforeRender = (r, sc, cam) => { halo.parent.getWorldQuaternion(pq); halo.quaternion.copy(pq.invert().multiply(cam.quaternion)); };
    halo.position.set(0.13, 0.52, 0); halo.scale.setScalar(0.75 * glowSize); halo.renderOrder = 2; if (withHalo) g.add(halo);
    const pool = new THREE.Mesh(G.glow, new THREE.MeshBasicMaterial({ map: tex, color: 0xffb860, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(0.13, 0.012, 0); pool.scale.setScalar(1.5 * glowSize); pool.renderOrder = 1; g.add(pool);
    if (light) { const pl = new THREE.PointLight(0xffb45a, 2.2, 3.2, 1.6); pl.position.set(0.13, 0.48, 0); g.add(pl); }
    g.userData.halo = halo; g.userData.pool = pool;
  }
  g.userData.bulb = bulb; return g;
}

export function makeCloud(mat, { dark, opacity }) {
  geos(); const c = new THREE.Group(), cm = mat(dark ? 0x4a5068 : 0xffffff, { roughness: 1, transparent: true, opacity: opacity ?? (dark ? 0.5 : 0.95), envMapIntensity: 0.3 });
  [[0, 0, 0, 1], [0.55, -0.08, 0.1, 0.78], [-0.5, -0.1, -0.05, 0.72], [0.15, 0.25, -0.12, 0.7], [-0.2, 0.15, 0.3, 0.6]].forEach(([a, b, d, f]) => { const m = M(mat, G.cloud, cm, false); m.position.set(a, b, d); m.scale.set(f * 1.25, f * 0.78, f); c.add(m); });
  return c;
}

export { G as GEO, geos };
