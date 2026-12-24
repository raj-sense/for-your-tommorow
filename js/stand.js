// Hold the ridge: waves without end at the tennis court, a rank to choose, and one thing to ask for between attacks.
import { rand, pick, clamp, hyp, snd } from './core.js';

export const RANKS = {
  lieutenant: { n: 'Lieutenant', mates: 18, guns: 1, air: 0, k: .8, d: 'A platoon, two dozen men. One fire mission from the guns, and whatever you can beg after that.' },
  major: { n: 'Major', mates: 27, guns: 3, air: 1, k: 1, d: 'A company’s front. The mountain guns answer to you, and one pair of Hurricanes.' },
  brigadier: { n: 'Brigadier', mates: 33, guns: 5, air: 3, k: 1.35, d: 'Everything on call: guns, aircraft, more men in the trench. More of them come for you too.' }
};
export const MEN = [['assam', 'Assam Regiment'], ['dogra', 'Dogras'], ['dorset', 'Dorsets']], SKY = [['dusk', 'Evening'], ['night', 'Night'], ['rain', 'Monsoon']];
export const standing = H => (rank, kit, sky) => {
  const R = RANKS[rank], N = H.NAMES[kit], base = H.kohima(H.trench), def = { ...base, ...H.skies[sky], seed: 7 };
  const B = [[24, -14, 7], [25, 13, 7]], S = [[4, 34, 5], [12, 40, 5]], Nn = [[4, -34, 5], [12, -40, 5]], G = [-19, 0];
  return { id: 'stand', stand: true, rank, mates: R.mates, flank: c => c.x > -19 && Math.abs(c.z - 1) > 6, title: 'Hold the ridge', date: 'April 1944', place: 'The tennis court, Kohima', unit: { assam: '1st Battalion, The Assam Regiment', dogra: '1st Battalion, 17th Dogra Regiment', dorset: '2nd Battalion, The Dorsetshire Regiment' }[kit], who: `${R.n} ${{ assam: 'Arun Sen', dogra: 'Karan Katoch', dorset: 'Thomas Hale' }[kit]}`, kit, names: N, lang: kit === 'dorset' ? H.EN : H.H1, start: [-19, 2, -1.57], teaser: '', brief: [], after: [], def, guns: R.guns, air: R.air, hold: { x: -21, z: 0, r: 9, name: 'Trench' },
    steps: g => {
      let n = 0, st = 'rest', t = 0, raid = 0; g.wave_ = 0; const night = sky === 'night';
      const OPT = { men: ['Men from the reserve', 'Fill the gaps in the trench, and get the wounded back up', () => { for (const m of g.squad) if (m.state === 'down') g.raiseMan(m, true); g.topUp(9, [-20, 2]); g.muster(-20, 2); g.men_() }], guns: ['Two more fire missions', 'From the mountain guns at Jotsoma', () => { g.guns += 2 }], air: ['Two Hurricanes', 'Bombs and one pass with the guns', () => { g.air++ }], ammo: ['A supply drop', 'Full magazines and eight grenades', () => { g.dakota(-24, 6, () => { }); g.resupply(true); g.nadesLeft = 8; g.ammo() }], tea: ['Hot tea all round', 'You and your men stand up to more', () => { g.ease = Math.max(.4, g.ease * .82); g.p.hp = 100; for (const m of g.squad.concat(g.mates)) if (m.up) m.hp = Math.min(150, m.hp + 40) }], flare: ['Flares over the court', 'Light for the whole of the next attack', () => { g.lit = 1 }] };
      const ask = () => { const L = ['men', 'guns', 'air', 'ammo', 'tea', ...(night ? ['flare'] : [])], o = []; while (o.length < 3) { const k = o.length === 0 && g.mates.filter(m => m.up).length < R.mates * .6 ? 'men' : pick(L); if (!o.includes(k)) o.push(k) } g.offer(o.map(k => [OPT[k][0], OPT[k][1], () => { OPT[k][2](); g.ui() }])) };
      const go = () => { n++; g.wave_ = n; st = 'fight'; t = 0; g.ot = 0; g.offer(null); const k = R.k * (1 + (n - 1) * .24), Z = n < 3 ? [B] : [B, S, Nn], q = c => Math.max(1, Math.round(c * k)); document.getElementById('obj').textContent = `Attack ${n}`; g.toast(`Attack ${n}`); if (n > 1 && n % 2) g.shell(4 + n / 2 | 0, -13, 0, 17); g.wave([[q(8), 'rush'], [q(5), 'rifle']], B, 3, G); g.wave([[q(5), 'rush'], [q(3), 'rifle']], pick(Z), 16, G); if (n > 1) g.wave([[q(5), 'rush'], [q(2), 'rifle']], pick(Z), 28, G); if (n > 3) g.wave([[1 + (n > 7), 'mortar']], [[24, rand(-9, 9), 3]], 12); if (n % 4 === 0) g.later.push([g.time + 14, () => g.raid(1 + (n > 7))]); if (g.lit) { for (let i = 0; i < 4; i++) g.later.push([g.time + 2 + i * 22, () => g.flare(4, rand(-8, 8))]); g.lit = 0 } else if (night) g.later.push([g.time + 9, () => g.flare(5, 0)]) };
      g.M.tick = (g, dt) => { t += dt; if (st === 'fight' && t > 33 && g.clear()) { st = 'rest'; t = 0; g.opt.held?.(rank, n); g.say('', `Attack ${n} is beaten off.`, 4); document.getElementById('obj').textContent = 'Take what you need. They are forming up again'; g.p.hp = 100; g.resupply(); ask() } else if (st === 'rest' && n && t > 20) go() };
      return [{ obj: 'Get your men on the parapet', at: null, cp: [-20, 2], start() { n = 0; st = 'rest'; g.order('Go', 'all', [-17.5, 1], true); g.crateAt(-24, 3); g.later.push([g.time + 9, () => { if (!n) go() }]) }, done: () => !!g.never && g.clear() }]
    } }
};
export const picking = {
  offer(L) { this.picks = L; const b = document.getElementById('picks'); b.hidden = !L; if (!L) return; b.replaceChildren(...L.map(([t, d], i) => { const e = document.createElement('button'), k = document.createElement('kbd'), a = document.createElement('b'), s = document.createElement('span'); e.type = 'button'; k.textContent = i + 1; a.textContent = t; s.textContent = d; e.append(k, a, s); e.onclick = () => this.take(i); return e })) },
  take(i) { const p = this.picks?.[i]; if (!p) return; p[2](); this.toast(p[0]); snd.play('magin', { gain: .5 }); this.offer(null) }
};
