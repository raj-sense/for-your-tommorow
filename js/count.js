// Anonymous play counts: how far people get and where they stop. No names, no accounts, no addresses. Can be turned off in Settings.
// Runs only on the public page. The numbers go to the maker's own collector and nowhere else.
const URL_ = 'https://for-your-tomorrow-stats.netlify.app/play', on = () => (window.__count ?? /(^|\.)(raj-sense\.github\.io|itch\.zone)$/.test(location.hostname)) && !window.__opt?.nocount && navigator.doNotTrack !== '1' && !navigator.globalPrivacyControl;
const id = Array.from(crypto.getRandomValues(new Uint8Array(9)), b => (b % 36).toString(36)).join(''), t0 = performance.now(), sec = () => Math.round((performance.now() - t0) / 1000);
const S = { v: 1, id, stage: 'loading', pct: 0, runs: [], briefs: 0, hid: 0 }; let run = null, last = '', f0 = 0, fps = [], game = () => null, isLive = () => false;
const day = () => { try { const k = 'kohima44.seen', n = +(localStorage.getItem(k) || 0) + 1; localStorage.setItem(k, n); return n } catch { return 1 } };
export function send() { if (!on()) return; S.sec = sec(); const b = JSON.stringify(S); if (b === last) return; last = b; try { navigator.sendBeacon?.(URL_, new Blob([b], { type: 'text/plain' })) } catch { } }
export const count = {
  init(o) { game = o.game; isLive = o.live; if (!on()) return; S.nth = Math.min(day(), 999); S.dev = o.touch ? 'phone' : 'laptop'; try { const r = document.referrer && new URL(document.referrer).hostname; S.ref = r && r !== location.hostname ? r.slice(0, 60) : '' } catch { S.ref = '' }
    setTimeout(send, 2500); addEventListener('visibilitychange', () => { if (document.hidden) { S.hid++; send() } }); addEventListener('pagehide', send); let e = 0; addEventListener('error', x => { if (e++ < 3) (S.err ||= []).push(String(x.message).slice(0, 90)) });
    setInterval(() => { const g = game(); if (!g || !run || run.out) return; if (g.step >= 0 && g.step !== run.step) { run.step = g.step; run.obj = (g.steps?.[g.step]?.obj || '').slice(0, 80); run.path.push([g.step, Math.round(run.t), run.obj]); if (run.path.length > 40) run.path.shift() } if (isLive() && !document.hidden) { run.t += 1; const n = g.frame - f0; if (n > 3 && n < 200) { fps.push(n); if (fps.length > 240) fps.shift(); run.fps = fps.slice().sort((a, b) => a - b)[fps.length >> 1] } } f0 = g.frame }, 1000) },
  load(p) { S.pct = Math.round(p * 100) }, stage(s) { S.stage = s; if (s === 'ready') S.ready = sec(); if (s.startsWith('blocked')) send() },
  brief(id) { S.briefs++; S.at = id; if (S.stage === 'ready') S.stage = 'briefing' },
  start(m, q) { S.stage = 'playing'; const c = m.free ? 'drive' : m.stand ? 'ridge' : m.id; if (run && !run.out) run.out = 'restart'; fps = []; run = { c, t: 0, step: -1, n: 0, obj: '', path: [], d: [], q }; S.runs.push(run); if (S.runs.length > 30) S.runs.shift(); setTimeout(() => { const g = game(); if (g && run) { run.n = g.steps?.length || 0; f0 = g.frame } }, 900); if (S.runs.length === 1) setTimeout(send, 1500) },
  fail() { const g = game(); if (run && g) run.d.length < 40 && run.d.push(g.step) }, win() { if (run) { run.out = 'win'; send() } }, leave() { if (run && !run.out) run.out = 'leave'; send() }
};
