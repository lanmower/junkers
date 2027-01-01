import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hangs.mjs";$run.rule=3;




import { LAY, styled, S, reach, holds, INHERITS, owns, frees, finds as found, values as valued, late, beside, OF_GLASS } from "./styles.mjs";
import { BOX, ROW, ROW_WORDS, LAST, PREV, SID, MARKS, MARKED, RULED, LAID, SHAPED, INKED, PAINTED, PENNED, FADED, HUED, SHOVED, LISTED, VALUED, SLID, SAID, OF, HERS, makes, ends, marks, remarks, puts, takes, writes, draw, up as holderOf, first as firstIn, next as nextTo } from "./rows.mjs";
import { P as CSS, LAY_WORDS, MEDIA, HOLE, BOX_WORDS, INKS, BITS, INK_WORDS, INK_BITS, INK, UNDER, FADE, HUE, MOVE, LETTERS, SIZE, FLOW, SHAPED as R_SHAPED, ORDER, HAND, PLACED as R_PLACED, BIT_FIXED, BIT_PLACED, BIT_HOLDS, BIT_WILLS, BIT_TURNS, BIT_FADES } from "./form.mjs";
import { INKS as INK_ROWS } from "./styles.mjs";



function table() {
  let keys = new Int32Array(256), vals = new Int32Array(256), held = 0;
  const slot = (t) => { const m = keys.length - 1; let i = Math.imul(t, 0x9e3779b1) >>> 0 & m; while (keys[i] !== 0 && keys[i] !== t) i = (i + 1) & m; return i; };
  const T = {
    get: (t) => { const i = slot(t); return keys[i] === t ? vals[i] : 0; },
    
    set(t, v) {
      let i = slot(t);
      if (v !== 0) { if (keys[i] !== t) { keys[i] = t; if (++held * 2 > keys.length) { vals[i] = v; return grown(); } } vals[i] = v; return; }
      if (keys[i] !== t) return;
      const m = keys.length - 1; held--;
      for (let j = (i + 1) & m; keys[j] !== 0; j = (j + 1) & m) { const home = Math.imul(keys[j], 0x9e3779b1) >>> 0 & m; if (((j - home) & m) >= ((j - i) & m)) { keys[i] = keys[j]; vals[i] = vals[j]; i = j; } }
      keys[i] = 0; vals[i] = 0;
    },
  };
  const grown = () => { const k = keys, v = vals; keys = new Int32Array(k.length * 2); vals = new Int32Array(k.length * 2); held = 0; for (let i = 0; i < k.length; i++) if (k[i] !== 0) T.set(k[i], v[i]); };
  return T;
}
const AT = table(), WANT = table();
export const rowOf = AT.get, boxOf = (t) => { const b = rowOf(t); return OF[b] === t ? b : 0; };










export const SHAPE = [], VALS = [], WHICH = [0, 0], OWN = [0, 0], NAMES = [], KIDS = [], LISTS = [0, 0], FLAGS = [0, 0], STATE = [0, 0], SCOPE = [0, 0], KIND = [0, 0];
const PREV1 = [], PREV2 = [];
export const HOVERS = 2, SCROLLS = 4, TYPES = 8;
export const ENDED = 1, FRESH = 2, ROOTED = 4, PLACED = 8, TOOK = 16, GLASSED = 32, STATED = 64, MADE = 128, LET = 256, LAIN = 512, UNLAID = 1024;


const AHEAD = [], BEHIND = [], WORDED = [], PART = [], TOLD = [], LINE = ["display", 2];


export const BESIDE = [0, 0], OFFED = [0, 0], ASKS = [0, 0], DUE = [0, 0], askers = new Set(), raws = new Map(), lost = { beside: false };

export const SAW = [0, 0]; let asked = 0;
function unasks(b) { if (ASKS[b] !== 0) { askers.delete(b); raws.delete(b); } if (BESIDE[b] !== 0) lost.beside = true; ASKS[b] = BESIDE[b] = OFFED[b] = DUE[b] = 0; }
const NONE = [];

const none = () => ({ d: [], rules: [], keys: {}, lacks: [] });
const shapes = new Map(), EMPTY = none(), NO_STYLE = none();

export const GLASS_BOX = makes(), PLANES = new Map(); let AWAY = 0;

const PLAIN = styled([EMPTY.d], 0, null, null);
ROW.i[GLASS_BOX * ROW_WORDS + SID] = PLAIN;
const blank = (b) => { FLAGS[b] = ROOTED; KIND[b] = 0; SCOPE[b] = 0; STATE[b] = 0; SHAPE[b] = PREV1[b] = PREV2[b] = NO_STYLE; VALS[b] = null; WHICH[b] = 0; OWN[b] = 0; NAMES[b] = NONE; KIDS[b] = NONE; };
blank(GLASS_BOX);
const away = () => {
  if (AWAY !== 0) return AWAY;
  const d = ["display", CSS.display.words.indexOf("none")], b = (AWAY = makes()); blank(b); SHAPE[b] = { d, rules: [], keys: {}, lacks: [] }; TINT[b] = null; LISTS[b] = AHEAD[b] = BEHIND[b] = WORDED[b] = BESIDE[b] = OFFED[b] = ASKS[b] = DUE[b] = 0;
  ROW.i[b * ROW_WORDS + SID] = styled([d], PLAIN, null, null); puts(b, GLASS_BOX); return b;
};




export const tree = { where: () => 0, back: null, before: () => true, unlaid: () => false, shares: () => 0, numbers: null, ended: () => {}, planted: null, felled: null, lacked: null, leaves: null, hung: null, turned: null };

const lacked = (shape, by) => {
  if ((shape.lacks.length !== 0 || shape.blocks !== undefined) && tree.lacked !== null) tree.lacked(shape, by);
  for (const name in shape.keys) {
    let of = KEYS.get(name); if (of === undefined) { if (by < 0) continue; KEYS.set(name, (of = new Map())); }
    const stops = shape.keys[name], n = (of.get(stops) ?? 0) + by; of.delete(stops);
    if (n > 0) of.set(stops, n); else if (of.size === 0) KEYS.delete(name);
  }
};










const NUMBER = /(?<![\w-])(?:scale[xy]?|matrix|(?:rotate|skew|translate)[xyz]?)\(|(?:linear|radial)-gradient\(|rgba?\((?:[^,)]*,){3}|\((?:[^()]|\([^()]*\))*\)|\{[^]*|"[^"]*"|'[^']*'|\s\s+|(?<=[:\s,(/])(-?\d*\.?\d+)(?=px|%|v[wh]|vm|r?em|deg|g?rad|turn)|(?<=[(,]\s*|(?<![\w-])(?:opacity|scale):\s*)(?!0\s*[,)])(-?\d*\.?\d+)(?=\s*(?:[,;)]|$))/gi, CUT = new Float64Array(31);
const cuts = (all, a, n = a) => (n === undefined || cut > 30 ? all : ((CUT[cut === 10 ? (cut = 17) : cut] = +n), HOLE + String.fromCharCode(48 + cut++)));
const IDLE = /("[^"]*"|'[^']*'|\((?:[^()]|\([^()]*\))*\))|(?<=;)\s*;|(\s)\s+/g;
const QUOTE = `"(?:\\\\[^]|[^"\\\\])*"|'(?:\\\\[^]|[^'\\\\])*'`, BRACKET = `\\((?:[^()"']|${QUOTE}|\\((?:[^()"']|${QUOTE})*\\))*\\)`, ONCE = RegExp(`[^;{("']*(?:(?:${QUOTE}|${BRACKET})[^;{("']*)*;|[^]+`, "g");



const keeps = (css, s) => { if ((kept += css.length + 512) > 4096 * 1024) { shapes.clear(); kept = css.length + 512; } shapes.set(css, s); return s; };

const read = (css) => { const s = shapes.get(css); if (s !== undefined) return s; const is = late.reads(css, null, draw.ends); return is === false ? false : keeps(css, is ?? null); };
let cut = 0, kept = 0;


const MARK = /\ue000./;
const held = (was, css) => {
  if (!was.raw) return was.css === css ? 0 : -1;
  const fit = (was.fit ??= was.raw.split(MARK)); if (!css.startsWith(fit[0])) return -1;
  let at = fit[0].length, n = 0;
  for (let i = 1; i < fit.length; i++, n++) {
    const from = at, negative = css.charCodeAt(at) === 45;
    if (negative) at++;
    const first = at;
    let value = 0, scale = 1, c;
    while ((c = css.charCodeAt(at)) >= 48 && c <= 57) { value = 10 * value + (c - 48); at++; }
    if (c === 46) {
      while ((c = css.charCodeAt(at + 1)) >= 48 && c <= 57) { value = 10 * value + (c - 48); scale *= 10; at++; }
      if (scale !== 1) at++;
    }
    if (at === first || !css.startsWith(fit[i], at)) return -1;
    
    
    CUT[n === 10 ? (n = 17) : n] = value <= Number.MAX_SAFE_INTEGER && scale <= 1e22 ? (negative ? -value : value) / scale : +css.slice(from, at);
    at += fit[i].length;
  }
  return at === css.length ? n : -1;
};

const over = [], fresh = [], relists = new Set(), took = []; let owes = false;
export const taken = took;



const bare = (b, flags) => { FLAGS[b] = flags; KIND[b] = 0; TINT[b] = null; STATE[b] = 0; SCOPE[b] = 0; SHAPE[b] = PREV1[b] = PREV2[b] = NO_STYLE; VALS[b] = null; WHICH[b] = 0; OWN[b] = 0; NAMES[b] = NONE; KIDS[b] = NONE; LISTS[b] = 0; AHEAD[b] = BEHIND[b] = WORDED[b] = 0; TOLD[b] = undefined; BESIDE[b] = OFFED[b] = ASKS[b] = DUE[b] = SAW[b] = 0; };

function rowFor(t) {
  let b = rowOf(t);
  if (b === 0 || OF[b] !== t) {
    b = makes(); AT.set(t, b); OF[b] = t; bare(b, FRESH); fresh.push(b); owes = true;
    const lister = wanted(t); if (lister !== 0) relists.add(lister);
  } else if (FLAGS[b] & ENDED) { FLAGS[b] &= ~ENDED; if (SHAPE[b] !== NO_STYLE) { said(b, NO_STYLE); VALS[b] = null; } PREV1[b] = PREV2[b] = NO_STYLE; if (TOLD[b] !== undefined) tells(b, undefined); }
  return b;
}

function less(b) {
  if (SHAPE[b] !== NO_STYLE || TOLD[b] !== undefined || LISTS[b] !== 0 || (FLAGS[b] & ENDED) !== 0) return;
  overs(b);
}

function overs(b) { FLAGS[b] |= ENDED; over.push(b); owes = true; const u = holderOf(b); if (u !== 0 && (FLAGS[u] & (ENDED | ROOTED)) === 0 && (FLAGS[b] & ROOTED) === 0) relists.add(u); }
export function boxOver(t) { const b = rowOf(t); if (b !== 0 && OF[b] === t && (FLAGS[b] & ENDED) === 0) { if (tree.unlaid(t)) FLAGS[b] |= UNLAID; overs(b); } }

export function styleIs(t, shape, vals = null, n = 0) {
  if (shape === "") shape = EMPTY;
  else if (typeof shape === "string") {
    let css = shape;
    const b = rowOf(t), ok = b !== 0 && OF[b] === t, was = ok ? SHAPE[b] : EMPTY, m = held(was, css);
    if (m >= 0) { shape = was; vals = CUT; n = m; }
    else if (ok && (PREV1[b].css === css ? (shape = PREV1[b]) : PREV2[b].css === css ? (shape = PREV2[b]) : false)) {}
    else if (was.cut !== undefined || !(shape = shapes.get(css))) {
      cut = 0; const raw = (css = [...new Set(css.match(ONCE).reverse())].reverse().join("")).replace(NUMBER, cuts), key = raw.replace(IDLE, "$1$2");
      if (was.raw && was.cut === key) { shape = was; vals = CUT; n = cut; }
      else if (!(shape = shapes.get(css)) || (shape !== was && shape.cut === was.cut)) {
        if ((was.cut === key || shapes.has(key)) && (shape = read(key)) !== null) { vals = CUT; n = cut; if (shape !== false) shape.raw ??= raw; }
        else { if ((shape = read(css) ?? undefined)) shape.css = css; if (shape !== false && !shapes.has(key)) keeps(key); }
        if (shape === false) return false; if (shape !== undefined) shape.cut = key;
      }
    }
  }
  if (shape === undefined) { const b = rowOf(t); if (b !== 0 && OF[b] === t && SHAPE[b] !== NO_STYLE) { said(b, NO_STYLE); VALS[b] = null; less(b); } return; }
  const b = rowFor(t); if (shape !== SHAPE[b]) said(b, shape);
  let v = VALS[b], which = 0, mark = RULED;
  
  if (v !== null && v.length === n) { for (let i = 0; i < n; i++) if (v[i] !== vals[i]) { v[i] = vals[i]; which |= i < 31 ? 1 << i : -1; } if (which === 0) return; WHICH[b] |= which; mark = VALUED; }
  else if (n !== 0) { v = VALS[b] = new Float64Array(n); for (let i = 0; i < n; i++) v[i] = vals[i]; }
  else if (v === null) return; else VALS[b] = null;
  if ((FLAGS[b] & FRESH) === 0) marks(b, mark);
}
export function wordsAre(t, say) { if (say === undefined) { const b = boxOf(t); if (b !== 0 && TOLD[b] !== undefined) { tells(b, undefined); less(b); } return; } const b = rowFor(t); if (say !== TOLD[b]) tells(b, say); }

function tells(b, say) { TOLD[b] = say; const w = AHEAD[b] === 0 ? 0 : worded(b), at = w === 0 ? b : w; SAID[at] = say; if ((FLAGS[at] & FRESH) === 0) marks(at, SHAPED); }

export function listIs(t, kids) {
  if (kids === undefined) { const b = rowOf(t); if (b !== 0 && OF[b] === t && LISTS[b] !== 0) { LISTS[b] = 0; const was = KIDS[b]; KIDS[b] = NONE; claims(b, was); relists.add(b); owes = true; less(b); } return; }
  
  const had = rowOf(t); if (kids.length === 0 && had !== 0 && OF[had] === t && LISTS[had] === 0) return;
  const b = rowFor(t); LISTS[b] = 1; if (!same(kids, KIDS[b])) { const was = KIDS[b]; KIDS[b] = kids; claims(b, was); relists.add(b); owes = true; }
}


export function listGone(t, L, at, n) {
  const b = rowOf(t);
  if (b !== 0 && OF[b] === t) {
    const r = ++seen; for (let i = at; i < at + n; i++) SEEN[rowOf(L[i])] = r;
    for (let k = firstIn(b), x; k !== 0; k = x) { x = nextTo(k); if (SEEN[k] !== r && (FLAGS[k] & (ENDED | MADE)) === 0) lets(k); }
    listIs(t, undefined); if ((FLAGS[b] & ENDED) === 0) return;
  }
  for (let i = at; i < at + n; i++) lone(L[i], b);
}

function lets(k) { if (tree.leaves !== null) tree.leaves(k); takes(k); if (SCOPE[k] !== 0 && SHAPE[k].rules.length === 0) scoped(k, 0); if ((FLAGS[k] & ENDED) === 0) { FLAGS[k] |= LET; fresh.push(k); owes = true; } }
function lone(id, u) { const k = id === null || id === undefined ? 0 : rowOf(id); if (k !== 0 && k !== undefined && OF[k] === id && (FLAGS[k] & ENDED) === 0 && wanted(id) === 0 && (u === 0 || holderOf(k) !== u)) dies(k); }


const TINT = [null, null], TINTS = new Map();
export function colorIs(t, word) {
  const b = rowOf(t); if (b === 0 || b === undefined || OF[b] !== t || (FLAGS[b] & ENDED) !== 0) return;
  const had = TINT[b] ?? null; if ((had === null ? undefined : had[1]) === word) return;
  let d = null; if (word !== undefined) { d = TINTS.get(word); if (d === undefined) TINTS.set(word, (d = ["color", word])); }
  TINT[b] = d; if ((FLAGS[b] & FRESH) === 0) marks(b, RULED);
}
export function namesAre(t, names) { const b = rowOf(t); if (b !== 0 && OF[b] === t && (FLAGS[b] & ENDED) === 0 && !same(names ?? NONE, NAMES[b])) named(b, names); }


const ALSO = new Map();
function drops(id) {
  WANT.set(id, 0); const q = ALSO.get(id); if (q === undefined) return;
  ALSO.delete(id);
  for (let i = 0; i < q.length; i++) { const w = q[i]; if (OF[w] === undefined || (FLAGS[w] & ENDED) !== 0 || !KIDS[w].includes(id)) continue; WANT.set(id, w); relists.add(w); owes = true; if (i + 1 < q.length) ALSO.set(id, q.slice(i + 1)); return; }
}
function claims(u, was) {
  const now = KIDS[u], t = OF[u];
  
  let h = 0, a = was.length, b = now.length;
  while (h < a && h < b && was[h] === now[h]) h++;
  while (a > h && b > h && was[a - 1] === now[b - 1]) { a--; b--; }
  if (h < a) { const r = ++seen; for (const id of now) SEEN[rowOf(id)] = r; for (let i = h; i < a; i++) { const id = was[i], k = rowOf(id); if (WANT.get(id) === u && (k === 0 ? !now.includes(id) : SEEN[k] !== r)) drops(id); } }
  for (const id of now) { if (id === null || id === undefined || id === t) continue; const w = WANT.get(id); if (w === 0 || w === u || OF[w] === undefined || (FLAGS[w] & ENDED) !== 0 || !KIDS[w].includes(id)) WANT.set(id, u); else { const q = ALSO.get(id); if (q === undefined) ALSO.set(id, [u]); else if (!q.includes(u)) q.push(u); } }
}
const wanted = (t) => { const w = WANT.get(t); return w !== 0 && OF[w] !== undefined && (FLAGS[w] & ENDED) === 0 ? w : 0; };
const same = (a, b) => { if (a === b) return true; if (!a || !b || a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };



function said(b, is) {
  const was = SHAPE[b], x = was.rules, y = is.rules, keep = was.css !== undefined && was.css.length <= 4096 ? was : NO_STYLE;
  SHAPE[b] = is; if (is !== PREV1[b]) PREV2[b] = PREV1[b]; PREV1[b] = keep; lacked(is, 1); lacked(was, -1);
  if (FLAGS[b] & FRESH) return;
  marks(b, RULED);
  if (x.length === 0 || y.length === 0) { if (x.length !== y.length) { scoped(b, y.length ? b : SCOPE[holderOf(b)]); rules(b); } return; }
  let h = 0, i = x.length, j = y.length; while (h < i && h < j && x[h] === y[h]) h++; while (i > h && j > h && x[i - 1] === y[j - 1]) { i--; j--; }
  const names = Object.keys(is.keys), other = names.length !== Object.keys(was.keys).length || names.some((k) => is.keys[k] !== was.keys[k]);
  if (other) rules(b); else if (h < i || h < j) rules(b, [...x.slice(h, i), ...y.slice(h, j)].flatMap((r) => r.sel.map((s) => s[0])).filter((c) => !c.own));
}
function named(b, names) { NAMES[b] = names ?? NONE; if ((FLAGS[b] & FRESH) === 0) { marks(b, RULED); if (SCOPE[b] !== 0) rules(b); } }

function rules(b, heads) { for (let k = firstIn(b); k !== 0; k = nextTo(k)) { if (heads === undefined || heads.some((c) => bears(k, c))) marks(k, RULED); rules(k, heads); } }

function scoped(b, to) { SCOPE[b] = to; for (let k = firstIn(b); k !== 0; k = nextTo(k)) if (!SHAPE[k].rules.length) scoped(k, to); }
export function states(b, bits) {
  if (STATE[b] === bits) return; STATE[b] = bits;
  if (SCOPE[b] !== 0) { marks(b, RULED); if (deep(b)) rules(b); }
}

export const handed = (b) => { for (let a = SCOPE[b]; a !== 0; a = SCOPE[holderOf(a)]) for (const c of (SHAPE[a].hands ??= SHAPE[a].rules.flatMap((r) => r.sel.flatMap((s) => s.filter((c) => c.state))))) if (!(c.own && a !== b) && bears(b, c)) return true; return false; };

const deep = (b) => { for (let a = SCOPE[b]; a !== 0; a = SCOPE[holderOf(a)]) if (SHAPE[a].deep ??= SHAPE[a].rules.some((r) => r.sel.some((s) => s.some((c, i) => i > 0 && c.state)))) return true; return false; };


function hangs(b, u, before) {
  const from = holderOf(b), to = SHAPE[b].rules.length ? b : SCOPE[u];
  if (from !== 0 && tree.leaves !== null) tree.leaves(b, from === u);
  puts(b, u, before);
  if (FLAGS[b] & FRESH) { SCOPE[b] = to; FLAGS[b] &= ~FRESH; marks(b, RULED | LAID | SHAPED); if (KIDS[b].length) { relists.add(b); owes = true; } }
  
  else { if (from !== u) { scoped(b, to); rules(b); } marks(b, RULED | LAID); }
  if (tree.hung !== null) tree.hung(b);
}

function gives(n, e) {
  const t = OF[n], old = OF[e];
  if (old !== undefined && AT.get(old) === e) AT.set(old, 0);
  AT.set(t, e); OF[e] = t; FLAGS[e] = (FLAGS[e] & ~(ENDED | LET | LAIN)) | TOOK; took.push(e, old);
  if (SHAPE[n] !== SHAPE[e]) said(e, SHAPE[n]);
  lacked(SHAPE[n], -1); SHAPE[n] = PREV1[n] = PREV2[n] = NO_STYLE; KIND[e] = KIND[n];
  { const a = TINT[n] ?? null, c = TINT[e] ?? null; if ((a === null ? undefined : a[1]) !== (c === null ? undefined : c[1])) { TINT[e] = a; marks(e, RULED); } TINT[n] = null; }
  if (!same(VALS[n], VALS[e])) { VALS[e] = VALS[n]; marks(e, RULED); }
  if (TOLD[n] !== TOLD[e]) { tells(e, TOLD[n]); BOX.f[e * BOX_WORDS + 8] = BOX.f[e * BOX_WORDS + 9] = 0; }
  if (!same(NAMES[n], NAMES[e])) named(e, NAMES[n]);
  LISTS[e] = LISTS[n]; { const was = KIDS[e]; KIDS[e] = KIDS[n]; for (const id of KIDS[e]) if (WANT.get(id) === n) WANT.set(id, e); claims(e, was); } KIDS[n] = NONE; if (KIDS[e].length !== 0 || firstIn(e) !== 0) { relists.add(e); owes = true; } relists.delete(n);
  ends(n);
  return e;
}

function dies(b) {
  if (FLAGS[b] & ENDED) return; FLAGS[b] |= ENDED; over.push(b); owes = true; const t = OF[b]; if (t !== undefined && AT.get(t) === b) { AT.set(t, 0); tree.ended(t); }
  for (const id of KIDS[b]) if (WANT.get(id) === b) { drops(id); lone(id, b); }
}






function hers(k) { while (k !== 0 && (FLAGS[k] & MADE) !== 0) k = nextTo(k); return k; }

function shares(k, e) {
  const a = sums(SHAPE[k]), c = sums(SHAPE[e]), x = VALS[k], y = VALS[e]; if (a.of !== c.of) return 0;
  let n = same(NAMES[k], NAMES[e]) ? 2 : 1;
  if (a === c) n += a.says.length; else for (let i = 0; i < a.says.length; i++) if (a.says[i] === c.says[i]) n++;
  if (x !== null && y !== null && x.length === y.length) for (let i = 0; i < x.length; i++) if (x[i] === y[i]) n++;
  return n;
}
function alike(k, e, deep) {
  if (TOLD[k] !== TOLD[e] || SHAPE[k] !== SHAPE[e] || !same(NAMES[k], NAMES[e]) || !same(VALS[k], VALS[e]) || deep > 32) return false;
  let c = hers(firstIn(e));
  for (const id of KIDS[k]) {
    const x = id === null || id === undefined ? 0 : rowOf(id); if (x === 0) continue;
    if (c === 0 || (x !== c && ((FLAGS[x] & FRESH) === 0 || !alike(x, c, deep + 1)))) return false;
    c = hers(nextTo(c));
  }
  return c === 0;
}



const F64 = new Float64Array(1), I32 = new Int32Array(F64.buffer), mixed = (h, n) => { h = Math.imul(h ^ n, 0x9e3779b1); return h ^ (h >>> 15); };
const ONES = new WeakMap(); let ones = 0;
function numberOf(v) {
  if (typeof v === "number") { F64[0] = v + 0; return mixed(I32[0], I32[1]); }
  if (typeof v === "string") { let h = v.length; for (let i = 0; i < v.length; i++) h = (Math.imul(h, 31) + v.charCodeAt(i)) | 0; return h; }
  if (Array.isArray(v)) { let h = v.length; for (let i = 0; i < v.length; i++) h = mixed(h, numberOf(v[i])); return h; }
  
  if (v === null || typeof v !== "object") return v === undefined ? 0 : v === null ? 1 : v === true ? 2 : 3;
  let h = ONES.get(v); if (h === undefined) ONES.set(v, (h = mixed(++ones, 4))); return h;
}

let styleN = 0; const sums = (shape) => (shape.sums?.by === ONES ? shape.sums : (shape.sums = summed(shape.d)));
function summed(d) {
  const n = d.length >> 1, says = new Int32Array(n); let of = n;
  for (let i = 0; i < n; i++) { of = mixed(of, numberOf(d[i * 2])); says[i] = mixed(i, numberOf(d[i * 2 + 1])); }
  return { by: ONES, nth: ++styleN, of, says };
}

const TEXTS = new Map(), textOf = (say) => { if (say === undefined) return 0; let n = TEXTS.get(say); if (n === undefined) TEXTS.set(say, (n = TEXTS.size + 1)); return n; };

function wholeOf(b, deep) {
  let h = mixed(sums(SHAPE[b]).nth, textOf(TOLD[b])); const v = VALS[b];
  if (NAMES[b].length !== 0) h = mixed(h, numberOf(NAMES[b])); if (v !== null) for (let i = 0; i < v.length; i++) h = mixed(h, numberOf(v[i]));
  if (deep > 32) return h;
  if ((FLAGS[b] & FRESH) !== 0) for (const id of KIDS[b]) { const x = id === null || id === undefined ? 0 : rowOf(id); if (x !== 0) h = mixed(h, (FLAGS[x] & FRESH) !== 0 ? wholeOf(x, deep + 1) : -x); }
  else for (let c = hers(firstIn(b)); c !== 0; c = hers(nextTo(c))) { const w = OF[c] === undefined ? 0 : WANT.get(OF[c]); h = mixed(h, w !== 0 && w !== b ? -c : wholeOf(c, deep + 1)); }
  return h;
}

let BY = new Int32Array(64); const countsOf = (b) => sums(SHAPE[b]).says.length + 2 + (VALS[b] === null ? 0 : VALS[b].length);
function saysBy(b) {
  const s = sums(SHAPE[b]), v = VALS[b], words = s.says.length + 2, n = countsOf(b); if (n > BY.length) BY = new Int32Array(2 * n);
  BY[0] = s.of; BY[1] = mixed(s.of, NAMES[b].length === 0 ? words : mixed(words, numberOf(NAMES[b])));
  for (let i = 2; i < words; i++) BY[i] = mixed(s.of, s.says[i - 2]);
  for (let i = words; i < n; i++) BY[i] = mixed(s.of, mixed(i + 1, numberOf(v[i - words])));
  return n;
}

let SLOT = new Int32Array(64), AT0 = new Int32Array(64), TAIL = new Int32Array(64), MANY = new Int32Array(64), NTH = new Int32Array(64), THEN = new Int32Array(64), slots = 64, metN = 0;
function meetsNone(n) {
  slots = 64; while (slots < n * 2) slots *= 2; metN = 0;
  if (slots > SLOT.length) { SLOT = new Int32Array(slots); AT0 = new Int32Array(slots); TAIL = new Int32Array(slots); MANY = new Int32Array(slots); NTH = new Int32Array(slots); THEN = new Int32Array(slots); }
  AT0.fill(-1, 0, slots);
}
function slotOf(by) { let s = by & (slots - 1); while (AT0[s] !== -1 && SLOT[s] !== by) s = (s + 1) & (slots - 1); return s; }
function listOf(by) { const s = slotOf(by); if (AT0[s] === -1) { SLOT[s] = by; AT0[s] = MANY[s] = 0; } return s; }
function enters(s, j) { const x = ++metN; NTH[x] = j; THEN[x] = 0; if (MANY[s]++ === 0) AT0[s] = x; else THEN[TAIL[s]] = x; TAIL[s] = x; }
function twinOf(k, was) {
  const s = slotOf(wholeOf(k, 0)); let x = AT0[s]; if (x <= 0) return -1;
  while (x !== 0 && (FLAGS[was[NTH[x]]] & ENDED) === 0) x = THEN[x]; AT0[s] = x;
  for (; x !== 0; x = THEN[x]) { const e = was[NTH[x]]; if ((FLAGS[e] & ENDED) !== 0 && alike(k, e, 0)) return NTH[x]; }
  return -1;
}


const KIN = [], LAST_OF = [], KIN_NEXT = [], START = []; let SAYS = new Int32Array(64);
function kinOf(q, was, c) { let j = KIN[q]; while (j >= 0 && (FLAGS[was[j]] & ENDED) === 0) j = KIN_NEXT[j]; KIN[q] = j; while (j >= 0 && (j < c || (FLAGS[was[j]] & ENDED) === 0)) j = KIN_NEXT[j]; return j; }
function kins(was, now, head, a, b) {
  let n = 1, to = 0; for (let i = head; i < a; i++) if ((FLAGS[now[i]] & FRESH) !== 0) n += countsOf(now[i]); for (let j = head; j < b; j++) if ((FLAGS[was[j]] & ENDED) !== 0) n += countsOf(was[j]) + 1;
  meetsNone(n); if (n > SAYS.length) SAYS = new Int32Array(2 * n);
  for (let i = head; i < a; i++) if ((FLAGS[now[i]] & FRESH) !== 0) { START[i] = to; const m = saysBy(now[i]); for (let q = 0; q < m; q++) SAYS[to++] = listOf(BY[q]); }
  for (let j = head; j < b; j++) {
    const e = was[j]; if ((FLAGS[e] & ENDED) === 0) continue;
    const m = saysBy(e); let h = mixed(m, 1), on = to; for (let q = 0; q < m; q++) { const l = slotOf(BY[q]); if (AT0[l] !== -1) { SAYS[on++] = l; h = mixed(h, BY[q]); } }
    const s = listOf(h); KIN_NEXT[j] = -1;
    if (MANY[s] !== 0) { const q = NTH[AT0[s]]; KIN_NEXT[LAST_OF[q]] = j; LAST_OF[q] = j; continue; }
    for (let q = to; q < on; q++) enters(SAYS[q], j);
    enters(s, j); KIN[j] = LAST_OF[j] = j;
  }
}



let LACKS = 0, finding = 0; const FROM = [], FEW = [], MET = [];
function openOf(s, was, c) { let x = AT0[s]; while (x !== 0 && kinOf(NTH[x], was, 0) < 0) x = THEN[x]; AT0[s] = x; while (x !== 0 && kinOf(NTH[x], was, c) < 0) x = THEN[x]; return x; }
function most(i, k, was, c) {
  const n = countsOf(k), o = START[i], every = SAYS[o], whole = MANY[every], first = openOf(every, was, c), now = ++finding; let m = 0, all = 1, best = 0, at = -1; LACKS = n;
  if (first === 0) return -1;
  for (let q = o + 1; q < o + n; q++) { const s = SAYS[q]; if (MANY[s] === whole) { all++; continue; } const x = openOf(s, was, c); if (x !== 0) { FROM[m] = x; FEW[m++] = MANY[s]; } }
  FROM[m] = first;
  for (let t = 0; t <= m && m - t + all >= best; t++) {
    for (let q = t + 1; q < m; q++) if (FEW[q] < FEW[t]) { const x = FROM[q], w = FEW[q]; FROM[q] = FROM[t]; FEW[q] = FEW[t]; FROM[t] = x; FEW[t] = w; }
    for (let x = FROM[t]; x !== 0 && (best < m - t + all || NTH[x] < at); x = THEN[x]) {
      const q = NTH[x]; if (MET[q] === now) continue; MET[q] = now;
      const j = kinOf(q, was, c); if (j < 0) continue;
      const says = shares(k, was[j]); if (says > best || (says === best && j < at)) { best = says; at = j; }
    }
  }
  LACKS = n - best; return at;
}
const PLACE = [], MOST = [], LESS = [];
function pairs(was, now) {
  let head = 0, a = now.length, b = was.length, news = 0, olds = 0;
  const twin = (k, e) => (FLAGS[k] & FRESH) !== 0 && (FLAGS[e] & ENDED) !== 0 && alike(k, e, 0);
  for (; head < a && head < b; head++) { const k = now[head], e = was[head]; if (k === e) continue; if (!twin(k, e)) break; now[head] = gives(k, e); }
  for (; a > head && b > head; a--, b--) { const k = now[a - 1], e = was[b - 1]; if (k === e) continue; if (!twin(k, e)) break; now[a - 1] = gives(k, e); }
  for (let i = head; i < a; i++) if ((FLAGS[now[i]] & FRESH) !== 0) news++;
  for (let j = head; j < b; j++) if ((FLAGS[was[j]] & ENDED) !== 0) olds++;
  if (news === 0 || olds === 0) return;
  for (let j = 0; j < was.length; j++) PLACE[was[j]] = j;
  
  for (let way = a - head === 1 && b - head === 1 ? 1 : 0, lacks = 0; way < 3 && news !== 0 && olds !== 0; ) {
    if (way === 0) { meetsNone(olds + 1); for (let j = head; j < b; j++) if ((FLAGS[was[j]] & ENDED) !== 0) enters(listOf(wholeOf(was[j], 0)), j); }
    else if (way === 1 && lacks === 0) kins(was, now, head, a, b);
    let more = Infinity;
    for (let i = head, c = head; i < a; i++) {
      const k = now[i];
      if ((FLAGS[k] & FRESH) === 0) { if (way !== 0 && (way === 2 || (FLAGS[k] & TOOK) === 0)) { const j = PLACE[k] | 0; if (was[j] === k && j >= c) c = j + 1; } continue; }
      let j = -1;
      if (way === 0) j = twinOf(k, was);
      else if (way === 2) { while (c < b && (FLAGS[was[c]] & ENDED) === 0) c++; if (c < b) j = c++; }
      else {
        
        if (lacks === 0 || (MOST[i] >= 0 && (FLAGS[was[MOST[i]]] & ENDED) === 0)) { MOST[i] = most(i, k, was, c); LESS[i] = LACKS; }
        if (LESS[i] <= lacks) j = MOST[i]; else if (MOST[i] >= 0 && LESS[i] < more) more = LESS[i];
      }
      if (j >= 0) { now[i] = gives(k, was[j]); news--; olds--; }
    }
    if (way === 1 && more !== Infinity) lacks = more; else way++;
  }
}
const SEEN = [], passed = []; let seen = 0;
function lists(u) {
  if (FLAGS[u] & (ENDED | FRESH) || OF[u] === undefined) return;
  const was = [], now = []; let r = ++seen;
  for (let k = firstIn(u); k !== 0; k = nextTo(k)) if ((FLAGS[k] & MADE) === 0) was.push(k);
  for (const id of KIDS[u]) { if (id === null || id === undefined || WANT.get(id) !== u) continue; const k = rowOf(id); if (k !== 0 && (FLAGS[k] & ENDED) === 0 && SEEN[k] !== r) { SEEN[k] = r; now.push(k); } }
  
  const tookIt = (FLAGS[u] & TOOK) !== 0;
  if (tookIt) for (const k of was) if (SEEN[k] !== r && (FLAGS[k] & ENDED) === 0 && wanted(OF[k]) === 0) dies(k);
  pairs(was, now);
  let sameOrder = was.length === now.length; for (let i = 0; sameOrder && i < now.length; i++) sameOrder = was[i] === now[i];
  if (sameOrder) return;
  
  r = ++seen; for (const k of now) SEEN[k] = r;
  
  for (const k of was) if (SEEN[k] !== r && holderOf(k) === u) lets(k);
  
  for (let i = now.length - 1, before = BEHIND[u] | 0; i >= 0; i--) { const k = now[i]; if (within(u, k)) { passed.push(u, k); continue; } if (holderOf(k) !== u || nextTo(k) !== before) { if (FLAGS[k] & ROOTED) unroots(k); FLAGS[k] &= ~LET; tree.back?.(OF[k]); hangs(k, u, before); } before = k; }
}

const lately = [], whereOf = (b) => ((FLAGS[b] & LET) !== 0 ? 3 : tree.where(OF[b], b));
function roots(b, before = 0) {
  const t = OF[b], where = whereOf(b);
  if (where === 3) { if ((FLAGS[b] & LET) !== 0) { FLAGS[b] &= ~LET; lately.push(b); owes = true; } hangs(b, away(), 0); return; }
  FLAGS[b] |= ROOTED;
  
  if (before === 0) { const u = where === 0 ? GLASS_BOX : where === 2 ? tree.shares(b) : 0, fresh1 = (FLAGS[b] & FRESH) !== 0; let last = u === 0 ? 0 : ROW.i[u * ROW_WORDS + LAST]; while (fresh1 && last !== 0 && OF[last] === undefined) last = ROW.i[last * ROW_WORDS + PREV]; if (last !== 0 && (!fresh1 || tree.before(t, OF[last]))) for (let k = firstIn(u); k !== 0 && before === 0; k = nextTo(k)) if (OF[k] !== undefined && tree.before(t, OF[k])) before = k; }
  if (where === 0) { FLAGS[b] &= ~(PLACED | GLASSED); hangs(b, GLASS_BOX, before); return; }
  let top = PLANES.get(b);
  if (top === undefined && where === 2 && (top = tree.shares(b)) !== 0) PLANES.set(b, top); else if (!top) { top = makes(); ROW.i[top * ROW_WORDS + SID] = PLAIN; FLAGS[top] = ROOTED | PLACED; KIND[top] = 0; STATE[top] = 0; SCOPE[top] = 0; SHAPE[top] = PREV1[top] = PREV2[top] = NO_STYLE; VALS[top] = null; WHICH[top] = 0; OWN[top] = 0; NAMES[top] = NONE; KIDS[top] = NONE; LISTS[top] = SAW[top] = 0; PLANES.set(b, top); }
  FLAGS[b] = (FLAGS[b] & ~(PLACED | GLASSED)) | (where === 1 ? PLACED : GLASSED); hangs(b, top, before !== 0 && holderOf(before) === top ? before : 0); tree.planted?.(b, top);
}

function falls(b) { const top = PLANES.get(b); if (top === undefined) return; PLANES.delete(b); if (firstIn(top) === 0 && tree.felled?.(b, top) !== false) ends(top); }
function unroots(b, stays = false) { if (tree.leaves !== null) tree.leaves(b, stays); FLAGS[b] &= ~(ROOTED | PLACED | GLASSED); takes(b); falls(b); }

export function reroots(b) {
  if ((FLAGS[b] & (ROOTED | ENDED)) !== ROOTED) return;
  
  const where = whereOf(b); unroots(b, where !== 1 && where !== 3 && (FLAGS[b] & PLACED) === 0); roots(b);
}

export function aways(b) { if ((FLAGS[b] & ROOTED) !== 0) reroots(b); else if ((FLAGS[b] & ENDED) === 0 && wanted(OF[b]) !== 0) tree.back?.(OF[b]); }
const made = (a, b) => (tree.before(OF[a], OF[b]) ? -1 : 1);

const RANKS = [], lower = (a, b) => RANKS[a] - RANKS[b];


export function settles(ends) { return owes && settling(ends); }

const turning = []; let turningN = 0, listing = false, turns = 0, fallen = 0;

export const unsettled = () => owes;

export const unhung = () => fresh.length;
function settling(ends) {
  if (turns === 0) {
    if (lately.length !== 0) { for (const b of lately) if (OF[b] !== undefined && holderOf(b) === AWAY && (FLAGS[b] & ENDED) === 0 && tree.where(OF[b], b) !== 3 && tree.before(OF[b], OF[b])) { takes(b); fresh.push(b); } lately.length = 0; }
    if (over.length === 0 && fresh.length === 0 && relists.size === 0) return (owes = false);
    
    took.length = 0;
  }
  for (; turns < 64 && (turning.length !== 0 || relists.size || fresh.length); turns++) {
    while (listing || (turning.length === 0 && relists.size)) {
      if (!listing) { for (const u of relists) turning.push(u); relists.clear(); listing = true; }
      while (turningN < turning.length) { lists(turning[turningN++]); if (ends?.()) { turns ||= 1; return null; } }
      turning.length = turningN = 0; listing = false;
      for (let i = 0; i < passed.length; i += 2) if (OF[passed[i + 1]] !== undefined && WANT.get(OF[passed[i + 1]]) === passed[i] && !within(passed[i], passed[i + 1])) relists.add(passed[i]);
      passed.length = 0;
    }
    if (turning.length === 0) unlisted();
    while (turningN < turning.length) {
      const b = turning[turningN++], to = turning[turningN++];
      if (holderOf(b) === 0 && (FLAGS[b] & ENDED) === 0) roots(b, to); else if (FLAGS[b] & (PLACED | GLASSED)) tree.planted?.(b, PLANES.get(b));
      if (ends?.()) { turns ||= 1; return null; }
    }
    turning.length = turningN = 0;
  }
  turns = 64;
  while (fallen < over.length) { const e = over[fallen++]; if ((FLAGS[e] & ENDED) !== 0) fells(e); if (ends?.()) return null; }
  over.length = turns = fallen = 0; if (TEXTS.size !== 0) TEXTS.clear(); for (let i = 0; i < took.length; i += 2) FLAGS[took[i]] &= ~TOOK;
  owes = lately.length !== 0 || fresh.length !== 0 || relists.size !== 0;
  return true;
}

function unlisted() {
  const now = [], r = ++seen; for (const b of fresh) if (OF[b] !== undefined && (FLAGS[b] & (ENDED | ROOTED)) === 0 && holderOf(b) === 0 && wanted(OF[b]) === 0 && SEEN[b] !== r) { SEEN[b] = r; if (tree.before(OF[b], OF[b])) FLAGS[b] |= LAIN; now.push(b); }
  fresh.length = 0;
  if (now.length === 0) return;
  const split = [[], [], []]; for (const b of now) { const where = whereOf(b); split[where === 1 ? 1 : where === 3 ? 2 : 0].push(b); }
  for (const b of split[2]) turning.push(b, 0);
  for (const place of [0, 1]) {
    const mine = split[place]; if (mine.length === 0) continue;
    
    const was = over.filter((e) => (FLAGS[e] & (ENDED | UNLAID)) === ENDED && (FLAGS[e] & ROOTED) !== 0 && ((FLAGS[e] & PLACED) !== 0 ? 1 : 0) === place);
    
    const many = mine.length > 1; if (many) mine.sort(made);
    const on = new Map(); if (was.length) { if (many && place === 0) { let n = 0; for (const e of was) { const u = holderOf(e); if (on.has(u)) continue; on.set(u, [0, Infinity]); for (let k = firstIn(u); k !== 0; k = nextTo(k)) RANKS[k] = n++; } was.sort(lower); } const of = mine.filter((b) => (FLAGS[b] & LAIN) === 0); pairs(was, of); for (let i = 0, n = 0; i < mine.length; i++) if ((FLAGS[mine[i]] & LAIN) === 0) mine[i] = of[n++]; }
    const to = []; for (let i = mine.length - 1; i >= 0; i--) { const b = mine[i], u = holderOf(b), of = on.get(u); to[i] = (FLAGS[b] & LAIN) !== 0 ? 0 : on.get(GLASS_BOX)?.[0] ?? 0; if (of === undefined) continue; const at = RANKS[b]; if (at > of[1]) hangs(b, u, of[0]); else of[1] = at; of[0] = b; }
    for (let i = 0; i < mine.length; i++) turning.push(mine[i], to[i]);
  }
}

function fells(e) {
  const u = holderOf(e), t = OF[e];
  if (tree.leaves !== null) tree.leaves(e);
  for (let k = firstIn(e), n; k !== 0; k = n) { n = nextTo(k); takes(k); if ((FLAGS[k] & ENDED) === 0) { const id = OF[k]; if (id !== undefined && AT.get(id) === k) { AT.set(id, 0); tree.ended(id); } } fells(k); }
  if (PLANES.has(e)) { takes(e); falls(e); }
  if (u !== 0) takes(e);
  if (t !== undefined && AT.get(t) === e) AT.set(t, 0);
  for (const id of KIDS[e]) if (WANT.get(id) === e) drops(id);
  if (OWN[e] !== 0) frees(OWN[e]); lacked(SHAPE[e], -1); unasks(e); bare(e, 0);
  ends(e);
}


function matches(b, sel, a) {
  const c0 = sel[0];
  if (!meets(b, c0, a)) return false;
  let at = b;
  for (let i = 1; i < sel.length; i++) {
    const c = sel[i], by = sel[i - 1].by;
    if (by === ">") { at = holderOf(at); if (at === 0 || !meets(at, c, a) || !within(at, a)) return false; continue; }
    let hit = 0; for (let k = holderOf(at); k !== 0; k = holderOf(k)) { if (meets(k, c, a)) { hit = k; break; } if (k === a) break; }
    if (hit === 0) return false; at = hit;
  }
  return true;
}

export const within = (b, a) => { for (let k = b; k !== 0; k = holderOf(k)) if (k === a) return true; return false; };
export const rootOf = (b) => { for (let u = holderOf(b); u !== 0; u = holderOf(b)) b = u; return b; };
const bears = (b, c) => { const names = NAMES[b]; for (let i = 0; i < c.names.length; i++) if (!names.includes(c.names[i])) return false; return true; };
const meets = (b, c, a) => !(c.own && b !== a) && (c.state & STATE[b]) === c.state && bears(b, c);




function listed(rules) {
  const count = new Map(), by = new Map(), bare = [];
  for (let r = 0; r < rules.length; r++) for (const sel of rules[r].sel) for (const n of sel[0].names) count.set(n, (count.get(n) ?? 0) + 1);
  for (let r = 0; r < rules.length; r++) {
    const rule = rules[r];
    for (let s = 0; s < rule.sel.length; s++) {
      const sel = rule.sel[s], c = sel[0]; let key, few = Infinity, spec = 0, l = bare;
      for (const x of sel) spec += x.names.length + (x.state & 1) + (x.state >> 1);
      for (const n of c.names) if (count.get(n) < few) { few = count.get(n); key = n; }
      if (key !== undefined && (l = by.get(key)) === undefined) by.set(key, (l = []));
      l.push({ rule, sel, r, s, spec, own: sel.length === 1 && c.own && c.state !== 0 && c.names.length === 0 ? 1 : 0 });
    }
  }
  return { by, bare };
}

const HITS = [], DEEP = [], DS = []; let hits = 0;
const later = (x, dx, y, dy) => (x.own - y.own || x.spec - y.spec || dy - dx || x.r - y.r) > 0;




function saidOf(b, part = 0) {
  if ((FLAGS[b] & MADE) !== 0) { const u = holderOf(b); if (PART[b] === 3) { DS.length = 0; DS.push(LINE); } else { saidOf(u, PART[b]); DS.unshift(LINE); } return ROW.i[u * ROW_WORDS + SID]; }
  hits = DS.length = 0; if (part === 0 && TINT[b] !== null && TINT[b] !== undefined) DS.push(TINT[b]);
  
  let depth = 0, stated = false; const names = NAMES[b];
  for (let a = SCOPE[b]; a !== 0; a = SCOPE[holderOf(a)], depth++) {
    const shape = SHAPE[a], f = (shape.lists ??= listed(shape.rules)), from = hits;
    for (let n = -1; n < names.length; n++) {
      const l = n < 0 ? f.bare : f.by.get(names[n]); if (l === undefined) continue;
      for (let j = 0; j < l.length; j++) {
        const e = l[j], q = e.rule.q, c = e.sel[0]; if (q) { asked |= OF_GLASS; if (!holds(q)) continue; }
        if (!stated && c.state !== 0 && !(c.own && a !== b) && bears(b, c)) stated = true;
        if ((c.part | 0) !== part || !matches(b, e.sel, a)) continue;
        
        let h = from; while (h < hits && HITS[h].rule !== e.rule) h++;
        if (h === hits) { HITS[hits] = e; DEEP[hits++] = depth; } else if (e.s < HITS[h].s) HITS[h] = e;
      }
    }
  }
  FLAGS[b] = stated ? FLAGS[b] | STATED : FLAGS[b] & ~STATED;
  for (let i = 1; i < hits; i++) { const e = HITS[i], d = DEEP[i]; let j = i; for (; j > 0 && later(HITS[j - 1], DEEP[j - 1], e, d); j--) { HITS[j] = HITS[j - 1]; DEEP[j] = DEEP[j - 1]; } HITS[j] = e; DEEP[j] = d; }
  let i = 0; for (; i < hits && HITS[i].own === 0; i++) DS.push(HITS[i].rule.says);
  if (part === 0) DS.push(SHAPE[b].d);
  for (; i < hits; i++) DS.push(HITS[i].rule.says);
  const u = holderOf(b); return u === 0 ? 0 : ROW.i[u * ROW_WORDS + SID];
}

export function framed(b, d) { const up = saidOf(b); DS.push(d); beside.at = BESIDE[b]; beside.off = OFFED[b]; const s = styled(DS, up, VALS[b], null); beside.at = beside.off = 0; return s; }



const KEYS = new Map();
export function keysOf(b, name) {
  let k = SHAPE[b].keys[name]; for (let a = SCOPE[b]; k === undefined && a !== 0; a = SCOPE[holderOf(a)]) k = SHAPE[a].keys[name];
  if (k === undefined) { const of = KEYS.get(name); if (of !== undefined) for (const stops of of.keys()) k = stops; }
  return k;
}


const TRACKS = new WeakMap(), TIMING = "animation-timing-function";
export function tracksOf(stops) {
  let is = TRACKS.get(stops), read = true; if (is !== undefined) return is;
  const at = new Map(), by = new Map(), eased = (d) => { const k = d?.lastIndexOf(TIMING) ?? -1; return k < 0 ? null : (d[k + 1][0] ?? null); }, longs = (d, i) => { if (d[i + 1]?.late === undefined) return [d[i]]; if (late.reads !== null) return late.reads.covers(d[i]); read = false; return [d[i]]; };
  for (const [where, d] of stops) for (let i = 0; i < d.length; i += 2) for (const name of longs(d, i)) { const w = at.get(name); if (w === undefined) at.set(name, [where]); else if (w[w.length - 1] !== where) w.push(where); }
  for (const [where, d] of stops) for (let i = 0, ease = eased(d); i < d.length; i += 2) {
    if (d[i] === TIMING) continue;
    const key = at.get(longs(d, i)[0]).join(); let track = by.get(key); if (track === undefined) by.set(key, (track = []));
    let s = track[track.length - 1]; if (s === undefined || s[0] !== where) track.push((s = [where, [], null]));
    s[1].push(d[i], d[i + 1]); s[2] = ease ?? s[2];
  }
  is = [...by.values()]; is.ends = [0, 1].map((w) => { const of = stops.filter((s) => s[0] === w); return of.length < 2 ? of[0]?.[1] : of.flatMap((s) => s[1]); }); is.ahead = eased(is.ends[0]);
  if (read) TRACKS.set(stops, is); return is;
}
export function finds(b, lacks = null) {
  asked = 0; beside.at = BESIDE[b]; beside.off = OFFED[b]; const sid = findsAs(b, lacks); beside.at = beside.off = 0; SAW[b] = asked | beside.read;
  if (ASKS[b] !== beside.asks) { if (beside.asks === 0) unasks(b); else { ASKS[b] = beside.asks; DUE[b] = 2; if ((beside.asks & 3) !== 0) askers.add(b); else { askers.delete(b); if (BESIDE[b] !== 0) { BESIDE[b] = 0; lost.beside = true; } } if (beside.asks < 8) { raws.delete(b); OFFED[b] = 0; } else if (!raws.has(b)) raws.set(b, null); } } else if (ASKS[b] !== 0 && DUE[b] === 0) DUE[b] = 1;
  return sid;
}
function findsAs(b, lacks) {
  const up = saidOf(b), was = sidOf(b), own = OWN[b];
  
  if (VALS[b] === null) { if (own !== 0) { frees(own); OWN[b] = 0; } const is = styled(DS, up, null, lacks); REACHED = own !== 0 && own === was ? reach(own, is) : -1; return is; }
  if (own === 0) OWN[b] = owns();
  REACHED = found(OWN[b], DS, up, VALS[b], lacks);
  
  if (own === 0 || own !== was) REACHED = own !== 0 || was === 0 || S.own[was] === 1 ? ALL : reach(was, OWN[b]);
  WHICH[b] = 0; return OWN[b];
}

let REACHED = -1;
const ALL = INK | UNDER | LETTERS | SIZE | FLOW | R_SHAPED | ORDER | HAND | INHERITS;




const STYLED = 0xff | BIT_FIXED | BIT_PLACED | BIT_HOLDS | BIT_WILLS, ANIMATION = CSS.animation.w;

const parted = (shape) => (shape.parts ??= shape.rules.some((r) => r.sel.some((s) => s[0].part)));
const contents = (d, name) => { let is; for (let i = 0; i < d.length; i += 2) if (d[i] === name) is = d[i + 1]; else if (d[i] === MEDIA) { asked |= OF_GLASS; if (holds(d[i + 1].q)) is = contents(d[i + 1].says, name) ?? is; } return is; };
const contentsOf = (b, name, part) => { let is; saidOf(b, part); for (const d of DS) is = contents(d, name) ?? is; return is; };

export const saying = (b, name) => { const was = FLAGS[b], is = contentsOf(b, name, 0); FLAGS[b] = was; return is; };
function makesOf(b) {
  if ((FLAGS[b] & MADE) !== 0 || SHAPE[b] === undefined) return;
  let any = false; for (let a = SCOPE[b]; a !== 0 && !any; a = SCOPE[holderOf(a)]) any = parted(SHAPE[a]);
  if (!any && !AHEAD[b] && !BEHIND[b]) return;
  for (let part = 1; part < 3; part++) {
    asked = 0; const is = any ? contentsOf(b, "content", part) : undefined; SAW[b] |= asked;
    const side = part === 1 ? AHEAD : BEHIND; let p = side[b] | 0;
    if (typeof is !== "string") { if (p !== 0) { side[b] = 0; fells(p); if (part === 1) worded(b); } continue; }
    if (p === 0) p = side[b] = box(b, part, part === 1 ? firstIn(b) : 0);
    VALS[p] = VALS[b]; if (SAID[p] !== is) { SAID[p] = is; marks(p, SHAPED | LAID); } marks(p, RULED);
  }
}
function box(u, part, before) {
  const p = makes(); bare(p, MADE | FRESH); PART[p] = part;
  hangs(p, u, before); return p;
}

function worded(u) {
  const a = AHEAD[u] | 0, l = a === 0 ? 0 : S.lay[ROW.i[a * ROW_WORDS + SID]] * LAY_WORDS, wants = l !== 0 && LAY.u[l + CSS.display.w] !== 0 && LAY.u[l + CSS.position.w] < 2 && TOLD[u] !== undefined && TOLD[u] !== "" && (KIND[u] & TYPES) === 0, w = WORDED[u] | 0;
  if (wants === (w !== 0)) return w;
  if (!wants) { WORDED[u] = 0; fells(w); SAID[u] = TOLD[u]; marks(u, SHAPED | LAID); return 0; }
  const n = (WORDED[u] = box(u, 3, nextTo(a))); SAID[n] = TOLD[u]; SAID[u] = undefined; marks(u, SHAPED | LAID); return n;
}

const sidOf = (b) => HERS[b] || ROW.i[b * ROW_WORDS + SID];

export function rulings(began, was) {
  for (let i = 0; i < MARKED.n; i++) {
    const b = MARKED.u[i];
    if (!(ROW.u[b * ROW_WORDS + MARKS] & (RULED | VALUED))) continue;
    rule(b, began);
    const left = MARKED.n - i - 1;
    if (--was > 0 && left && draw.ends()) return Math.min(left, was);
  }
  return 0;
}

function rule(b, began) {
  const o = b * ROW_WORDS, parent = holderOf(b);
  if (parent && ROW.u[parent * ROW_WORDS + MARKS] & (RULED | VALUED)) rule(parent, began);
  const m = ROW.u[o + MARKS], was = sidOf(b), bo = b * BOX_WORDS, ran = INK_ROWS.u[S.ink[was] * INK_WORDS + ANIMATION]; let is = was, r = 0;
  
  if ((m & RULED) === 0 && OWN[b] === was && was !== 0) { const u = holderOf(b); if (tree.numbers !== null) tree.numbers(b, was); beside.at = BESIDE[b]; beside.off = OFFED[b]; r = valued(was, VALS[b], u === 0 ? 0 : ROW.i[u * ROW_WORDS + SID], WHICH[b]); beside.at = beside.off = 0; WHICH[b] = 0; if (r === -1) { is = finds(b); r = REACHED; } }
  else { const stated = FLAGS[b] & STATED; is = finds(b); r = REACHED === -1 ? (is === was ? 0 : was === 0 || S.own[was] === 1 ? ALL : reach(was, is)) : REACHED; if (((FLAGS[b] ^ stated) & STATED) !== 0) r |= HAND; }
  if (r !== 0 || is !== was) {
    ROW.i[o + SID] = is; const ink = S.ink[is], bits = (BOX.u[bo + BITS] & ~STYLED) | (INK_ROWS.u[ink * INK_WORDS + INK_BITS] & STYLED);
    
    let owed = 0; if ((r & UNDER) !== 0 || ((BOX.u[bo + BITS] ^ bits) & ~(BIT_TURNS | BIT_FADES)) !== 0) owed = INKED; else { if (r & INK) owed = PAINTED; if (r & LETTERS) owed |= PENNED; if (r & FADE) owed |= FADED; if (r & HUE) owed |= HUED; if (r & MOVE) owed |= SHOVED; }
    if (BOX.u[bo + INKS] !== ink || BOX.u[bo + BITS] !== bits) { BOX.u[bo + INKS] = ink; BOX.u[bo + BITS] = bits; writes(b, 0); }
    if (r & SIZE) owed |= LAID; if (r & R_SHAPED) owed |= SHAPED | LAID; if (r & ORDER) owed |= LISTED;
    
    if (r & FLOW) owed |= SLID;
    if (owed) marks(b, owed);
    if (r & R_PLACED && tree.turned !== null) tree.turned(b);
    began?.(b, was, is, r, ran);
  }
  ROW.u[o + MARKS] &= ~(RULED | VALUED);
  
  if (r & INHERITS) for (let k = firstIn(b); k !== 0; k = nextTo(k)) remarks(k);
  if ((FLAGS[b] & MADE) === 0) makesOf(b); else if (PART[b] === 1) worded(holderOf(b));
}

;$run.rule=2;$module("boxes/hangs.mjs",$m,{});
