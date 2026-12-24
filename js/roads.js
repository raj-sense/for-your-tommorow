// Mountain roads: a centre line, the hillside built around it, and quick look-ups for driving.
import { clamp, lerp, smooth, fbm, hyp } from './core.js';

export function makeRoad(P, o) { // P: [x, z] control points; o: y0, y1 heights, slope of the hill, up: which way the hill rises
  const S = [], cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); let pv = null, acc = 0, next = 0;
  for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < 120; k++) { const t = k / 120, x = cr(a[0], b[0], c[0], d[0], t), z = cr(a[1], b[1], c[1], d[1], t); if (pv) acc += hyp(x - pv[0], z - pv[1]); pv = [x, z]; if (acc >= next) { S.push({ x, z, s: S.length * 2 }); next += 2 } } }
  const n = S.length, len = (n - 1) * 2, W = o.width || 4.1; S.forEach((q, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(n - 1, i + 1)], l = hyp(b.x - a.x, b.z - a.z) || 1; q.tx = (b.x - a.x) / l; q.tz = (b.z - a.z) / l; const u = q.s / len; q.y = lerp(o.y0, o.y1, u) + Math.sin(q.s * .021 + 1) * (o.wave ?? 1.6) + (fbm(q.s * .02, 5, 2) - .5) * 2; const w = o.up === 'left' ? [q.tz, -q.tx] : o.up; q.ux = w[0]; q.uz = w[1] });
  for (let k = 0; k < 3; k++) { const y = S.map((q, i) => (S[Math.max(0, i - 3)].y + q.y + S[Math.min(n - 1, i + 3)].y) / 3); S.forEach((q, i) => { q.y = y[i] }) }
  if (o.flat) { const [a, b] = o.flat, y = S[Math.round((a + b) / 4)].y; for (const q of S) q.y = lerp(q.y, y, smooth(a - 40, a, q.s) * smooth(b + 34, b, q.s)) }
  const C = S.filter((_, i) => i % 5 === 0), B = new Map(), key = (i, j) => i * 4096 + j; for (const q of S) { const k = key(Math.floor(q.x / 14), Math.floor(q.z / 14)); (B.get(k) || B.set(k, []).get(k)).push(q) }
  const R = { S, len, W };
  R.at = s => { const u = clamp(s / 2, 0, n - 1.001), i = u | 0, t = u - i, a = S[i], b = S[i + 1], tx = lerp(a.tx, b.tx, t), tz = lerp(a.tz, b.tz, t); return { x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t), y: lerp(a.y, b.y, t), yaw: Math.atan2(tx, tz), tx, tz } };
  R.pt = (s, l = 0) => { const q = R.at(s); return [q.x + q.tz * l, q.z - q.tx * l] }; // l metres to the left of the direction of travel
  R.near = (x, z, all) => { let b = null, bd = all ? 1e9 : 26 * 26; if (all) { for (const q of S) { const d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; b = q } } } else { const I = Math.floor(x / 14), J = Math.floor(z / 14); for (let i = I - 2; i <= I + 2; i++) for (let j = J - 2; j <= J + 2; j++) { const L = B.get(key(i, j)); if (L) for (const q of L) { const d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; b = q } } } } if (!b) return null; const dx = x - b.x, dz = z - b.z, al = clamp(dx * b.tx + dz * b.tz, -1.2, 1.2), lat = dx * b.tz - dz * b.tx, d = hyp(dx - b.tx * al, dz - b.tz * al), i = b.s / 2, c = S[clamp(i + Math.sign(al || 1), 0, n - 1)]; return { q: b, d, lat, s: b.s + al, y: lerp(b.y, c.y, Math.abs(al) / 2), up: dx * b.ux + dz * b.uz } };
  const base = (x, z) => { let sw = 0, sh = 0; for (const q of C) { const dx = x - q.x, dz = z - q.z, w = 1 / (dx * dx + dz * dz + 40) ** 2, e = dx * q.ux + dz * q.uz; sh += w * (q.y + o.slope * clamp(e, -90, 90) * (e < 0 ? 1.15 : 1)); sw += w } return sh / sw };
  R.height = (x, z) => {
    const k = R.near(x, z), d = k ? k.d : 26, rough = smooth(7, 34, d); let h = base(x, z) + (fbm(x * .028 + 3, z * .028, 4) - .5) * (o.rough || 13) * rough + (fbm(x * .11, z * .11 + 8, 3) - .5) * 2.4 * smooth(5, 14, d);
    if (k && d < 24) { const e = clamp(k.up / (d + .01), -1, 1); h += (e > 0 ? 3 : 1.6) * e * smooth(W + .6, 9.5, d) * smooth(24, 12, d); const cy = k.y + (d < W ? .05 * (1 - (d / W) ** 2) - (Math.abs(d - .85) < .3 ? .035 : 0) : 0) - (e > .2 ? .32 * Math.exp(-(((d - W - 1.1) / .55) ** 2)) : 0); h = lerp(cy, h, smooth(W + .2, W + 7.5, d)) }
    return o.gully ? o.gully(x, z, h) : h
  };
  R.paint = (x, z, c) => { const k = R.near(x, z); if (!k || k.d > W + 1.6) return 0; const n2 = fbm(x * .6, z * .6, 3), rut = Math.exp(-(((k.d - .86) / .3) ** 2)); c.setRGB(1, .93, .84).multiplyScalar((o.tone || 1) * (.8 + n2 * .55) * (1 - rut * .3)); return smooth(W + 1.6, W - .3, k.d + (n2 - .5) * 1.6) };
  return R
}

/* South of Maram: hairpins down to the Karong bridge */
const gz = -145; // the river runs east to west here
export const KARONG = makeRoad([[-150, 186], [-80, 168], [0, 178], [80, 158], [138, 118], [112, 74], [40, 76], [-40, 94], [-120, 74], [-156, 24], [-112, -22], [-34, -16], [46, 6], [118, -8], [150, -58], [98, -98], [34, -80], [-14, -86], [-34, -112], [-35, -141], [-36, -172], [-60, -198]], { y0: 96, y1: 13, slope: .27, up: [0, 1], rough: 15, tone: 1.02, flat: [1246, 1284], gully: (x, z, h) => { const c = gz + Math.sin(x * .03) * 5 * smooth(20, 50, Math.abs(x + 35)), d = Math.abs(z - c); return d > 24 ? h : lerp(Math.min(h, 6.2 + (fbm(x * .2, z * .2, 3) - .5) * 1.2), h, smooth(7, 13.5 + (fbm(x * .08, z * .08, 2) - .5) * 5, d)) } });
export const BRIDGE = { x: -35, z: gz, s: KARONG.near(-35, gz, true).s };
/* Kohima towards Jotsoma: round the spurs with the drop on one side */
export const JOTSOMA = makeRoad([[176, -160], [158, -104], [172, -46], [138, 8], [78, 2], [44, -46], [-8, -74], [-62, -40], [-70, 20], [-28, 62], [-36, 114], [-90, 136], [-142, 102], [-162, 44], [-178, -24], [-198, -60]], { y0: 74, y1: 46, slope: .42, up: 'left', rough: 16, tone: 1.1, wave: 2.2 });
