/* LatihUji — mesin aplikasi. Vanilla JS, tanpa build step, data disimpan di localStorage perangkat. */
{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L = ['A','B','C','D','E','F','G','H'];
const app = $('#app');
const ymd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
const fmtT = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s/60); return (m >= 60 ? Math.floor(m/60)+':'+String(m%60).padStart(2,'0') : m) + ':' + String(s%60).padStart(2,'0'); };
const shuffle = a => { a = a.slice(); for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const pct = (a, b) => b ? Math.round(100*a/b) : 0;
const ICON = {
  play:'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',
  stop:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0h-2a5 5 0 0 1-10 0zM11 18h2v3h-2z"/></svg>',
  flag:'<svg viewBox="0 0 24 24"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
  grid:'<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  spk:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 8a5 5 0 0 1 0 8"/></svg>'
};

/* ---------- penyimpanan ---------- */
const KEY = 'latihuji.v1', SKEY = 'latihuji.sess';
const DEF = { set:{ rate:0.95, accent:'', vW:'', vM:'', vN:'', hideListen:true, goal:30, target:{ itp:550, toeic:785, ibt:4.5, ielts:6.5, marlins:70 } },
  history:[], items:{}, vocab:{}, marks:{}, days:{}, recent:[], sessions:[] };
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e) { S = {}; }
S = Object.assign(structuredClone(DEF), S); S.set = Object.assign(structuredClone(DEF.set), S.set); S.set.target = Object.assign({}, DEF.set.target, S.set.target);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };

/* ---------- indeks bank soal ---------- */
const EX = { itp: TB.itp, ibt: TB.ibt, toeic: TB.toeic, ielts: TB.ielts, marlins: TB.marlins };
const EXK = Object.keys(EX);
const META = {
  itp:{ code:'PBT · ITP', min:310, max:677, step:1, label:'TOEFL ITP (310–677)', desc:'Format paper-based yang dipakai banyak kampus & instansi di Indonesia: Listening (Part A–C), Structure & Written Expression, Reading.' },
  ibt:{ code:'Format 2026', min:1, max:6, step:.5, label:'TOEFL iBT (band 1–6)', desc:'Format baru sejak 21 Januari 2026: lebih singkat, adaptif, dengan tugas baru (Complete the Words, Build a Sentence, Listen and Repeat, Take an Interview) dan skor band 1–6.' },
  toeic:{ code:'Listening & Reading', min:10, max:990, step:5, label:'TOEIC (10–990)', desc:'Tes bahasa Inggris dunia kerja: 7 part, 200 soal (100 Listening ±45 menit, 100 Reading 75 menit).' },
  ielts:{ code:'Academic', min:1, max:9, step:.5, label:'IELTS (band 1–9)', desc:'Tes untuk studi, kerja, dan migrasi ke luar negeri: Listening 4 part (40 soal), Reading 3 teks (40 soal), Writing Task 1 & 2, Speaking 3 bagian. Skor band 0–9 per bagian dan keseluruhan.' },
  marlins:{ code:'Untuk pelaut', min:0, max:100, step:1, label:'Marlins (%)', desc:'Tes bahasa Inggris maritim yang banyak diminta perusahaan pelayaran & agen pengawakan: Listening, Grammar, Vocabulary, Pronunciation, Reading, Time & Numbers. Skor berupa persentase; batas lulus ditentukan masing-masing perusahaan.' }
};
const U = {};              // uid -> entri
const BYEX = {};           // exam -> [entri]
const ctwParts = t => t.split(/\{\{(.*?)\|(.*?)\}\}/);
for (const [ek, ex] of Object.entries(EX)) {
  BYEX[ek] = [];
  for (const sec of ex.sections) for (const part of sec.parts) for (const g of part.groups) {
    const kind = g.kind || 'mcq';
    const list = g.items ? g.items.map((it, i) => ({ it, i, uid: g.items.length > 1 ? g.id + '#' + (i+1) : g.id })) : [{ it:null, i:0, uid:g.id }];
    for (const x of list) {
      const e = { uid:x.uid, ex:ek, sec, part, g, it:x.it, i:x.i, kind, pts: kind === 'ctw' ? (ctwParts(g.text).length - 1) / 3 : 1 };
      e.tag = x.it?.t || kind;
      U[e.uid] = e; BYEX[ek].push(e);
    }
  }
}
const ALL = Object.values(U);
/* Acak urutan opsi secara deterministik per soal agar sebaran kunci jawaban seimbang (A–D).
   Opsi berupa angka/harga/waktu dan Written Expression tidak diacak. */
(function balance() {
  const h = s => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
  for (const e of ALL) {
    if (e.kind !== 'mcq' || e.part.we || e.it._b || e.g.fixed) continue;
    const it = e.it; if (it.o.every(o => /^[\d$£€]/.test(o))) { it._b = 1; continue; }
    let seed = h(e.uid); const idx = it.o.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { seed = Math.imul(seed ^ (seed >>> 15), 2246822507) >>> 0; const j = seed % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    it.o = idx.map(i => it.o[i]); it.a = idx.indexOf(it.a); it._b = 1;
  }
})();

/* ---------- suara (Web Speech API) ---------- */
const TT = {
  voices: [], on: false, tok: null,
  ok: 'speechSynthesis' in window,
  load() { if (!this.ok) return; const f = () => { this.voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); }; f(); speechSynthesis.onvoiceschanged = () => { f(); if (location.hash === '#settings' && !/SELECT|INPUT/.test(document.activeElement?.tagName || '')) V.settings?.(); }; },
  voiceFor(sp) {
    const st = S.set, pref = { W:st.vW, M:st.vM, M2:st.vM, N:st.vN }[sp];
    if (pref) { const v = this.voices.find(v => v.name === pref); if (v) return v; }
    let pool = this.voices.filter(v => !st.accent || v.lang.replace('_','-').startsWith(st.accent)); if (!pool.length) pool = this.voices;
    const fem = /female|samantha|zira|aria|jenny|karen|victoria|susan|serena|moira|tessa|fiona|libby|sonia|natasha|ava|allison|google us english|emma|olivia/i;
    const mal = /\bmale|daniel|david|alex\b|fred|guy|mark|george|ryan|thomas|oliver|arthur|aaron|christopher|eric|james/i;
    const W = pool.filter(v => fem.test(v.name) && !/\bmale/i.test(v.name.replace(/female/i,''))), M = pool.filter(v => mal.test(v.name) && !/female/i.test(v.name));
    if (sp === 'W') return W[0] || pool[0];
    if (sp === 'M') return M[0] || pool[1] || pool[0];
    if (sp === 'M2') return M[1] || M[0] || pool[2] || pool[0];
    return pool.find(v => v !== W[0] && v !== M[0]) || W[1] || pool[0];
  },
  pitch: sp => ({ W:1.08, M:0.86, M2:0.72, N:1 }[sp] || 1),
  play(lines, { onLine, onEnd } = {}) {
    this.stop();
    if (!this.ok) { toast('Browser ini tidak mendukung suara (text-to-speech). Transkrip ditampilkan.'); onEnd && onEnd(false); return; }
    const q = [];
    lines.forEach(([sp, t], li) => (t.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [t]).forEach(s => s.trim() && q.push({ sp, s:s.trim(), li })));
    const tok = this.tok = {}; let i = 0, guard;
    const next = () => {
      clearTimeout(guard); if (tok !== this.tok) return;
      if (i >= q.length) { this.on = false; onEnd && onEnd(true); return; }
      const it = q[i++], u = new SpeechSynthesisUtterance(it.s), v = this.voiceFor(it.sp);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = S.set.rate; u.pitch = this.pitch(it.sp);
      onLine && onLine(it.li, it.sp);
      const gap = q[i] && q[i].li !== it.li ? 550 : 140; let fin = false;
      const done = () => { if (fin) return; fin = true; clearTimeout(guard); setTimeout(next, gap); };
      u.onend = u.onerror = done;
      const watch = () => { guard = setTimeout(() => { if (tok !== this.tok || fin) return; if (speechSynthesis.speaking || speechSynthesis.pending) watch(); else done(); }, 1500); };
      guard = setTimeout(watch, (it.s.split(' ').length * 450 / S.set.rate) + 2500);
      speechSynthesis.speak(u);
    };
    this.on = true; try { speechSynthesis.cancel(); } catch(e) {}
    setTimeout(next, 80);
  },
  say(t, sp = 'N') { this.play([[sp, t]]); },
  stop() { this.tok = {}; this.on = false; try { speechSynthesis.cancel(); } catch(e) {} }
};
TT.load();

/* ---------- skor & konversi ---------- */
const interp = (x, xs, ys) => { for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i-1] + (ys[i]-ys[i-1]) * (x-xs[i-1]) / (xs[i]-xs[i-1]); return ys[ys.length-1]; };
const SCALE = {
  itp: { L:[24,68], S:[20,68], R:[22,67], sec(k, p) { const [a,b] = this[k]; return Math.round(a + (b-a) * Math.pow(p, .92)); },
    total(m) { const k = ['L','S','R'].filter(x => m[x] != null); return k.length === 3 ? Math.round((m.L+m.S+m.R)*10/3) : null; },
    unit:'', range:'310–677', cefr: t => t >= 627 ? 'C1' : t >= 543 ? 'B2' : t >= 460 ? 'B1' : t >= 337 ? 'A2' : 'A1' },
  toeic: { sec(k, p) { const ys = k === 'L' ? [5,5,110,230,345,430,490,495] : [5,5,85,195,315,400,470,495]; return Math.round(interp(p,[0,.1,.3,.5,.7,.85,.95,1],ys)/5)*5; },
    total(m) { return m.L != null && m.R != null ? m.L + m.R : null; }, unit:'', range:'10–990',
    cefr: t => t >= 945 ? 'C1' : t >= 785 ? 'B2' : t >= 550 ? 'B1' : t >= 225 ? 'A2' : 'A1' },
  ielts: { tabL:[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[0,1]],
    tabR:[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[0,1]],
    sec(k, p) { if (k === 'L' || k === 'R') { const raw = Math.round(p * 40); return (k === 'L' ? this.tabL : this.tabR).find(([r]) => raw >= r)[1]; } return Math.round((3 + 5.5 * p) * 2) / 2; },
    total(m) { const v = Object.values(m).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 2) / 2 : null; },
    unit:'band', range:'1–9', cefr: t => t >= 8.5 ? 'C2' : t >= 7 ? 'C1' : t >= 5.5 ? 'B2' : t >= 4 ? 'B1' : 'A2' },
  marlins: { sec(k, p) { return Math.round(p * 100); }, total() { return null; },
    overall(secs) { const r = secs.reduce((a, x) => a + x.raw, 0), t = secs.reduce((a, x) => a + x.tot, 0); return t ? Math.round(r / t * 100) : null; },
    unit:'%', range:'0–100%', cefr: () => null },
  ibt: { sec(k, p) { return Math.round((1 + 5*p) * 2) / 2; },
    total(m) { const v = Object.values(m).filter(x => x != null); return v.length ? Math.round(v.reduce((a,b) => a+b, 0) / v.length * 2) / 2 : null; },
    unit:'band', range:'1–6', cefr: t => t >= 6 ? 'C2' : t >= 5 ? 'C1' : t >= 4 ? 'B2' : t >= 3 ? 'B1' : t >= 2 ? 'A2' : 'A1' }
};
const norm = s => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
function grade(e, a) { // 0..1 atau null (belum dinilai)
  if (e.kind === 'mcq') return a === e.it.a ? 1 : 0;
  if (e.kind === 'ctw') { const p = ctwParts(e.g.text), miss = []; for (let i = 2; i < p.length; i += 3) miss.push(p[i]); if (!a) return 0; return miss.filter((m, i) => norm(a[i]) === norm(m)).length / miss.length; }
  if (e.kind === 'bas') return a && a.join(' ') === e.g.ans.join(' ') ? 1 : 0;
  if (e.kind === 'gap') return typeof a === 'string' && a.trim() && e.it.ans.some(x => ngap(x) === ngap(a)) ? 1 : 0;
  if (e.kind === 'repeat') return a && a.score != null ? a.score : null;
  if (e.kind === 'write') return a && a.rate != null ? a.rate : (a && (a.text || '').trim() ? autoW(e, a.text).score / 5 : null);
  if (e.kind === 'interview') return a && a.rate != null ? a.rate : null;
  return 0;
}
const wkOpts = e => { if (e.g.wk) return { kind:e.g.wk.kind, formal:e.g.wk.formal, target:e.g.words };
  const em = e.part.key === 'EM';
  return { kind: em ? 'email' : 'discussion', target: e.g.words, formal: em && /director|professor|manager|dear/i.test(e.g.prompt),
    names: em ? [] : (e.g.prompt.match(/^(\w+):/gm) || []).map(x => x.slice(0, -1)).filter(n => !/professor/i.test(n)),
    points: em ? (e.g.prompt.match(/^•\s*(.+)$/gm) || []).map(x => x.replace(/^•\s*/, '')) : null }; };
const wMemo = new Map();
const autoW = (e, text) => { const k = e.uid + '\u0000' + text; if (!wMemo.has(k)) { if (wMemo.size > 50) wMemo.clear(); wMemo.set(k, KOREKSI.check(text, wkOpts(e))); } return wMemo.get(k); };
const ngap = v => String(v || '').toLowerCase().replace(/[’']/g, "'").replace(/(\d)(st|nd|rd|th)\b/g, '$1').replace(/\b(the|a|an|of)\b/g, ' ').replace(/[£€$%°]/g, '').replace(/[\s,.:\/-]+/g, '').trim();
const answered = (e, a) => e.kind === 'gap' ? typeof a === 'string' && !!a.trim() : a != null && (e.kind === 'mcq' ? a >= 0 : e.kind === 'ctw' ? a.some(x => x) : e.kind === 'bas' ? a.length > 0 : e.kind === 'write' ? (a.text || '').trim().length > 0 : true);

/* ---------- membangun sesi ---------- */
const itemTime = (e, sec) => {
  if (sec.listening) return e.kind === 'repeat' ? 25 : 20;
  return { ctw:150, bas:42, write:(e.g.min || 7)*60, repeat:25, interview:(e.g.prep || 0) + (e.g.sec || 45) + 20 }[e.kind] || sec.perQ;
};
function mkSession({ ex, mode, title, groups }) { // groups: [{sec, entries}]
  const secs = groups.filter(x => x.entries.length).map(x => ({ key:x.sec.key, name:x.sec.name, listening:!!x.sec.listening,
    uids:x.entries.map(e => e.uid), time: Math.round(x.entries.reduce((t, e) => t + itemTime(e, x.sec) * (e.kind === 'ctw' ? 1 : 1), 0)) }));
  return { id: Date.now().toString(36), ex, mode, title, secs, si:0, qi:0, ans:{}, flags:{}, played:{}, qplayed:{}, checked:{}, left: secs[0]?.time || 0, t0: Date.now(), phase: mode === 'sim' ? 'intro' : 'q', done:false };
}
const secEntries = (ex, sk, pk) => BYEX[ex].filter(e => e.sec.key === sk && (!pk || e.part.key === pk));
function pickGroups(entries, frac) { // ambil sebagian grup (utuh) secara acak
  const byG = {}; entries.forEach(e => (byG[e.g.id] = byG[e.g.id] || []).push(e));
  const ids = shuffle(Object.keys(byG)); const want = Math.max(1, Math.round(entries.length * frac)); const out = [];
  for (const id of ids) { if (out.length >= want) break; out.push(...byG[id]); }
  return out.sort((a, b) => entries.indexOf(a) - entries.indexOf(b));
}
const B = {
  full: ex => mkSession({ ex, mode:'sim', title:`Simulasi penuh ${EX[ex].name}`, groups: EX[ex].sections.map(sec => ({ sec, entries: secEntries(ex, sec.key) })) }),
  diag: ex => mkSession({ ex, mode:'sim', title:`Tes diagnostik ${EX[ex].name}`, groups: EX[ex].sections.map(sec => ({ sec, entries: pickGroups(secEntries(ex, sec.key), .4) })) }),
  sec: (ex, sk, mode) => { const sec = EX[ex].sections.find(s => s.key === sk); return mkSession({ ex, mode, title:`${mode === 'sim' ? 'Simulasi' : 'Latihan'} ${sec.name}`, groups:[{ sec, entries: secEntries(ex, sk) }] }); },
  part: (ex, sk, pk) => { const sec = EX[ex].sections.find(s => s.key === sk), p = sec.parts.find(p => p.key === pk); return mkSession({ ex, mode:'practice', title:p.name, groups:[{ sec, entries: secEntries(ex, sk, pk) }] }); },
  list: (title, entries) => { // campuran lintas ujian → satu bagian per ujian+section
    const gs = []; entries.forEach(e => { let g = gs.find(x => x.sec === e.sec); if (!g) gs.push(g = { sec:e.sec, entries:[] }); g.entries.push(e); });
    const s = mkSession({ ex: entries[0]?.ex || 'itp', mode:'practice', title, groups: gs }); s.mixed = true; return s;
  }
};
const quick = () => { const pool = ALL.filter(e => e.kind === 'mcq' && !e.sec.listening); return B.list('Latihan cepat 10 soal', shuffle(pool).slice(0, 10)); };
const dueMistakes = () => ALL.filter(e => { const r = S.items[e.uid]; return r && r.lw && r.box < 3 && r.due <= ymd(); });
const allMistakes = () => ALL.filter(e => { const r = S.items[e.uid]; return r && r.lw && r.box < 3; });

/* ---------- runner ---------- */
let R = null, timer = null, itemTimer = null, rec = null;
try { const raw = JSON.parse(localStorage.getItem(SKEY)); if (raw && raw.secs && raw.secs.every(s => s.uids.every(u => U[u]))) { R = raw; for (const a of Object.values(R.ans)) if (a && typeof a === 'object' && !Array.isArray(a)) { delete a.url; delete a.busy; } } } catch(e) {}
const persist = () => { try { R && !R.done ? localStorage.setItem(SKEY, JSON.stringify(R, (k, v) => k === 'url' ? undefined : v)) : localStorage.removeItem(SKEY); } catch(e) {} };
let mrec = null; const stopMedia = () => { if (mrec && mrec.state !== 'inactive') { try { mrec.stop(); } catch(e) {} } mrec = null; };
const cur = () => U[R.secs[R.si].uids[R.qi]];
/* layar grup: untuk bagian ber-flag grouped, semua soal dalam satu grup tampil bersama (seperti lembar soal IELTS) */
const isGrouped = e => !!(e && e.sec.grouped && e.g.items && e.g.items.length > 1);
function screenRange(qi = R.qi) {
  const us = R.secs[R.si].uids, e = U[us[qi]]; if (!isGrouped(e)) return [qi, qi];
  let a = qi, b = qi; while (a > 0 && U[us[a-1]].g === e.g) a--; while (b < us.length - 1 && U[us[b+1]].g === e.g) b++; return [a, b];
}
const screenUids = () => { const [a, b] = screenRange(); return R.secs[R.si].uids.slice(a, b + 1); };
const curSafe = () => R && !R.done && R.phase === 'q' && document.body.classList.contains('running') ? cur() : null;
const curSec = () => R.secs[R.si];
const isSim = () => R.mode === 'sim';

function start(sess) { TT.stop(); R = sess; persist(); location.hash = ''; showRun(); }
function showRun() { document.body.classList.add('running'); window.scrollTo(0, 0); renderRun(); tick(true); }
function leaveRun() { clearInterval(timer); clearInterval(itemTimer); TT.stop(); stopRec(); document.body.classList.remove('running'); }

function tick(startIt) {
  clearInterval(timer);
  if (!R || R.done || !isSim() || R.phase !== 'q') return;
  timer = setInterval(() => {
    if (!document.body.classList.contains('running')) return;
    if (curSec().listening && TT.on) return; // waktu berhenti saat audio diputar
    R.left--; const c = $('#clock'); if (c) { c.textContent = fmtT(R.left); c.classList.toggle('low', R.left <= 60); }
    if (R.left % 5 === 0) persist();
    if (R.left <= 0) { clearInterval(timer); toast('Waktu bagian ini habis.'); endSection(); }
  }, 1000);
}

function renderRun() {
  clearInterval(itemTimer); stopRec();
  const sec = curSec(), ex = EX[R.ex];
  if (R.phase === 'intro' || R.phase === 'break') {
    const exSec = ex.sections.find(s => s.key === sec.key);
    app.innerHTML = `<div class="run"><div class="rbar"><div class="ttl"><b>${esc(R.title)}</b><span>Bagian ${R.si+1} dari ${R.secs.length}</span></div><button class="btn sm ghost" data-act="exit">${ICON.x} Keluar</button></div>
      <div class="rbody"><div class="card" style="max-width:680px;margin:6vh auto 0">
        ${R.phase === 'break' ? `<span class="tag ok">Bagian sebelumnya selesai</span>` : `<span class="tag">Mode simulasi</span>`}
        <h1 style="margin-top:12px">${esc(sec.name)}</h1>
        <p class="lead">${sec.uids.length} soal · waktu ${fmtT(sec.time)}${sec.listening ? ' (waktu berhenti saat audio diputar)' : ''}. Format asli: ${esc(exSec?.real || '')}.</p>
        <ul class="small">${sec.listening ? '<li>Audio hanya bisa diputar <b>sekali</b>, seperti ujian asli. Gunakan earphone.</li><li>Tidak bisa kembali ke soal listening sebelumnya.</li>' : '<li>Anda boleh berpindah soal dan menandai soal untuk ditinjau.</li>'}
          <li>Jawaban disimpan otomatis. Jika waktu habis, bagian ini diserahkan otomatis.</li><li>Pembahasan muncul setelah tes selesai.</li></ul>
        <button class="btn pri" data-act="begin">Mulai bagian ini</button></div></div></div>`;
    return;
  }
  const e = cur(), n = sec.uids.length, total = R.secs.reduce((a, s) => a + s.uids.length, 0), before = R.secs.slice(0, R.si).reduce((a, s) => a + s.uids.length, 0);
  const lockBack = isSim() && sec.listening;
  const [qa, qb] = screenRange(), qlab = qa === qb ? `${qa+1}` : `${qa+1}–${qb+1}`;
  app.innerHTML = `<div class="run">
    <div class="rbar"><button class="btn sm ghost" data-act="exit" aria-label="Keluar">${ICON.x}</button>
      <div class="ttl"><b>${esc(e.part.name)}</b><span>${esc(EX[e.ex].name)} · ${esc(sec.name)} · ${qlab}/${n}${R.secs.length > 1 ? ` (total ${before+qb+1}/${total})` : ''}</span></div>
      ${isSim() ? `<span class="clock" id="clock">${fmtT(R.left)}</span>` : `<span class="tag ok n" id="prog">${Object.values(R.checked).filter(Boolean).length}/${total}</span>`}
    </div>
    <div class="rprog" aria-hidden="true"><i style="width:${(before + qb + 1) / total * 100}%"></i></div>
    <div class="rbody" id="rbody">${qHTML(e)}</div>
    <div class="rfoot">
      <button class="btn" data-act="prev" ${R.qi === 0 || lockBack ? 'disabled' : ''} aria-label="Sebelumnya">‹<span class="hide-s"> Sebelumnya</span></button>
      <button class="btn sm ghost" data-act="flag" title="Tandai (F)" style="color:${R.flags[e.uid] ? 'var(--warn)' : 'inherit'}">${ICON.flag}<span class="hide-s">Tandai</span></button>
      <button class="btn sm ghost" data-act="pal" ${lockBack ? 'disabled' : ''}>${ICON.grid}</button>
      <span class="sp"></span>
      ${qb < n-1 ? `<button class="btn pri" data-act="next">Berikutnya ›</button>` : `<button class="btn pri" data-act="endsec">${R.si < R.secs.length-1 ? 'Selesai bagian' : 'Selesai'}</button>`}
    </div></div>`;
  afterRender(e);
}

function dirBlock(e) {
  const prev = R.qi > 0 ? U[curSec().uids[R.qi-1]] : null, first = !prev || prev.part !== e.part;
  return `<details class="dir" ${first ? 'open' : ''}><summary>Petunjuk — ${esc(e.part.name)}</summary><p style="margin:8px 0 0">${esc(e.part.dir)}</p></details>`;
}
const playsOf = e => e.sec.plays || 1;
const playedN = e => +(R.qplayed[e.uid] || 0);
function audioLines(e) {
  const lines = [], firstOfGroup = !R.played[e.g.id] || (R.gown && R.gown[e.g.id] === e.uid);
  if (e.g.audio && (firstOfGroup || !isSim())) lines.push(...e.g.audio);
  if (e.part.qSpoken && e.it) lines.push(['N', e.it.q]);
  if (e.part.spokenOpts && e.it) { const sp = e.g.audio && e.g.audio[0][0] === 'W' ? 'M' : 'W'; e.it.o.forEach((o, i) => lines.push([sp, `${L[i]}. ${o}`])); }
  return lines;
}
function transcript(e) {
  const lines = [...(e.g.audio || [])]; if (e.part.qSpoken && e.it) lines.push(['N', e.it.q]);
  if (e.part.spokenOpts && e.it) e.it.o.forEach((o, i) => lines.push(['', `(${L[i]}) ${o}`]));
  const who = { M:'Pria', M2:'Pria 2', W:'Wanita', N:'Narator', '':'' };
  return `<details class="trans"><summary><b>Transkrip</b></summary>${lines.map(([s, t]) => `<p>${s ? `<b>${who[s]}</b>` : ''}${esc(t)}</p>`).join('')}</details>`;
}
const isChecked = e => !isSim() && R.checked[e.uid];

function qHTML(e) {
  const a = R.ans[e.uid], sec = curSec();
  let h = dirBlock(e);
  // audio
  if (sec.listening || e.kind === 'repeat' || e.kind === 'interview') {
    const lines = audioLines(e), pl = playsOf(e), used = isSim() && playedN(e) >= pl;
    if (e.kind === 'interview') {} // diputar lewat tombol Mulai
    else if (lines.length) h += `<div class="tape" id="tape"><button class="play" data-act="play" ${used ? 'disabled' : ''} aria-label="Putar audio">${ICON.play}</button>
      <div class="info"><b id="tapeT">${used ? 'Audio sudah diputar' : isSim() ? (pl > 1 ? `Ketuk untuk memutar (${pl - playedN(e)}× tersisa)` : 'Ketuk untuk memutar (sekali)') : 'Putar audio'}</b><span>${isSim() ? (pl > 1 ? `Simulasi: audio boleh diputar ${pl}×` : 'Simulasi: tidak bisa diulang') : 'Latihan: bisa diulang · kecepatan ' + S.set.rate + '×'}</span></div>
      <div class="wave">${'<i></i>'.repeat(9)}</div></div>`;
  }
  if (e.g.pic && SCENES[e.g.pic]) h += SCENES[e.g.pic];
  const body = isGrouped(e) ? screenUids().map(u => `<div class="gitem">${itemHTML(U[u], R.ans[u])}</div>`).join('') + (U[screenUids()[0]].kind === 'gap' && !isSim() && !screenUids().every(u => R.checked[u]) ? `<button class="btn pri mt" data-act="check">Periksa jawaban</button>` : '') : itemHTML(e, a);
  if (e.g.passage) {
    let p = esc(e.g.passage).replace(/___\((\d)\)___/g, (m, d) => `<mark>___(${d})___</mark>`);
    h += `<div class="split"><div class="pass">${p}</div><div>${body}</div></div>`;
  } else h += `<div style="max-width:760px">${body}</div>`;
  return h;
}

function itemHTML(e, a) {
  const sec = curSec(), chk = isChecked(e), it = e.it;
  const qn = `<div class="qno">Soal ${R.secs[R.si].uids.indexOf(e.uid) + 1}${R.flags[e.uid] ? ' · ditandai' : ''}</div>`;
  if (e.kind === 'mcq') {
    const hideSpoken = sec.listening && (isSim() || (S.set.hideListen && !chk));
    let stem;
    if (e.part.we) stem = `<p class="stem we">${weHTML(it.q, chk ? it.a : -1)}</p>`;
    else if (!it.q) stem = '';
    else if (/^\(\d\)$/.test(it.q)) stem = `<p class="stem">Pilih jawaban untuk bagian kosong <mark>${esc(it.q)}</mark> pada teks.</p>`;
    else if (hideSpoken && (e.part.qSpoken || e.part.spokenOpts)) stem = `<p class="stem hid">Pertanyaan diperdengarkan lewat audio.</p>`;
    else stem = `<p class="stem">${esc(it.q)}</p>`;
    const lettersOnly = e.part.we || (hideSpoken && e.part.spokenOpts);
    const opts = it.o.map((o, i) => {
      let cls = a === i ? 'sel' : ''; if (chk) cls = i === it.a ? 'good' : a === i ? 'bad' : '';
      return `<button class="opt ${cls}" data-act="pick" data-u="${esc(e.uid)}" data-i="${i}" ${chk ? 'disabled' : ''}><span class="b">${L[i]}</span>${lettersOnly ? '' : `<span>${esc(o)}</span>`}</button>`;
    }).join('');
    let h = qn + stem + `<div class="opts ${lettersOnly ? 'letters' : ''}">${opts}</div>`;
    if (chk) h += explain(e, a);
    return h;
  }
  if (e.kind === 'gap') {
    const v = typeof a === 'string' ? a : '', ok = chk && grade(e, a) === 1;
    const inp = `<input class="gapi ${chk ? ok ? 'ok' : 'no' : ''}" data-u="${esc(e.uid)}" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" ${chk ? 'readonly' : ''} aria-label="Jawaban">`;
    const stem = /_{4,}/.test(it.q) ? esc(it.q).replace(/_{4,}/, inp) : `${esc(it.q)} ${inp}`;
    let h = qn + `<p class="stem gapq">${stem}</p>`;
    if (chk) h += `<div class="expl ${ok ? '' : 'bad'}"><b>${ok ? 'Benar.' : v.trim() ? 'Kurang tepat.' : 'Tidak dijawab.'}</b> Jawaban: <b>${esc(it.ans[0])}</b>${it.ans.length > 1 ? ` <span class="small">(juga diterima: ${esc(it.ans.slice(1, 4).join(', '))})</span>` : ''}<br>${esc(it.x)}</div>`;
    else if (!isSim() && !isGrouped(e)) h += `<button class="btn pri mt" data-act="check">Periksa</button>`;
    if (chk && e.g.audio && (!isGrouped(e) || screenUids().slice(-1)[0] === e.uid)) h += transcript(e);
    return h;
  }
  if (e.kind === 'ctw') {
    const p = ctwParts(e.g.text); let k = 0, out = '';
    for (let i = 0; i < p.length; i++) {
      if (i % 3 === 0) out += esc(p[i]);
      else if (i % 3 === 1) { const miss = p[i+1], v = a?.[k] || '', ok = chk && norm(v) === norm(miss);
        out += `<span class="w">${esc(p[i])}<input data-k="${k}" class="ctwi ${chk ? ok ? 'ok' : 'no' : ''}" value="${esc(v)}" size="${Math.max(2, miss.length)}" maxlength="${miss.length + 3}" autocomplete="off" autocapitalize="off" spellcheck="false" ${chk ? 'readonly' : ''} aria-label="huruf yang hilang">${chk && !ok ? `<span class="fix">${esc(miss)}</span>` : ''}</span>`;
        k++; i++; }
    }
    let h = qn + `<p class="stem">Lengkapi kata-kata dalam paragraf (${e.pts} kata).</p><div class="ctw">${out}</div>`;
    if (!isSim()) h += chk ? `<div class="expl"><b>${Math.round(grade(e, a) * e.pts)}/${e.pts} benar.</b> Perhatikan kata fungsi (between, their, although) dan bentuk kata (-tion, -ly).</div>` : `<button class="btn pri mt" data-act="check">Periksa</button>`;
    return h;
  }
  if (e.kind === 'bas') {
    const used = a || [], pool = R.basPool?.[e.uid] || (R.basPool = R.basPool || {}, R.basPool[e.uid] = shuffle(e.g.ans.map((_, i) => i)));
    let h = qn + `<p class="stem">Susun kalimat balasan yang benar.</p><div class="chat"><div class="bub">${esc(e.g.ctx)}</div>
      <div class="bub me" id="basAns">${used.length ? used.map((w, j) => `<button class="chip" data-act="basrm" data-j="${j}" ${chk ? 'disabled' : ''}>${esc(w)}</button>`).join('') : '<span class="small">Ketuk potongan kata di bawah…</span>'}</div></div>
      <div class="chips">${pool.map(i => { const w = e.g.ans[i], usedN = used.filter(x => x === w).length, totN = e.g.ans.filter(x => x === w).length;
        return `<button class="chip ${usedN >= totN ? 'used' : ''}" data-act="basadd" data-w="${esc(w)}" ${chk ? 'disabled' : ''}>${esc(w)}</button>`; }).join('')}</div>`;
    if (!isSim()) h += chk ? `<div class="expl ${grade(e, a) ? '' : 'bad'}"><b>${grade(e, a) ? 'Tepat!' : 'Belum tepat.'}</b> Jawaban: ${esc(e.g.ans.join(' '))}</div>` : `<div class="row mt"><button class="btn pri" data-act="check" ${used.length ? '' : 'disabled'}>Periksa</button><button class="btn" data-act="basclr">Ulang</button></div>`;
    return h;
  }
  if (e.kind === 'write') {
    const txt = a?.text || '', wc = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    return qn + (e.g.chart ? chartSVG(e.g.chart) : '') + `<div class="pass" style="font-size:16px;margin-bottom:14px">${esc(e.g.prompt)}</div>
      <div class="row" style="margin-bottom:8px"><span class="tag">Waktu tugas: <b class="n" id="wtime">${fmtT(a?.left ?? e.g.min*60)}</b></span><span class="tag g">Kata: <b class="n" id="wc">${wc}</b> / target ${e.g.words}</span></div>
      <textarea id="wta" placeholder="Tulis jawaban Anda di sini…" ${a?.left === 0 ? 'readonly' : ''}>${esc(txt)}</textarea>
      ${isSim() ? '<p class="small mt">Tulisan Anda dikoreksi otomatis setelah tes selesai (tata bahasa, ejaan, tanda baca, kelengkapan tugas).</p>' : '<div class="row mt"><button class="btn pri sm" data-act="wcheck">Periksa tulisan saya</button><span class="small">Koreksi otomatis tata bahasa, ejaan, dan kelengkapan tugas.</span></div><div id="wkbox"></div>'}`;
  }
  if (e.kind === 'repeat') {
    const sr = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    let h = qn + `<p class="stem">Dengarkan, lalu ulangi kalimatnya persis.</p>`;
    h += `<div class="row"><button class="rec" data-act="recrep" id="recb" aria-label="Rekam">${ICON.mic}</button><div class="sp small">${sr ? 'Tekan mikrofon lalu ucapkan kalimatnya. Skor dihitung dari kata yang cocok.' : 'Pengenalan suara tidak tersedia di browser ini — ucapkan lalu nilai diri sendiri.'}</div></div>`;
    if (a?.heard != null) { const d = KOREKSI.speech(e.g.audio[0][1], a.heard); h += `<div class="expl ${a.score >= .8 ? '' : 'bad'}"><b>Kecocokan ${Math.round(a.score*100)}%</b>${isSim() ? '' : `<p class="spk" style="margin:6px 0">${d.html}</p>${d.miss.length ? `Kata terlewat/salah ucap: <b>${esc(d.miss.join(', '))}</b>` : 'Semua kata terucap.'}`}<div class="small">Terdengar: “${esc(a.heard)}”</div></div>`; }
    if (!isSim() || !sr) h += `<div class="row mt"><span class="small">Nilai diri:</span>${[[1,'Tepat'],[.6,'Hampir'],[.2,'Belum']].map(([v, l]) => `<button class="btn sm ${a?.score === v && a?.heard == null ? 'pri' : ''}" data-act="selfrep" data-v="${v}">${l}</button>`).join('')}</div>`;
    if (!isSim() && a) h += `<details class="trans"><summary><b>Kalimat</b></summary><p>${esc(e.g.audio[0][1])}</p></details>`;
    return h;
  }
  if (e.kind === 'interview') {
    return qn + (e.g.card ? `<div class="cue"><span class="lab">Kartu topik</span><div>${esc(e.g.card)}</div></div>` : '') + `<p class="stem">${e.g.prep ? `Persiapan ${e.g.prep} detik (boleh mencatat), lalu bicara hingga ${Math.round(e.g.sec / 60)} menit.` : `Pewawancara akan bertanya. Jawab ±${e.g.sec} detik tanpa persiapan.`}</p>
      <div class="tape" id="tape"><button class="play" data-act="ivstart" aria-label="Mulai">${ICON.play}</button><div class="info"><b id="tapeT">${a?.done ? 'Jawaban selesai' : 'Ketuk untuk mulai'}</b><span id="ivs">${e.g.prep ? `Instruksi diputar → persiapan ${e.g.prep} detik → bicara ${fmtT(e.g.sec)}.` : `Pertanyaan diputar, lalu waktu bicara ${e.g.sec} detik dimulai.`}</span></div><span class="clock" id="ivc">${fmtT(e.g.prep || e.g.sec)}</span></div>
      ${e.g.prep ? '<textarea id="ivnote" placeholder="Catatan persiapan (opsional)…" style="min-height:90px;margin-bottom:12px"></textarea>' : ''}
      <div id="ivrec">${a?.url ? `<audio controls src="${a.url}"></audio>` : ''}</div>
      ${!isSim() ? `<details class="trans"><summary><b>Pertanyaan & contoh jawaban</b></summary><p>${esc(e.g.audio[0][1])}</p><p><i>${esc(e.g.sample)}</i></p></details>` : ''}`;
  }
  return '';
}
function chartSVG(c) {
  const W = 560, H = 300, pl = 44, pr = 12, pt = 34, pb = 42, max = Math.max(...c.series.flatMap(s => s.values)) * 1.15, n = c.labels.length, gw = (W - pl - pr) / n, bw = Math.min(34, gw / (c.series.length + 1));
  const cols = ['var(--red)', 'var(--gr)', 'var(--ok)', 'var(--warn)'], Y = v => pt + (1 - v / max) * (H - pt - pb);
  const ticks = [0, .25, .5, .75, 1].map(f => Math.round(max / 1.15 * f));
  let g = ticks.map(t => `<line x1="${pl}" x2="${W - pr}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--rule)"/><text x="${pl - 6}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="var(--mute)">${t}</text>`).join('');
  c.labels.forEach((l, i) => { const x0 = pl + i * gw + (gw - bw * c.series.length) / 2;
    c.series.forEach((s, j) => { const v = s.values[i], x = x0 + j * bw; g += `<rect x="${x + 2}" y="${Y(v)}" width="${bw - 4}" height="${Y(0) - Y(v)}" rx="3" fill="${cols[j]}"><title>${esc(s.name)}: ${v}</title></rect><text x="${x + bw / 2}" y="${Y(v) - 5}" text-anchor="middle" font-size="11" fill="var(--ink)" font-weight="700">${v}</text>`; });
    g += `<text x="${pl + i * gw + gw / 2}" y="${H - pb + 18}" text-anchor="middle" font-size="12" fill="var(--ink)">${esc(l)}</text>`; });
  const lg = c.series.map((s, j) => `<rect x="${pl + j * 80}" y="8" width="12" height="12" rx="2" fill="${cols[j]}"/><text x="${pl + j * 80 + 18}" y="18" font-size="12" fill="var(--ink)">${esc(s.name)}</text>`).join('');
  return `<figure class="chartbox"><figcaption>${esc(c.title)}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">${lg}${g}<line x1="${pl}" x2="${W - pr}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--ink)"/></svg></figure>`;
}
function weHTML(q, hl) { let i = 0; return esc(q).replace(/\[\[(.+?)\|([A-D])\]\]/g, (m, w, l) => `<u class="${i++ === hl ? 'hl' : ''}">${w}<i>${l}</i></u>`); }
function explain(e, a) {
  const ok = a === e.it.a;
  return `<div class="expl ${ok ? '' : 'bad'}"><b>${ok ? 'Benar.' : a == null || a < 0 ? 'Tidak dijawab.' : 'Kurang tepat.'}</b> Jawaban: <b>${L[e.it.a]}</b>${e.part.we ? '' : ' — ' + esc(e.it.o[e.it.a])}<br>${esc(e.it.x)}</div>` + ((e.g.audio || e.part.spokenOpts) ? transcript(e) : '');
}

function afterRender(e) {
  const sec = curSec();
  if (sec.listening && e.kind !== 'interview' && !e.kind.startsWith?.('x')) {
    // simulasi: putar otomatis bila sudah pernah ada interaksi audio
    if (isSim() && !playedN(e) && R.audioUnlocked && audioLines(e).length) setTimeout(() => { if (curSafe() === e && !playedN(e)) playCur(); }, 350);
  }
  if (e.kind === 'write') {
    const ta = $('#wta'), a = R.ans[e.uid] || (R.ans[e.uid] = { text:'', left:e.g.min*60 });
    ta.addEventListener('input', () => { a.text = ta.value; const wc = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; $('#wc').textContent = wc; persist(); });
    if (a.left > 0) itemTimer = setInterval(() => { a.left--; const w = $('#wtime'); if (w) w.textContent = fmtT(a.left); if (a.left <= 0) { clearInterval(itemTimer); ta.readOnly = true; toast('Waktu tugas menulis habis.'); persist(); } }, 1000);
  }
  $$('.gapi').forEach(inp => { inp.addEventListener('input', () => { R.ans[inp.dataset.u] = inp.value; persist(); });
    inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); const all = $$('.gapi:not([readonly])'), i = all.indexOf(inp); if (all[i+1]) all[i+1].focus(); else if (!isSim() && $('[data-act=check]')) ACT.check(); } }); });
  if (e.kind === 'ctw') $$('.ctwi').forEach(inp => inp.addEventListener('input', () => {
    const a = R.ans[e.uid] || (R.ans[e.uid] = []); a[+inp.dataset.k] = inp.value; persist();
    if (inp.value.length >= inp.size) { const nx = $(`.ctwi[data-k="${+inp.dataset.k+1}"]`); nx && nx.focus(); }
  }));
}
function playCur() {
  const e = curSafe(); if (!e) return;
  if (isSim() && playedN(e) >= playsOf(e)) return;
  const lines = e.kind === 'repeat' ? e.g.audio : audioLines(e); if (!lines.length) return;
  R.audioUnlocked = true;
  const tape = $('#tape'), btn = tape && $('.play', tape), t = $('#tapeT');
  if (TT.on && !isSim()) { TT.stop(); tape?.classList.remove('on'); if (btn) btn.innerHTML = ICON.play; if (t) t.textContent = 'Putar audio'; return; }
  tape?.classList.add('on'); if (btn) { if (isSim()) btn.disabled = true; else btn.innerHTML = ICON.stop; }
  const who = { M:'Pria berbicara', M2:'Pria kedua berbicara', W:'Wanita berbicara', N:'Narator' };
  if (isSim()) { R.qplayed[e.uid] = playedN(e) + 1; if (!R.played[e.g.id]) { R.gown = R.gown || {}; R.gown[e.g.id] = e.uid; } R.played[e.g.id] = true; persist(); }
  TT.play(lines, { onLine:(li, sp) => { if (t) t.textContent = who[sp] || 'Memutar…'; },
    onEnd:() => { tape?.classList.remove('on'); if (btn) btn.innerHTML = ICON.play; const left = playsOf(e) - playedN(e);
      if (isSim() && btn && left > 0 && curSafe() === e) btn.disabled = false;
      if (t) t.textContent = isSim() ? (left > 0 ? `Audio selesai — bisa diputar ${left}× lagi` : 'Audio selesai — pilih jawaban') : 'Putar ulang'; } });
}

function stopRec() { if (rec) { try { rec.stop(); } catch(e) {} rec = null; } stopMedia(); }
function recRepeat() {
  const e = cur(), SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast('Pengenalan suara tidak tersedia. Gunakan tombol nilai diri.'); return; }
  if (rec) { stopRec(); return; }
  TT.stop(); const r = rec = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1;
  const b = $('#recb'); b?.classList.add('on');
  r.onresult = ev => { const heard = ev.results[0][0].transcript, target = norm(e.g.audio[0][1]).split(' '), got = norm(heard).split(' ');
    // LCS kata
    const dp = Array(target.length+1).fill(0).map(() => Array(got.length+1).fill(0));
    for (let i = 1; i <= target.length; i++) for (let j = 1; j <= got.length; j++) dp[i][j] = target[i-1] === got[j-1] ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1]);
    R.ans[e.uid] = { heard, score: Math.round(dp[target.length][got.length] / target.length * 100) / 100 }; R.checked[e.uid] = !isSim(); persist(); renderRun(); };
  r.onerror = ev => { toast(ev.error === 'not-allowed' ? 'Izin mikrofon ditolak. Gunakan nilai diri.' : 'Suara tidak tertangkap, coba lagi.'); };
  r.onend = () => { b?.classList.remove('on'); rec = null; };
  try { r.start(); } catch(err) { toast('Mikrofon tidak bisa dipakai di sini.'); }
}
async function ivStart() {
  const e = cur(), a = R.ans[e.uid] || (R.ans[e.uid] = {});
  if (a.busy && TT.on) return; a.busy = true;
  const t = $('#tapeT'), c = $('#ivc'), s = $('#ivs'); $('#tape')?.classList.add('on'); if (t) t.textContent = 'Pewawancara bertanya…';
  const speak = async () => {
    let left = e.g.sec, mr = null, chunks = [];
    try { const st = await navigator.mediaDevices.getUserMedia({ audio:true }); mr = new MediaRecorder(st); mr.ondataavailable = ev => chunks.push(ev.data);
      mr.onstop = () => { st.getTracks().forEach(x => x.stop()); a.url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })); const box = $('#ivrec'); if (box && curSafe() === e) box.innerHTML = `<audio controls src="${a.url}"></audio>`; };
      mrec = mr; mr.start(); if (s) s.textContent = 'Merekam… bicara sekarang.'; }
    catch(err) { if (s) s.textContent = 'Perekaman tidak tersedia di sini — tetap jawab dengan suara keras.'; }
    if (t) t.textContent = 'Bicara sekarang';
    clearInterval(itemTimer);
    itemTimer = setInterval(() => { left--; if (c) c.textContent = fmtT(left); if (left <= 0 || curSafe() !== e) { clearInterval(itemTimer); mr && mr.state !== 'inactive' && mr.stop(); a.done = true; a.busy = false; if (t) t.textContent = 'Waktu habis — lanjutkan'; persist(); } }, 1000);
  };
  TT.play(e.g.audio, { onEnd: () => { if (curSafe() !== e) { a.busy = false; return; }
    $('#tape')?.classList.remove('on');
    if (!e.g.prep) return speak();
    let p = e.g.prep; if (t) t.textContent = 'Waktu persiapan'; if (s) s.textContent = 'Baca kartu dan buat catatan singkat untuk setiap poin.'; if (c) c.textContent = fmtT(p);
    clearInterval(itemTimer);
    itemTimer = setInterval(() => { p--; if (c) c.textContent = fmtT(p); if (curSafe() !== e) { clearInterval(itemTimer); a.busy = false; return; }
      if (p <= 0) { clearInterval(itemTimer); TT.play([['W', 'All right. Please start speaking now.']], { onEnd: () => { if (curSafe() === e) speak(); else a.busy = false; } }); } }, 1000);
  } });
}

function audioLock() { if (R && isSim() && curSec().listening && TT.on) { toast('Tunggu audio selesai diputar.'); return true; } return false; }
function go(qi) { TT.stop(); R.qi = screenRange(Math.max(0, Math.min(qi, R.secs[R.si].uids.length - 1)))[0]; persist(); renderRun(); $('#rbody')?.scrollIntoView?.({ block:'start' }); window.scrollTo(0, 0); }
function endSection() {
  TT.stop(); clearInterval(itemTimer);
  if (R.si < R.secs.length - 1) { R.si++; R.qi = 0; R.left = R.secs[R.si].time; R.phase = isSim() ? 'break' : 'q'; persist(); renderRun(); tick(); }
  else finish();
}
async function confirmEnd() {
  const sec = curSec(), un = sec.uids.filter(u => !answered(U[u], R.ans[u])).length, fl = sec.uids.filter(u => R.flags[u]).length;
  const ok = await modal(`<h2>${R.si < R.secs.length-1 ? 'Selesaikan bagian ini?' : 'Selesaikan tes?'}</h2><p>${un ? `<b>${un}</b> soal belum dijawab. ` : 'Semua soal sudah dijawab. '}${fl ? `${fl} soal ditandai.` : ''}</p><p class="small">${isSim() ? 'Setelah lanjut, Anda tidak bisa kembali ke bagian ini.' : ''}</p>`, ['Kembali', 'Ya, selesai']);
  if (ok === 1) endSection();
}

function finish() {
  leaveRun(); R.done = true; R.t1 = Date.now();
  const res = computeResult(R);
  // statistik per soal
  const today = ymd(); let n = 0;
  for (const s of R.secs) for (const u of s.uids) {
    const e = U[u], a = R.ans[u]; if (!answered(e, a)) continue;
    const g = grade(e, a); if (g == null) continue; n++;
    const r = S.items[u] || (S.items[u] = { n:0, c:0, box:0, due:today });
    r.n++; const ok = g >= .99; if (ok) r.c++;
    if (!ok) { r.lw = today; r.box = 0; r.due = today; } else if (r.lw) { r.box = Math.min(3, r.box + 1); r.due = addDays([0,1,3,7][r.box] || 7); }
    if (e.kind === 'mcq' && a >= 0) S.recent.push(L[a]);
  }
  S.recent = S.recent.slice(-10);
  S.days[today] = (S.days[today] || 0) + n;
  if (n) { res.id = R.id; S.history.push(res); S.history = S.history.slice(-200); }
  const keep = { id:R.id, ex:R.ex, mode:R.mode, title:R.title, mixed:!!R.mixed, retryOf:R.retryOf, t0:R.t0, t1:R.t1, done:true,
    secs:R.secs.map(x => ({ key:x.key, name:x.name, listening:x.listening, uids:x.uids })), flags:R.flags, ans: JSON.parse(JSON.stringify(R.ans, (k, v) => k === 'url' || k === 'busy' || k === 'left' ? undefined : v)) };
  if (n) { S.sessions = (S.sessions || []).filter(x => x.id !== keep.id).concat(keep).slice(-15); }
  for (const [u, a] of Object.entries(R.ans)) if (a && a.url && keep.ans[u]) Object.defineProperty(keep.ans[u], 'url', { value:a.url, enumerable:false, writable:true });
  save(); persist(); LAST = keep; R = null; localStorage.removeItem(SKEY); rvTab = 'kor'; rvFilter = 'all';
  location.hash = '#hasil'; renderResult(LAST); return;
}
let LAST = null;
function computeResult(s) {
  const sc = SCALE[EX[s.ex].scale], out = { ex:s.ex, mode:s.mode, title:s.title, date:ymd(), when:Date.now(), dur:Math.round(((s.t1 || Date.now()) - s.t0)/1000), secs:[], mixed:!!s.mixed };
  const m = {};
  for (const sec of s.secs) {
    let raw = 0, tot = 0, pend = 0;
    for (const u of sec.uids) { const e = U[u]; if (s.mode !== 'sim' && !answered(e, s.ans[u])) continue; const g = grade(e, s.ans[u]); if (g == null) { pend++; continue; } raw += g * e.pts; tot += e.pts; }
    const p = tot ? raw / tot : 0, scaled = s.mixed || !tot ? null : sc.sec(sec.key, p);
    if (scaled != null) m[sec.key] = scaled;
    out.secs.push({ key:sec.key, name:sec.name, raw:Math.round(raw*10)/10, tot, pend, pct:Math.round(p*100), scaled });
  }
  out.total = s.mixed ? null : sc.overall ? sc.overall(out.secs) : sc.total(m);
  return out;
}

/* ---------- hasil ---------- */
let rvFilter = 'all', rvTab = 'kor';
function renderResult(s) {
  const res = computeResult(s), ex = EX[s.ex], sc = SCALE[ex.scale];
  const h = S.history.find(x => x.id === s.id); if (h) { Object.assign(h, { secs:res.secs, total:res.total }); save(); }
  const rg = RANGE[s.ex];
  const head = res.total != null ? gauge(res.total, rg[0], rg[1], S.set.target[s.ex], s.ex === 'marlins' ? 'skor total (%)' : 'estimasi skor') + `<p class="lead">${esc(ex.name)} (${sc.range}) · ${sc.cefr(res.total) ? `CEFR ≈ <b>${sc.cefr(res.total)}</b>` : 'batas lulus ditentukan perusahaan/agen'} · ${res.total >= S.set.target[s.ex] ? '<span class="tag ok">target tercapai</span>' : `kurang ${Math.round((S.set.target[s.ex] - res.total) * 10) / 10} dari target`}</p>`
    : res.secs.length === 1 && res.secs[0].scaled != null ? `<div class="big n">${res.secs[0].scaled}</div><p class="lead">Estimasi skor bagian ${esc(res.secs[0].name)}${ex.scale === 'ibt' ? ' (band 1–6)' : ''}</p>`
    : `<div class="big n">${pct(res.secs.reduce((a, x) => a + x.raw, 0), res.secs.reduce((a, x) => a + x.tot, 0))}%</div><p class="lead">Jawaban benar</p>`;
  const tags = {}; for (const sec of s.secs) for (const u of sec.uids) { const e = U[u], g = grade(e, s.ans[u]); if (g == null) continue; const t = tags[e.tag] || (tags[e.tag] = [0,0]); t[0] += g; t[1]++; }
  const tagRows = Object.entries(tags).sort((a, b) => a[1][0]/a[1][1] - b[1][0]/b[1][1]).slice(0, 8);
  const all = s.secs.flatMap(x => x.uids);
  const list = all.filter(u => { const e = U[u], g = grade(e, s.ans[u]); return rvFilter === 'all' || (rvFilter === 'wrong' && g != null && g < .99) || (rvFilter === 'self' && (e.kind === 'write' || e.kind === 'interview' || e.kind === 'repeat')) || (rvFilter === 'flag' && s.flags[u]); });
  app.innerHTML = `<div class="resgrid">
    <div><span class="tag ok">Selesai · ${fmtT(res.dur)}</span><h1 style="margin-top:12px">${esc(s.title)}</h1>${head}
      <div class="card flat mt"><h3>Per bagian</h3><div class="bars">${res.secs.map(x => `<div class="bar"><span>${esc(x.name)}</span><div class="meter ${x.pct >= 70 ? 'ok' : x.pct >= 50 ? 'warn' : ''}"><i style="width:${x.pct}%"></i></div><span class="v">${x.scaled ?? x.pct + '%'}</span></div>
        <div class="small" style="margin:-4px 0 6px">${x.raw}/${x.tot} benar${x.pend ? ` · ${x.pend} item menunggu penilaian diri` : ''}</div>`).join('')}</div></div>
      ${tagRows.length ? `<div class="card flat mt"><h3>Analisis kelemahan</h3><div class="bars">${tagRows.map(([t, v]) => `<div class="bar"><span>${esc(TB.tags[t] || t)}</span><div class="meter ${v[0]/v[1] >= .7 ? 'ok' : v[0]/v[1] >= .5 ? 'warn' : ''}"><i style="width:${pct(v[0], v[1])}%"></i></div><span class="v">${pct(v[0], v[1])}%</span></div>`).join('')}</div></div>` : ''}
      <div class="row mt"><a class="btn" href="#review">Bank kesalahan</a><a class="btn" href="#${s.mixed ? 'home' : s.ex}">Kembali</a></div>
      <p class="small mt">Skor adalah <b>estimasi</b> berdasarkan persentase benar, bukan skor resmi ETS.</p>
    </div>
    <div><div class="tabs2" role="tablist"><button role="tab" class="${rvTab === 'kor' ? 'on' : ''}" data-act="rvtab" data-t="kor">Koreksi</button><button role="tab" class="${rvTab === 'rv' ? 'on' : ''}" data-act="rvtab" data-t="rv">Pembahasan</button></div>
      ${rvTab === 'kor' ? korHTML(s, all) : `<div class="row mt" style="justify-content:flex-end"><div class="seg">${[['all','Semua'],['wrong','Salah'],['flag','Ditandai'],['self','Nilai diri']].map(([k, l]) => `<button class="${rvFilter === k ? 'on' : ''}" data-act="rvf" data-f="${k}">${l}</button>`).join('')}</div></div>
      <div class="card mt">${list.length ? list.map(u => reviewHTML(U[u], s.ans[u], all.indexOf(u)+1)).join('') : '<div class="empty"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg><p>Tidak ada soal di filter ini.</p></div>'}</div>`}</div></div>`;
  window.scrollTo(0, 0);
}
const EMPTY_OK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>';
function wrongList(s, all) { return all.filter(u => { const e = U[u], a = s.ans[u]; if (e.kind === 'write' || e.kind === 'interview') return false; const g = grade(e, a); return g != null ? g < .99 : false; }); }
function korHTML(s, all) {
  const wrong = wrongList(s, all), unans = wrong.filter(u => !answered(U[u], s.ans[u])).length;
  const writes = all.filter(u => U[u].kind === 'write' && (s.ans[u]?.text || '').trim());
  const reps = all.filter(u => U[u].kind === 'repeat' && s.ans[u]?.heard);
  const scored = all.filter(u => grade(U[u], s.ans[u]) != null).length;
  // pola kesalahan
  const pat = {}; wrong.forEach(u => { const t = U[u].tag; (pat[t] = pat[t] || []).push(u); });
  const pats = Object.entries(pat).sort((a, b) => b[1].length - a[1].length);
  let retryBanner = '';
  if (s.retryOf) { const fixed = all.filter(u => grade(U[u], s.ans[u]) >= .99).length; retryBanner = `<div class="card mt kor-ok"><h3>Hasil koreksi ulang</h3><p><b>${fixed} dari ${all.length}</b> soal yang sebelumnya salah kini Anda jawab benar.${fixed === all.length ? ' Semua kesalahan sudah diperbaiki!' : ' Sisanya tetap masuk bank kesalahan untuk diulang nanti.'}</p></div>`; }
  let h = retryBanner + `<div class="card mt kor-sum"><div class="row"><div class="sp"><h3 style="margin:0">Rapor koreksi</h3><p class="small" style="margin:4px 0 0">${wrong.length ? `${wrong.length} kesalahan dari ${scored} soal${unans ? ` (${unans} tidak dijawab)` : ''}` : 'Tidak ada jawaban salah'}${writes.length ? ` · ${writes.length} tulisan diperiksa` : ''}</p></div>
    ${wrong.length ? `<button class="btn pri" data-act="retry">Kerjakan ulang ${wrong.length} soal yang salah</button>` : ''}</div>`;
  if (pats.length) h += `<h4>Pola kesalahan utama</h4><div class="list">${pats.slice(0, 5).map(([t, us]) => { const gm = TB.grammar.find(g => g.tag === t);
    return `<div class="li pat"><div class="t"><b>${esc(TB.tags[t] || t)} <span class="tag">${us.length}×</span></b><span>${esc(KOREKSI.tip(t))}</span>
      <div class="row" style="margin-top:8px">${gm ? `<button class="btn sm" data-act="lesson" data-t="${esc(t)}">Materi singkat</button>` : ''}${ALL.filter(e => e.tag === t && e.kind === 'mcq').length > us.length ? `<button class="btn sm" data-act="go" data-b="tag" data-t="${esc(t)}">Latih topik ini</button>` : ''}</div></div></div>`; }).join('')}</div>`;
  h += `</div>`;
  if (!wrong.length && !writes.length && !reps.length) return h + `<div class="card mt empty">${EMPTY_OK}<p>Semua jawaban benar — tidak ada yang perlu dikoreksi.</p></div>`;
  // kartu per kesalahan
  if (wrong.length) h += `<h3 class="mt2">Koreksi per soal</h3>` + wrong.map(u => korCard(U[u], s.ans[u], all.indexOf(u) + 1)).join('');
  if (writes.length) h += `<h3 class="mt2">Koreksi tulisan</h3>` + writes.map(u => { const e = U[u], a = s.ans[u], r = autoW(e, a.text);
    return `<div class="card mt kc"><div class="row"><b class="n">#${all.indexOf(u) + 1}</b><span class="small">${esc(e.part.name)}</span><span class="sp"></span><span class="tag ${r.score >= 4 ? 'ok' : r.score >= 3 ? 'warn' : ''}">${r.score}/5</span></div>${e.g.chart ? `<details class="small"><summary>Lihat grafik soal</summary>${chartSVG(e.g.chart)}</details>` : ''}
      ${KOREKSI.render(a.text, r, { id:'wk-' + u })}<details class="trans"><summary><b>Contoh jawaban skor tinggi</b></summary><div style="white-space:pre-wrap">${esc(e.g.sample)}</div></details>
      <p class="small">Skor tulisan memakai estimasi otomatis ini${a.rate != null ? ', tetapi Anda sudah menilai diri di tab Pembahasan (dipakai sebagai skor).' : '. Anda bisa menimpanya dengan rubrik di tab Pembahasan.'}</p></div>`; }).join('');
  if (reps.length) h += `<h3 class="mt2">Koreksi pengucapan</h3>` + reps.map(u => { const e = U[u], a = s.ans[u], d = KOREKSI.speech(e.g.audio[0][1], a.heard);
    return `<div class="card mt kc"><div class="row"><b class="n">#${all.indexOf(u) + 1}</b><span class="small">Listen and Repeat</span><span class="sp"></span><span class="tag ${d.pct >= .9 ? 'ok' : 'warn'}">${Math.round(d.pct * 100)}%</span></div>
      <p class="spk">${d.html}</p><p class="small">Terdengar: “${esc(a.heard)}”${d.miss.length ? ` · kata terlewat/salah ucap: <b>${esc(d.miss.join(', '))}</b>` : ''}</p>
      <button class="btn sm" data-act="vsay" data-w="${esc(e.g.audio[0][1])}">${ICON.spk} Dengar lagi</button></div>`; }).join('');
  return h;
}
function korCard(e, a, no) {
  let body = '';
  if (e.kind === 'mcq') body = KOREKSI.mcq(e, a) + `<div class="why"><b>Mengapa:</b> ${esc(e.it.x)}</div>`;
  else if (e.kind === 'gap') body = `<p class="kq">${esc(e.it.q)}</p><div class="kx no"><span class="lab">Jawaban Anda</span><p>${(a || '').trim() ? `<s>${esc(a)}</s>` : '<i>kosong</i>'}</p></div><div class="kx ok"><span class="lab">Jawaban benar</span><p><b>${esc(e.it.ans[0])}</b>${e.it.ans.length > 1 ? ` <span class="small">(juga diterima: ${esc(e.it.ans.slice(1, 4).join(', '))})</span>` : ''}</p></div><div class="why"><b>Mengapa:</b> ${esc(e.it.x)}</div>`;
  else if (e.kind === 'ctw') { const p = ctwParts(e.g.text), rows = []; let k = 0;
    for (let i = 1; i < p.length; i += 3, k++) { const right = p[i] + p[i+1], got = a?.[k] ? p[i] + a[k] : null; if (norm(a?.[k]) !== norm(p[i+1])) rows.push(`<li>${got ? `<s>${esc(got)}</s>` : '<i>kosong</i>'} → <b>${esc(right)}</b></li>`); }
    body = `<div class="kx no"><span class="lab">Kata yang salah</span><ul class="cw">${rows.join('')}</ul></div>`; }
  else if (e.kind === 'bas') { const mine = a || [], ans = e.g.ans;
    body = `<p class="small">Konteks: ${esc(e.g.ctx)}</p><div class="kx no"><span class="lab">Susunan Anda</span><p>${mine.length ? mine.map((w, i) => `<span class="${w === ans[i] ? 'w-ok' : 'w-no'}">${esc(w)}</span>`).join(' ') : '<i>kosong</i>'}</p></div>
      <div class="kx ok"><span class="lab">Susunan benar</span><p>${esc(ans.join(' '))}</p></div>`; }
  else if (e.kind === 'repeat') { body = `<div class="kx ok"><span class="lab">Kalimat</span><p>${esc(e.g.audio[0][1])}</p></div>`; }
  return `<div class="card mt kc"><div class="row"><b class="n">#${no}</b><span class="small">${esc(EX[e.ex].name)} · ${esc(e.part.name)}</span><span class="sp"></span><span class="tag">${esc(TB.tags[e.tag] || e.tag)}</span></div>
    ${e.g.passage && e.kind === 'mcq' ? `<details class="small"><summary>Lihat teks</summary><div class="pass" style="font-size:15px;margin-top:8px">${esc(e.g.passage)}</div></details>` : ''}
    ${e.kind === 'mcq' && e.it.q && !e.part.we && !/_{4,}/.test(e.it.q) ? `<p class="kq">${esc(e.it.q)}</p>` : ''}${body}
    ${(e.g.audio && e.kind === 'mcq') || e.part.spokenOpts ? transcript(e) : ''}
    <div class="tipline"><b>Cara menghindari:</b> ${esc(KOREKSI.tip(e.tag))}</div></div>`;
}
function reviewHTML(e, a, no) {
  const g = grade(e, a), mark = S.marks[e.uid];
  const st = g == null ? '<span class="tag warn">Nilai diri</span>' : g >= .99 ? '<span class="tag ok">Benar</span>' : g > 0 ? `<span class="tag warn">${Math.round(g*100)}%</span>` : '<span class="tag">Salah</span>';
  let h = `<div class="rv" data-uid="${esc(e.uid)}"><div class="row"><b class="n">#${no}</b><span class="small">${esc(e.part.name)}</span><span class="sp"></span>${st}<button class="btn sm ghost" data-act="mark" data-u="${esc(e.uid)}" title="Simpan" style="color:${mark ? 'var(--warn)' : 'inherit'}">${ICON.flag}</button></div>`;
  if (e.g.pic && SCENES[e.g.pic]) h += `<div style="max-width:320px">${SCENES[e.g.pic]}</div>`;
  if (e.g.passage && (e.i === 0)) h += `<details class="small"><summary>Lihat teks bacaan</summary><div class="pass" style="font-size:15px;margin-top:8px">${esc(e.g.passage)}</div></details>`;
  if (e.kind === 'mcq') {
    h += e.part.we ? `<p class="we" style="font-size:17px">${weHTML(e.it.q, e.it.a)}</p>` : e.it.q ? `<p><b>${esc(e.it.q)}</b></p>` : '';
    h += `<p class="small">Jawaban Anda: <b>${a != null && a >= 0 ? L[a] + (e.part.we ? '' : ' — ' + esc(e.it.o[a])) : '—'}</b></p>` + explain(e, a);
  } else if (e.kind === 'gap') {
    h += `<p><b>${esc(e.it.q)}</b></p><p class="small">Jawaban Anda: <b>${esc((a || '').trim() || '—')}</b></p><div class="expl ${grade(e, a) ? '' : 'bad'}">Jawaban: <b>${esc(e.it.ans[0])}</b><br>${esc(e.it.x)}</div>` + (e.g.audio && e.i === 0 ? transcript(e) : '');
  } else if (e.kind === 'ctw') {
    const p = ctwParts(e.g.text); let k = 0, out = '';
    for (let i = 0; i < p.length; i++) { if (i % 3 === 0) out += esc(p[i]); else if (i % 3 === 1) { const ok = norm(a?.[k]) === norm(p[i+1]); out += `<b style="color:${ok ? 'var(--ok)' : 'var(--red)'}">${esc(p[i])}${esc(ok ? p[i+1] : (a?.[k] || '…'))}</b>${ok ? '' : `<span class="small"> (${esc(p[i]+p[i+1])})</span>`}`; k++; i++; } }
    h += `<p class="pass" style="font-size:16px">${out}</p>`;
  } else if (e.kind === 'bas') {
    h += `<p class="small">${esc(e.g.ctx)}</p><p>Anda: <b>${esc((a || []).join(' ') || '—')}</b><br>Kunci: <b style="color:var(--ok)">${esc(e.g.ans.join(' '))}</b></p>`;
  } else if (e.kind === 'repeat') {
    h += `<p>${esc(e.g.audio[0][1])}</p>${a?.heard ? `<p class="small">Terdengar: “${esc(a.heard)}”</p>` : ''}<div class="row"><span class="small">Nilai diri:</span>${[[1,'Tepat'],[.6,'Hampir'],[.2,'Belum']].map(([v, l]) => `<button class="btn sm ${a?.score === v ? 'pri' : ''}" data-act="rsself" data-u="${esc(e.uid)}" data-v="${v}">${l}</button>`).join('')}</div>`;
  } else {
    const r = a?.rub || [];
    h += `<details><summary class="small">Soal</summary><div class="pass" style="font-size:15px">${esc(e.g.prompt || e.g.audio[0][1])}</div></details>`;
    if (e.g.chart) h += chartSVG(e.g.chart);
    if (e.kind === 'write' && (a?.text || '').trim()) { const r = autoW(e, a.text); h += `<p class="small mt">Estimasi otomatis: <b>${r.score}/5</b> · ${r.errs} kesalahan tata bahasa/ejaan — detail di tab Koreksi.</p>`; }
    if (e.kind === 'write') h += `<p class="small mt">Jawaban Anda (${(a?.text || '').trim() ? a.text.trim().split(/\s+/).length : 0} kata):</p><div class="trans" style="white-space:pre-wrap">${esc(a?.text || '—')}</div>`;
    if (a?.url) h += `<audio controls src="${a.url}"></audio>`;
    h += `<details class="trans" open><summary><b>Contoh jawaban skor tinggi</b></summary><div style="white-space:pre-wrap">${esc(e.g.sample)}</div></details>
      <div class="mt"><b>Rubrik penilaian diri</b>${e.g.rubric.map((x, i) => `<label class="chk"><input type="checkbox" data-act="rub" data-u="${esc(e.uid)}" data-i="${i}" ${r[i] ? 'checked' : ''}><span>${esc(x)}</span></label>`).join('')}
      <p class="small">Skor: <b>${a?.rate != null ? Math.round(a.rate*5) + '/5' : 'belum dinilai'}</b></p></div>`;
  }
  return h + '</div>';
}

/* ---------- modal & toast ---------- */
function modal(html, btns = ['OK']) {
  return new Promise(res => {
    const m = $('#modal'); m.hidden = false;
    m.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}<div class="row mt" style="justify-content:flex-end">${btns.map((b, i) => `<button class="btn ${i === btns.length-1 ? 'pri' : ''}" data-mb="${i}">${esc(b)}</button>`).join('')}</div></div>`;
    const close = i => { m.hidden = true; m.innerHTML = ''; res(i); };
    m.onclick = ev => { const b = ev.target.closest('[data-mb]'); if (b) close(+b.dataset.mb); else if (ev.target === m) close(-1); };
    $('[data-mb]:last-child', m)?.focus();
    const esc_ = ev => { if (ev.key === 'Escape') { document.removeEventListener('keydown', esc_); if (!m.hidden) close(-1); } }; document.addEventListener('keydown', esc_);
  });
}
let toastT;
function toast(t) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = t; clearTimeout(toastT); toastT = setTimeout(() => el.remove(), 3200); }

/* ---------- tampilan utama ---------- */
const streak = () => { let n = 0, d = new Date(); if (!S.days[ymd(d)]) d.setDate(d.getDate()-1); while (S.days[ymd(d)]) { n++; d.setDate(d.getDate()-1); } return n; };
const lastOf = ex => [...S.history].reverse().find(h => h.ex === ex && h.total != null);
const vDue = () => TB.vocab.filter(v => { const r = S.vocab[v[0]]; return !r || r.due <= ymd(); });
const count = ex => BYEX[ex].reduce((a, e) => a + e.pts, 0);

function examCard(k) {
  const ex = EX[k], last = lastOf(k), tg = S.set.target[k], sc = SCALE[ex.scale];
  const { min, max } = META[k];
  const p = last ? (last.total - min) / (max - min) * 100 : 0, tp = (tg - min) / (max - min) * 100;
  return `<div class="card exam"><div class="strip" aria-hidden="true">${ex.sections.map(() => '<i></i>').join('')}</div><span class="code">${META[k].code}</span><h3>${esc(ex.name)}</h3>
    <p class="small" style="margin:0">${esc(ex.sections.map(s => s.name).join(' · '))}</p>
    <div class="score"><b class="n">${last ? last.total + (k === 'marlins' ? '%' : '') : '—'}</b><span class="small">${last ? 'skor terakhir' : 'belum ada skor'} · target ${tg}</span></div>
    <div class="meter ${last && last.total >= tg ? 'ok' : ''}" style="position:relative"><i style="width:${p}%"></i><span style="position:absolute;top:-3px;left:${tp}%;width:2px;height:14px;background:var(--ink)"></span></div>
    <p class="small" style="margin:0">${count(k)} item di bank soal · rentang ${sc.range}</p>
    <div class="row"><a class="btn pri sm" href="#${k}">Buka</a><button class="btn sm" data-act="go" data-b="diag" data-ex="${k}">Tes diagnostik</button></div></div>`;
}
const foot = `<p class="foot">LatihUji adalah aplikasi latihan independen. TOEFL® & TOEIC® merek dagang ETS; IELTS™ milik British Council, IDP & Cambridge; Marlins™ milik Marlins Ltd. Aplikasi ini tidak berafiliasi dengan pihak mana pun. Semua soal ditulis orisinal untuk latihan dan skor bersifat estimasi. <b>Versi 1.3.1</b> — TOEFL ITP, TOEFL iBT, TOEIC, IELTS, Marlins.</p>`;

const ring = (v, goal) => { const C = 2 * Math.PI * 52, p = Math.min(1, goal ? v / goal : 0);
  return `<div class="ring ${p >= 1 ? 'done' : ''}" role="img" aria-label="${v} dari ${goal} soal hari ini"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}"/></svg><div class="c"><b>${v}</b><span>/${goal} soal<br>hari ini</span></div></div>`; };
function gauge(val, min, max, target, label) {
  const f = x => Math.max(0, Math.min(1, (x - min) / (max - min))), ang = t => Math.PI * (1 - t), P = (t, r) => [100 + r * Math.cos(ang(t)), 100 - r * Math.sin(ang(t))];
  const arc = (t0, t1, r) => { const [x0, y0] = P(t0, r), [x1, y1] = P(t1, r); return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const [tx, ty] = P(f(target), 94), [tx2, ty2] = P(f(target), 66), [lx, ly] = P(f(target), 108);
  return `<div class="gauge"><svg viewBox="-14 -16 228 136" role="img" aria-label="${label} ${val}, target ${target}"><path d="${arc(0, 1, 80)}" stroke="var(--rule)" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="${arc(0, Math.max(.001, f(val)), 80)}" stroke="${val >= target ? 'var(--ok)' : 'var(--red)'}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <line x1="${tx}" y1="${ty}" x2="${tx2}" y2="${ty2}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><text x="${lx}" y="${ly + 3}" font-size="10" text-anchor="middle" fill="var(--ink)" font-weight="700">${target}</text>
    <text x="20" y="118" font-size="10" text-anchor="middle" fill="var(--mute)">${min}</text><text x="180" y="118" font-size="10" text-anchor="middle" fill="var(--mute)">${max}</text></svg>
    <div class="v"><b>${val}</b><span>${label}</span></div></div>`;
}
const RANGE = Object.fromEntries(EXK.map(k => [k, [META[k].min, META[k].max]]));
const openBtn = id => (S.sessions || []).some(x => x.id === id) ? `<button class="btn sm" data-act="openres" data-id="${esc(id)}">Koreksi</button>` : '';
const V = {};
V.hasil = () => { const s = LAST || (S.sessions || []).slice(-1)[0]; if (!s) return V.home(); LAST = s; renderResult(s); };
V.home = () => {
  const today = S.days[ymd()] || 0, rec = S.recent.length ? S.recent : ['B','D','A','C','B','A','D','C'];
  const sheet = rec.slice(-8).map((x, i) => `<div class="r"><span class="no">${i+1}</span>${L.slice(0, 4).map(l => `<span class="b ${l === x ? 'f' : ''}" style="animation-delay:${i*90}ms">${l}</span>`).join('')}</div>`).join('');
  app.innerHTML = `
  ${R && !R.done ? `<div class="card" style="border-color:var(--red);margin-bottom:18px"><div class="row"><div class="sp"><b>Sesi belum selesai:</b> ${esc(R.title)}<div class="small">Soal ${R.qi+1} dari ${R.secs[R.si].uids.length}, bagian ${R.si+1}/${R.secs.length}</div></div><button class="btn pri" data-act="resume">Lanjutkan</button><button class="btn" data-act="discard">Buang</button></div></div>` : ''}
  <section class="hero">
    <div><h1>Latihan TOEFL, TOEIC, IELTS & Marlins seperti ujian sebenarnya</h1>
      <p class="lead">Simulasi berwaktu per bagian, listening seperti tes asli, pembahasan berbahasa Indonesia, kosakata berulang, dan estimasi skor.</p>
      <div class="today">${ring(today, S.set.goal)}<div class="stats3"><div class="stat"><b class="n">${streak()}</b><span>hari beruntun</span></div><div class="stat"><b class="n">${dueMistakes().length}</b><span>soal perlu diulang</span></div><div class="stat"><b class="n">${vDue().length}</b><span>kosakata jatuh tempo</span></div></div></div>
      <div class="row mt"><button class="btn pri" data-act="go" data-b="quick">Latihan cepat 10 soal</button><a class="btn" href="#review">Ulangi kesalahan</a></div>
      <nav class="xchips" aria-label="Pilih ujian">${EXK.map(k => `<a href="#${k}">${esc(EX[k].name)}</a>`).join('')}</nav></div>
    <div class="sheet" aria-label="Lembar jawaban: jawaban terakhir Anda"><h3><span>LEMBAR JAWABAN</span><span>${S.recent.length ? 'jawaban terakhir' : 'contoh'}</span></h3>${sheet}</div>
  </section>
  <div class="sechead"><h2>Pilih ujian</h2><span class="small">Skor dan target</span></div>
  <div class="grid g3">${EXK.map(examCard).join('')}</div>
  <div class="sechead"><h2>Belajar harian</h2></div>
  <div class="list">
    <a class="li" href="#vocab" style="text-decoration:none;color:inherit"><div class="t"><b>Kosakata jatuh tempo</b><span>${vDue().length} kata · akademik, bisnis, maritim</span></div><span class="tag">${vDue().length}</span></a>
    <a class="li" href="#grammar" style="text-decoration:none;color:inherit"><div class="t"><b>Materi grammar Structure</b><span>${TB.grammar.length} topik dengan latihan per topik</span></div><span class="tag g">${TB.grammar.length}</span></a>
    <a class="li" href="#stats" style="text-decoration:none;color:inherit"><div class="t"><b>Statistik & riwayat skor</b><span>${S.history.length} sesi tercatat</span></div><span class="tag g">${S.history.length}</span></a>
  </div>${foot}`;
};
V.tests = () => { app.innerHTML = `<h1>Pilih ujian</h1><div class="grid g3">${EXK.map(examCard).join('')}</div>${foot}`; };
V.more = () => { app.innerHTML = `<h1>Lainnya</h1><div class="list">${[['itp','TOEFL ITP'],['ibt','TOEFL iBT 2026'],['toeic','TOEIC L&R'],['ielts','IELTS Academic'],['marlins','Marlins (pelaut)'],['grammar','Materi grammar'],['stats','Statistik'],['settings','Setelan & data']].map(([h, t]) => `<a class="li" href="#${h}" style="text-decoration:none;color:inherit"><div class="t"><b>${t}</b></div>›</a>`).join('')}</div>${foot}`; };

const TIPS = {
  itp:['Part A: jawaban benar sering memakai sinonim, bukan kata yang sama dengan audio.','Waspadai idiom (You can say that again, Not at all) dan kalimat negatif ganda.','Structure: cari dulu subjek dan kata kerja utama — kalimat harus punya keduanya.','Written Expression: cek subject-verb agreement, bentuk kata, paralelisme, dan kata ganti.','Reading: baca pertanyaan dulu, cari kata kunci, jangan habiskan waktu di satu soal.'],
  ibt:['Format 2026 bersifat adaptif: performa modul 1 menentukan tingkat kesulitan modul 2.','Complete the Words: perhatikan tata bahasa (kata fungsi) dan bentuk kata, bukan hanya arti.','Build a Sentence: tentukan dulu jenis kalimat (tanya/pernyataan) dan pasangan subjek-kata kerja.','Write an Email: jawab SEMUA poin tugas, gunakan nada yang sesuai penerima.','Listen and Repeat: fokus pada potongan makna (chunk) dan intonasi, bukan kata per kata.'],
  ielts:['Listening: baca soal sebelum audio, perhatikan batas kata (NO MORE THAN TWO WORDS) — melebihi batas = salah.','Waspadai pengecoh: pembicara sering mengoreksi informasi ("…not at the main office").','Reading TFNG: FALSE = bertentangan dengan teks; NOT GIVEN = tidak ada informasinya. Jangan pakai pengetahuan pribadi.','Writing Task 1: wajib ada overview (Overall…) dan data akurat; tanpa opini. Task 2 bernilai dua kali lipat — sisakan 40 menit.','Speaking Part 2: pakai 1 menit persiapan untuk menulis kata kunci tiap poin, lalu bicara hingga penguji menghentikan.'],
  marlins:['Listening boleh diputar dua kali: putaran pertama tangkap konteks, putaran kedua fokus pada detail yang ditanyakan.','Time & Numbers: bedakan thirteen/thirty, fifteen/fifty dari tekanan suku kata; ketik angka saja.','Grammar Marlins banyak menguji tenses, preposisi, dan bentuk pertanyaan dalam konteks kapal.','Kuasai kosakata SMCP (Mayday, PAN-PAN, muster, abandon ship) dan bagian kapal (bow, stern, port, starboard).','Tidak ada batas waktu resmi, tetapi disarankan selesai ±60 menit — jangan terlalu lama di satu soal.'],
  toeic:['Part 1: hindari opsi yang menyebut benda di foto tetapi aksinya salah.','Part 2: jawaban tidak langsung sering benar ("I\'m still waiting for…").','Part 3–4: baca 3 pertanyaan sebelum audio diputar.','Part 5: tentukan jenis kata yang dibutuhkan sebelum membaca opsi — hemat waktu.','Part 7: soal double passage hampir selalu ada yang harus menggabungkan dua teks.']
};
function examView(k) {
  const ex = EX[k], hist = S.history.filter(h => h.ex === k).slice(-6).reverse();
  const acc = (sk, pk) => { let n = 0, c = 0; secEntries(k, sk, pk).forEach(e => { const r = S.items[e.uid]; if (r) { n += r.n; c += r.c; } }); return n ? pct(c, n) : null; };
  app.innerHTML = `<span class="tag">${esc(ex.full)}</span><h1 style="margin-top:12px">${esc(ex.name)}</h1>
  <p class="lead">${esc(META[k].desc)}</p>
  <div class="tl" aria-label="Urutan bagian ujian">${ex.sections.map(sec => { const m = +(sec.real.match(/(\d+) menit/) || [0, 30])[1]; return `<div style="flex:${m}"><b>${esc(sec.name)}</b><span>${esc(sec.real)}</span></div>`; }).join('')}</div>
  <p class="small">Lebar setiap blok sebanding dengan durasi bagian pada ujian asli.</p>
  <div class="grid g2 mt">
    <div class="card"><h3>Simulasi penuh</h3><p class="small">Semua bagian berurutan, waktu per bagian, audio sekali putar, tanpa pembahasan sampai selesai.</p><button class="btn pri" data-act="go" data-b="full" data-ex="${k}">Mulai simulasi (${BYEX[k].length} item)</button></div>
    <div class="card"><h3>Tes diagnostik</h3><p class="small">±40% soal acak dari tiap bagian untuk memetakan kemampuan awal dengan cepat.</p><button class="btn" data-act="go" data-b="diag" data-ex="${k}">Mulai diagnostik</button></div>
  </div>
  <div class="sechead"><h2>Per bagian</h2><span class="small">Simulasi berwaktu atau latihan dengan pembahasan langsung</span></div>
  <div class="grid">${ex.sections.map(sec => `<div class="card flat"><div class="row"><div class="sp"><h3 style="margin:0">${esc(sec.name)}</h3><span class="small">Asli: ${esc(sec.real)} · bank: ${secEntries(k, sec.key).length} item</span></div>
      <button class="btn sm" data-act="go" data-b="sec" data-ex="${k}" data-s="${sec.key}" data-m="sim">Simulasi</button><button class="btn sm pri" data-act="go" data-b="sec" data-ex="${k}" data-s="${sec.key}" data-m="practice">Latihan</button></div>
      <div class="list mt">${sec.parts.map(p => { const a = acc(sec.key, p.key); return `<div class="li"><div class="t"><b>${esc(p.name)}</b><span>${secEntries(k, sec.key, p.key).length} item${a != null ? ` · akurasi ${a}%` : ''}</span></div>${a != null ? `<div class="meter ${a >= 70 ? 'ok' : a >= 50 ? 'warn' : ''}" style="width:70px"><i style="width:${a}%"></i></div>` : ''}<button class="btn sm" data-act="go" data-b="part" data-ex="${k}" data-s="${sec.key}" data-p="${p.key}">Drill</button></div>`; }).join('')}</div></div>`).join('')}</div>
  <div class="sechead"><h2>Strategi</h2></div><div class="card flat"><ol style="margin:0;padding-left:20px">${TIPS[k].map(t => `<li style="margin-bottom:6px">${esc(t)}</li>`).join('')}</ol></div>
  ${hist.length ? `<div class="sechead"><h2>Riwayat</h2></div><div class="card flat scroll"><table><thead><tr><th>Tanggal</th><th>Sesi</th><th class="num">Skor</th><th></th></tr></thead><tbody>${hist.map(h => `<tr><td class="n">${esc(h.date)}</td><td>${esc(h.title)}</td><td class="num">${h.total ?? h.secs.map(s => s.scaled ?? s.pct + '%').join(' / ')}</td><td>${openBtn(h.id)}</td></tr>`).join('')}</tbody></table></div>` : ''}
  ${foot}`;
}
EXK.forEach(k => { V[k] = () => examView(k); });

V.review = () => {
  const due = dueMistakes(), all = allMistakes(), marks = ALL.filter(e => S.marks[e.uid]);
  const tags = {}; ALL.forEach(e => { if (e.kind !== 'mcq') return; const t = tags[e.tag] || (tags[e.tag] = { n:0, c:0, items:0 }); t.items++; const r = S.items[e.uid]; if (r) { t.n += r.n; t.c += r.c; } });
  const rows = Object.entries(tags).filter(([, v]) => v.items >= 2).sort((a, b) => (a[1].n ? a[1].c/a[1].n : 2) - (b[1].n ? b[1].c/b[1].n : 2));
  app.innerHTML = `<h1>Ulangi & perkuat</h1><p class="lead">Soal yang salah masuk bank kesalahan dan muncul lagi dengan jeda 1, 3, lalu 7 hari sampai Anda menjawab benar tiga kali.</p>
  <div class="grid g3 mt">
    <div class="card"><h3>Jatuh tempo hari ini</h3><div class="big n" style="font-size:56px">${due.length}</div><p class="small">dari ${all.length} soal di bank kesalahan</p><button class="btn pri" data-act="go" data-b="mist" ${due.length ? '' : 'disabled'}>Ulangi sekarang</button></div>
    <div class="card"><h3>Semua kesalahan</h3><div class="big n" style="font-size:56px">${all.length}</div><p class="small">termasuk yang belum jatuh tempo</p><button class="btn" data-act="go" data-b="mistall" ${all.length ? '' : 'disabled'}>Latih semua</button></div>
    <div class="card"><h3>Ditandai</h3><div class="big n" style="font-size:56px">${marks.length}</div><p class="small">soal yang Anda simpan dari pembahasan</p><button class="btn" data-act="go" data-b="marks" ${marks.length ? '' : 'disabled'}>Latih</button></div>
  </div>
  <div class="sechead"><h2>Latihan per keterampilan</h2><span class="small">Diurutkan dari akurasi terendah</span></div>
  <div class="list">${rows.map(([t, v]) => `<div class="li"><div class="t"><b>${esc(TB.tags[t] || t)}</b><span>${v.items} soal${v.n ? ` · akurasi ${pct(v.c, v.n)}%` : ' · belum dicoba'}</span></div>${v.n ? `<div class="meter ${v.c/v.n >= .7 ? 'ok' : v.c/v.n >= .5 ? 'warn' : ''}" style="width:80px"><i style="width:${pct(v.c, v.n)}%"></i></div>` : ''}<button class="btn sm" data-act="go" data-b="tag" data-t="${esc(t)}">Latih</button></div>`).join('')}</div>${foot}`;
};

let vf = 'all', vm = 'card', vq = '', vQueue = null, vQuiz = null;
V.vocab = () => {
  const pool = TB.vocab.filter(v => vf === 'all' || v[4] === vf);
  const due = pool.filter(v => { const r = S.vocab[v[0]]; return !r || r.due <= ymd(); });
  const known = pool.filter(v => (S.vocab[v[0]]?.box || 0) >= 3).length;
  let body = '';
  if (vm === 'card') {
    if (!vQueue || !vQueue.length) vQueue = shuffle(due).slice(0, 20);
    const v = vQueue[0];
    body = v ? `<div class="flash" id="flash" data-act="flip"><div class="in"><div class="face"><div class="word">${esc(v[0])}</div><div class="small">${esc(v[1])} · ketuk untuk membalik</div></div>
      <div class="face back"><div class="word" style="font-size:30px">${esc(v[2])}</div><div class="ex">${esc(v[3])}</div></div></div></div>
      <div class="row mt" style="justify-content:center"><button class="btn" data-act="vsay" data-w="${esc(v[0])}">${ICON.spk} Dengar</button><button class="btn" data-act="vans" data-k="0">Belum hafal</button><button class="btn pri" data-act="vans" data-k="1">Hafal</button></div>
      <p class="small" style="text-align:center">${vQueue.length} kartu tersisa di sesi ini</p>`
      : `<div class="card" style="text-align:center"><h3>Semua kartu selesai untuk hari ini</h3><p class="small">Kembali besok, atau coba mode Kuis.</p></div>`;
  } else if (vm === 'quiz') {
    if (!vQuiz) { const qs = shuffle(pool).slice(0, 10).map(v => { const opts = shuffle([v, ...shuffle(TB.vocab.filter(x => x !== v)).slice(0, 3)]); return { v, opts, a: opts.indexOf(v) }; }); vQuiz = { qs, i:0, score:0, pick:null }; }
    const q = vQuiz.qs[vQuiz.i];
    body = q ? `<div class="card" style="max-width:640px"><div class="qno">Kuis ${vQuiz.i+1}/${vQuiz.qs.length} · skor ${vQuiz.score}</div><p class="stem">Apa arti <b>${esc(q.v[0])}</b>?</p>
      <div class="opts">${q.opts.map((o, i) => `<button class="opt ${vQuiz.pick == null ? '' : i === q.a ? 'good' : i === vQuiz.pick ? 'bad' : ''}" data-act="vqp" data-i="${i}" ${vQuiz.pick != null ? 'disabled' : ''}><span class="b">${L[i]}</span><span>${esc(o[2])}</span></button>`).join('')}</div>
      ${vQuiz.pick != null ? `<div class="expl"><i>${esc(q.v[3])}</i></div><button class="btn pri mt" data-act="vqn">Berikutnya</button>` : ''}</div>`
      : `<div class="card"><h3>Skor kuis: ${vQuiz.score}/${vQuiz.qs.length}</h3><button class="btn pri" data-act="vqr">Kuis baru</button></div>`;
  } else {
    const list = pool.filter(v => !vq || (v[0] + ' ' + v[2]).toLowerCase().includes(vq.toLowerCase()));
    body = `<input type="search" id="vsearch" placeholder="Cari kata atau arti…" value="${esc(vq)}"><div class="card flat mt scroll"><table class="stack"><thead><tr><th>Kata</th><th>Arti</th><th>Contoh</th><th>Status</th></tr></thead><tbody>${list.map(v => `<tr><td><button class="btn sm ghost" data-act="vsay" data-w="${esc(v[0])}" aria-label="Dengar">${ICON.spk}</button><b>${esc(v[0])}</b> <span class="small">${esc(v[1])}</span></td><td>${esc(v[2])}</td><td class="small">${esc(v[3])}</td><td>${(S.vocab[v[0]]?.box || 0) >= 3 ? '<span class="tag ok">hafal</span>' : S.vocab[v[0]] ? '<span class="tag warn">belajar</span>' : '<span class="tag g">baru</span>'}</td></tr>`).join('')}</tbody></table></div>`;
  }
  app.innerHTML = `<h1>Kosakata</h1><p class="lead">${pool.length} kata · ${known} sudah hafal · ${due.length} jatuh tempo. Kartu memakai pengulangan berjarak (1, 3, 7, 16, 35 hari).</p>
    <div class="row"><div class="seg">${[['card','Kartu'],['quiz','Kuis'],['list','Daftar']].map(([k, l]) => `<button class="${vm === k ? 'on' : ''}" data-act="vmode" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="seg">${[['all','Semua'],['academic','Akademik'],['business','Bisnis'],['maritime','Maritim']].map(([k, l]) => `<button class="${vf === k ? 'on' : ''}" data-act="vfilt" data-k="${k}">${l}</button>`).join('')}</div></div>
    <div class="mt">${body}</div>${foot}`;
  const s = $('#vsearch'); if (s) s.addEventListener('input', () => { vq = s.value; const pos = s.selectionStart; V.vocab(); const n = $('#vsearch'); n.focus(); n.setSelectionRange(pos, pos); });
};

let freeText = '', freeFormal = false;
V.grammar = () => {
  app.innerHTML = `<h1>Grammar untuk Structure & Written Expression</h1><p class="lead">Pola yang paling sering diuji di TOEFL ITP dan TOEIC Part 5–6, lengkap dengan jebakan umum dan latihan per topik.</p>
  <div class="grid g2 mt">${TB.grammar.map(gm => { const n = ALL.filter(e => e.tag === gm.tag && e.kind === 'mcq').length;
    return `<details class="card"><summary style="cursor:pointer;list-style:none"><div class="row"><h3 style="margin:0" class="sp">${esc(gm.title)}</h3><span class="tag g">${n} soal</span></div><p class="small" style="margin:6px 0 0">${esc(gm.core)}</p></summary>
      <ul style="padding-left:20px">${gm.pattern.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      <p><b>Contoh:</b><br>${gm.ex.join('<br>')}</p><div class="expl bad" style="margin-top:8px"><b>Jebakan:</b> ${gm.trap}</div>
      ${n ? `<button class="btn pri sm mt" data-act="go" data-b="tag" data-t="${esc(gm.tag)}">Latihan topik ini</button>` : ''}</details>`; }).join('')}</div>
  <div class="sechead"><h2>Pemeriksa tulisan</h2><span class="small">Tempel paragraf, e-mail, atau esai bahasa Inggris Anda</span></div>
  <div class="card"><textarea id="freeT" placeholder="Contoh: i think the goverment should make a research about public transport becouse it help many people.">${esc(freeText)}</textarea>
    <div class="row mt"><button class="btn pri" data-act="freecheck">Periksa</button><label class="chk" style="padding:0"><input type="checkbox" id="freeF" ${freeFormal ? 'checked' : ''}><span>Tulisan formal (e-mail resmi, esai)</span></label></div><div id="freeOut"></div></div>${foot}`;
  const ft = $('#freeT'); ft.addEventListener('input', () => { freeText = ft.value; }); $('#freeF').addEventListener('change', ev => { freeFormal = ev.target.checked; });
};

let stEx = 'itp';
V.stats = () => {
  const hist = S.history.filter(h => h.ex === stEx && h.total != null), tot = Object.values(S.items).reduce((a, r) => [a[0]+r.n, a[1]+r.c], [0,0]);
  const cells = []; for (let i = 69; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate()-i); const n = S.days[ymd(d)] || 0; cells.push(`<i class="${n >= S.set.goal ? 'l3' : n >= S.set.goal/2 ? 'l2' : n ? 'l1' : ''}" title="${ymd(d)}: ${n} soal"></i>`); }
  const tags = {}; ALL.forEach(e => { const r = S.items[e.uid]; if (!r) return; const t = tags[e.tag] || (tags[e.tag] = [0,0]); t[0] += r.c; t[1] += r.n; });
  const tr = Object.entries(tags).sort((a, b) => a[1][0]/a[1][1] - b[1][0]/b[1][1]).slice(0, 10);
  app.innerHTML = `<h1>Statistik</h1>
  <div class="stats3"><div class="stat"><b class="n">${tot[0]}</b><span>jawaban tercatat</span></div><div class="stat"><b class="n">${pct(tot[1], tot[0])}%</b><span>akurasi keseluruhan</span></div><div class="stat"><b class="n">${streak()}</b><span>hari beruntun</span></div></div>
  <div class="grid g2">
    <div class="card"><div class="row"><h3 class="sp" style="margin:0">Perkembangan skor</h3><div class="seg">${EXK.map(k => `<button class="${stEx === k ? 'on' : ''}" data-act="stex" data-k="${k}">${EX[k].name.replace('TOEFL ','')}</button>`).join('')}</div></div>
      ${hist.length ? `<div class="fig mt"><svg id="chart" role="img" aria-label="Grafik skor"></svg></div>` : `<p class="small mt">Belum ada skor total untuk ${esc(EX[stEx].name)}. Selesaikan simulasi penuh atau tes diagnostik.</p>`}</div>
    <div class="card"><h3>Aktivitas 10 minggu terakhir</h3><div class="heat">${cells.join('')}</div><p class="small mt">Kotak penuh = target harian ${S.set.goal} soal tercapai.</p></div>
  </div>
  ${tr.length ? `<div class="sechead"><h2>Keterampilan terlemah</h2></div><div class="card flat"><div class="bars">${tr.map(([t, v]) => `<div class="bar"><span>${esc(TB.tags[t] || t)}</span><div class="meter ${v[0]/v[1] >= .7 ? 'ok' : v[0]/v[1] >= .5 ? 'warn' : ''}"><i style="width:${pct(v[0], v[1])}%"></i></div><span class="v">${pct(v[0], v[1])}%</span></div>`).join('')}</div></div>` : ''}
  ${S.history.length ? `<div class="sechead"><h2>Semua sesi</h2></div><div class="card flat scroll"><table><thead><tr><th>Tanggal</th><th>Ujian</th><th>Sesi</th><th class="num">Durasi</th><th class="num">Skor</th><th></th></tr></thead><tbody>${[...S.history].reverse().slice(0, 40).map(h => `<tr><td class="n">${esc(h.date)}</td><td>${h.mixed ? 'Campuran' : esc(EX[h.ex].name)}</td><td>${esc(h.title)}</td><td class="num">${fmtT(h.dur)}</td><td class="num">${h.total ?? h.secs.map(s => s.scaled ?? s.pct + '%').join(' / ')}</td><td>${openBtn(h.id)}</td></tr>`).join('')}</tbody></table></div>` : ''}${foot}`;
  const svg = $('#chart'); if (svg) { const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight, pad = { l:40, r:14, t:14, b:26 }, tg = S.set.target[stEx];
    const vals = hist.map(h => h.total), lo = Math.min(...vals, tg), hi = Math.max(...vals, tg), span = (hi - lo) || 1, y0 = lo - span*.15, y1 = hi + span*.15;
    const X = i => pad.l + (hist.length === 1 ? (W-pad.l-pad.r)/2 : i * (W-pad.l-pad.r) / (hist.length-1)), Y = v => pad.t + (1 - (v - y0)/(y1 - y0)) * (H-pad.t-pad.b);
    const ticks = [y0 + (y1-y0)*.1, (y0+y1)/2, y1 - (y1-y0)*.1].map(v => stEx === 'ibt' ? Math.round(v*2)/2 : Math.round(v));
    svg.innerHTML = ticks.map(v => `<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule)"/><text x="${pad.l-6}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${v}</text>`).join('')
      + `<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(tg)}" y2="${Y(tg)}" stroke="var(--ok)" stroke-dasharray="5 4"/><text x="${W-pad.r}" y="${Y(tg)-6}" text-anchor="end" font-size="12" fill="var(--ok)">target ${tg}</text>`
      + `<polyline fill="none" stroke="var(--red)" stroke-width="2.5" points="${vals.map((v, i) => X(i)+','+Y(v)).join(' ')}"/>`
      + vals.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="var(--paper)" stroke="var(--red)" stroke-width="2.5"><title>${hist[i].date}: ${v}</title></circle>`).join('')
      + (W > 520 ? hist.map((h, i) => (hist.length < 8 || i % 2 === 0) ? `<text x="${X(i)}" y="${H-6}" text-anchor="middle" font-size="11" fill="var(--mute)">${h.date.slice(5)}</text>` : '').join('') : '');
  }; const ro = new ResizeObserver(draw); ro.observe(svg); }
};

V.settings = () => {
  const vs = TT.voices, opt = sel => `<option value="">Otomatis</option>` + vs.map(v => `<option ${sel === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('');
  app.innerHTML = `<h1>Setelan</h1>
  <div class="grid g2">
  <div class="card"><h3>Audio listening</h3>${TT.ok ? '' : '<p class="expl bad">Browser ini tidak mendukung text-to-speech. Gunakan Chrome, Edge, atau Safari terbaru.</p>'}
    <label class="small">Aksen</label><select id="sAcc"><option value="">Campuran</option><option value="en-US" ${S.set.accent === 'en-US' ? 'selected' : ''}>Amerika (en-US)</option><option value="en-GB" ${S.set.accent === 'en-GB' ? 'selected' : ''}>Inggris (en-GB)</option><option value="en-AU" ${S.set.accent === 'en-AU' ? 'selected' : ''}>Australia (en-AU)</option></select>
    <label class="small mt" style="display:block;margin-top:12px">Suara wanita</label><select id="sVW">${opt(S.set.vW)}</select>
    <label class="small" style="display:block;margin-top:12px">Suara pria</label><select id="sVM">${opt(S.set.vM)}</select>
    <label class="small" style="display:block;margin-top:12px">Suara narator</label><select id="sVN">${opt(S.set.vN)}</select>
    <label class="small" style="display:block;margin-top:12px">Kecepatan: <b id="rateV">${S.set.rate}×</b></label><input type="range" id="sRate" min="0.7" max="1.3" step="0.05" value="${S.set.rate}" style="width:100%;accent-color:var(--red)">
    <div class="row mt"><button class="btn sm" data-act="vtest" data-s="W">Tes wanita</button><button class="btn sm" data-act="vtest" data-s="M">Tes pria</button><button class="btn sm" data-act="vtest" data-s="N">Tes narator</button></div>
    <label class="chk mt"><input type="checkbox" id="sHide" ${S.set.hideListen ? 'checked' : ''}><span>Sembunyikan teks pertanyaan/opsi yang diperdengarkan saat latihan (lebih realistis)</span></label></div>
  <div class="card"><h3>Target & kebiasaan</h3>
    ${EXK.map(k => `<label class="small" style="display:block;margin-top:10px">Target ${esc(META[k].label)}</label><input type="number" class="tgt" data-k="${k}" min="${META[k].min}" max="${META[k].max}" step="${META[k].step}" value="${S.set.target[k]}">`).join('')}
    <label class="small" style="display:block;margin-top:12px">Target soal per hari</label><input type="number" id="sGoal" min="5" max="300" value="${S.set.goal}">
    <p class="small mt">Patokan umum: ITP 450–500 untuk banyak syarat kelulusan, 500–550 untuk beasiswa dalam negeri; TOEIC 600–785 untuk banyak lowongan; cek syarat resmi instansi tujuan Anda.</p></div>
  <div class="card"><h3>Data & cadangan</h3><p class="small">Kemajuan tersimpan di browser perangkat ini saja. Ekspor untuk memindahkannya ke perangkat lain.</p>
    <div class="row"><button class="btn sm" data-act="exp">Unduh cadangan</button><button class="btn sm" data-act="expc">Salin data</button><label class="btn sm">Impor file<input type="file" id="impF" accept=".json,application/json" hidden></label></div>
    <textarea id="impT" placeholder="…atau tempel data cadangan di sini" style="min-height:90px;margin-top:12px"></textarea><button class="btn sm mt" data-act="imp">Impor dari teks</button>
    <hr style="border:0;border-top:1px solid var(--rule);margin:18px 0"><button class="btn sm" data-act="reset" style="color:var(--red)">Hapus semua data</button></div>
  <div class="card"><h3>Tentang</h3><p class="small">LatihUji v1.3.1 · ${ALL.length} item soal · ${TB.vocab.length} kosakata · ${TB.grammar.length} topik grammar. Bisa dipasang sebagai aplikasi (PWA) dan dipakai offline setelah dibuka sekali di GitHub Pages.</p><p class="small">Tambah soal sendiri dengan mengedit file di <code>js/data/</code> — panduan ada di README.</p></div>
  </div>${foot}`;
  const bind = (id, fn, ev = 'change') => $(id)?.addEventListener(ev, e => { fn(e.target); save(); });
  bind('#sAcc', t => S.set.accent = t.value); bind('#sVW', t => S.set.vW = t.value); bind('#sVM', t => S.set.vM = t.value); bind('#sVN', t => S.set.vN = t.value);
  bind('#sRate', t => { S.set.rate = +t.value; $('#rateV').textContent = t.value + '×'; }, 'input'); bind('#sHide', t => S.set.hideListen = t.checked);
  $$('.tgt').forEach(inp => inp.addEventListener('change', () => { const m = META[inp.dataset.k]; S.set.target[inp.dataset.k] = Math.min(m.max, Math.max(m.min, +inp.value || DEF.set.target[inp.dataset.k])); save(); }));
  bind('#sGoal', t => S.set.goal = Math.max(5, +t.value || 30));
  bind('#impF', async t => { const f = t.files[0]; if (f) doImport(await f.text()); });
};
function doImport(txt) { try { const d = JSON.parse(txt); if (!d || !d.set) throw 0; S = Object.assign(structuredClone(DEF), d); save(); toast('Data berhasil diimpor.'); route(); } catch(e) { toast('Data tidak valid.'); } }

/* ---------- aksi (delegasi klik) ---------- */
const ACT = {
  go(b) {
    const k = b.dataset.b, ex = b.dataset.ex;
    let s;
    if (k === 'full') s = B.full(ex); else if (k === 'diag') s = B.diag(ex); else if (k === 'sec') s = B.sec(ex, b.dataset.s, b.dataset.m);
    else if (k === 'part') s = B.part(ex, b.dataset.s, b.dataset.p); else if (k === 'quick') s = quick();
    else if (k === 'mist') s = B.list('Ulangi kesalahan', shuffle(dueMistakes()).slice(0, 20));
    else if (k === 'mistall') s = B.list('Semua kesalahan', shuffle(allMistakes()).slice(0, 30));
    else if (k === 'marks') s = B.list('Soal ditandai', ALL.filter(e => S.marks[e.uid]));
    else if (k === 'tag') s = B.list(`Latihan: ${TB.tags[b.dataset.t] || b.dataset.t}`, shuffle(ALL.filter(e => e.tag === b.dataset.t && e.kind === 'mcq')).slice(0, 15));
    if (!s || !s.secs.length) return toast('Belum ada soal untuk ini.');
    if (R && !R.done) modal('<h2>Ganti sesi?</h2><p>Sesi yang belum selesai akan dibuang.</p>', ['Batal', 'Ganti']).then(i => i === 1 && start(s));
    else start(s);
  },
  resume() { showRun(); }, discard() { R = null; persist(); localStorage.removeItem(SKEY); route(); },
  begin() { R.phase = 'q'; R.left = curSec().time; R.audioUnlocked = false; persist(); renderRun(); tick(); },
  async exit() { const i = await modal(`<h2>Keluar dari sesi?</h2><p>${isSim() ? 'Anda bisa melanjutkan nanti dari beranda (waktu dijeda), atau selesaikan sekarang untuk melihat skor.' : 'Jawaban yang sudah diisi tetap dihitung jika Anda menyelesaikan sesi.'}</p>`, ['Batal', 'Simpan & keluar', 'Selesaikan sekarang']); if (i === 1) { leaveRun(); persist(); location.hash = '#home'; route(); } else if (i === 2) finish(); },
  pick(b) { const e = b.dataset.u ? U[b.dataset.u] : cur(), i = +b.dataset.i; R.ans[e.uid] = i; if (!isSim()) R.checked[e.uid] = true; persist(); const y = window.scrollY; $('#rbody').innerHTML = qHTML(cur()); afterRender(cur()); window.scrollTo(0, y);
    const pg = $('#prog'); if (pg) pg.textContent = `${Object.values(R.checked).filter(Boolean).length}/${R.secs.reduce((n, x) => n + x.uids.length, 0)}`; if (!isSim() && i !== e.it.a) navigator.vibrate?.(30); },
  check() { for (const u of screenUids()) { const e = U[u]; R.checked[u] = true; if (R.ans[u] == null) R.ans[u] = e.kind === 'ctw' ? [] : e.kind === 'gap' ? '' : null; } persist(); const y = window.scrollY; renderRun(); window.scrollTo(0, y); },
  next() { if (audioLock()) return; go(screenRange()[1] + 1); }, prev() { go(R.qi - 1); },
  endsec() { if (audioLock()) return; confirmEnd(); },
  flag() { const u = cur().uid; R.flags[u] = !R.flags[u]; persist(); renderRun(); },
  pal() {
    const sec = curSec();
    modal(`<h2>${esc(sec.name)}</h2><p class="small">Hitam = dijawab · titik kuning = ditandai${isSim() ? '' : ' · hijau/merah = benar/salah'}</p><div class="pal">${sec.uids.map((u, i) => { const e = U[u], a = R.ans[u]; let c = answered(e, a) ? 'a' : ''; if (!isSim() && R.checked[u]) { const g = grade(e, a); c = g == null ? 'a' : g >= .99 ? 'ok' : 'no'; }
      return `<button class="${c} ${R.flags[u] ? 'fl' : ''} ${i === R.qi ? 'cur' : ''}" data-mb="${i+10}">${i+1}</button>`; }).join('')}</div>`, ['Tutup']).then(i => { if (i >= 10) go(i - 10); });
  },
  play() { playCur(); },
  basadd(b) { const e = cur(), a = R.ans[e.uid] || (R.ans[e.uid] = []); a.push(b.dataset.w); persist(); renderRun(); },
  basrm(b) { const a = R.ans[cur().uid]; a.splice(+b.dataset.j, 1); persist(); renderRun(); },
  basclr() { R.ans[cur().uid] = []; persist(); renderRun(); },
  recrep() { const e = cur(); if (!R.qplayed[e.uid] && !rec) { R.qplayed[e.uid] = true; toast('Dengarkan dulu kalimatnya…'); TT.play(e.g.audio, { onEnd: () => recRepeat() }); } else recRepeat(); },
  selfrep(b) { const e = cur(); R.ans[e.uid] = { score:+b.dataset.v }; R.checked[e.uid] = !isSim(); persist(); renderRun(); },
  ivstart() { ivStart(); },
  rvf(b) { rvFilter = b.dataset.f; renderResult(LAST); },
  rvtab(b) { rvTab = b.dataset.t; const y = window.scrollY; renderResult(LAST); window.scrollTo(0, y); },
  retry() {
    const all = LAST.secs.flatMap(x => x.uids), wrong = wrongList(LAST, all);
    const s = B.list(`Koreksi ulang — ${LAST.title.replace(/^Koreksi ulang — /, '')}`, wrong.map(u => U[u])); s.retryOf = LAST.id; start(s);
  },
  openres(b) { const s = (S.sessions || []).find(x => x.id === b.dataset.id); if (!s) return toast('Data sesi ini sudah tidak tersimpan.'); LAST = s; rvTab = 'kor'; rvFilter = 'all'; if (location.hash === '#hasil') renderResult(s); else location.hash = '#hasil'; },
  lesson(b) { const gm = TB.grammar.find(g => g.tag === b.dataset.t); if (!gm) return;
    modal(`<h2>${esc(gm.title)}</h2><p>${esc(gm.core)}</p><ul style="padding-left:20px">${gm.pattern.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p><b>Contoh:</b><br>${gm.ex.join('<br>')}</p><div class="expl bad"><b>Jebakan:</b> ${gm.trap}</div>`, ['Tutup']); },
  wcheck() { const e = cur(), t = $('#wta').value; if (!t.trim()) return toast('Tulis jawaban dulu.'); $('#wkbox').innerHTML = KOREKSI.render(t, KOREKSI.check(t, wkOpts(e))); $('#wkbox').scrollIntoView({ behavior:'smooth', block:'start' }); },
  freecheck() { const t = $('#freeT').value; if (!t.trim()) return toast('Tempel tulisan Anda dulu.'); const wc = (t.match(/\S+/g) || []).length;
    $('#freeOut').innerHTML = KOREKSI.render(t, KOREKSI.check(t, { formal: freeFormal, kind: /^\s*(dear|hi|hello)\b/i.test(t) ? 'email' : '', target: 0 }), { id:'wkfree' }); },
  copyfix(b) { const t = b.dataset.t; navigator.clipboard?.writeText(t).then(() => toast('Teks terkoreksi disalin.'), () => toast('Tidak bisa menyalin otomatis — salin manual dari kotak di atas.')); },
  mark(b) { const u = b.dataset.u; S.marks[u] = !S.marks[u]; if (!S.marks[u]) delete S.marks[u]; save(); b.style.color = S.marks[u] ? 'var(--warn)' : 'inherit'; toast(S.marks[u] ? 'Soal disimpan ke "Ditandai".' : 'Dihapus dari "Ditandai".'); },
  rsself(b) { LAST.ans[b.dataset.u] = Object.assign(LAST.ans[b.dataset.u] || {}, { score:+b.dataset.v }); save(); renderResult(LAST); },
  rub(b) { const a = LAST.ans[b.dataset.u] || (LAST.ans[b.dataset.u] = {}); a.rub = a.rub || []; a.rub[+b.dataset.i] = b.checked; const e = U[b.dataset.u]; a.rate = a.rub.filter(Boolean).length / e.g.rubric.length; save(); const y = window.scrollY; renderResult(LAST); window.scrollTo(0, y); },
  flip(b) { b.classList.toggle('flip'); },
  vsay(b) { TT.say(b.dataset.w); },
  vans(b) { const v = vQueue.shift(), r = S.vocab[v[0]] || { box:0 }; if (+b.dataset.k) { r.box = Math.min(5, r.box + 1); r.due = addDays([0,1,3,7,16,35][r.box]); } else { r.box = 0; r.due = ymd(); vQueue.push(v); } S.vocab[v[0]] = r; S.days[ymd()] = S.days[ymd()] || 0; save(); V.vocab(); },
  vmode(b) { vm = b.dataset.k; vQuiz = null; V.vocab(); }, vfilt(b) { vf = b.dataset.k; vQueue = null; vQuiz = null; V.vocab(); },
  vqp(b) { vQuiz.pick = +b.dataset.i; const q = vQuiz.qs[vQuiz.i]; if (vQuiz.pick === q.a) vQuiz.score++; TT.say(q.v[0]); V.vocab(); },
  vqn() { vQuiz.i++; vQuiz.pick = null; V.vocab(); }, vqr() { vQuiz = null; V.vocab(); },
  stex(b) { stEx = b.dataset.k; V.stats(); },
  vtest(b) { const s = b.dataset.s; TT.play([[s, s === 'N' ? 'Question three. What does the woman mean?' : s === 'W' ? 'Hi, did you finish the reading for tomorrow?' : 'Not yet, but I will after dinner.']]); },
  exp() { const blob = new Blob([JSON.stringify(S)], { type:'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `latihuji-cadangan-${ymd()}.json`; document.body.append(a); a.click(); a.remove(); toast('Jika unduhan tidak muncul, gunakan "Salin data".'); },
  expc() { navigator.clipboard?.writeText(JSON.stringify(S)).then(() => toast('Data disalin ke clipboard.'), () => { $('#impT').value = JSON.stringify(S); toast('Salin teks dari kotak di bawah.'); }); },
  imp() { doImport($('#impT').value); },
  async reset() { if (await modal('<h2>Hapus semua data?</h2><p>Riwayat skor, kesalahan, kosakata, dan setelan akan dihapus dari perangkat ini.</p>', ['Batal', 'Hapus']) === 1) { S = structuredClone(DEF); save(); toast('Data dihapus.'); route(); } }
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-act]'); if (!b || b.disabled) return; if (b.tagName === 'INPUT') return; ev.preventDefault(); ACT[b.dataset.act]?.(b, ev); });
document.addEventListener('change', ev => { const b = ev.target.closest('input[data-act]'); if (b) ACT[b.dataset.act]?.(b, ev); });
document.addEventListener('keydown', ev => {
  if (!document.body.classList.contains('running') || !R || R.phase !== 'q' || !$('#modal').hidden) return;
  if (/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
  const e = cur(), k = ev.key.toLowerCase();
  if (e.kind === 'mcq' && !isGrouped(e) && /^[1-4a-d]$/.test(k)) { const i = /\d/.test(k) ? +k-1 : L.indexOf(k.toUpperCase()); const b = $(`.opt[data-i="${i}"]`); if (b && !b.disabled) ACT.pick(b); }
  else if (k === 'arrowright') { const n = $('[data-act="next"]'); n && ACT.next(); }
  else if (k === 'arrowleft') { const p = $('[data-act="prev"]'); p && !p.disabled && ACT.prev(); }
  else if (k === 'f') ACT.flag();
  else if (k === 'p') { $('[data-act="play"]:not(:disabled)') && playCur(); }
});

/* ---------- router ---------- */
function route() {
  const raw = location.hash.slice(1);
  if (document.body.classList.contains('running')) { if (!raw) return; leaveRun(); }
  const v = V[raw] ? raw : 'home';
  $$('[data-r]').forEach(a => a.classList.toggle('on', a.dataset.r === v || EXK.includes(v) && a.dataset.r === 'tests' || (v === 'grammar' || v === 'stats' || v === 'settings') && a.dataset.r === 'more'));
  TT.stop(); V[v](); window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
window.addEventListener('pagehide', () => persist());
route();

/* PWA: service worker hanya di GitHub Pages / https biasa (diabaikan di dalam frame) */
try {
  if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window.self) {
    const hadCtl = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => reg.update()).catch(() => {});
    // versi baru aktif → muat ulang sekali agar langsung tampil (tidak saat pemasangan pertama)
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtl && !reloaded) { reloaded = true; location.reload(); } });
  }
} catch(e) {}
}
