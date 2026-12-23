import{FontFace,document}from"../../../spawn/device/device.mjs";import{WeakSet}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./faces.mjs";$run.rule=3;



import { FIRST, had } from "./face.mjs";
const FILE = /\.(woff2?|ttf|otf)$|^blob:/i;



const SERIF = [["cdn/value.a2daf6f692e00b47a796d14688af540a690ece73d3b7f2b7f3f2adba68ee2a29.woff2", "cdn/value.323fd17e4d9a929dc3c23c01f1bc9ea2833cbe41f7a25d876f89713975d0bce0.woff2"], ["cdn/value.0039fb5b91137214665ca3e520d07fdab687cb0625db0d841e1c1c6f8a30419a.woff2", "cdn/value.f916152486f65c2627fa4db0aaa8d59ed669dd08ae153f8251dff322bf270064.woff2"], "serif"];
const SANS = [[FIRST, "cdn/value.5a00bb6c8c8427ee5cb05ddeaa45e467844c2b1276378fefa1773a193b8a06a2.woff2"], ["cdn/value.08e2d9fdd9fb3b06c1c8ac70e376dc57bfeba0a05cb661474897578ce1bb9687.woff2", "cdn/value.a1f6b958bbf39370bc0b59714d2fc76d87460a499dfda016194139824091edfc.woff2"], "sans-serif"];
const MONO = [["cdn/value.67199936ce969229ca412593f6cc4968fa6bd83c20472ec0f6f67a3914263b9d.woff2", "cdn/value.05cb1f95b8a3308b12fa86fc73e6cfbc253d72ffc83b2fda2165584041a99030.woff2"], ["cdn/value.f119c9efef8d5cae5667290b00174ae2a43488eb8bfba919818b2f92bbab476c.woff2", "cdn/value.cfdc6016b174b28a70d68470abe1f22b52c61929297396237bc563edd3e03639.woff2"], "monospace"];

const SHIPPED = { __proto__: null };
for (const [n, f] of [["serif|ui-serif|georgia|times|times new roman", SERIF], ["sans-serif|system-ui|ui-sans-serif|ui-rounded|-apple-system|blinkmacsystemfont|segoe ui|roboto|helvetica neue|helvetica|arial|inter", SANS], ["monospace|ui-monospace|menlo|monaco|consolas|courier new|courier|sf mono", MONO]]) for (const k of n.split("|")) SHIPPED[k] = f;
const LATE = /[\u0100-\u1fff]/;


export const JOINED = 0x110000;
const joined = [], joinedAt = new Map(), joinedNext = [];
export const textOf = (cp) => (cp < JOINED ? String.fromCodePoint(cp) : joined[cp - JOINED]);
export function joins(t, at, n) {
  let h = n; for (let k = at; k < at + n; k++) h = (Math.imul(h, 31) + t.charCodeAt(k)) & 0x3fffffff;
  const head = joinedAt.get(h) ?? -1; let i = head;
  for (; i >= 0; i = joinedNext[i]) if (joined[i].length === n && t.startsWith(joined[i], at)) return JOINED + i;
  joinedAt.set(h, (i = joined.length)); joinedNext.push(head); joined.push(t.slice(at, at + n)); return JOINED + i;
}




export const FOLLOWS = 1, BINDS = 2, SPELLS = 4, TAKEN = 8, RUNS = 16;
const tiesAt = new Map(); let TIES = null;
export function ties(d) {
  let is = tiesAt.get(d);
  if (is === undefined) { TIES ??= [/^[\p{M}\p{Emoji_Modifier}\u200c\u200d\ufe0e\ufe0f\u{e0020}-\u{e007f}]/u, /^[\u200d\u094d\u09cd\u0a4d\u0acd\u0b4d\u0bcd\u0c4d\u0ccd\u0d4d\u1039\u17d2\u1a60\u1b44\u1bab\ua9c0\uaaf6]/, /^\p{L}/u, /^[\p{L}\p{Extended_Pictographic}]/u, /^(?=\p{L})[\p{scx=Arab}\p{scx=Syrc}\p{scx=Nkoo}\p{scx=Mand}\p{scx=Mong}\p{scx=Adlm}\p{scx=Rohg}]/u]; const s = String.fromCodePoint(d); is = 0; for (let k = 0; k < TIES.length; k++) if (TIES[k].test(s)) is |= 1 << k; tiesAt.set(d, is); }
  return is;
}



export const faces = { fetch: null, round: 0, list: [null], heard: null, lacked: null, pauses: null };
export const came = new Set();
const at = new Map(), asked = new Map();
let pen = null;


let said = "";
const rule = () => { if (pen === null && typeof OffscreenCanvas !== "undefined") { pen = new OffscreenCanvas(8, 8).getContext("2d"); pen.textRendering = "geometricPrecision"; pen.fontKerning = "normal"; } return pen; };

const reads = (p, id, px) => { const is = font(id, px); if (is !== said) p.font = said = is; };




const EM = 200, TALL = 2048, SMALL = 32, PICTURED = /[\p{Extended_Pictographic}\p{RI}\ufe0f]/u, pictured = (cp) => cp >= 0x2190 && PICTURED.test(textOf(cp));



function loads(path, slanted = false) {
  let f = asked.get(path), n = 0; if (f) return f;
  f = { name: "", here: false, gaps: null, sfnt: null }; asked.set(path, f);
  const lacks = () => { faces.lacked ? faces.lacked(path) : asked.delete(path); }, stands = (name, info) => { let read = false; f.name = name; f.here = name !== ""; f.gaps = info ? info.gaps : null; f.sfnt = info ? info.sfnt : null; faces.round++; for (const face of faces.list) if (face && face.files.includes(f)) { forgets(face); spelled(face); read = true; } if (read) faces.heard?.(); };
  const lays = (bytes) => { const k = ++n; if (!bytes) { if (f.here) stands("", null); return lacks(); } const name = `box-${path.replace(/[^a-zA-Z0-9]/g, "-")}${k > 1 ? "-" + k : ""}`, made = new FontFace(name, bytes, { weight: "1 1000", style: slanted ? "italic" : "normal", featureSettings: '"liga" 0, "clig" 0' }); document.fonts.add(made); const is = () => { if (k === n) stands(name, tables(bytes)); }; if (made.status === "loaded") is(); else made.load().then(is, lacks); };
  const first = path === FIRST && had.bytes; if (path === FIRST) had.bytes = false;
  if (first) lays(first); else faces.fetch?.(path, lays).then(lays, lacks);
  return f;
}


function parseSfnt(v, where, em) {
  const sfnt = v.getUint32(0);
  if ((sfnt !== 0x00010000 && sfnt !== 0x4f54544f && sfnt !== 0x74727565) || where[0x66766172] !== undefined) return null;
  const cm = where[0x636d6170], hm = where[0x686d7478], hh = where[0x68686561];
  if (cm === undefined || hm === undefined || hh === undefined || !(em > 0)) return null;
  const nH = v.getUint16(hh + 34); if (nH === 0) return null;
  let sub4 = 0, sub12 = 0;
  for (let i = 0, n = v.getUint16(cm + 2), p = cm + 4; i < n; i++, p += 8) {
    const plat = v.getUint16(p), enc = v.getUint16(p + 2), off = cm + v.getUint32(p + 4), fmt = v.getUint16(off);
    if (fmt === 12 && (plat === 0 || (plat === 3 && enc === 10))) sub12 = off;
    else if (fmt === 4 && (plat === 0 || (plat === 3 && enc === 1)) && sub4 === 0) sub4 = off;
  }
  if (sub4 === 0 && sub12 === 0) return null;
  const gidOf = (cp) => {
    if (sub12 !== 0) {
      let lo = 0, hi = v.getUint32(sub12 + 12);
      while (lo < hi) { const m = (lo + hi) >>> 1, p = sub12 + 16 + m * 12, s = v.getUint32(p), e = v.getUint32(p + 4); if (cp < s) hi = m; else if (cp > e) lo = m + 1; else return v.getUint32(p + 8) + (cp - s); }
      return 0;
    }
    if (cp > 0xffff) return 0;
    const sc = v.getUint16(sub4 + 6) >>> 1, endOff = sub4 + 14, startOff = endOff + sc * 2 + 2, deltaOff = startOff + sc * 2, rangeOff = deltaOff + sc * 2;
    let lo = 0, hi = sc;
    while (lo < hi) { const m = (lo + hi) >>> 1; if (cp > v.getUint16(endOff + m * 2)) lo = m + 1; else hi = m; }
    if (lo >= sc) return 0;
    const s = v.getUint16(startOff + lo * 2); if (cp < s) return 0;
    const ro = v.getUint16(rangeOff + lo * 2);
    if (ro === 0) return (cp + v.getInt16(deltaOff + lo * 2)) & 0xffff;
    const g = v.getUint16(rangeOff + lo * 2 + ro + (cp - s) * 2);
    return g === 0 ? 0 : (g + v.getInt16(deltaOff + lo * 2)) & 0xffff;
  };
  const adv = (cp) => { const g = gidOf(cp); if (g === 0) return NaN; return v.getUint16(hm + (g < nH ? g : nH - 1) * 4) / em; };
  let kernMap = null;
  if (where[0x47504f53] === undefined) {
    kernMap = new Map();
    const kn = where[0x6b65726e];
    if (kn !== undefined && v.getUint16(kn) === 0) {
      let off = kn + 4;
      for (let t = v.getUint16(kn + 2); t--; ) {
        const len = v.getUint16(off + 2), cov = v.getUint16(off + 4);
        if ((cov & 0xff03) === 1) {
          const np = v.getUint16(off + 6);
          for (let i = 0, p = off + 14; i < np; i++, p += 6) {
            const val = v.getInt16(p + 4); if (val !== 0) kernMap.set((v.getUint16(p) << 16) | v.getUint16(p + 2), val / em);
          }
        }
        off += len;
      }
    }
  }
  const kernOf = kernMap === null ? null : (a, b) => { const ga = gidOf(a), gb = gidOf(b); if (ga === 0 || gb === 0) return NaN; return kernMap.get((ga << 16) | gb) ?? 0; };
  return { adv, kern: kernOf };
}
function tables(bytes) {
  try {
    const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), where = {};
    for (let i = v.getUint16(4), k = 12; i--; k += 16) where[v.getUint32(k)] = v.getUint32(k + 8);
    const em = v.getUint16(where[0x68656164] + 18), h = where[0x68686561], o = where[0x4f532f32], three = (t) => [(v.getInt16(t) - v.getInt16(t + 2)) / em, v.getInt16(t + 4) / em];
    const gaps = h === undefined ? null : o !== undefined && v.getUint16(o + 62) & 128 ? [three(o + 68), three(h + 4)] : [three(h + 4)];
    return { gaps, sfnt: parseSfnt(v, where, em) };
  } catch { return null; }
}

const rounds = [];
function forgets(face) { rounds[face.id] = faces.round; faces.heard && came.add(face.id); face.wide.fill(NaN); face.more.clear(); reach[face.id] = undefined; face.inner.clear(); face.pairs.clear(); if (face.kerns !== null) face.kerns.fill(NaN); face.m = null; }
const spelled = (f) => { f.css = f.files.filter((file) => file.name).map((file) => `"${file.name}"`).concat(f.last).join(", "); };
const asks = (f, list) => { for (const one of list) f.files.push(typeof one === "string" ? loads(one, f.slanted) : one); spelled(f); };


const GIVEN = new Map(), HERE = new Set(), known = new WeakSet(), bare = (name) => name.replace(/["'\\]/g, "");

export function sees() {
  let any = false;
  document.fonts.forEach((face) => {
    if (face.status !== "loaded" || known.has(face)) return; known.add(face);
    const name = bare(face.family).toLowerCase(), say = GIVEN.get(name); HERE.add(name); if (!say?.size) return;
    if (!any) { any = true; faces.round++; } for (const f of say) { plans(f); forgets(f); }
  });
  if (any) faces.heard?.();
}



function plans(f) {
  const hers = []; let named = null;
  for (const one of f.families ?? []) {
    if (FILE.test(one)) { hers.push(one); continue; }
    if ((named = SHIPPED[one.toLowerCase()])) break;
    const word = bare(one), name = word.toLowerCase(); let say = GIVEN.get(name);
    if (say === undefined) { GIVEN.set(name, (say = new Set())); sees(); }
    say.add(f); if (HERE.has(name)) hers.push({ name: word, here: true, gaps: null });
  }
  const cuts = hers.length ? null : (named ?? SANS)[f.slant ? 1 : 0];
  f.last = f.css = (named ?? SANS)[2]; f.files = []; f.owed = cuts ? [cuts[0]] : hers; f.later = cuts && cuts[1]; f.slanted = !!cuts && !!f.slant;
}
export function aheads(to, d, t) {
  const names = d?.[d.lastIndexOf("font-family") + 1]; if (!Array.isArray(names)) return;
  const id = pick(names, 400, d[d.lastIndexOf("font-style") + 1] > 0), f = faces.list[id];
  font(id, 0); if (f.later && LATE.test(t)) { asks(f, [f.later]); f.later = null; }
  to.push(...f.files);
}
export function pick(families, weight, slant) {
  weight = Math.round(weight) || 400; const key = (families ? families.join(",") : "") + "|" + weight + "|" + slant; let id = at.get(key); if (id !== undefined) return id;
  id = faces.list.length; at.set(key, id);
  const f = { id, head: `${slant ? "italic " : ""}${weight} `, families, slant, wide: new Float32Array(128).fill(NaN), more: new Map(), inner: new Map(), pairs: new Map(), kerns: null, gap: 0, m: null };
  plans(f); faces.list.push(f);
  return id;
}


export const font = (id, px, lone) => { const f = faces.list[id]; if (lone) return f.head + px + "px " + f.last; if (f.owed) { asks(f, f.owed); f.owed = null; } return f.head + px + "px " + f.css + ", f" + (rounds[id] ??= faces.round); };

export function metrics(id) {
  const f = faces.list[id]; if (f.m) return f.m;
  
  const p = rule(); if (!p) return (f.m = Float64Array.of(0.9, 0.25, 0, 0.5, 0.7));
  reads(p, id, TALL); const tall = p.measureText("x"), rise = tall.fontBoundingBoxAscent / TALL, fall = tall.fontBoundingBoxDescent / TALL;
  let gap = f.gap; for (const file of f.files) if (file.here && file.gaps) { gap = file.gaps.find((of) => Math.abs(of[0] - rise - fall) <= 0.01)?.[1] ?? 0; break; }
  return (f.m = Float64Array.of(rise, fall, gap, tall.actualBoundingBoxAscent / TALL, p.measureText("H").actualBoundingBoxAscent / TALL));
}


export const ANS = new Float64Array(2);






const reach = [], READ = ["actualBoundingBoxLeft", "actualBoundingBoxRight", "actualBoundingBoxAscent", "actualBoundingBoxDescent", "width"];
function measures(p, id, cp) {
  const px = pictured(cp) ? SMALL : TALL; reads(p, id, px); const s = textOf(cp), t = p.measureText(s), of = new Float32Array(5); for (let k = 0; k < 4; k++) of[k] = t[READ[k]] / px; (reach[id] ??= new Map()).set(cp, of);
  if (cp >= 0x2190) { p.font = said = font(id, px, true); const own = p.measureText(s); of[4] = +READ.every((k) => own[k] === t[k]); }
  
  const f = faces.list[id]; if (f.slant && (!f.slanted || cp >= 0x370)) { of[0] += of[3] / 4; of[1] += of[2] / 4; }
  return t.width / px;
}
export const lone = (id, cp) => reach[id]?.get(cp)?.[4] === 1;

const sfntOf = (f) => (f.files.length === 1 && f.files[0].here ? f.files[0].sfnt ?? null : null);

export function advance(id, cp) {
  const f = faces.list[id]; let w = cp < 128 ? f.wide[cp] : f.more.get(cp);
  if (w === w && w !== undefined) { ANS[0] = w; return w; }
  if (cp < JOINED) { const sf = sfntOf(f); if (sf !== null) { const a = sf.adv(cp); if (a === a) { if (cp < 128) f.wide[cp] = a; else f.more.set(cp, a); ANS[0] = a; return a; } } }
  faces.pauses?.(); const p = rule(); w = 0.5;
  if (p) { if (f.later && (cp < JOINED ? cp >= 0x100 && cp < 0x2000 : LATE.test(textOf(cp)))) { font(id, EM); asks(f, [f.later]); f.later = null; } w = measures(p, id, cp); }
  if (cp < 128) f.wide[cp] = w; else f.more.set(cp, w);
  ANS[0] = w; return w;
}

export const BOUNDS = new Float32Array(4);
export function bounds(id, cp) { advance(id, cp); let of = reach[id]?.get(cp); const p = rule(); if (of === undefined && p) { measures(p, id, cp); of = reach[id].get(cp); } for (let i = 0; i < 4; i++) BOUNDS[i] = of === undefined ? 0 : of[i]; }


export function insides(id, cp) {
  const f = faces.list[id]; let w = f.inner.get(cp); if (w !== undefined) return w;
  const s = textOf(cp), n = s.length, p = rule(), px = pictured(cp) ? SMALL : TALL; w = new Float32Array(n + 1); w[n] = advance(id, cp);
  if (p) { reads(p, id, px); for (let k = 1; k < n; k++) w[k] = Math.min(w[n], Math.max(w[k - 1], w[n] - p.measureText("\u200d" + s.slice(k)).width / px)); }
  f.inner.set(cp, w); return w;
}





export const SPANS = [];
let inker = null, inkW = 0, inkH = 0;
export function crossing(id, px, cp, top, bottom) {
  const p = rule(); if (!p || !(px > 0)) return 0;
  bounds(id, cp);
  if (bottom <= -BOUNDS[2] * px || top >= BOUNDS[3] * px) return 0;
  const s = textOf(cp), S = 4, left = Math.ceil(BOUNDS[0] * px) + 2;
  const W = Math.min(2048, (Math.ceil((BOUNDS[0] + BOUNDS[1]) * px) + 4) * S), y0 = Math.floor(top * S), H = Math.max(1, Math.ceil(bottom * S) - y0);
  if (inker === null || W > inkW || H > inkH) { inkW = Math.max(inkW, W, 256); inkH = Math.max(inkH, H, 16); inker = new OffscreenCanvas(inkW, inkH).getContext("2d", { willReadFrequently: true }); inker.textRendering = "geometricPrecision"; inker.fontKerning = "normal"; }
  inker.clearRect(0, 0, W, H); inker.font = font(id, px * S); inker.fillStyle = "#000"; inker.fillText(s, left * S, -y0);
  let d; try { d = inker.getImageData(0, 0, W, H).data; } catch { return -1; }
  const word = cp >= JOINED && (ties(s.codePointAt(0)) & RUNS) !== 0; let n = 0, was = false;
  
  for (let x = 0; x < W; x++) {
    let ink = false; for (let at = x * 4 + 3; at < d.length && !ink; at += W * 4) ink = d[at] >= 32;
    if (ink && !was && (word || n === 0)) SPANS[n++ * 2] = x / S - left;
    if (ink) SPANS[n * 2 - 1] = (x + 1) / S - left;
    was = ink;
  }
  return n;
}

export function kern(id, a, b) {
  const f = faces.list[id], low = a < 128 && b < 128; let k;
  if (low) { k = kerns(id)[a * 128 + b]; if (k === k) { ANS[1] = k; return k; } }
  else { k = f.pairs.get(a)?.get(b); if (k !== undefined) { ANS[1] = k; return k; } }
  k = (a < JOINED && b < JOINED ? sfntOf(f)?.kern?.(a, b) : NaN) ?? NaN;
  if (k !== k) { faces.pauses?.(); const p = rule(); k = 0; if (p && !pictured(a) && !pictured(b)) { reads(p, id, TALL); k = p.measureText(textOf(a) + textOf(b)).width / TALL - advance(id, a) - advance(id, b); if (Math.abs(k) < 1e-4) k = 0; } }
  if (low) f.kerns[a * 128 + b] = k; else { let of = f.pairs.get(a); if (of === undefined) f.pairs.set(a, (of = new Map())); of.set(b, k); }
  ANS[1] = k; return k;
}

export function kerns(id) { const f = faces.list[id]; if (f.kerns === null) f.kerns = new Float32Array(128 * 128).fill(NaN); return f.kerns; }

;$run.rule=2;$module("boxes/faces.mjs",$m,{});
