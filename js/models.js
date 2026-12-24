import { G, std, man, animate, armsTex, X, split, cloth } from './assets.js';
// Everything built from primitives: weapons, soldiers, tank, bunkers, aircraft, crates.
import { T, box, tube, post, ball, limb, lathe, merge, piece, rand } from './core.js';
const WOOD = 0x6b462b, STEEL = 0x3c4046;
// Sight height, eye relief and muzzle, measured from the trigger.
export const GUNS = { enfield: { muz: .79, sy: .0785, eye: .25 }, thompson: { muz: .52, sy: .0625, eye: .24 }, webley: { muz: .2, sy: .0585, eye: .44 }, piat: { muz: .6, sy: .1, eye: .36, sx: -.045 } };
export const KITS = { assam: 1, dogra: 1, dorset: 1, japan: 1 };
const near = (v, t, e = .004) => Math.abs(v - t) < e;
const PARTS = {
  thompson: { mag: c => c.y < -.055 && near(c.z, .096, .008), bolt: c => c.x < -.025 && near(c.z, .02) },
  enfield: { bolt: (c, s) => (near(c.y, .032) && c.z < 0 && near(c.x, 0) && s.x < .03) || (c.x < -.02 && c.z < -.03) },
  webley: { barrel: c => c.z > .015 && c.y > -.006 }
};
export function viewGun(kind, kit) {
  const group = new T.Group(), am = cloth(new T.MeshStandardMaterial({ normalMap: X['body_n.jpg'], map: X[`body_${kit}.jpg`], roughness: .85, color: armsTex(kit).then ? 0x2e2f22 : 0xffffff }), 74), t = armsTex(kit), M = std(kind), P = {}; t.then ? t.then(t => { am.map = t; am.color.setHex(0xffffff); am.needsUpdate = true }) : am.map = t;
  let body = G[kind]; for (const k in PARTS[kind]) { const [rest, part] = split(kind + '_' + k, body, PARTS[kind][k]); body = rest; const h = new T.Group(); h.add(new T.Mesh(part, M)); group.add(h); P[k] = h } group.add(new T.Mesh(body, M));
  const [right, left] = split('hands_' + (kind === 'webley' || kind === 'piat' ? 'thompson' : kind), G['arms_' + (kind === 'webley' || kind === 'piat' ? 'thompson' : kind)], c => c.x > .1); P.left = new T.Mesh(left, am); P.right = new T.Mesh(kind === 'webley' ? G.arms_webley : right, am); P.left.visible = kind !== 'webley'; if (kind === 'piat') { P.bomb = new T.Mesh(G.bomb, std('bomb')); P.bomb.position.set(0, .042, .5); group.add(P.bomb) } group.add(P.left, P.right);
  if (kind === 'enfield') { const br = new T.MeshStandardMaterial({ color: 0x9a7f48, metalness: .8, roughness: .42 }), c = P.clip = new T.Group(); for (let i = 0; i < 5; i++) { const q = new T.Mesh(new T.CylinderGeometry(.0052, .0056, .056, 8).rotateX(Math.PI / 2), br), n = new T.Mesh(new T.CylinderGeometry(.0018, .0039, .022, 8).rotateX(Math.PI / 2), br); q.position.set(0, i * .0115, .04); n.position.set(0, i * .0115, .078); c.add(q, n) } c.visible = false; group.add(c) }
  if (P.barrel) { P.barrel.position.set(0, -.012, .05); P.barrel.children[0].position.set(0, .012, -.05) } if (P.bolt && kind === 'enfield') { P.bolt.position.set(0, .032, 0); P.bolt.children[0].position.set(0, -.032, 0) }
  group.userData = P; group.rotation.y = Math.PI; return group
}
let swordG; export function sword() { swordG ||= (() => { const S = 0xb9bdc0, a = []; for (let i = 0; i < 7; i++) a.push(box(.006, .028 - i * .0012, .108, 0, .0006 * i * i, .16 + i * .1, S, -.012 * i)); a.push(post(.037, .037, .008, 0, 0, .1, 0x6b5322, 14, Math.PI / 2), limb([0, 0, -.13], [0, 0, .09], .016, .015, 0x2a2119, 8)); return merge(a) })(); const m = new T.Mesh(swordG, new T.MeshStandardMaterial({ vertexColors: true, metalness: .55, roughness: .35 })); m.castShadow = true; return m }
let tubeG; export function knee() { tubeG ||= merge([limb([0, .05, 0], [0, .42, .3], .032, .032, 0x33352c, 10), box(.12, .03, .1, 0, .015, -.03, 0x3a3a30), limb([.03, .1, 0], [.09, .2, .05], .01, .01, 0x4a4a40)]); const m = new T.Mesh(tubeG, new T.MeshStandardMaterial({ vertexColors: true, metalness: .4, roughness: .6 })); m.castShadow = true; return m }
export const mills = () => G.mills;
export const soldier = (kit, gun, low, seed, rank) => man(kit, gun, low, seed, rank);
export const pose = animate;
/* The Lee. Wheels turn, and the track is separate links laid round them, 74 a side */
const LW = { rw: [1.79, 1.05, .37, -.37, -1.05, -1.79], ret: [1.24, -.18, -1.6] }; let run;
function leeRun() {
  if (run) return run; const a = (cz, cy, R, f, t, n = 14) => [...Array(n + 1)].map((_, i) => [cz + Math.cos(f + (t - f) * i / n) * R, cy + Math.sin(f + (t - f) * i / n) * R]), P = [[-2, .9]]; for (let i = 0; i <= 26; i++) { const z = -1.7 + i / 26 * 3.4; P.push([z, 1.0 - .03 * Math.sin((z + .18) / 1.42 * Math.PI) ** 2]) } P.push(...a(2.28, .68, .34, 1.45, -1), [1.79, .03], [.9, .03], [0, .03], [-.9, .03], [-1.79, .03], ...a(-2.28, .6, .31, -2.15, -4.55), [-2, .9]);
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return run = { P, L, len: L[L.length - 1], n: 74 }
}
const l1 = new Float32Array(16);
export function leeTank() {
  const g = new T.Group(), P = G.lee_p, M = std('lee'), W = leeRun(), add = (n, x, y, z, to = g) => { const m = new T.Mesh(P[n], M); m.position.set(x, y, z); to.add(m); return m }, many = (n, k) => { const m = new T.InstancedMesh(P[n], M, k); m.frustumCulled = false; g.add(m); return m };
  add('hull', 0, 0, 0); const gun = add('gun', -.8, 1.56, 1.55), tur = add('tur', .42, 2.12, .1), rw = many('rw', 12), ret = many('ret', 6), link = many('link', W.n * 2), end = [[1, 'spk', .68, 2.28], [-1, 'spk', .68, 2.28], [1, 'idl', .6, -2.28], [-1, 'idl', .6, -2.28]].map(([s, n, y, z]) => { const m = add(n, s * 1.16, y, z); m.sd = s > 0 ? 0 : 1; m.R = n === 'spk' ? .34 : .31; return m });
  gun.rest = 1.55; g.traverse(o => { o.castShadow = o.receiveShadow = true }); const go = [0, 0], put = (m, i, x, y, z, r) => { const c = Math.cos(r), s = Math.sin(r), e = l1; e.fill(0); e[0] = 1; e[5] = c; e[6] = s; e[9] = -s; e[10] = c; e[12] = x; e[13] = y; e[14] = z; e[15] = 1; m.instanceMatrix.array.set(e, i * 16) };
  const roll = (a, b) => { // how far each side has run, in metres: left, right
    go[0] += a; go[1] += b; for (const q of [0, 1]) { const x = q ? -1.16 : 1.16, d0 = go[q]; LW.rw.forEach((z, i) => put(rw, q * 6 + i, x, .305, z, d0 / .254)); LW.ret.forEach((z, i) => put(ret, q * 3 + i, x, .88, z, -d0 / .09)); let i = 1; const off = ((d0 % W.len) + W.len) % W.len / W.len * W.n, fr = off - Math.floor(off);
      for (let k = 0; k < W.n; k++) { const d = (k + fr) / W.n * W.len; while (W.L[i] < d && i < W.L.length - 1) i++; const A = W.P[i - 1], B = W.P[i], u = (d - W.L[i - 1]) / (W.L[i] - W.L[i - 1] || 1), C = W.P[Math.min(i + 1, W.P.length - 1)], tz = (B[0] - A[0]) * (1 - u * .5) + (C[0] - B[0]) * u * .5, ty = (B[1] - A[1]) * (1 - u * .5) + (C[1] - B[1]) * u * .5, l = Math.hypot(tz, ty) || 1, Z = tz / l, Y = ty / l, e = l1; e.fill(0); e[0] = Z * 0 + 1; e[5] = -Z; e[6] = Y; e[9] = Y; e[10] = Z; e[0] = -1; e[12] = x; e[13] = A[1] + (B[1] - A[1]) * u; e[14] = A[0] + (B[0] - A[0]) * u; e[15] = 1; link.instanceMatrix.array.set(e, (q * W.n + k) * 16) } }
    for (const m of end) m.rotation.x = go[m.sd] / m.R; rw.instanceMatrix.needsUpdate = ret.instanceMatrix.needsUpdate = link.instanceMatrix.needsUpdate = true
  }; roll(0, 0); return { g, gun, tur, roll }
}
export function plane(kind) {
  const dak = kind === 'dakota', C = dak ? 0x4a4e38 : 0x5c6244, U = 0x8d9a9c, a = dak ? [limb([0, 0, -9], [0, 0, 6.5], 1.0, 1.25, C, 12), limb([0, .3, 6], [0, -.1, 9], 1.15, .6, C, 12), box(29, .3, 3.3, 0, -.6, 1.5, C), box(28, .1, 3, 0, -.78, 1.5, U), box(8, .16, 1.8, 0, .5, -9, C), box(.2, 3.2, 2.2, 0, 1.9, -9.2, C, -.25), limb([-3.2, -.5, .5], [-3.2, -.4, 4.2], .75, .8, C, 10), limb([3.2, -.5, .5], [3.2, -.4, 4.2], .75, .8, C, 10), box(1.4, .5, .6, 0, 1, 7, 0x1c2530, .5)] : [limb([0, 0, -4.6], [0, .1, 3.6], .45, .68, C, 10), box(12, .16, 2.1, 0, -.35, 1, C), box(11.6, .06, 1.9, 0, -.46, 1, U), box(3.8, .1, 1.1, 0, .2, -4.4, C), box(.12, 1.5, 1.2, 0, .8, -4.5, C, -.2), ball(.5, 0, .6, .3, 0x26323a, .7, .7, 1.7)];
  for (const s of [-1, 1]) a.push(post(dak ? 1.1 : .75, dak ? 1.1 : .75, .02, s * (dak ? 11 : 4.4), dak ? -.43 : -.25, 1, 0x3b5a8a, 16), post(dak ? .5 : .3, dak ? .5 : .3, .03, s * (dak ? 11 : 4.4), dak ? -.42 : -.24, 1, 0xd8dcdc, 12));
  const g = new T.Group(), M = new T.MeshStandardMaterial({ vertexColors: true, roughness: .7 }); g.add(new T.Mesh(merge(a), M)); g.userData.props = (dak ? [[-3.2, -.4, 5.1], [3.2, -.4, 5.1]] : [[0, .1, 4.3]]).map(p => { const q = new T.Mesh(new T.CircleGeometry(dak ? 1.7 : 1.5, 20), new T.MeshBasicMaterial({ color: 0x222222, transparent: true, opacity: .25, side: T.DoubleSide })); q.position.set(...p); g.add(q); return q }); return g
}
export const stretcher = () => merge([limb([-.3, .18, -1.1], [-.3, .18, 1.1], .025, .025, WOOD), limb([.3, .18, -1.1], [.3, .18, 1.1], .025, .025, WOOD), box(.56, .02, 1.8, 0, .17, 0, 0x7d7a58)]);
export const jeep = () => { const C = 0x4d5236, K = 0x191919, a = [box(1.4, .45, 3.1, 0, .72, 0, C), box(1.35, .3, 1, 0, 1.05, 1.05, C), box(1.3, .5, .04, 0, 1.45, .5, 0x2c3a3c, -.12), box(1.2, .3, .1, 0, 1.1, -.5, 0x6b6746), box(1.42, .5, .06, 0, 1, 1.58, C)]; for (const x of [-.68, .68]) for (const z of [-1.05, 1.05]) a.push(post(.37, .37, .2, x, .37, z, K, 14, 0, Math.PI / 2)); return merge(a) };
