// A falling body: fifteen joints, sticks between them, gravity and the ground. Bones then follow the joints.
import { T, rand } from './core.js';
const J = { pel: 'Bip01_Pelvis', che: 'Bip01_Neck', hea: 'Bip01_Head', ls: 'Bip01_L_UpperArm', le: 'Bip01_L_Forearm', lh: 'Bip01_L_Hand', rs: 'Bip01_R_UpperArm', re: 'Bip01_R_Forearm', rh: 'Bip01_R_Hand', lt: 'Bip01_L_Thigh', lk: 'Bip01_L_Calf', lf: 'Bip01_L_Foot', rt: 'Bip01_R_Thigh', rk: 'Bip01_R_Calf', rf: 'Bip01_R_Foot' }, K = Object.keys(J);
const S = [['pel', 'che'], ['che', 'hea'], ['che', 'ls'], ['che', 'rs'], ['ls', 'rs'], ['ls', 'le'], ['le', 'lh'], ['rs', 're'], ['re', 'rh'], ['pel', 'lt'], ['pel', 'rt'], ['lt', 'rt'], ['lt', 'lk'], ['lk', 'lf'], ['rt', 'rk'], ['rk', 'rf'], ['ls', 'lt'], ['rs', 'rt'], ['ls', 'rt'], ['rs', 'lt'], ['hea', 'ls'], ['hea', 'rs']], MIN = [['hea', 'pel', .55], ['lh', 'pel', .16], ['rh', 'pel', .16], ['lf', 'lt', .38], ['rf', 'rt', .38], ['lk', 'rk', .13], ['lf', 'rf', .14], ['lk', 'che', .38], ['rk', 'che', .38]];
const RAD = { pel: .13, che: .13, hea: .11, ls: .1, rs: .1, le: .06, re: .06, lh: .05, rh: .05, lt: .11, rt: .11, lk: .07, rk: .07, lf: .07, rf: .07 };
export class Ragdoll {
  constructor(m, w, imp, lift = 0, spin = 1) {
    this.m = m; this.w = w; this.t = 0; this.still = 0; m.root.updateMatrixWorld(true); this.P = {}; const v = new T.Vector3(); for (const k of K) { m.by[J[k]].getWorldPosition(v); this.P[k] = { p: v.clone(), q: v.clone(), r: RAD[k] } }
    this.D = S.map(([a, b]) => [this.P[a], this.P[b], this.P[a].p.distanceTo(this.P[b].p)]); const up = { hea: 1.2, che: 1, ls: 1, rs: 1, le: .8, re: .8, lh: .7, rh: .7, pel: .55, lt: .5, rt: .5, lk: .15, rk: .15, lf: 0, rf: 0 }, h = 1 / 60;
    for (const k of K) { const s = up[k], P = this.P[k]; P.q.x -= (imp.x * s + rand(-.3, .3) * spin) * h; P.q.z -= (imp.z * s + rand(-.3, .3) * spin) * h; P.q.y -= (lift * (.6 + s * .5) + (k === 'pel' ? -.6 : 0)) * h }
    const F = this.frames(); this.B = {}; const W = (n) => m.by[n].getWorldQuaternion(new T.Quaternion()); this.r0 = { pel: F.pel.clone().invert().multiply(W('Bip01')), che: F.che.clone().invert().multiply(W('Bip01_Spine1')) }; this.limb = []; for (const [n, a, b] of [['Bip01_Neck', 'che', 'hea'], ['Bip01_L_UpperArm', 'ls', 'le'], ['Bip01_L_Forearm', 'le', 'lh'], ['Bip01_R_UpperArm', 'rs', 're'], ['Bip01_R_Forearm', 're', 'rh'], ['Bip01_L_Thigh', 'lt', 'lk'], ['Bip01_L_Calf', 'lk', 'lf'], ['Bip01_R_Thigh', 'rt', 'rk'], ['Bip01_R_Calf', 'rk', 'rf']]) this.limb.push({ n, a, b, d: this.P[b].p.clone().sub(this.P[a].p).normalize(), q: W(n) });
    m.by.Bip01.getWorldPosition(v); this.off = v.sub(this.P.pel.p).applyQuaternion(F.pel.clone().invert()); this.acc = 0
  }
  frames() { const P = this.P, f = (l, r, u0, u1) => { const x = l.p.clone().sub(r.p).normalize(), y = u1.p.clone().sub(u0.p).normalize(), z = x.clone().cross(y).normalize(); x.crossVectors(y, z); return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)) }; return { pel: f(P.lt, P.rt, P.pel, P.che), che: f(P.ls, P.rs, P.pel, P.che) } }
  push(x, y, z, f) { this.still = 0; for (const k of K) { const p = this.P[k], d = Math.hypot(p.p.x - x, p.p.z - z) + .3, s = f / d / 60; p.q.x -= (p.p.x - x) / d * s; p.q.z -= (p.p.z - z) / d * s; p.q.y -= s * .7 } }
  step(dt) {
    if (this.still > .7 || this.t > 9) return; this.t += dt; this.acc = Math.min(.1, this.acc + dt); let mv = 0; const h = 1 / 60; while (this.acc >= h) {
      this.acc -= h; for (const k of K) { const P = this.P[k], p = P.p, q = P.q, vx = (p.x - q.x) * .992, vy = (p.y - q.y) * .995, vz = (p.z - q.z) * .992; q.copy(p); p.x += vx; p.y += vy - 9.8 * h * h; p.z += vz; mv = Math.max(mv, Math.abs(vx) + Math.abs(vy) + Math.abs(vz)) }
      for (let i = 0; i < 7; i++) { for (const [a, b, l] of this.D) { const dx = b.p.x - a.p.x, dy = b.p.y - a.p.y, dz = b.p.z - a.p.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5, s = (d - l) / d * .5; a.p.x += dx * s; a.p.y += dy * s; a.p.z += dz * s; b.p.x -= dx * s; b.p.y -= dy * s; b.p.z -= dz * s } for (const [a, b, l] of MIN) { const A = this.P[a].p, B = this.P[b].p, dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5; if (d < l) { const s = (d - l) / d * .5; A.x += dx * s; A.y += dy * s; A.z += dz * s; B.x -= dx * s; B.y -= dy * s; B.z -= dz * s } }
        for (const k of K) { const P = this.P[k], g = this.w.H(P.p.x, P.p.z) + P.r * .8; if (P.p.y < g) { P.p.y = g; P.q.x += (P.p.x - P.q.x) * .16; P.q.z += (P.p.z - P.q.z) * .16; if (P.q.y < g - .02) P.q.y = g } } }
    } if (mv < .0035) this.still += dt; else this.still = 0; this.pose()
  }
  pose() {
    const m = this.m, B = m.by, F = this.frames(), Q = new T.Quaternion(), pw = new T.Quaternion(), set = (n, q) => { B[n].parent.getWorldQuaternion(pw); B[n].quaternion.copy(pw.invert().multiply(q)); B[n].updateMatrixWorld(true) };
    const root = m.by.Bip01, v = this.off.clone().applyQuaternion(F.pel).add(this.P.pel.p); root.parent.updateMatrixWorld(true); root.position.copy(root.parent.worldToLocal(v)); root.updateMatrixWorld(true); set('Bip01', F.pel.clone().multiply(this.r0.pel)); set('Bip01_Spine1', F.che.clone().multiply(this.r0.che)); for (const l of this.limb) { const d = this.P[l.b].p.clone().sub(this.P[l.a].p).normalize(); set(l.n, Q.setFromUnitVectors(l.d, d).multiply(l.q)) }
  }
}
