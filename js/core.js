// Shared helpers: maths, seeded noise, geometry building, sound.
export let T; // the three.js module, set once it has loaded
export const setThree = m => { T = m };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) };
export const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.random() * a.length | 0];
export const hyp = Math.hypot;
export const isTouch = matchMedia('(pointer:coarse)').matches;
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const hash = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296 };
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v)
}
export const fbm = (x, y, o = 4) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= .5 } return s };
export function segDist(px, pz, s) {
  const dx = s[2] - s[0], dz = s[3] - s[1], t = clamp(((px - s[0]) * dx + (pz - s[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1);
  return hyp(px - s[0] - dx * t, pz - s[1] - dz * t)
}

/* Geometry: small coloured pieces merged into one mesh so each soldier costs few draw calls. */
export function piece(geo, color, m) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) g.applyMatrix4(m);
  const n = g.attributes.position.count, c = new Float32Array(n * 3), k = new T.Color(color);
  for (let i = 0; i < n; i++) { c[i * 3] = k.r; c[i * 3 + 1] = k.g; c[i * 3 + 2] = k.b }
  g.setAttribute('color', new T.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g
}
const E = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)).setPosition(x, y, z);
export const box = (w, h, d, x, y, z, c, rx, ry, rz) => piece(new T.BoxGeometry(w, h, d), c, E(x, y, z, rx, ry, rz));
export const tube = (r1, r2, len, x, y, z, c, seg = 8, rx = 0) => piece(new T.CylinderGeometry(r1, r2, len, seg), c, E(x, y, z, Math.PI / 2 + rx));
export const post = (r1, r2, h, x, y, z, c, seg = 8, rx = 0, rz = 0) => piece(new T.CylinderGeometry(r1, r2, h, seg), c, E(x, y, z, rx, 0, rz));
export const ball = (r, x, y, z, c, sx = 1, sy = 1, sz = 1, seg = 10) => piece(new T.SphereGeometry(r, seg, Math.max(5, seg * .7 | 0)).scale(sx, sy, sz), c, E(x, y, z));
export function limb(a, b, r1, r2, c, seg = 7) {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const g = new T.CapsuleGeometry(1, L / ((r1 + r2) / 2), 2, seg); const p = g.attributes.position, r = (r1 + r2) / 2;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) * r, k = lerp(r1, r2, clamp(y / L + .5, 0, 1)); p.setXYZ(i, p.getX(i) * k, y, p.getZ(i) * k) }
  g.computeVertexNormals();
  return piece(g, c, new T.Matrix4().compose(A.add(B).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()), new T.Vector3(1, 1, 1)))
}
export const lathe = (pts, x, y, z, c, seg = 14) => piece(new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), seg), c, E(x, y, z));
export function merge(list) {
  let n = 0; for (const g of list) n += g.attributes.position.count;
  const out = new T.BufferGeometry();
  for (const k of ['position', 'normal', 'color']) { const a = new Float32Array(n * 3); let o = 0; for (const g of list) { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length } out.setAttribute(k, new T.BufferAttribute(a, 3)) }
  for (const g of list) g.dispose(); out.computeBoundingSphere(); return out
}

/* Sound: recorded weapons, explosions and voices, decoded once and placed in the world by distance and direction. */
const VAR = { thompson: 3, enfield: 3, arisaka: 3, webley: 2, bren: 2, mg: 2, boom: 3, far: 4, step: 6, die: 8, yell: 6, hurt: 3, whiz: 4 };
export const snd = {
  ctx: null, vol: .8, lx: 0, lz: 0, lyaw: 0, B: {}, raw: null, loops: {}, last: {}, mute: 0,
  start() {
    if (this.ctx) { this.ctx.resume?.(); return } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = this.ctx = new A(); this.out = c.createGain(); this.out.gain.value = this.vol; this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000; const lim = c.createDynamicsCompressor(); lim.threshold.value = -16; lim.ratio.value = 5; lim.attack.value = .002; lim.release.value = .18; this.out.connect(this.lp).connect(lim).connect(c.destination);
    const n = c.sampleRate * 2.2 | 0, ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const t = i / n; y += ((Math.random() * 2 - 1) - y) * (.5 - t * .4); q[i] = y * Math.pow(1 - t, 2.6) * (i < 1500 ? i / 1500 : 1) * (1 + 1.6 * Math.exp(-(((i / c.sampleRate - .34 - k * .05) / .05) ** 2)) + 1.1 * Math.exp(-(((i / c.sampleRate - .78 + k * .06) / .08) ** 2))) } } this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = .55; this.rev.connect(rg).connect(this.out);
    for (const k in this.raw || {}) { const s = atob(this.raw[k]), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); c.decodeAudioData(b.buffer).then(q => { this.B[k] = q; for (const l in this.loops) if (this.loops[l].want === k) { const w = this.loops[l]; delete this.loops[l]; this.loop(l, true, k, w.gain, w.rate) } }).catch(() => { }) } this.raw = null
  },
  setVol(v) { this.vol = v; if (this.out) this.out.gain.value = v },
  play(name, o = {}) {
    const c = this.ctx; if (!c) return; const n = VAR[name] ? name + (Math.random() * VAR[name] | 0) : name, b = this.B[n]; if (!b) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = (o.rate || 1) * (1 + (Math.random() - .5) * (o.vary ?? .06)); let t = c.currentTime + (o.delay || 0), v = o.gain ?? 1;
    if (o.x !== undefined) { const dx = o.x - this.lx, dz = o.z - this.lz, d = hyp(dx, dz), f = c.createBiquadFilter(), p = c.createStereoPanner?.(), rf = o.ref || 14; f.type = 'lowpass'; f.frequency.value = Math.max(700, 17000 / (1 + d * (o.dull ?? .05))); v *= rf / (rf + d); t += d / 340; g.gain.value = v; s.connect(f).connect(g); const e = p || g; if (p) { p.pan.value = d < 1 ? 0 : clamp((dx * Math.cos(this.lyaw) - dz * Math.sin(this.lyaw)) / d, -1, 1) * .85; g.connect(p) } e.connect(this.out); if (o.wet !== 0) { const w = c.createGain(); w.gain.value = (o.wet ?? .5) * Math.min(1.6, .5 + d * .03); e.connect(w).connect(this.rev) } }
    else { g.gain.value = v; s.connect(g).connect(this.out); if (o.wet) { const w = c.createGain(); w.gain.value = o.wet; g.connect(w).connect(this.rev) } } s.start(t); return s
  },
  ok(k, gap) { const t = this.ctx?.currentTime || 0; if (t - (this.last[k] || -9) < gap) return false; this.last[k] = t; return true },
  shot(kind, x, z, mine) { if (mine) this.play(kind, { gain: .85, wet: .5, vary: .05 }); else if (kind === 'cannon') this.play('cannon', { x, z, gain: 1.6, ref: 40, wet: 1 }); else if (this.ok(kind, .045)) this.play(kind, { x, z, gain: .95, ref: 12, wet: .7 }) },
  boom(x, z, s = 1) { this.play('boom', { x, z, gain: 1.7 * s, ref: 26, wet: 1.1, vary: .16, dull: .035 }) },
  far() { this.play('far', { gain: rand(.12, .42), vary: .3 }) }, whizz() { this.play('whiz', { gain: rand(.3, .6), vary: .3 }) },
  click(f) { this.play(f > 2500 ? 'dry' : 'case1', { gain: .22 }) }, thud(x, z) { this.play('step', { x, z, gain: .8, rate: .7 }) }, hit() { this.play('case3', { gain: .3, rate: 1.5 }) },
  whistle() { const c = this.ctx; if (!c) return; const t = c.currentTime, o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), g = c.createGain(); o.frequency.value = 2350; o.type = 'triangle'; l.frequency.value = 38; lg.gain.value = 190; l.connect(lg).connect(o.frequency); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.13, t + .04); g.gain.setValueAtTime(.13, t + .75); g.gain.linearRampToValueAtTime(.0001, t + .9); o.connect(g).connect(this.out); g.connect(this.rev); o.start(t); l.start(t); o.stop(t + 1); l.stop(t + 1) },
  incoming(x, z, d = 1.3) { const c = this.ctx; if (!c) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = 12 / (12 + hyp(x - this.lx, z - this.lz)); o.type = 'sawtooth'; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(330, t + d); const lp = c.createBiquadFilter(); lp.type = 'bandpass'; lp.Q.value = 7; lp.frequency.setValueAtTime(1500, t); lp.frequency.exponentialRampToValueAtTime(330, t + d); g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.18 * f + .02, t + d * .85); g.gain.linearRampToValueAtTime(0, t + d); o.connect(lp).connect(g).connect(this.out); g.connect(this.rev); o.start(t); o.stop(t + d) },
  hurt() { this.play('hurt', { gain: .7 }) }, step(run) { this.play('step', { gain: run ? .34 : .17, vary: .25 }) },
  deafen(s) { const c = this.ctx; if (!c) return; const t = c.currentTime; this.lp.frequency.cancelScheduledValues(t); this.lp.frequency.setValueAtTime(lerp(9000, 420, s), t); this.lp.frequency.exponentialRampToValueAtTime(20000, t + 1.2 + s * 2.6); if (s > .5) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 4300; g.gain.setValueAtTime(.035 * s, t); g.gain.exponentialRampToValueAtTime(.0002, t + 3.4); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 3.5) } },
  loop(name, on, key = name, gain = .1, rate = 1) { if (!this.ctx) return; const l = this.loops[name]; if (on && !l) { const b = this.B[key]; if (!b) { this.loops[name] = { want: key, gain, rate }; return } const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; g.gain.value = 0; g.gain.linearRampToValueAtTime(gain, c.currentTime + .6); s.connect(g).connect(this.out); s.start(); this.loops[name] = { s, g } } else if (on && l.g) { l.g.gain.setTargetAtTime(gain, this.ctx.currentTime, .1); l.s.playbackRate.setTargetAtTime(rate, this.ctx.currentTime, .15) } else if (on) l.gain = gain; else if (l) { l.s?.stop(); delete this.loops[name] } },
  // Spoken lines: decoded the first time they are needed
  V: null, vc: {}, cur: null, curT: 0,
  loadVoice() { fetch('./a/voice.json').then(r => r.json()).then(v => { this.V = v }).catch(() => { }) },
  vox(group, text, o = {}) {
    const c = this.ctx; if (!c || !this.V || this.voxOff) return 0; const L = this.V.i[group + '|' + (text[0] === '@' ? text : text.toLowerCase().replaceAll('’', '').replace(/[^a-z{}]+/g, ' ').trim())]; if (!L?.length) return 0; const id = L[(o.man ?? (Math.random() * L.length | 0)) % L.length]; if (!o.free) { this.cur?.stop?.(); this.cur = null }
    const go = b => { this.B['v_' + id] = b; const s = this.play('v_' + id, { vary: 0, gain: 1, ref: 9, wet: .25, dull: .03, ...o }); if (!o.free) { this.cur = s; this.curT = c.currentTime + b.duration } }; const b = this.B['v_' + id]; if (b) { go(b); return b.duration } if (!this.V.c[id]) return 1.2; const q = atob(this.V.c[id]), u = new Uint8Array(q.length); for (let i = 0; i < q.length; i++) u[i] = q.charCodeAt(i); c.decodeAudioData(u.buffer).then(go).catch(() => { }); return q.length / 6000 },
  talking() { return this.ctx && this.ctx.currentTime < this.curT },
  quiet() { for (const k in this.loops) this.loop(k, false) }
};
