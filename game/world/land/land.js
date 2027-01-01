import{WeakMap}from"../../../spawn/core/weak.mjs";import{changedAt as $changedAt,destroy,drop as $drop,goneAt as $goneAt,havingAt as $havingAt,intersectingAt as $intersectingAt,module as $module,nearAt as $nearAt,on,random as $random,spawnAt as $spawnAt,time}from"../../../spawn/core/world.mjs";import{me}from"../../../spawn/net/players.mjs";import{hasAuthority,runs as $runs}from"../../../spawn/net/authority.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./land.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("land/land.js",190,0),$s1=$site("land/land.js",191,1),$s2=$site("land/land.js",192,2),$s3=$site("land/land.js",217,3),$s4=$site("land/land.js",218,4),$s5=$site("land/land.js",219,5),$s6=$site("land/land.js",220,6),$s7=$site("land/land.js",371,7),$s8=$site("land/land.js",392,8),$s9=$site("land/land.js",394,9),$s10=$site("land/land.js",426,10),$s11=$site("land/land.js",449,11),$s12=$site("land/land.js",451,12),$s13=$site("land/land.js",452,13),$s14=$site("land/land.js",454,14),$s15=$site("land/land.js",539,15),$s16=$site("land/land.js",541,16),$s17=$site("land/land.js",552,17),$s18=$site("land/land.js",553,18),$s19=$site("land/land.js",731,19);


import { DEEP, LEAST, voxels, cubesOf, carried, column, cube, lacked, land, lands, lied, ofShader, painted, shaded, shares, sideOf, solids, surfacesOf } from "./said.js";
import * as GROUND from "./ground.js";
import * as HERS from "./said.js";
import * as PART from "./part.js";
import { emptied, plainer, runs } from "./plainer.js";
import { LAND } from "./words.js";
import { sentence } from "../lib/sentence.mjs";
import { CORE, LEVEL, OFF, PAINT, ROW, SWELL, inside, over, share, slack, soft } from "./over.js";
import { dear } from "../light/now.js";
import { leads } from "../surface/leads.js";



if (lands()) { LAND.mesh = PART.ground_mesh; LAND.faces = faces; LAND.props = () => GROUND.props !== undefined; LAND.cubes = voxels; LAND.cast = cast; LAND.what = what; LAND.side = sideOf; LAND.surfaces = () => NAMES; LAND.depth = sinks; LAND.y = new Float64Array(4); LAND.news = news; LAND.rows = (space, x0, y0, z0, x1, y1, z1, least) => rowed(meets(space, x0, y0, z0, x1, y1, z1, least)); LAND.cell = (size, lod) => size / cellsOf(size, lod); LAND.cells = cellsOf; LAND.matter = (space, x, y, z, up) => { const name = what(space, x, y, z, up); return name && (GROUND.matter?.[name] ?? name); }; }
export const listed = ["landVertex", "landLies", "ground", "groundWide", "groundOver", "groundOf", "groundIs", "groundLayers__plainer"];












const STEPS = 16, EDGE = 128, BOX = 159, BEATS = 32, BASE = 255, VOID = 254;
const list = () => { const L = { ch: new Float64Array(ROW * 64), order: new Int32Array(64), n: 0, sooner: (a, b) => { const C = L.ch; return C[a + 6] - C[b + 6] || C[a] - C[b] || C[a + 1] - C[b + 1] || C[a + 2] - C[b + 2]; }, span: D0, hit: I0, pts: D0 }; return L; };
const ASKS = []; let asking = 0; const asker = () => (ASKS[asking++] ??= list()), wider = (a, n) => { if (a.length >= n) return a; let c = a.length; while (c < n) c *= 2; const b = new a.constructor(c); b.set(a); return b; };

const LINE = new Float64Array(7), IN = new Float64Array(8);
function row(L, x, y, z, a, b, d, when, made, round) {
  const r = ROW * L.n; if (r === L.ch.length) { L.ch = wider(L.ch, r + 1); L.order = wider(L.order, L.n + 1); }
  const CH = L.ch; L.order[($z(L.n += $adds(1)) - 1)] = r;
  CH[r] = x; CH[r + 1] = y; CH[r + 2] = z; CH[r + 3] = a; CH[r + 4] = b; CH[r + 5] = d; CH[r + 6] = when; CH[r + 7] = made; CH[r + 8] = round;
}

function root(x, y, z) { return Math.sqrt(x * x + y * y + z * z); }
function stepOf(s) { let u = 1 / STEPS; while (BOX * u < s) u *= 4; return BOX * u === s ? u : 0; }

function lined(mx, my, mz, far) {
  const px = mx - LINE[1], py = my - LINE[2], pz = mz - LINE[3], vx = LINE[4], vy = LINE[5], vz = LINE[6], vv = vx * vx + vy * vy + vz * vz;
  let s = vv > 0 ? (px * vx + py * vy + pz * vz) / vv : 0; s = s < 0 ? 0 : s > 1 ? 1 : s;
  const ex = px - s * vx, ey = py - s * vy, ez = pz - s * vz; far++;
  return ex * ex + ey * ey + ez * ez <= far * far;
}




const PLACED = new WeakMap(), none = () => ({ len: 0, a: 0, b: 0, base: -1, n: 0, dead: 0, wide: 0, bits: 2, head: new Int32Array(64).fill(-1), at: new Int32Array(16), w: new Uint32Array(32), when: new Float64Array(16), next: new Int32Array(16) });
function cellOf(P, w0) { const s = 7 - P.bits; return (Math.min(127, w0 & 511) >> s) | ((Math.min(127, (w0 >>> 9) & 511) >> s) << P.bits) | ((Math.min(127, (w0 >>> 18) & 511) >> s) << (2 * P.bits)); }
function links(P, k) { const w0 = P.w[2 * k], w1 = P.w[2 * k + 1], c = cellOf(P, w0); P.next[k] = P.head[c]; P.head[c] = k; P.wide = Math.max(P.wide, (w0 >>> 27) + 1, (w1 & 31) + 1, ((w1 >>> 5) & 31) + 1); }

function relinks(P) {
  let n = 0;
  for (let k = 0; k < P.n; k++) { if (P.when[k] !== P.when[k]) continue; P.at[n] = P.at[k]; P.w[2 * n] = P.w[2 * k]; P.w[2 * n + 1] = P.w[2 * k + 1]; P.when[n++] = P.when[k]; }
  P.n = n; P.dead = P.wide = 0; P.bits = 2; while (P.bits < 4 && n > 4 << (2 * P.bits)) P.bits++;
  P.head = new Int32Array(1 << (3 * P.bits)).fill(-1);
  for (let k = 0; k < n; k++) links(P, k);
}
function adds(P, e, w0, w1) {
  const k = ($z(P.n += $adds(1)) - 1);
  P.at = wider(P.at, P.n); P.w = wider(P.w, 2 * P.n); P.when = wider(P.when, P.n); P.next = wider(P.next, P.n);
  P.at[k] = e; P.w[2 * k] = w0; P.w[2 * k + 1] = w1; P.when[k] = Math.max(0, P.base) + (w1 >>> 19);
  if (P.bits < 4 && P.n > 4 << (2 * P.bits)) relinks(P); else links(P, k);
}

function drops(P, e) {
  let k = 0; for (let hi = P.n - 1; k < hi; ) { const m = (k + hi) >> 1; if (P.at[m] < e) k = m + 1; else hi = m; }
  if (k >= P.n || P.at[k] !== e || P.when[k] !== P.when[k]) return;
  P.when[k] = NaN; P.dead++;
  while (P.n > 0 && P.when[P.n - 1] !== P.when[P.n - 1]) { $z(P.n -= $adds(1)); P.dead--; P.head[cellOf(P, P.w[2 * P.n])] = P.next[P.n]; }
  if ((P.dead > 16 && 2 * P.dead > P.n) || 64 * (P.n - P.dead) < P.head.length) relinks(P);
}
function placed(W, words = W.length, last0 = words > 1 ? W[words - 2] : 0, last1 = words > 1 ? W[words - 1] : 0) {
  let P = PLACED.get(W); const len = words & -2; if (P !== undefined && len === P.len && last0 === P.a && last1 === P.b) return P;
  if (P === undefined || len < P.len || (P.len !== 0 && (W[P.len - 2] !== P.a || W[P.len - 1] !== P.b))) PLACED.set(W, (P = none()));
  for (let i = P.len; i < len; i += 2) {
    const w0 = W[i], w1 = W[i + 1], made = (w1 >>> 10) & 255; P.a = w0; P.b = w1;
    if (made === BASE) P.base = w0;
    else if (made !== VOID) adds(P, i >> 1, w0, w1);
    else { const e = taken(w1); if (e !== i >> 1) drops(P, e); else { P.n = 0; relinks(P); } }
  }
  P.len = len; return P;
}

function takesBack(W, e, T) { const n = W.length & -2; W.length = n + 2; W[n] = T >>> 0; W[n + 1] = ((e & 1023) | (VOID << 10) | ((e >> 10) << 18)) >>> 0; }
const taken = (w1) => (w1 & 1023) | ((w1 >>> 18) << 10), OPEN = new Float64Array(6);
function opens(w0, w1, px, py, pz, u) {
  const h = u / 2, O = OPEN, at = (p, steps) => (2 * Math.round(p / u) - EDGE + 2 * (steps & 511)) * h;
  O[0] = at(px, w0); O[1] = at(py, w0 >>> 9); O[2] = at(pz, w0 >>> 18);
  O[3] = ((w0 >>> 27) + 1) * h; O[4] = ((w1 & 31) + 1) * h; O[5] = (((w1 >>> 5) & 31) + 1) * h;
}

function cellAt(v, P) { return Math.max(0, Math.min((1 << P.bits) - 1, Math.floor(v / (256 >> P.bits)))); }
let HIT = new Int32Array(64);
function hits(P, ax, ay, az, bx, by, bz, h, ox, oy, oz) {
  const i0 = cellAt(ax, P), i1 = cellAt(bx, P), j0 = cellAt(ay, P), j1 = cellAt(by, P), l0 = cellAt(az, P), l1 = cellAt(bz, P), wide = 256 >> P.bits, far = (0.8661 * wide + 1.7321 * P.wide) * h; let m = 0;
  for (let l = l0; l <= l1; l++) for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    let k = P.head[i | (j << P.bits) | (l << (2 * P.bits))];
    if (k >= 0 && LINE[0] === 1 && !lined((ox + (i + 0.5) * wide) * h, (oy + (j + 0.5) * wide) * h, (oz + (l + 0.5) * wide) * h, far)) continue;
    for (; k >= 0; k = P.next[k]) {
      const w0 = P.w[2 * k], x = 2 * (w0 & 511), y = 2 * ((w0 >>> 9) & 511), z = 2 * ((w0 >>> 18) & 511);
      if (P.when[k] !== P.when[k] || x < ax || x > bx || y < ay || y > by || z < az || z > bz) continue;
      if (m === HIT.length) HIT = wider(HIT, 2 * m);
      HIT[m++] = k;
    }
  }
  let q = 1; while (q < m && HIT[q - 1] < HIT[q]) q++; if (q < m) HIT.subarray(0, m).sort();
  return m;
}



function reads(L, t) {
  
  const W = t["land/changes"].list, words = W.length; if (words < 2) return;
  const u = stepOf(t.size.x), h = u / 2, { x: px, y: py, z: pz } = t.at;
  if (u === 0 || STEPS * u < IN[7]) return;
  const P = placed(W, words, W[words - 2], W[words - 1]), g = P.wide; if (P.n === 0) return;
  const ox = 2 * Math.round(px / u) - EDGE, oy = 2 * Math.round(py / u) - EDGE, oz = 2 * Math.round(pz / u) - EDGE, ax = IN[0] / h - ox, ay = IN[1] / h - oy, az = IN[2] / h - oz, bx = IN[3] / h - ox, by = IN[4] / h - oy, bz = IN[5] / h - oz, under = IN[6] / h;
  for (let q = 0, n = hits(P, ax - g, ay - g, az - g, bx + g, by + g, bz + g, h, ox, oy, oz); q < n; q++) {
    const k = HIT[q], w0 = P.w[2 * k], w1 = P.w[2 * k + 1], x = 2 * (w0 & 511), y = 2 * ((w0 >>> 9) & 511), z = 2 * ((w0 >>> 18) & 511), a = (w0 >>> 27) + 1, b = (w1 & 31) + 1, d = ((w1 >>> 5) & 31) + 1;
    if (x + a < ax || x - a > bx || y + b < ay || y - b > by || z + d < az || z - d > bz || Math.max(a, b, d) < under) continue;
    const mx = (ox + x) * h, my = (oy + y) * h, mz = (oz + z) * h;
    if (LINE[0] === 1 && !lined(mx, my, mz, Math.sqrt(a * a + b * b + d * d) * h)) continue;
    row(L, mx, my, mz, a * h, b * h, d * h, P.when[k], (w1 >>> 10) & 255, (w1 >>> 18) & 1);
  }
}



const LAID = new WeakMap();
function laid(W, n) {
  let P = LAID.get(W); if (P !== undefined && P.n === n) return P;
  const v = new Float32Array(n), next = new Int32Array(n >> 3), of = [];
  LAID.set(W, (P = { n, v, next, of, bad: null }));
  for (let i = 0; i < n; i++) v[i] = W[i];
  for (let i = 0; i < n; i += 8) {
    const kind = v[i + 7]; if (kind % 1 !== 0 || kind < 0 || kind > PAINT) { P.bad = kind; break; }
    let k = 0; for (let h = 1, m = Math.max(v[i + 3], v[i + 4], v[i + 5]) / 2; h < m && k < 13; h *= 4) k++;
    const C = (of[k] ??= { cell: 4 ** (k + 1), reach: 4 ** k, n: 0, rows: [], head: new Map(), lo: [Infinity, Infinity, Infinity], hi: [-Infinity, -Infinity, -Infinity] }); let c = 0;
    
    for (let a = 0; a < 3; a++) { const b = Math.floor(v[i + a] / C.cell), q = b - b === 0 ? b : 0; C.lo[a] = Math.min(C.lo[a], q); C.hi[a] = Math.max(C.hi[a], q); c = c * 131072 + (q & 0x1ffff); }
    next[i >> 3] = C.head.get(c) ?? -1; C.head.set(c, i >> 3); C.rows[($z(C.n += $adds(1)) - 1)] = i >> 3;
  }
  return P;
}



function built(L, W, order, px, py, pz) {
  const n = W.length;
  if (n % 8 !== 0) throw new RangeError(`land/built at ${px}, ${py}, ${pz}: rows holds ${n} numbers, and a change is 8`);
  const P = laid(W, n), V = P.v, NEXT = P.next, from = L.n;
  if (P.bad !== null) throw new RangeError(`land/built at ${px}, ${py}, ${pz}: a row's last number is ${P.bad}, and it is 0 to 4`);
  for (let k = 0; k < P.of.length; k++) {
    
    const C = P.of[k]; if (C === undefined || C.reach < IN[6] || (C.reach < IN[7] && k < 13)) continue;
    const c = C.cell, e = C.reach, i0 = Math.max(C.lo[0], Math.floor((IN[0] - px - e) / c)), i1 = Math.min(C.hi[0], Math.floor((IN[3] - px + e) / c)), j0 = Math.max(C.lo[1], Math.floor((IN[1] - py - e) / c)), j1 = Math.min(C.hi[1], Math.floor((IN[4] - py + e) / c)), l0 = Math.max(C.lo[2], Math.floor((IN[2] - pz - e) / c)), l1 = Math.min(C.hi[2], Math.floor((IN[5] - pz + e) / c));
    if (i1 < i0 || j1 < j0 || l1 < l0) continue;
    let same = true;
    
    if (!((i1 - i0 + 1) * (j1 - j0 + 1) * (l1 - l0 + 1) <= C.n)) for (let q = 0; q < C.n && same; q++) same = handed(L, W, V, 8 * C.rows[q], order, px, py, pz);
    else for (let i = i0; i <= i1 && same; i++) for (let j = j0; j <= j1 && same; j++) for (let l = l0; l <= l1 && same; l++) for (let q = C.head.get(((i & 0x1ffff) * 131072 + (j & 0x1ffff)) * 131072 + (l & 0x1ffff)) ?? -1; q >= 0 && same; q = NEXT[q]) same = handed(L, W, V, 8 * q, order, px, py, pz);
    
    if (!same) { LAID.delete(W); L.n = from; return built(L, W, order, px, py, pz); }
  }
}

function handed(L, W, V, i, order, px, py, pz) {
  const a = V[i + 3] / 2, b = V[i + 4] / 2, d = V[i + 5] / 2, x = px + V[i], y = py + V[i + 1], z = pz + V[i + 2], kind = V[i + 7], r = kind !== 0 && kind !== LEVEL ? Math.max(a, b, d) : Math.min(a, b, d);
  if (x + a < IN[0] || x - a > IN[3] || y + b < IN[1] || y - b > IN[4] || z + d < IN[2] || z - d > IN[5] || Math.max(a, b, d) < IN[6]) return true;
  let R = 1; while (R < r) R *= 4;
  if (R < IN[7] || (LINE[0] === 1 && !lined(x, y, z, Math.sqrt(a * a + b * b + d * d)))) return true;
  for (let k = 0; k < 8; k++) { const w = W[i + k]; if (w !== V[i + k] && (w === w || V[i + k] === V[i + k])) return false; }
  row(L, x, y, z, a, b, d, order * 1048576 + (i >> 3) - 2 ** 52, V[i + 6], kind);
  return true;
}



function asks(L, space, x, y, z, x2, y2, z2, reach) {const $r=$run.rule,$t=$run.thing;try{
  L.n = 0;
  if ((IN[7] = IN[6]) > 1) {for (const t of $intersectingAt($s0, [space, x, y, z, x2, y2, z2, reach], "size", "land/r4")) {let $g0=$run.rule=$runs($run.thing=t);reads(L, t);;};$run.rule=$r;$run.thing=$t;}
  else {for (const t of $intersectingAt($s1, [space, x, y, z, x2, y2, z2, reach], "size", "land/changes")) {let $g1=$run.rule=$runs($run.thing=t);reads(L, t);;};$run.rule=$r;$run.thing=$t;}
  IN[7] = 0; for (const t of $intersectingAt($s2, [space, x, y, z, x2, y2, z2, reach], "size", "land/built")) {let $g2=$run.rule=$runs($run.thing=t);built(L, t["land/built"].rows, t["land/built"].order, t.at.x, t.at.y, t.at.z);;};$run.rule=$r;$run.thing=$t;
  if (L.n > 1) orders(L);
}finally{$run.rule=$r;$run.thing=$t}}


function gathers(L, space, x, y, z, x2, y2, z2) {
  LINE[0] = 1; LINE[1] = x; LINE[2] = y; LINE[3] = z; LINE[4] = x2 - x; LINE[5] = y2 - y; LINE[6] = z2 - z;
  
  IN[0] = Math.min(x, x2) - 1; IN[1] = Math.min(y, y2) - 1; IN[2] = Math.min(z, z2) - 1; IN[3] = Math.max(x, x2) + 1; IN[4] = Math.max(y, y2) + 1; IN[5] = Math.max(z, z2) + 1; IN[6] = 0;
  try { asks(L, space, +x, y, +z, x2, y2, z2, 1); } finally { LINE[0] = 0; }
}


function meets(space, x0, y0, z0, x1, y1, z1, least = 0) {
  const L = asker(), x = (x0 + x1) / 2, z = (z0 + z1) / 2;
  IN[0] = x0; IN[1] = y0; IN[2] = z0; IN[3] = x1; IN[4] = y1; IN[5] = z1; IN[6] = least;
  try { asks(L, space, x, +y0, z, x, +y1, z, Math.hypot(x1 - x0, z1 - z0) / 2); } finally { asking--; }
  return L;
}



function gathersIn(L, chunk, h) {const $r=$run.rule,$t=$run.thing;try{
  const s = chunk.space, x = chunk.x - 2 * h, y = chunk.y - 2 * h, z = chunk.z - 2 * h, side = chunk.size + 4 * h, least = h / 2; L.n = 0;
  IN[0] = x; IN[1] = y; IN[2] = z; IN[3] = x + side; IN[4] = y + side; IN[5] = z + side; IN[6] = 0; IN[7] = least;
  if (least <= 1) {for (const t of $intersectingAt($s3, [s, x, y, z, side], "size", "land/changes")) {let $g3=$run.rule=$runs($run.thing=t);reads(L, t);;};$run.rule=$r;$run.thing=$t;}
  else if (least <= 4) {for (const t of $intersectingAt($s4, [s, x, y, z, side], "size", "land/r4")) {let $g4=$run.rule=$runs($run.thing=t);reads(L, t);;};$run.rule=$r;$run.thing=$t;}
  else {for (const t of $intersectingAt($s5, [s, x, y, z, side], "size", "land/r16")) {let $g5=$run.rule=$runs($run.thing=t);reads(L, t);;};$run.rule=$r;$run.thing=$t;}
  for (const t of $intersectingAt($s6, [s, x, y, z, side], "size", "land/built")) {let $g6=$run.rule=$runs($run.thing=t);built(L, t["land/built"].rows, t["land/built"].order, t.at.x, t.at.y, t.at.z);;};$run.rule=$r;$run.thing=$t;
  if (L.n > 1) orders(L);
}finally{$run.rule=$r;$run.thing=$t}}

function rowed(L) {
  const C = L.ch, O = L.order, n = L.n;
  if (n === 0) return D0;
  const out = new Float64Array(ROW * n);
  for (let k = 0, o = 0; k < n; k++) for (let i = 0, r = O[k]; i < ROW; i++) out[o++] = C[r + i];
  return out;
}

function orders(L) {
  const o = L.order, n = L.n, sooner = L.sooner; let k = 1;
  while (k < n && sooner(o[k - 1], o[k]) <= 0) k++;
  if (k < n) o.subarray(0, n).sort(sooner);
  
  const C = L.ch; let m = 1;
  for (k = 1; k < n; k++) { const a = o[k], b = o[m - 1]; let i = ROW - 1; while (i >= 0 && C[a + i] === C[b + i]) i--; if (i >= 0) o[m++] = a; }
  if (n > 1) L.n = m;
}


const SKIN = 2 ** -13, LOOK = 2 ** -7;



export function height(space, px, pz) {
  const x = +px, z = +pz, c = column(x, z, space), h = sideOf() / 16, hair = h / 256;
  let a = typeof c === "number" && Math.abs(c) < DEEP ? c : DEEP, b = a, v = land(x, b, z, c, 0, space), s = h;
  
  if (v <= 0 && -v < hair && land(x, b - hair, z, c, 0, space) > 0) return b;
  const up = v > 0;
  for (let n = 1; v > 0 === up; n++) {
    if (Math.abs(b) > DEEP) throw sentence("land-topless", new Error(`lib/land: height: the land has no top at ${x}, ${z}`));
    a = b; v = Math.abs(v); b += (up ? 1 : -1) * (v > s ? v : s); v = land(x, b, z, c, 0, space); if (n % 16 === 0) s *= 4;
  }
  while (Math.abs(b - a) > hair) { const m = (a + b) / 2; if (land(x, m, z, c, 0, space) > 0 === up) a = m; else b = m; }
  return up ? b : a;
}

export function depth(space, x, y, z) { return deep(space, x, y, z, x, undefined, z); }
function sinks(space, x, y, z) { if (y !== undefined) return deep(space, x, y, z, x, y, z); const Y = LAND.y; Y[0] = x === undefined ? deep(space, +Y[1], +Y[0], +Y[2]) : deep(space, x, +Y[0], z, x, y, z); }
function deep(space, x, y, z, ax, ay, az) {
  const L = asker(); let v = 0;
  try {
    const col = column(x, z, space, ax, az), own = land(x, y, z, col, 0, space, ax, ay, az);
    gathers(L, space, x, +y, z, +x, +y, +z);
    v = L.n === 0 ? +own : over(L, own, x, ay ?? +y, z);
    if (v > 1 || v < -1) { const far = Math.min(Math.abs(v), DEEP); gathers(L, space, x, y - far, z, +x, +y + far, +z); v = L.n === 0 ? +own : over(L, own, x, ay ?? +y, z); }
    
    if (L.n !== 0 && v <= 0 && v > -1) {
      let t = LOOK - v, w = 0;
      while (t < 1) { w = over(L, land(x, y - t, z, col, 0, space, ax, undefined, az), x, y - t, z); if (w > 0) break; t += Math.max(-w, LOOK); }
      const down = w > 0 ? w - t : -1; if (down < v - 1e-6) v = down;
    }
  } finally { asking--; }
  return +v;
}


export function under(x, y, z) { const sp = COLS.sp; return over(DRAWN.MADE, land(x, y, z, column(x, z, sp), 0, sp), x, y, z); }


export function what(space, x, y, z, up = 1) {
  const t = cast(space, x, y, z, 0, -1, 0, CELL / 4); if (t < 0) return null;
  const L = asker();
  try {
    y -= t + 0.05; gathers(L, space, x, +y, z, +x, +y, +z);
    const CH = L.ch, col = column(x, z, space, x, z), base = land(x, y, z, col, 0, space, x, undefined, z); let v = base, id = -1, dug = false;
    for (let k = 0; k < L.n; k++) {
      const r = L.order[k], kind = CH[r + 8];
      if (kind > 1) { const q = share(CH, r, kind, x, y, z); if (q < 1) { if (kind === PAINT) { id = CH[r + 7] - 1; dug = false; } else v = soft(CH, r, kind, q, v, y); } continue; }
      const s = inside(CH, r, x, y, z, OFF); if (CH[r + 7] === 0) { if (-s < v) { v = -s; dug = true; } } else { if (s > v) v = s; if (s > 0) { id = CH[r + 7] - 1; dug = false; } }
    }
    if (v <= 0) return null;
    const deep = dug ? Math.max(0.001, base) : 0;
    return id >= 0 ? NAMES[id] : NAMED === 0 ? "" : (CUBIC ? cube(x, y, z, col, up, space) : RULED ? NAMES[mostly(shares(x, y, z, up, quarters(Math.max(deep, DEEPS ? GROUND.deep(x, y, z, col, 0, space) : 0)) / 4, space, 1))] : MAKES ? GROUND.made(x, y, z, up, deep, 0, space) : PAINTS ? null : NAMES[0]) ?? "";
  } finally { asking--; }
}

function leaves(x, d) { const q = x / CELL + 0.5, f = q - Math.floor(q); return d > 0 ? ((1 - f) * CELL) / d : d < 0 ? ((f || 1) * CELL) / -d : Infinity; }

const NTH = 1024, AIM = new Float64Array(13);
function aims(L, space, x, z) {
  const ux = AIM[6], uy = AIM[7], uz = AIM[8], long = Math.sqrt(ux * ux + uy * uy + uz * uz), reach = AIM[12], y = AIM[4], wx = AIM[6] = ux / long, wy = AIM[7] = uy / long, wz = AIM[8] = uz / long;
  gathers(L, space, x, +y, z, +x + wx * reach, +y + wy * reach, +z + wz * reach);
  return wx === 0 && wz === 0;
}
function paces(L, space, soft, sx, sz) {
  const t = AIM[0], dx = AIM[6], dy = AIM[7], dz = AIM[8], px = AIM[3] + dx * t, py = AIM[4] + dy * t, pz = AIM[5] + dz * t;
  let v = land(px, py, pz, CUBIC && sx !== undefined ? AIM[11] : column(px, pz, space, sx, sz), 0, space, sx, undefined, sz); if (soft) v = over(L, v, px, py, pz);
  if (v > 0) return 2;
  if (!(t < AIM[9])) return 1;
  const by = -v * AIM[10], nth = t / NTH, cell = soft || !CUBIC ? SIDE / 16 : SKIN + Math.min(leaves(px, dx), leaves(py, dy), leaves(pz, dz)), most = by > cell ? by : cell, on = t + (nth > most ? nth : most);
  AIM[1] = t; AIM[0] = AIM[9] < on ? AIM[9] : on; return 0;
}
function cast(space, x, ay, z, dx, dy, dz, far, loose = 0) {
  const L = asker();
  try {
    AIM[3] = x; AIM[4] = ay === undefined ? LAND.y[0] : ay * 1; AIM[5] = z; AIM[6] = dx; AIM[7] = dy; AIM[8] = dz; AIM[10] = loose; AIM[12] = far === undefined ? LAND.y[3] : far * 1;
    const sx = aims(L, space, x, z) ? x : undefined, reach = AIM[12];
    if (CUBIC && sx !== undefined) AIM[11] = column(x, z, space, x, z);
    const CH = L.ch, ORDER = L.order, n = L.n, a0 = reach < 0 ? reach : 0, end = reach > 0 ? reach : 0;
    if (L.span.length < 2 * n) L.span = new Float64Array(4 * n);
    if (!(L.hit?.length >= n)) { L.hit = new Int32Array(Math.max(n * 2, 32)); L.pts = new Float64Array(Math.max(n * 4, 64)); }
    const SPAN = L.span, HIT = L.hit, PTS = L.pts;
    let nh = 0, np = 0;
    for (let k = 0; k < n; k++) {
      const r = ORDER[k], round = CH[r + 8] !== 0 && CH[r + 8] !== LEVEL; let t0 = 0, t1 = reach, in0 = 0, in1 = reach, A = 0, B = 0, C = 0;
      for (let a = 0; a < 3; a++) {
        const o = AIM[3 + a] + OFF - CH[r + a], d = AIM[6 + a], h = CH[r + 3 + a];
        if (round) { const e = d / h, u = o / h; A += e * e; B += u * e; C += u * u; continue; }
        const p = (-h - o) / d, q = (h - o) / d, lo = Math.min(p, q), hi = Math.max(p, q), skin = SKIN / Math.abs(d); in0 = Math.max(in0, lo); in1 = Math.min(in1, hi); t0 = Math.max(t0, lo - skin); t1 = Math.min(t1, hi + skin);
      }
      
      if (round) { const q = Math.sqrt(B * B - A * (C - 1)); in0 = t0 = Math.max(t0, (-B - q) / A); in1 = t1 = Math.min(t1, (-B + q) / A); }
      if (!(in0 < in1)) continue;
      SPAN[2 * nh] = t0; SPAN[2 * nh + 1] = t1; HIT[nh++] = k;
      if (t0 > a0 && t0 < end) PTS[np++] = t0;
      if (t1 > a0 && t1 < end) PTS[np++] = t1;
    }
    if (np > 1) PTS.subarray(0, np).sort();
    for (let a = a0, pi = 0, b; a < end; a = b) {
      while (pi < np && PTS[pi] <= a) pi++;
      b = pi < np ? PTS[pi++] : end;
      
      let is = -1, soft = false;
      if (nh !== 0) {
        const m = (a + b) / 2;
        for (let j = nh - 1; j >= 0 && is < 0 && !soft; j--) if (SPAN[2 * j] <= m && m <= SPAN[2 * j + 1]) { const kind = CH[ORDER[HIT[j]] + 8]; if (kind > 1) soft = kind !== PAINT; else is = CH[ORDER[HIT[j]] + 7]; }
      }
      if (is > 0) return a;
      if (is === 0) continue;
      AIM[0] = AIM[1] = a; AIM[9] = b;
      let at; while (!(at = paces(L, space, soft, sx, z)));
      if (at < 2) continue;
      if ((AIM[2] = AIM[0]) === a) return a;
      for (let k = 0; k < 6; k++) { AIM[0] = (AIM[1] + AIM[2]) / 2; if (paces(L, space, soft, sx, z) > 1) AIM[2] = AIM[0]; }
      return AIM[2];
    }
    return -1;
  } finally { asking--; }
}



export function change(space, x, y, z, across, made, round) {const $r=$run.rule,$t=$run.thing;try{
  const s = typeof across === "number" ? [across, across, across] : across;
  const id = made === null ? 0 : 1 + named(matters(), made), how = made === null ? undefined : GROUND.moves?.[made];
  
  if (how !== undefined) {$run.rule=2;$spawnAt($s7, { at: [space, x, y, z], size: [s[0], s[1], s[2]], color: how.color, "land/loose": { made: id, round, when: time.now, spreads: how.spreads !== undefined, left: how.far ?? 0, by: me } });;$run.rule=$r;}
  else {$run.rule=2;lays(space, x, y, z, s[0], s[1], s[2], me, id, round, true);;$run.rule=$r;}
}finally{$run.rule=$r;$run.thing=$t}}

function lays(space, x, y, z, sx, sy, sz, player, made, round, own) {
  const lay = (x, y, z, sx, sy, sz) => {
    
    let k = 0, R = 1; for (const r = Math.max(sx, sy, sz) / 2; R < r; R *= 4) k++;
    const u = R / STEPS, B = BOX * u, steps = (s) => Math.max(1, Math.round(s / u)) - 1, Q = [x, y, z].map((v) => Math.round(v / u) + EDGE / 4), C = Q.map((q) => (Math.floor(q / EDGE) + 0.25) * EDGE * u);
    const w0 = (Q[0] & (EDGE - 1)) | ((Q[1] & (EDGE - 1)) << 9) | ((Q[2] & (EDGE - 1)) << 18) | (steps(sx) << 27), w1 = steps(sy) | (steps(sz) << 5) | (made << 10) | (round ? 1 << 18 : 0);
    opens(w0, w1, ...C, u); const [mx, my, mz, a, b, d] = OPEN;
    if (own) {
      
      const L = meets(space, mx - a, my - b, mz - d, mx + a, my + b, mz + d);
      
      let same = -Infinity, other = -Infinity, twin = -Infinity;
      for (let n = 0, C = L.ch; n < L.n; n++) { const r = ROW * n, like = C[r + 7] === made && C[r + 8] === (round ? 1 : 0); if (like && OPEN.every((v, i) => v === C[r + i])) same = Math.max(same, C[r + 6]); else if (like) twin = Math.max(twin, C[r + 6]); else other = Math.max(other, C[r + 6]); }
      if (same >= twin && same > other) return;
    }
    
    let t = null; const held = [];
    for (const o of $intersectingAt($s8, [space, mx, my, mz, mx, my, mz, root(a, b, d)], "size", "land/changes")) if (o["land/changes"].by === (player ?? null) && (own || hasAuthority(o))) held.push(o);
    for (const o of held) { voids(o, mx, my, mz, a, b, d, round); if (o.size.x === B && o.at.x === C[0] && o.at.y === C[1] && o.at.z === C[2] && o["land/changes"].list.length < 1000000 && !whole(o["land/changes"].list)) t = o; }
    if (t === null) t = $spawnAt($s9, { at: [space, ...C], size: [B, B, B], "home/far": k < 4 ? {} : undefined, "land/changes": { by: player ?? null }, "land/r4": k === 1 ? {} : undefined, "land/r16": k === 2 ? {} : undefined, "land/r64": k > 2 ? {} : undefined });
    
    const L = t["land/changes"].list, T = Math.floor(time.now * BEATS); let n = L.length, { base } = placed(L);
    if (base < 0 || T < base || T - base > 8191) { L.length = n + 4; L[n] = T; L[n + 1] = BASE << 10; base = T; n += 2; } else L.length = n + 2;
    L[n] = w0 >>> 0; L[n + 1] = (w1 | ((T - base) << 19)) >>> 0;
  };
  if (round) return lay(x, y, z, sx, sy, sz);
  if (CUBIC) { [x, sx] = cubesOf(x, sx); [y, sy] = cubesOf(y, sy); [z, sz] = cubesOf(z, sz); }
  
  let u = 1024, least = 1 / STEPS;
  for (const thin = Math.min(sx, sy, sz) / 2; least * STEPS < thin; ) least *= 4;
  while (u > least && ![x, y, z, sx, sy, sz].every((v) => Math.abs(v / u - Math.round(v / u)) < 1e-9)) u /= 4;
  const h = u / 4, axis = (v, s) => { const wide = Math.max(1, Math.round(s / u)), a = 2 * Math.round(v / u) - wide, b = a + 2 * wide, out = []; for (let i = a, i1; i1 !== b; i = i1 - 4) { i1 = Math.min(b, i + 64 - 2 * (a & 1)); out.push((i + i1) * h, (i1 - i) * 2 * h); } return out; }, X = axis(x, sx), Y = axis(y, sy), Z = axis(z, sz);
  for (let i = 0; i < X.length; i += 2) for (let j = 0; j < Y.length; j += 2) for (let l = 0; l < Z.length; l += 2) lay(X[i], Y[j], Z[l], X[i + 1], Y[j + 1], Z[l + 1]);
}

const whole = (W) => { const n = W.length & -2, w1 = n === 0 ? 0 : W[n - 1]; return ((w1 >>> 10) & 255) === VOID && taken(w1) === (n - 2) >> 1; };

function voids(t, mx, my, mz, a, b, d, round) {
  const u = stepOf(t.size.x), W = t["land/changes"].list, at = t.at;
  if (u === 0) return;
  const P = placed(W), half = (v, p) => v / (u / 2) - (2 * Math.round(p / u) - EDGE);
  for (let q = 0, n = hits(P, half(mx - a, at.x), half(my - b, at.y), half(mz - d, at.z), half(mx + a, at.x), half(my + b, at.y), half(mz + d, at.z)); q < n; q++) {
    const k = HIT[q], v1 = P.w[2 * k + 1]; opens(P.w[2 * k], v1, at.x, at.y, at.z, u);
    const [px, py, pz, hx, hy, hz] = OPEN, dx = Math.abs(px - mx), dy = Math.abs(py - my), dz = Math.abs(pz - mz);
    if (round ? root(dx, dy, dz) + ((v1 >>> 18) & 1 ? Math.max(hx, hy, hz) : root(hx, hy, hz)) <= Math.min(a, b, d) || (dx + dy + dz === 0 && hx <= a && hy <= b && hz <= d) : dx + hx <= a && dy + hy <= b && dz + hz <= d) takesBack(W, P.at[k], P.when[k]);
  }
}



export function undo(player, count = 1) {
  const theirs = (each) => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $havingAt($s10, "land/changes")) {let $g7=$run.rule=$runs($run.thing=t);if (t["land/changes"].by === player) each(t["land/changes"].list, t);;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}};
  if (count === Infinity) return theirs((W, t) => { takesBack(W, W.length >> 1, Math.floor(time.now * BEATS)); destroy(t); });
  for (; count > 0; count--) {
    let when = -1;
    theirs((W) => { const P = placed(W); if (P.n !== 0) when = Math.max(when, P.when[P.n - 1]); });
    if (when < 0) return;
    theirs((W) => { const P = placed(W); for (let k = P.n - 1; k >= 0 && !(P.when[k] < when); k--) if (P.when[k] === when) takesBack(W, P.at[k], when); });
  }
}


function rests(t, made, pools) {
  const at = t.at, is = t["land/loose"]; let x = at.x, y = at.y, z = at.z, wide = t.size.x, high = t.size.y, deep = t.size.z;
  if (pools) {
    const L = meets(at.space, x - wide / 2, y - high, z - deep / 2, x + wide / 2, y + high, z + deep / 2);
    for (let n = L.n - 1, C = L.ch; n >= 0; n--) { const r = L.order[n]; if (C[r + 7] !== made || C[r + 8] !== 1) continue; x = C[r]; y = C[r + 1]; z = C[r + 2]; high = 2 * C[r + 4]; wide = 2 * root(C[r + 3], wide / 2, 0); deep = 2 * root(C[r + 5], deep / 2, 0); break; }
  }
  lays(at.space, x, y, z, wide, high, deep, is.by, made, is.round, false); destroy(t);
}

const KEPT = new Map(), listOf = (t) => `${t["land/changes"].by} ${t.at.space} ${t.at.x} ${t.at.y} ${t.at.z} ${t.size.x}`;
export function changes(seen) {const $r=$run.rule,$t=$run.thing;try{
  const out = [];
  if (seen === undefined) { for (const t of $havingAt($s11, "land/changes")) {let $g8=$run.rule=$runs($run.thing=t);tells(out, t["land/changes"].list, t, 0, false);;};$run.rule=$r;$run.thing=$t; return out; }
  let mine = KEPT.get(seen);
  if (mine === undefined) { KEPT.set(seen, (mine = { moved: new Map(), went: [] })); for (const t of $havingAt($s12, "land/changes")) mine.moved.set(listOf(t), t); on("end", () => KEPT.delete(seen)); }
  for (const t of $changedAt($s13, "land/changes")) { const name = listOf(t); for (const k of KEPT.values()) k.moved.set(name, t); }
  
  for (const t of $goneAt($s14, "land/changes")) {let $g9=$run.rule=$runs($run.thing=t);
    const n = t["land/changes"].list.length, W = new Array(n), was = { "land/changes": { by: t["land/changes"].by }, at: { space: t.at.space, x: t.at.x, y: t.at.y, z: t.at.z }, size: { x: t.size.x } }, name = listOf(was);
    for (let i = 0; i < n; i++) W[i] = t["land/changes"].list[i];
    for (const [s, k] of KEPT) { k.moved.delete(name); if (!(whole(W) && (s[name] ?? 0) >= n)) tells(k.went, W, was, 0, true); $drop(s, name); }
  };$run.rule=$r;$run.thing=$t;
  for (const [name, t] of mine.moved) { const is = t["land/changes"]; if (is !== undefined) seen[name] = tells(out, is.list, t, seen[name] ?? 0, false); }
  mine.moved.clear();
  return out.concat(mine.went.splice(0));
}finally{$run.rule=$r;$run.thing=$t}}


function news(t, from, box) {
  const W = t["land/changes"].list, n = W.length & -2, u = stepOf(t.size.x), at = t.at;
  box.fill(Infinity, 0, 3).fill(-Infinity, 3, 6);
  if (u === 0) return n;
  for (let i = from; i < n; i += 2) {
    const w1 = W[i + 1], made = (w1 >>> 10) & 255, e = made === VOID ? 2 * taken(w1) : i;
    if (made === BASE || !(e < n)) continue;
    for (const r of made === VOID && e === i ? stood(W, i) : [e]) {
      opens(W[r], W[r + 1], at.x, at.y, at.z, u);
      for (let a = 0; a < 3; a++) { const lo = OPEN[a] - OPEN[a + 3], hi = OPEN[a] + OPEN[a + 3]; if (lo < box[a]) box[a] = lo; if (hi > box[a + 3]) box[a + 3] = hi; }
    }
  }
  return n;
}


const BORE = [0, 0, 0, 0, 0, 0], READ = new Map();
on("bears", (t, came) => {
  if (t["land/changes"] === undefined) return;
  READ.set(t, news(t, came ? 0 : READ.get(t) ?? 0, BORE));
  if (BORE[0] <= BORE[3]) return BORE;
});

function stood(W, end) {
  const P = placed(W, end), out = [];
  for (let k = 0; k < P.n; k++) if (P.when[k] === P.when[k]) out.push(2 * P.at[k]);
  return out;
}
function tells(out, W, t, from, ended) {
  const n = W.length & -2, u = stepOf(t.size.x), at = t.at, first = out.length, places = [];
  if (u === 0) return n;
  const row = (i, when, gone) => { const w1 = W[i + 1], made = (w1 >>> 10) & 255; opens(W[i], w1, at.x, at.y, at.z, u); places.push(i); out.push({ at: { space: at.space, x: OPEN[0], y: OPEN[1], z: OPEN[2] }, size: { x: 2 * OPEN[3], y: 2 * OPEN[4], z: 2 * OPEN[5] }, made: made === 0 ? null : NAMES[made - 1], round: ((w1 >>> 18) & 1) === 1, player: t["land/changes"].by, when: when / BEATS, gone }); };
  for (let i = 0, base = 0; i < n; i += 2) {
    const w1 = W[i + 1], made = (w1 >>> 10) & 255;
    if (made === BASE) base = W[i];
    else if (made === VOID && taken(w1) === i >> 1) {
      
      if (ended) continue;
      for (let k = places.length - 1; k >= 0; k--) if (!out[first + k].gone) { out.splice(first + k, 1); places.splice(k, 1); }
      if (i >= from) for (const j of stood(W, from)) row(j, W[i], true);
    }
    else if (made === VOID) { const e = 2 * taken(w1), k = places.indexOf(e); if (k >= 0) { places.splice(k, 1); out.splice(first + k, 1); } else if (i >= from && !ended) row(e, W[i], true); }
    else if (i >= from || ended) row(i, base + (w1 >>> 19), ended);
  }
  return n;
}


const speeds = (is, vx, vy, vz) => { if (is.vx !== vx) is.vx = vx; if (is.vy !== vy) is.vy = vy; if (is.vz !== vz) is.vz = vz; };
const WAY = Float32Array.from({ length: 16 }, (_, k) => (k & 1 ? Math.sin : Math.cos)(((k >> 1) * Math.PI) / 4));

const said = (how, name, word, start) => { const v = how[word]; if (typeof v === "number") return v; if (v !== true && v !== undefined) throw sentence("land-moves", new Error(`land: moves.${name}.${word} is a number or true`)); return start; };

function heaps(t, share) { const wide = 1 / Math.sqrt(share), r = t.size.y / 2; t.size.y *= share; t.size.x *= wide; t.size.z *= wide; $z(t.at.y -= $adds(r * (1 - share))); }
function flows(t, name, how) {
  const is = t["land/loose"], at = t.at, space = at.space, r = t.size.y / 2;
  
  
  const sunk = depth(space, at.x, at.y - r + 0.3, at.z);
  if (sunk > 0.02) { speeds(is, 0, 0, 0); $z(at.y += $adds(sunk + 0.02)); return; }
  if (depth(space, at.x, at.y - r - 0.12, at.z) <= 0) { speeds(is, 0, -said(how, name, "falls", 9), 0); return; }
  if (how.runs && time.now < is.when + said(how, name, "lasts", 20)) {
    const drop = said(how, name, "drop", 0.22), pools = said(how, name, "pools", 0.7), out = t.size.x / 2 + 0.3; let low = -drop, wx = 0, wz = 0;
    for (let k = 0; k < 16; k += 2) { const d = depth(space, at.x + WAY[k] * out, at.y - r + 0.1, at.z + WAY[k + 1] * out); if (d < low) { low = d; wx = WAY[k]; wz = WAY[k + 1]; } }
    if (low < -drop) { const runs = said(how, name, "runs", 3.5); speeds(is, wx * runs, 0, wz * runs); return; }
    if (t.size.y > pools) { const was = t.size.y; t.size.y = pools; t.size.x = t.size.z = Math.sqrt((t.size.x * t.size.z * was) / pools); $z(at.y -= $adds((was - pools) / 2)); }
  } else heaps(t, said(how, name, "heaps", 0.6));
  if (how.rests !== undefined) { speeds(is, 0, 0, 0); how.rests(t); if (t["land/loose"] !== undefined) $drop(t, "land/loose"); return; }
  rests(t, is.made, how.runs);
}
export function step(dt=$run.dt) {const $r=$run.rule,$t=$run.thing;try{
  let names = null;
  
  
  for (const t of $changedAt($s15, "land/built", "at", "size")) {let $g10=$run.rule=$runs($run.thing=t);LAID.delete(t["land/built"].rows);;};$run.rule=$r;$run.thing=$t;
  
  if (GROUND.moves) {for (const t of $havingAt($s16, "land/loose", "at", "size")) {const $h11=t;let $g11=$run.rule=$runs($run.thing=t);
    names ??= Object.keys(matters());
    const is = t["land/loose"], name = names[is.made - 1], how = GROUND.moves[name];
    if (how === undefined) { rests(t, is.made, false); continue; }
    if (how.spreads === undefined) { flows(t, name, how); continue; }
    const at = t.at, space = at.space, r = t.size.y / 2;
    if (time.now >= is.when + said(how, name, "lasts", 5)) { const share = said(how, name, "heaps", 0); if (share !== 0) heaps(t, share); else { t.size.y *= 0.3; $z(at.y -= $adds(r * 0.7)); } rests(t, 1 + (how.leaves === undefined ? 0 : named(IDS, how.leaves)), true); continue; }
    if (is.left > 0 && $random() * said(how, name, "every", 1 / 0.9) < dt) {
      const k = Math.floor($random() * 8) * 2, off = said(how, name, "apart", 0.8) * t.size.y, x = at.x + WAY[k] * off, z = at.z + WAY[k + 1] * off; let y = at.y + r, free = true;
      for (let n = 0; n < 4; n++) y += depth(space, x, y, z);
      
      for (const c of $nearAt($s17, [space, x, y, z], r, "land/loose")) free = false;
      if (free && Math.abs(y - at.y) < 2 * r && how.spreads.includes(what(space, x, y, z))) $spawnAt($s18, { at: [space, x, y + r, z], size: [t.size.x, t.size.x, t.size.z], color: how.color, "land/loose": { made: is.made, round: true, when: time.now, spreads: true, left: is.left - 1, by: is.by } });
    }
  };$run.rule=$r;$run.thing=$t;}
}finally{$run.rule=$r;$run.thing=$t}}




function matters() { const ids = { ...IDS }; let n = NAMED; for (const k in GROUND.moves) if (ids[k] === undefined) { const how = GROUND.moves[k]; if (how.rests === undefined && how.spreads === undefined) throw sentence("land-rests", new Error(`land: moves.${k} is no name of surfaces, so it rests as no land: say its rests`)); ids[k] = n++; } return ids; }
const named = (ids, name) => { const id = ids[name]; if (typeof id !== "number") throw sentence("land-unnamed", new Error(`land: ${JSON.stringify(name) ?? name} is no name of surfaces (${Object.keys(ids).join(", ")})`)); return id; };
const BARE = 255;

const quarters = (deep) => (deep > 0 ? Math.min(63, Math.ceil(deep * 4)) : 0);

function mostly(m) { let is = -1; for (let k = 0; k < m?.length; k++) if (m[k] >= 0.5) is = k; return is; }





const heard = new Set(), first = (key) => heard.size < heard.add(key).size;
function unground(none, x, z, lo, hi) {
  const key = none ? "none" : `${Math.round(x)} ${Math.round(z)}`; if (!first(key)) return;
  Promise.reject(none ? sentence("land-none", new Error(`land: land/ground.js answers no number at x ${+x.toFixed(2)}, ${lo - lo === 0 ? `y ${+lo.toFixed(2)}, ` : ""}z ${+z.toFixed(2)}${lo - lo === 0 ? `, handed column ${hi}` : ""}: the ground there is what it answers a hair beside, or air`))
    : sentence("land-many", new Error(`land: the ground of land/ground.js has many heights at one place, x ${+x.toFixed(2)}, z ${+z.toFixed(2)}: ${lo.toFixed(1)} to ${hi.toFixed(1)} m. it is a crag there. what follows an angle (Math.atan2) has no one value at the angle's middle: near it, blend what follows the angle to one height`)));
}


const STEEP = 3;
function many([sp, x, z, w]) {
  const top = (px, pz) => { try { const c = column(px, pz, sp), y = Math.abs(land(px, c, pz, c, 0, sp)) < 1e-6 ? c : height(sp, px, pz), down = land(px, y - 1, pz, c, 0, sp); return Math.abs(down + land(px, y + 1, pz, c, 0, sp)) <= 1e-3 * down ? y : NaN; } catch { return NaN; } }, least = w / 2, T = new Float64Array(25);
  const ring = (n, jump) => { let lo = Infinity, hi = -Infinity, step = 0, was = NaN; for (let k = 0; k <= n; k++) { const a = (k * 2 * Math.PI) / n, v = top(x + w / 2 + 2 * w * Math.cos(a), z + w / 2 + 2 * w * Math.sin(a)); if (v < lo) lo = v; if (v > hi) hi = v; if (k > 0) step = Math.max(step, Math.abs(v - was)); was = v; } return hi - lo >= least && step < (hi - lo) * jump ? [false, x + w / 2, z + w / 2, lo, hi] : null; };
  for (let n = 1; n <= 24; n++) {
    const s = w / 4; let most = -1, at = 0;
    for (let k = 0; k < 25; k++) T[k] = top(x + (k % 5) * s, z + Math.floor(k / 5) * s);
    for (let q = 0; q < 20; q++) if (q % 5 < 4) { const a = T[q], b = T[q + 1], c = T[q + 5], d = T[q + 6], r = Math.max(a, b, c, d) - Math.min(a, b, c, d); if (r > most) { most = r; at = q; } }
    if (!(most >= least)) return;
    T.sort(); let gap = 0; for (let k = 1; k < 25; k++) gap = Math.max(gap, T[k] - T[k - 1]); if (!(gap < 0.9 * (T[24] - T[0]))) return;
    x += ((at % 5) - 1) * s; z += (Math.floor(at / 5) - 1) * s; w *= 0.75;
    if (n === 3 && ring(32, 0.9) === null) return;
  }
  const is = ring(48, 0.5); if (is !== null) unground(...is);
}




const CELLS = 64, FINE = 96, FIRST = 32, SEEN = 512, LEAN = 24, P2 = (FINE + 3) ** 2;

const DUG = 255, AIRED = 254;

const VW = 14, SURF = 6, HOLLOW = 7, FACES = 8, LIP = 9, QUARTERS = 10, RIM = 11, HANGS = 12, CUBE = 13;




const F0 = new Float32Array(0), I0 = new Int32Array(0), B0 = new Uint8Array(0), D0 = new Float64Array(0);
const GROWN = { OUT: D0, HUNG: D0, TU: I0, FA: I0, SR: F0, KEY: I0, X: B0, LOCK: B0, A: F0, SH: new Uint16Array(0), BASE: new Int16Array(0), UNDER: D0, FIRST: I0, RUNS: I0, WALK: I0 };
const DRAWN = { ...GROWN, MADE: list(), ODD: new Float64Array(4) };
let PAD = B0.buffer, PT = 0, FULL = false, idles;
const gives = (a) => { if (a.length) a.buffer?.transfer?.(0); }, longer = (a, n, c = a.length || 4096) => { if (a.length >= n) return a; while (c < n) c *= 2; const w = (c * a.BYTES_PER_ELEMENT + 7) & -8, b = a.length && !a.byteOffset ? new a.constructor(c) : (PT + w > PAD.byteLength && ((FULL = PAD.byteLength !== 0), (PAD = new ArrayBuffer(2 * (PAD.byteLength + w))), (PT = 8)), (PT += w), new a.constructor(PAD, PT - w, c)); b.set(a); return b; }, grown = (k, n, c = n) => (DRAWN[k] = longer(DRAWN[k], n, c || undefined));




const SIGHT = 64, SPAN = 24, WALK = 32, WX = [1, -1, 0, 0], WZ = [0, 0, 1, -1];


const ROWS = new Float64Array(8 * FINE); let ROWN = 0, SKY = 1;
function lowest(r, g, over, h, n, sp) {
  const x = IS[r + 1], z = IS[r + 2], is = IS[r], col = is === is ? is : AS[r], y = (g + n - 1) * h; let j = n - 1, v = NaN; ROWN = 0;
  if (over > 0) {
    const p = y + over / 2; let w = SKY > 0 ? land(x, p, z, col, h, sp) : NaN;
    if (w > 0) return n;
    if (-2 * w >= over) {
      j -= Math.max(1, Math.ceil(-(w + over / 2) / h)); if (j < 0) return 0;
      v = land(x, (g + j) * h, z, col, h, sp);
      if (v > h * 1.001) { SKY = -1; j = n - 1; v = w = NaN; } else { ROWS[ROWN++] = j; ROWS[ROWN++] = v; if (v > 0) return j + 1; }
    }
    if (v !== v) {
      v = land(x, y, z, col, h, sp); ROWS[ROWN++] = j; ROWS[ROWN++] = v; if (v > 0) { if (SKY > 0) SKY = 0; return n; }
      
      for (let up = y, u = v, step = h / 2; up - u < y + over; ) { const was = u; up += Math.max(-u, step); if (w < u && up > p + w && up < p - w) { up = p - w; w = NaN; } u = land(x, up, z, col, h, sp); if (u > 0) return n; step = u === was ? Math.max(h / 2, Math.min(2 * Math.max(-u, step), SPAN)) : h / 2; }
      if (w === w) SKY = -1;
    }
  } else {
    v = land(x, y, z, col, h, sp); ROWS[ROWN++] = j; ROWS[ROWN++] = v; if (v > 0) return n;
  }
  const maxD = Math.max(1, (SPAN / h) | 0);
  for (let was = NaN, dStep = 2; ; ) {
    const step = Math.max(1, Math.ceil(-v / h)), same = v === was, dj = same ? Math.max(step, dStep) : step, prev = j;
    was = v; dStep = same ? Math.min(2 * dj, maxD) : Math.min(Math.max(2, step), maxD);
    j -= dj;
    if (j < 0) {
      if (dj <= step || prev === 0) return 0;
      j = 0; v = land(x, g * h, z, col, h, sp);
      if (ROWN < ROWS.length) { ROWS[ROWN++] = 0; ROWS[ROWN++] = v; }
      if (!(v > 0) && v === was) return 0;
    } else {
      v = land(x, (g + j) * h, z, col, h, sp);
      if (ROWN < ROWS.length) { ROWS[ROWN++] = j; ROWS[ROWN++] = v; }
    }
    if (dj > step && v !== was) {
      
      let lo = j, hi = prev, loV = v, hit = v > 0;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1, vm = land(x, (g + mid) * h, z, col, h, sp);
        if (ROWN < ROWS.length) { ROWS[ROWN++] = mid; ROWS[ROWN++] = vm; }
        if (vm > 0) { lo = mid; loV = vm; hit = true; }
        else if (!hit && vm !== was) { lo = mid; loV = vm; }
        else hi = mid;
      }
      if (hit) {
        if (lo !== ROWS[ROWN - 2] && ROWN < ROWS.length) { ROWS[ROWN++] = lo; ROWS[ROWN++] = loV; }
        if (over > 0 && SKY === 0) SKY = 1;
        return lo + 1;
      }
      j = lo; v = loV; dStep = 1; was = NaN;
      if (j === 0) return 0;
      continue;
    }
    if (v > 0) { if (over > 0 && SKY === 0) SKY = 1; return j + 1; }
  }
}

const AIR = { of: null, e: 0, edge: 0, any: false, a: 0, b: 0, d: 0, H: 1, W: 0, rows: 0, n: 0, m: 0, sole: 0 };
function comes(c, i, k) {
  const K = DRAWN, A = AIR, { H, rows } = A, sp = COLS.sp; if (K.BASE[c] >= 0) return;
  const x = (A.a + i) * H, z = (A.d + k) * H, r = rowAt(x, z), is = IS[r], col = is === is ? is : AS[r], t = lowest(r, A.b, (rows - 1) * H, H, rows, sp); K.BASE[c] = t; const u = (K.UNDER[c] = ROWN > 0 && ROWS[ROWN - 2] === t - 1 ? ROWS[ROWN - 1] : NaN); K.FIRST[c] = -1;
  for (let j = 0, lo = -1, first = 0, at = 0, last = 0; j < t || lo >= 0; ) {
    const v = j >= t ? 1 : j === t - 1 && u === u ? u : land(x, (A.b + j) * H, z, col, H, sp);
    if (v <= 0) { if (lo < 0) { lo = j; first = v; } at = j; last = v; } else if (lo >= 0) {
      const hi = Math.min(j, t) - 1; let tall = (hi - lo) * H; K.RUNS = longer(K.RUNS, A.n + 5);
      for (let way = 1; way > -2 && tall < SPAN; way -= 2) for (let y = (A.b + (way > 0 ? hi : lo)) * H, u = way < 0 ? first : hi === at ? last : land(x, y, z, col, H, sp); u <= 0 && tall < SPAN; ) { const s = Math.max(-u, 2); y += way * s; tall += s; u = land(x, y, z, col, H, sp); }
      const L = K.RUNS, o = A.n; L[o] = c; L[o + 1] = lo; L[o + 2] = hi; L[o + 3] = K.FIRST[c]; L[o + 4] = tall >= SPAN ? 6 : 0; K.FIRST[c] = o; A.n += 5; lo = -1;
    }
    j += Math.max(1, Math.ceil(Math.abs(v) / H));
  }
}

function beside(r, bit) {
  const K = DRAWN, { W, edge } = AIR, c = K.RUNS[r], lo = K.RUNS[r + 1], hi = K.RUNS[r + 2], i = c % W, k = (c - i) / W; let sky = false;
  for (let w = 0; w < 4; w++) {
    const i2 = i + WX[w], k2 = k + WZ[w], c2 = k2 * W + i2; if (i2 < edge || k2 < edge || i2 === W - edge || k2 === W - edge) continue;
    if (bit === 2 && K.BASE[c2] < 0) continue; comes(c2, i2, k2); if (K.BASE[c2] <= hi) sky = true;
    for (let q = K.FIRST[c2]; q >= 0; q = K.RUNS[q + 3]) if (K.RUNS[q + 1] <= hi && K.RUNS[q + 2] >= lo && (K.RUNS[q + 4] & (bit | 1)) === bit - 1) walked(q, bit);
  }
  return sky;
}
function walked(q, bit) { const K = DRAWN; K.RUNS[q + 4] |= bit; K.WALK = longer(K.WALK, AIR.m + 1); K.WALK[AIR.m++] = q; }

function walks(chunk, e) {
  const K = DRAWN, A = AIR, was = A.of === chunk; if (was && A.e === e) return A.any; A.of = null; A.e = e;
  const H = (A.H = chunk.size / WALK), R = Math.ceil(SIGHT / H), E = WALK / LEAST, W = (A.W = WALK + 2 * (R + E) + 1), lo = R + (A.edge = E - e), hi = W - lo; A.m = A.sole = 0;
  if (was) for (let q = 4; q < A.n; q += 5) K.RUNS[q] = (K.RUNS[q] & 4) * 1.5;
  else {
    A.a = Math.round(chunk.x / H) - R - E; A.b = Math.round(chunk.y / H) - R; A.d = Math.round(chunk.z / H) - R - E; A.rows = WALK + 2 * R + 1; A.n = 0;
    for (const k of ["UNDER", "FIRST", "BASE"]) grown(k, W * W); K.BASE.fill(-1, 0, W * W);
  }
  for (let k = lo; k < hi; k++) for (let i = lo; i < hi; i++) { const c = k * W + i; comes(c, i, k); A.sole |= K.BASE[c] < R ? 1 : K.BASE[c] > WALK + R + 1 ? 2 : 4; for (let q = K.FIRST[c]; q >= 0; q = K.RUNS[q + 3]) if (K.RUNS[q + 1] <= WALK + R + e && K.RUNS[q + 2] >= R - e) walked(q, 1); }
  A.any = A.m !== 0;
  
  for (let r = 0; r < A.m; r++) { const q = K.WALK[r]; if ((K.RUNS[q + 4] & 2) === 0 && beside(q, 1)) K.RUNS[q + 4] |= 2; }
  const all = A.m; A.m = 0; for (let r = 0; r < all; r++) if ((K.RUNS[K.WALK[r] + 4] & 2) !== 0) K.WALK[A.m++] = K.WALK[r];
  for (let step = 1, from = 0; step <= R && from < A.m; step++) for (const to = A.m; from < to; from++) beside(K.WALK[from], 2);
  A.of = chunk; return A.any;
}

const MADE_OF = ["land/changes", "land/built"];



const ringOf = (size) => Math.round(Math.log2(size / SIDE));
function cellsOf(size, lod) { return lod > 4 ? LEAST : Math.max(LEAST, Math.min(CELLS, Math.round(size / CELL))); }



const HANDS = list();
function unmade(c) { for (const t of $intersectingAt($s19, [c.space, c.x, c.y, c.z, c.size], "size", "land/changes")) break; }
on("given", (mesh, of, lod, all) => {
  if (mesh !== LAND.mesh) return;
  const h = of.size / cellsOf(of.size, lod);
  gathersIn(HANDS, of, h);
  
  if (all !== undefined) { if (h > 2) unmade(of); all(2 / LEAST); }
  return HANDS.n === 0 ? undefined : rowed(HANDS);
});
export function landCube(m, lod, chunk) {
  const unsaid = lacked.n, asks = lacked.asks, O = DRAWN.ODD;
  cubed_(m, lod, chunk); m.asked?.(lacked.asks - asks);
  if (lacked.n !== unsaid) unground(true, lacked.x, lacked.z, lacked.y, `${lacked.column}`);
  
  if (O[3] !== 0) { if (first(`${O[0]} ${O[1]} ${O[2]}`)) many(O); O[3] = 0; }
}
function cubed_(m, lod, chunk) {
  const ring = ringOf(chunk.size); if (FULL) { const w = PAD.byteLength; idles(); PAD = new ArrayBuffer(w); PT = 8; FULL = false; }
  
  const MADE = DRAWN.MADE, G = chunk.given, changes = (MADE.n = G === undefined ? 0 : G.length / ROW); let ka = changes, kb = 0;
  MADE.order = longer(MADE.order, changes); if (changes) MADE.ch = G;
  for (let k = 0; k < changes; k++) MADE.order[k] = ROW * k;
  for (let r = 0; r < ROW * changes; r++) { const v = G[r], w = Math.floor(v); ka = Math.imul(ka ^ w, 0x9e3779b1); ka ^= ka >>> 15; kb = Math.imul(kb ^ w ^ ((v - w) * 4294967296), 0x85ebca6b); kb ^= kb >>> 13; }
  if (m.same(MADE_OF, (ka >>> 0) * 2097152 + (kb >>> 11))) return;
  columns(m, chunk.space, Math.max(CELL, chunk.size / (CUBIC || changes || !(GROUND.lodBias > 1) ? CELLS : FIRST)));
  try {
    if (lod === 0) { const v = carved(null, 1, chunk, 0, LEAST, 0) || F0, all = merged(v, LEAST); m.vertex.places(all, 0, all.length); return; }
    const due = lod > 4 && changes === 0 && m.due, own = due > 1 && GROUND.props === undefined, is = formed_(m, own ? 4 : lod, chunk, ring, changes); if (GROUND.props !== undefined) return;
    const none = is === 0 && (AIRY || ring === 0 || (due && (own || formed_(m, 4, chunk, ring, 0) === 0 || m.own())));
    if (own && is !== 0) m.own();
    if (!none && lod > 4 && !m.due) return;
    let w = none ? AIRY : 0, e = !changes && formed_(m, 5, chunk, ring, 0, 476); if (e && (!ring || (e = formed_(m, 4, chunk, ring, 0, e)))) w += e + (AIRY && 512);
    if (none) m.none?.(w); else m.sky?.(w);
  } finally { if (COLS.open === COLS.turn && m.told !== COLS.told) COLS.told = NaN; }
}



function formed_(m, lod, chunk, ring, changes, up) {
  const most = cellsOf(chunk.size, lod); let n = most;
  if (!CUBIC && changes === 0 && most > FIRST) { const e = carved(m, lod, chunk, ring, FIRST, chunk.size / SEEN, up); if (up || !(e > 1)) return e; if (ring > 7) n = e > 16 ? FINE : Math.min(n, LEAST * Math.ceil(Math.sqrt(e) * FIRST / LEAST)); }
  return carved(m, lod, chunk, ring, n, 0, up);
}


const MOMENT = { told: 0 }; let facing = false;
function faces(space, x, y, z, n = LEAST) {
  if (facing) return null;
  facing = true;
  try {
    const chunk = { space, x, y, z, size: n * CELL };
    gathersIn(HANDS, chunk, CELL); MOMENT.told = time.now; columns(MOMENT, space, CELL, NEAR);
    return merged(carved(null, 1, chunk, 0, n, 0, 0, HANDS) || F0, n);
  } finally { facing = false; }
}



let FLUSH = new Uint8Array(0); const MERGE_Q = new Float64Array(12);
function merged(v, n) {
  if (!CUBIC || v.length < 36) return v;
  const h = CELL / 2, SQUARE = 2 * n, PLANES = SQUARE + 1, N = (v.length / 9) | 0, eps = h * 1e-3, at = (x) => { const c = Math.round(x / h); return Math.abs(x - c * h) < eps && c >= 0 && c <= SQUARE ? c : -1; }, seen = new Map(), one = new Float64Array(N).fill(-1), bySlice = new Map();
  let flat = 0;
  for (let t = 0; t < N; t++) {
    const o = t * 9; let a = 0;
    for (; a < 3; a++) if (v[o + a] === v[o + 3 + a] && v[o + a] === v[o + 6 + a]) break;
    if (a === 3) continue;
    const p = (a + 1) % 3, q = (a + 2) % 3, p0 = Math.min(v[o + p], v[o + 3 + p], v[o + 6 + p]), p1 = Math.max(v[o + p], v[o + 3 + p], v[o + 6 + p]), q0 = Math.min(v[o + q], v[o + 3 + q], v[o + 6 + q]), q1 = Math.max(v[o + q], v[o + 3 + q], v[o + 6 + q]);
    const c = at(v[o + a]), i0 = at(p0), i1 = at(p1), j0 = at(q0), j1 = at(q1), area = (v[o + 3 + p] - v[o + p]) * (v[o + 6 + q] - v[o + q]) - (v[o + 6 + p] - v[o + p]) * (v[o + 3 + q] - v[o + q]), all = (p1 - p0) * (q1 - q0);
    if (c < 0 || i0 < 0 || i1 < 0 || j0 < 0 || j1 < 0 || !(all > 0) || Math.abs(Math.abs(area) - all) > all * 1e-2) continue;
    const w = (a * 2 + (area > 0 ? 1 : 0)) * PLANES + c, key = ((w * PLANES + i0) * PLANES + i1) * PLANES * PLANES + j0 * PLANES + j1;
    one[t] = key; const m = (seen.get(key) ?? 0) + 1; seen.set(key, m);
    if (m === 2) { flat++; let s = bySlice.get(w); if (!s) { s = []; bySlice.set(w, s); } s.push(i0, i1, j0, j1, key); }
    else if (m === 3) flat--;
  }
  if (flat === 0) return v;
  
  const out = [];
  for (let t = 0; t < N; t++) if (one[t] < 0 || seen.get(one[t]) !== 2) for (let k = 0; k < 9; k++) out.push(v[t * 9 + k]);
  if (FLUSH.length < SQUARE * SQUARE) FLUSH = new Uint8Array(SQUARE * SQUARE);
  const quad3 = MERGE_Q;
  for (const [w, rects] of bySlice) {
    let minI = SQUARE, maxI = 0, minJ = SQUARE, maxJ = 0;
    for (let r = 0; r < rects.length; r += 5) {
      if (seen.get(rects[r + 4]) !== 2) continue;
      const i0 = rects[r], i1 = rects[r + 1], j0 = rects[r + 2], j1 = rects[r + 3];
      if (i0 < minI) minI = i0; if (i1 > maxI) maxI = i1; if (j0 < minJ) minJ = j0; if (j1 > maxJ) maxJ = j1;
      for (let i = i0; i < i1; i++) FLUSH.fill(1, i * SQUARE + j0, i * SQUARE + j1);
    }
    if (minI >= maxI) continue;
    const a = Math.floor(w / PLANES) >> 1, up = Math.floor(w / PLANES) & 1, c = w % PLANES, p = (a + 1) % 3, q = (a + 2) % 3, ca = c * h;
    for (let i = minI; i < maxI; i++) for (let j = minJ; j < maxJ; j++) {
      if (FLUSH[i * SQUARE + j] === 0) continue;
      let wide = 1, long = 1;
      while (j + long < maxJ && FLUSH[i * SQUARE + j + long] !== 0) long++;
      for (let flush = true; flush && i + wide < maxI; wide += flush ? 1 : 0) for (let e = 0; e < long && flush; e++) flush = FLUSH[(i + wide) * SQUARE + j + e] !== 0;
      for (let f = 0; f < wide; f++) FLUSH.fill(0, (i + f) * SQUARE + j, (i + f) * SQUARE + j + long);
      const pi0 = i * h, pi1 = (i + wide) * h, qj0 = j * h, qj1 = (j + long) * h;
      quad3[a] = quad3[3 + a] = quad3[6 + a] = quad3[9 + a] = ca;
      quad3[p] = pi0; quad3[q] = qj0; quad3[3 + p] = pi1; quad3[3 + q] = qj0; quad3[6 + p] = pi1; quad3[6 + q] = qj1; quad3[9 + p] = pi0; quad3[9 + q] = qj1;
      if (up) out.push(quad3[0], quad3[1], quad3[2], quad3[3], quad3[4], quad3[5], quad3[6], quad3[7], quad3[8], quad3[0], quad3[1], quad3[2], quad3[6], quad3[7], quad3[8], quad3[9], quad3[10], quad3[11]);
      else out.push(quad3[0], quad3[1], quad3[2], quad3[6], quad3[7], quad3[8], quad3[3], quad3[4], quad3[5], quad3[0], quad3[1], quad3[2], quad3[9], quad3[10], quad3[11], quad3[6], quad3[7], quad3[8]);
    }
  }
  return Float32Array.from(out);
}


const WIDE = 257, NEAR = 32, PER = LEAST / sideOf(), COLS = { told: NaN, sp: 0, of: null, per: 1, unit: 1, wide: 0, n: 0, turn: 0, open: 0, at: I0, low: -1, rows: 0, highs: new Float64Array(1024) };
let IS = D0; const AS = [], COL = new Float64Array(P2), COLA = [];
const rested = () => { gives(IS); IS = D0; COLS.at = I0; COLS.wide = 0; };
function columns(m, sp, unit, wide = WIDE) {
  const C = COLS, told = m.told, of = CUBIC ? GROUND.top : GROUND.column; C.per = 1 / (C.unit = unit); if (of === undefined) wide = 1; if (~C.low) C.rows = C.low;
  const all = wide * wide + 1; m.rests?.(rested); if (C.wide !== wide) { rested(); C.wide = wide; IS = new Float64Array(new ArrayBuffer(26 * all), 0, 3 * Math.min(all, 65536)); C.at = new Uint16Array(IS.buffer, 24 * all); ZS.fill(0); C.rows = 0; }
  const said = told - told === 0; if ((said && told !== C.told) || sp !== C.sp || of !== C.of) C.turn = ++C.n, C.rows = 0; C.open = said ? C.turn : ++C.n; C.low = said ? -1 : C.rows; if (said) C.told = told; C.sp = sp; C.of = of;
}
const nth = (v) => { const n = (Math.floor(v * PER + 0.5) | 0) % COLS.wide | 0; return n < 0 ? n + COLS.wide : n; }, ZS = new Uint8Array(WIDE), zth = (z) => { const n = nth(z), r = n * COLS.wide; if (ZS[n] === 0) { ZS[n] = 1; COLS.at.fill(0, r, r + COLS.wide); } return r; }, kept = (r, x, z) => r >= COLS.low && r < COLS.rows && IS[r + 1] === x && IS[r + 2] === z;
function rowAt(x, z) { const row = zth(z) + nth(x), r = 3 * COLS.at[row]; return kept(r, x, z) ? r : asked(row, x, z); }
function asked(row, x, z) { const C = COLS, off = Math.round(x * C.per) * C.unit !== x || Math.round(z * C.per) * C.unit !== z, a = column(x, z, C.sp), v = typeof a === "number" ? a : NaN; let r = off ? -2 : 3 * C.at[row]; if (!(r >= C.low && r < C.rows && nth(IS[r + 2]) * C.wide + nth(IS[r + 1]) === row)) { if (C.rows === IS.length) C.rows = C.low = 0; r = C.rows; if (!off) C.rows = 3 + 3 * (C.at[row] = r / 3); } IS[r] = v; IS[r + 1] = x; IS[r + 2] = z; if (v !== v) AS[r] = a; return r; }
const hers = (c) => (COL[c] === COL[c] ? COL[c] : COLA[c]);

function walked_(S, D, TOP, LO, HI, P, gx, gy, gz, h, sp, k0, k1) {
  let both = 0, base = 2; const per = 1 / h, two = h === 2 ** Math.round(Math.log2(h)), cw = COLS.wide, step = h * PER, fastX = (step | 0) === step && step > 0 && step < cw, nx0 = fastX ? nth(gx * h) : 0;
  for (let k = k0, c = k0 * P; k < k1; k++) for (let i = 0, z = (gz + k) * h, rz = zth(z), nx = nx0; i < P; i++, c++) {
    const x = (gx + i) * h, o = c * P, q = rz + (fastX ? nx : nth(x)), d = 3 * COLS.at[q], r = kept(d, x, z) ? d : asked(q, x, z), is = IS[r], col = is === is ? is : AS[r]; COL[c] = is; if (is !== is) COLA[c] = col;
    if (fastX && (nx += step) >= cw) nx -= cw;
    let j = P - 1, was = 0, ws = 0, from = P, lo = P, hi = -1;
    for (;;) {
      const v = land(x, (gy + j) * h, z, col, h, sp); D[o + j] = v; const s = Math.fround(v) > 0 ? 1 : 0; both |= 1 << s;
      if (from < P) {
        
        if (s !== ws && Math.abs(v - was) > (from - j) * h * 1.001) { for (let q = j + 1; q < from; q++) { D[o + q] = land(x, (gy + q) * h, z, col, h, sp); S[o + q] = D[o + q] > 0; both |= 1 << S[o + q]; } lo = j; if (hi < from - 1) hi = from - 1; }
        else if (s !== ws) { lo = j; if (hi < j) hi = j; }
      } else {
        if (Math.abs(v) > j * h) { TOP[c] = s; break; }
        TOP[c] = 2;
        if (base === 2) { D.fill(NaN, o, k1 * P * P); D[o + j] = v; }
      }
      const a = v < 0 ? -v : v, u = two ? a * per : a / h; let skip = j; if (!(u > j || s & FEW > !ws)) { skip = u | 0; if (skip === u && skip > 0) skip--; }
      if (s !== base) for (let q = 0; q <= skip; q++) S[o + j - q] = s;
      was = v; ws = s; from = j; j -= skip + 1; if (j < 0) break;
    }
    LO[c] = lo; HI[c] = hi;
    if (base === 2 && TOP[c] === 2) S.fill((base = 2 * hi < P ? S[o + P - 1] : 1 - S[o + P - 1]), o + P, k1 * P * P);
  }
  return both;
}

function walkedCubes(S, D, TOP, LO, HI, P, gx, gy, gz, h, sp) {
  let both = 0; const st = Math.round(h * PER), b = h / st, half = b / 2;
  for (let k = 0, c = 0; k < P; k++) for (let i = 0; i < P; i++, c++) {
    const o = c * P, top = IS[rowAt((gx + i) * h, (gz + k) * h)], over = (gy + P - 1) * st + 0.5 - top; COL[c] = top; let j = P - 1, lo = P, hi = -1;
    if (over > j * st) { D[o + j] = -over * b; both |= 1; TOP[c] = 0; LO[c] = P; HI[c] = -1; continue; }
    TOP[c] = 2;
    if (over >= 0.5) { D[o + j] = -over * b; S[o + j] = 0; j--; for (let n = Math.floor((over - 0.5) / st); n > 0; n--, j--) { D[o + j] = NaN; S[o + j] = 0; } both |= 1; }
    if (st === 1) solids(S, o, gx + i, gy, gz + k, j, top, sp); else for (let q = 0; q <= j; q++) solids(S, o + q, (gx + i) * st, (gy + q) * st, (gz + k) * st, 0, top, sp);
    for (let q = 0; q <= j; q++) { const s = S[o + q]; D[o + q] = s === 1 ? half : -half; both |= 1 << s; if (q < P - 1 && s !== S[o + q + 1]) { if (lo === P) lo = q; hi = q; } }
    LO[c] = lo; HI[c] = hi;
  }
  return both;
}


let AIRY = 0, FEW = 0;
const carved = (() => {
  let m, lod, chunk, n, most, bare, sp, size, h, P, PP, C, CC, far, D = F0, S = B0, AT = I0, AT1 = D0, LIST = I0, CH, ORDER, changes, M = B0, OWN = I0, verts, tris, V = F0, I = I0, wornTop, kind, fid, fx, fy, fz, fq, gx, gy, gz, cubes, both, set, half, cells, exact, dug, mid, half0, half1, UNIT, MEET, TF = I0, cubed, ia, ib, ic, face, band, SH, KEY, WAY, OUT, J, low, ra, softs, F, HUNG = D0, HN = 0, ROW, RW, RK, caves, PR, quads, due, seen, once, sure, odd;
  const wornN = [], STANDS = [], TOE = new Float64Array(6), TOP = new Uint8Array(P2), LO = new Int16Array(P2), HI = new Int16Array(P2), E = new Float64Array(8), EO = new Int32Array(8), QQ = new Float64Array(4), BOX = new Float64Array(6), WN = new Float64Array(5), SPOT = new Float64Array(9), SPOTS = new Float64Array(24), RAN = new Float64Array(FINE + 3), K = DRAWN, CROSS = new Uint8Array(1536), CROSSED = new Uint16Array(257), SUMS = new Float64Array(15);
  
  for (let m = 0, n = 0; m < 256; CROSSED[++m] = n) for (let A = 0; A < 3; A++) for (let p = 0; p < 8; p++) if ((((m >> p) ^ (m >> (p + (1 << A)))) & 1) > ((p >> A) & 1)) CROSS[n++] = p | (A << 3);
  
  idles = () => { emptied(); for (const k in GROWN) gives(DRAWN[k]); for (const a of [D, S, AT, AT1, M, OWN, LIST, V, I, TF]) gives(a); Object.assign(DRAWN, GROWN); D = V = F0; S = M = B0; AT = OWN = LIST = I = TF = I0; AT1 = D0; AIR.of = SH = KEY = OUT = J = m = chunk = due = null; };
  const writes = (to) => { for (let c = set * P, o = c * P; c < to * P; c++, o += P) if (TOP[c] < 2) { S.fill(TOP[c], o, o + P); D.fill(NaN, o, o + P - 1); } set = to; };
  
  const softens = (v, x, y, z, upto) => { for (let c = 0; c < upto && c < softs; c++) { const r = ORDER[c], kind = CH[r + 8]; if (kind === SWELL || kind === LEVEL) { const q = share(CH, r, kind, x, y, z); if (q < 1) v = soft(CH, r, kind, q, v, y); } } return v; };
  
  
  const asks = (o, i, j, k, upto) => { const x = (gx + i) * h, y = (gy + j) * h, z = (gz + k) * h; const was = once ? AT1[o] : NaN; let v = was === was ? was : land(x, y, z, hers(k * P + i), h, sp); if (far && lod < 5 && v > 0 !== (S[o] === 1)) v = S[o] === 1 ? h / 2 : -h / 64; if (upto !== 0) v = softens(v, x, y, z, upto); QQ[1] = D[o] = v; };
  
  const sides = (o, c, j) => { const side = D[o] > 0 ? 1 : 0; both |= 1 << side; if (side === S[o]) return false; S[o] = side; if (LO[c] >= j) LO[c] = j > 0 ? j - 1 : 0; if (HI[c] < j) HI[c] = j < P - 1 ? j : P - 2; return true; };
  const worn = (c) => { const name = CUBIC ? cube(WN[0], WN[1], WN[2], c === undefined ? column(WN[0], WN[2], sp) : COL[c], WN[3], sp) : GROUND.made(WN[0], WN[1], WN[2], WN[3], WN[4], h, sp); return name == null ? BARE : named(IDS, name); };
  
  const ownAt = (x, y, z) => land(x, y, z, column(+x, +z, sp), h, sp);
  const unit = (A, o) => { const x = A[o], y = A[o + 1], z = A[o + 2], l = Math.sqrt(x * x + y * y + z * z) || 1; A[o] = x / l; A[o + 1] = y / l; A[o + 2] = z / l; };
  const reach = (r, e, p) => { let t = e; for (let a = 0; a < 3; a++) { const g = (a > 1 ? gz : a ? gy : gx) - e, s = CH[r + a + 3]; BOX[a] = Math.max(0, Math.floor((CH[r + a] - s) / h - g) - 1); BOX[a + 3] = Math.min(p - 1, Math.ceil((CH[r + a] + s) / h - g) + 1); t = Math.min(t, BOX[a], p - 1 - BOX[a + 3]); } return t; }, four = (a) => S[a] + S[a + P] + S[a + PP] + S[a + PP + P], lows = (c) => Math.min(LO[c], LO[c + 1], LO[c + P], LO[c + P + 1]), highs = (c) => Math.max(HI[c], HI[c + 1], HI[c + P], HI[c + P + 1]);
  
  const skied = (deep, k0, k1) => {
  const A = AIR, H = size / WALK, { W } = A, over = Math.ceil(SIGHT / H) * H, n = P - 1 + Math.ceil(over / h), cw = COLS.wide, step = h * PER, fastX = (step | 0) === step && step > 0 && step < cw, nx0 = fastX ? nth(gx * h) : 0, halfH = deep && !LESS && h * 2 === H; let both = 0;
  for (let k = k0, c = k0 * P; k < k1; k++) {
    const z = (gz + k) * h, rz = zth(z), k2a = Math.floor(z / H) - A.d, k2b = (Math.ceil(z / H) | 0) - A.d;
    for (let i = 0, nx = nx0; i < P; i++, c++) {
    const x = (gx + i) * h, o = c * P, i0 = Math.floor(x / H) - A.a, i1 = (Math.ceil(x / H) | 0) - A.a, own = deep && !LESS && h === H ? k2a * W + i0 : -1, qx = rz + (fastX ? nx : nth(x)), dc = 3 * COLS.at[qx], r = kept(dc, x, z) ? dc : asked(qx, x, z), is = IS[r], col = is === is ? is : AS[r]; COL[c] = is; if (is !== is) COLA[c] = col;
    if (fastX && (nx += step) >= cw) nx -= cw;
    let b; ROWN = 0;
    if (own >= 0) { b = K.BASE[own] + A.b - gy; const u = K.UNDER[own]; if (u === u && b > 0 && b <= P) { ROWS[0] = b - 1; ROWS[1] = u; ROWN = 2; } }
    else if (halfH && i0 === i1 && k2a === k2b && (K.BASE[k2a * W + i0] >= A.rows || 2 * (A.b + K.BASE[k2a * W + i0] - 1) - gy >= P - 1)) {
      b = P; const ow = k2a * W + i0, u = K.UNDER[ow];
      if (2 * (A.b + K.BASE[ow] - 1) - gy === P - 1 && u === u) { ROWS[0] = P - 1; ROWS[1] = u; ROWN = 2; }
    } else b = lowest(r, gy, deep && (LESS || Math.max(K.BASE[k2a * W + i0], K.BASE[k2a * W + i1], K.BASE[k2b * W + i0], K.BASE[k2b * W + i1]) < A.rows) ? 0 : size + 2 * over, h, n, sp);
    b = b < 0 ? 0 : b > P ? P : b;
    S.fill(1, o, o + b); LO[c] = P; HI[c] = -1;
    for (let q = 0; q < ROWN; q += 2) { const j = ROWS[q]; if (j < P) D[o + j] = ROWS[q + 1] > 0 === (j < b) ? ROWS[q + 1] : j < b ? h / 2 : -h / 64; }
    if (b === 0 || (deep && !caves)) { both |= b === 0 ? 1 : b === P ? 2 : 3; if (b > 0 && b < P) LO[c] = HI[c] = b - 1; continue; }
    
    const rim = i < 2 || k < 2 || i > P - 3 || k > P - 3; low = b; ra = -1; RAN.fill(NaN, 0, P);
    
    if (!deep) { const hi = b < P ? b - 2 : b - 1; if (rim) airs(o, 0, hi, b, x, z, col); else { airs(o, 0, 1, b, x, z, col); airs(o, P - 2, hi, b, x, z, col); } }
    else for (let k2 = k2a; k2 <= k2b; k2++) for (let i2 = i0; i2 <= i1; i2++) {
      const c2 = k2 * W + i2, t = Math.floor(((A.b + K.BASE[c2]) * H) / h) - gy; if (t < b) airs(o, t, b - 1, b, x, z, col);
      for (let q = K.FIRST[c2]; q >= 0; q = K.RUNS[q + 3]) { const lo = Math.floor(((A.b + K.RUNS[q + 1] - 1) * H) / h) - gy + 1, hi = Math.ceil(((A.b + K.RUNS[q + 2] + 1) * H) / h) - gy - 1; if (rim || (K.RUNS[q + 4] & 2) !== 0) airs(o, lo, hi, b, x, z, col); else { airs(o, lo, Math.min(hi, 1), b, x, z, col); airs(o, Math.max(lo, P - 2), hi, b, x, z, col); } }
    }
    
    let was = S[o]; both |= 1 << was; for (let j = low; j < b; j++) if (D[o + j] > 0 !== (S[o + j] === 1)) D[o + j] = NaN;
    for (let j = low || 1; j <= b && j < P; j++) if (S[o + j] !== was) { was = S[o + j]; both |= 1 << was; if (LO[c] === P) LO[c] = j - 1; HI[c] = j - 1; }
    }
  }
  return both;
  };
  
  const airs = (o, lo, hi, b, x, z, col) => {
  if (lo < 0) lo = 0; if (hi >= b) hi = b - 1; const r = lo * 128 + hi; if (lo > hi || r === ra) return; ra = r;
  for (let j = lo; j <= hi; ) { if (j < low) low = j; let v = RAN[j]; if (v !== v) RAN[j] = D[o + j] = v = land(x, (gy + j) * h, z, col, h, sp); const s = v > 0; for (let run = Math.max(1, Math.abs(v) / h); run > 0 && j <= hi; run--, j++) S[o + j] = s; }
  };
  
  const outBy = (k, ends) => {
  row: for (let i = 0; i < P - 1; i++) {
    const c = k * P + i, o = c * P, lo = four(o) & 3 ? 0 : lows(c), hi = four(o + P - 1) & 3 ? n + 1 : highs(c);
    for (let j = lo; j <= hi; j++) {
      let t = 0, a = 0, odd = false, v; for (let q = 0; q < 8; q++) { const cq = c + (q & 1) + ((q >> 1) & 1) * P, oq = cq * P + j + (q >> 2); a += S[oq]; v = D[oq]; if (v !== v && !(once && (v = AT1[oq]) === v)) { v = land((gx + i + (q & 1)) * h, (gy + j + (q >> 2)) * h, (gz + k + ((q >> 1) & 1)) * h, hers(cq), h, sp); if (once) AT1[oq] = v; } t += v; if (far & (v > 0 !== (S[oq] === 1))) odd = true; }
      if (a === 0 || a === 8 || odd) continue;
      const x = (gx + i + 0.5) * h, z = (gz + k + 0.5) * h, mid = ownAt(x, (gy + j + 0.5) * h, z), d = Math.abs(mid - t / 8);
      if (ends > most && (i & 1) === 1 && (k & 3) === 1) { QQ[2] += d; QQ[3] += Math.abs(ownAt(x + h / 4, (gy + j + 0.75) * h, z + h / 4) - (v + mid) / 2); }
      if (d > QQ[0] && (QQ[0] = d) > ends) break row;
    }
  }
  };
  const sharesAt = (W, open) => shares(chunk.x + V[W], chunk.y + V[W + 1], chunk.z + V[W + 2], V[W + 4], V[W + QUARTERS] / 4, sp, open);
  
  const holds = (L, A, K3, KS, kinds) => {
  let one = K3 === KS;
  
  
  
  
  for (let v = 0; v < verts; v++) {
    const W = VW * v, r = V[W + RIM]; L[v] = cubed && r !== 0 && V[W + CUBE] === 1 ? r | 128 : r;
    if (kinds) {
      const s = sharesAt(W, 1); let over = 1, ax = 0, ay = 0, az = 0;
      for (let k = kinds - 1; k >= 0; k--) { const w = (s[k] >= 1 ? 1 : s[k] > 0 ? s[k] : 0) * over; over -= w; ax += w * (k & 1); ay += w * ((k >> 1) & 1); az += w * (k >> 2); }
      A[K3 * v] = ax; A[K3 * v + 1] = ay; A[K3 * v + 2] = az; one &&= ax === A[0] && ay === A[1] && az === A[2];
    }
    if (K3 !== KS) { const x = V[W + 3], y = V[W + 4], z = V[W + 5], l = LEAN * (SIDE / SEEN) / (Math.sqrt(x * x + y * y + z * z) || 1), o = K3 * v + KS; A[o] = x * l; A[o + 1] = y * l; A[o + 2] = z * l; if (K3 > KS + 3) A[o + 3] = 2 * V[W + HOLLOW]; if (K3 > KS + 4) A[o + 4] = V[W + QUARTERS] / 4; }
  }
  
  if (cubed) {
    const FA = grown("FA", 6 * verts); FA.fill(-1, 0, 6 * verts);
    for (let t = 0; t < tris; t++) { const f = TF[(t / 3) | 0], v = I[t], o = 6 * v + (f & 7); if (f < 0) { if (V[VW * v + CUBE] === 1) L[v] |= 128; } else if (FA[o] === -1) FA[o] = f; else if (FA[o] !== f) L[v] |= 128; }
  }
  if (WEARS || changes) for (let t = 0; t < tris; t += 3) if (TF[t / 3] < 0) { const a = I[t], b = I[t + 1], c = I[t + 2], s = V[VW * a + SURF]; if (V[VW * b + SURF] !== s || V[VW * c + SURF] !== s) { L[a] |= 128; L[b] |= 128; L[c] |= 128; } }
  for (let q = 0; q < STANDS.length; q += 9) for (let k = 0; k < 4; k++) L[STANDS[q + k]] |= 128;
  return one && A[0] % 1 + A[1] % 1 + A[2] % 1 === 0 && A[0] + A[1] + A[2] < 3 ? 0 : K3;
  };
  
  const liesAt = (USED) => {
  const N = NAMED, SR = grown("SR", N * verts), RUN = grown("A", N * verts);
  for (let v = 0; v < verts; v++) {
    if (USED[v] === 0) continue;
    const W = VW * v, s = sharesAt(W, 1 - 2 * Math.max(V[W + HOLLOW] - 0.5, 0));
    for (let k = 0; k < N; k++) SR[N * v + k] = Math.max(-4, Math.min(4, s[k]));
  }
  
  
  
  RUN.fill(1, 0, N * verts);
  for (let t = 0; t < tris; t++) {
    const a = I[t], b = I[t % 3 === 2 ? t - 2 : t + 1], A = VW * a, B = VW * b, x = V[A] - V[B], y = V[A + 1] - V[B + 1], z = V[A + 2] - V[B + 2], d = x * x + y * y + z * z; if (d > 65 * F * F) continue;
    const ra = V[A + RIM], rb = V[B + RIM], both = (ra & rb) !== 0, per = F / (Math.sqrt(d) || 1);
    for (let k = 0, p = N * a, q = N * b; k < N; k++, p++, q++) { const e = SR[p] - SR[q]; if (e === 0) continue; const run = Math.abs(e) * per; if ((both || ra === 0) && run > RUN[p]) RUN[p] = run; if ((both || rb === 0) && run > RUN[q]) RUN[q] = run; }
  }
  for (let v = 0; v < verts; v++) {
    if (USED[v] === 0) continue;
    const o = 4 * v; SH[o] = SH[o + 1] = SH[o + 2] = SH[o + 3] = 0;
    for (let k = 0, p = N * v; k < N; k++, p++) { const w = 0.5 + (SR[p] - 0.5) / RUN[p]; SH[o + ((k / 3) | 0)] |= (w >= 0 ? 15 + Math.round(8 * Math.sqrt(w)) : Math.max(0, 15 - Math.round(8 * Math.sqrt(-w)))) << (5 * (k % 3)); }
  }
  };
  
  const WAYS = Float64Array.from([-1, 0, 1].flatMap((x) => [-1, 0, 1].flatMap((y) => [-1, 0, 1].flatMap((z) => { const s = (x !== 0) + (y !== 0) + (z !== 0); return s === 1 || s === 3 ? [x, y, z].map((v) => v / root(x, y, z)) : []; }))));
  
  
  const REACH = new Float64Array(42), HAS = new Float64Array(8);
  const shuts = (USED) => {
  const M6 = Math.ceil(12 * F / h) + 1, XP = P + 2 * M6, xs = XP * XP * XP, e = Math.ceil(8.5 * F / h - 1.5), top = (gy + P) * h; let R = 0;
  if (sure > 1 && lain(1, 1, gy, gx - e, gz - e, P + 2 * e) === 2) return;
  const X = grown("X", xs); X.fill(odd === odd ? 0 : 3, 0, xs);
  for (let c = 0; c < changes; c++) {
    const r = ORDER[c], air = CH[r + 7] === 0;
    if (reach(r, M6, XP) < M6) for (let k = BOX[2]; k <= BOX[5]; k++) for (let i = BOX[0]; i <= BOX[3]; i++) for (let j = BOX[1], own = (i - M6) >>> 0 < P && (k - M6) >>> 0 < P; j <= BOX[4]; j++) if (own && (j - M6) >>> 0 < P) j = M6 + P - 1; else if (softs || inside(CH, r, (gx - M6 + i) * h, (gy - M6 + j) * h, (gz - M6 + k) * h, OFF) >= (air ? 0 : 5e-324)) X[(k * XP + i) * XP + j] = softs ? 3 : 2 - air;
  }
  for (let r = 1.5 * F, has = 1; r < 13 * F; r *= 2, has *= 0.7) { if (r < h) continue; if (R === 0) for (let q = 0; q < 42; q++) REACH[q] = (WAYS[q] * r) / h; HAS[R] = -has; HAS[R + 4] = r / h; R++; }
  for (let v = 0; v < verts; v++) {
    if (USED[v] === 0) continue;
    const W = VW * v, nx = V[W + 3], ny = V[W + 4], nz = V[W + 5], ax = V[W] / h + 1, ay = V[W + 1] / h + 1, az = V[W + 2] / h + 1, under = 0.749999 - (Math.abs(nx) + Math.abs(ny) + Math.abs(nz)) / 2; let shut = 0, all = 0;
    for (let w = 0; w < 42; w += 3) {
      const lean = nx * WAYS[w] + ny * WAYS[w + 1] + nz * WAYS[w + 2] + 0.3; if (lean < 0.25) continue;
      all += lean;
      for (let r = lean > 0.3 || under <= 0 ? 0 : R, rx = REACH[w], ry = REACH[w + 1], rz = REACH[w + 2]; r < R; r++, rx += rx, ry += ry, rz += rz) {
        if (HAS[r + 4] * (lean - 0.3) < under) continue;
        const i = Math.floor(ax + rx + 0.5) | 0, j = Math.floor(ay + ry + 0.5) | 0, k = Math.floor(az + rz + 0.5) | 0;
        let is = 2, o = 0;
        if ((i | j | k) >= 0 && i < P && k < P && (j < P || (sure && COL[k * P + i] <= top))) { if (j >= P || S[(k * P + i) * P + j] === 0) continue; }
        else if ((is = X[(o = ((k + M6) * XP + i + M6) * XP + j + M6)]) === 1) continue;
        if (!((i - ax) * nx + (j - ay) * ny + (k - az) * nz > 0.75)) continue;
        if (is !== 2) {
          const x = (gx + i) * h, y = (gy + j) * h, z = (gz + k) * h, own = (i | k) >= 0 && i < P && k < P, r = own ? k * P + i : rowAt(x, z), v = own ? COL[r] : IS[r], d = land(x, y, z, v === v ? v : own ? COLA[r] : AS[r], h, sp); X[o] = is = Math.fround(is ? over(K.MADE, d, x, y, z) : d) > 0 ? 2 : 1;
          if (changes === 0) { const n = Math.ceil(Math.abs(d) / h) - 1; for (let q = o + 1, to = o + (Math.min(n, XP - 1 - j - M6) | 0); q <= to; q++) X[q] = is; for (let q = o - 1, to = o - (Math.min(n, j + M6) | 0); q >= to; q--) X[q] = is; }
        }
        if (is === 2) { shut -= lean * HAS[r]; break; }
      }
    }
    V[W + HOLLOW] = Math.max(V[W + HOLLOW], 0.5 + shut / (2 * all) || 0);
  }
  };
  const changes_ = () => {
  softs = odd = 0;
  for (let c = 0; c < changes; c++) {
    const r = ORDER[c], kind = CH[r + 8], air = CH[r + 7] === 0, box = kind === 0, ra = CH[r + 3], rb = CH[r + 4], rc = CH[r + 5], least = Math.min(ra, rb, rc);
    odd += reach(r, 0, P) / (least > 0);
    if (kind > 1 || odd !== odd) softs = c + 1;
    for (let k = BOX[2]; k <= BOX[5]; k++) for (let i = BOX[0], i1 = BOX[3]; i <= i1; i++) for (let j = BOX[1], j1 = BOX[4], x = (gx + i) * h, z = (gz + k) * h, dx = Math.abs(x - CH[r]), dz = Math.abs(z - CH[r + 2]), thin = box && (ra < half ? x - CH[r] >= -half && x - CH[r] < half : dx < ra) && (rc < half ? z - CH[r + 2] >= -half && z - CH[r + 2] < half : dz < rc); j <= j1; j++) {
      const o = (k * P + i) * P + j, y = (gy + j) * h, dy = Math.abs(y - CH[r + 1]), was = D[o], q = box ? 0 : kind !== LEVEL ? (dx * dx) / (ra * ra) + (dy * dy) / (rb * rb) + (dz * dz) / (rc * rc) : dy > rb ? 2 : (dx * dx) / (ra * ra) + (dz * dz) / (rc * rc);
      
      if (OWN[o] < -1) OWN[o] = -1;
      if (kind > 1) {
        if (q >= 1) continue;
        if (kind === PAINT) { M[o] = CH[r + 7]; continue; }
        let v = kind === LEVEL && q <= CORE ? 0 : D[o];
        if (v !== v) {
          const up = S[o] === 1, by = rb * slack(q), to = CH[r + 1] - y;
          if (kind === SWELL ? (up ? CH[r + 7] >= 0 : CH[r + 7] <= 0) : up ? to + by > 0 : to - by <= 0) continue;
          if (kind === SWELL) { asks(o, i, j, k, c); v = QQ[1]; } else v = up ? Infinity : -Infinity;
        }
        D[o] = soft(CH, r, kind, q, v, y); OWN[o] = -1; sides(o, k * P + i, j); continue;
      }
      let v = was; if (v !== v) { asks(o, i, j, k, c); v = QQ[1]; }
      
      let s = 0;
      if (box) s = Math.min(ra - dx, rb - dy, rc - dz);
      else if (q < 1 || (air ? v > 0 : v <= 0)) s = (1 - Math.sqrt(q)) * least;
      if (air) {
        
        if (-s < v) { D[o] = -s; if (M[o] === 0 && (s > 0 || !box)) M[o] = v > 0 ? DUG : AIRED; if (s > 0) OWN[o] = box && v > 0 ? c : -1; }
        else if (s <= 0 && OWN[o] >= 0) {
          
          const b = ORDER[OWN[o]];
          if (CH[b + 7] !== 0 && inside(CH, b, x, y, z) <= 0 && inside(CH, r, CH[b], CH[b + 1], CH[b + 2]) > 0) { D[o] = land(x, y, z, hers(k * P + i), h, sp); M[o] = 0; OWN[o] = -1; }
        }
      
      } else if (thin && v <= 0 && s <= 0 && (rb < half ? y - CH[r + 1] >= -half && y - CH[r + 1] < half && !(y > CH[r + 1] && j > 0 && v * h + ((D[o - 1] === D[o - 1] ? D[o - 1] : (asks(o - 1, i, j - 1, k, c), QQ[1])) - v) * dy > 0) : dy < rb)) { D[o] = 0.05 * h; M[o] = CH[r + 7]; OWN[o] = c; }
      
      else if (s > v || s > 0) { if (s > v) D[o] = s; M[o] = CH[r + 7]; if (s > 0) OWN[o] = box ? c : -1; }
      if (D[o] !== was) sides(o, k * P + i, j);
    }
  }
  };
  
  
  const finds = () => {
  const p1 = P, pp = PP, ppp = PP + P;
  for (let again = true; again; ) {
    again = quads = false; cells = 0;
    for (let ck = 0, c = 0; ck < C; ck++, c++) for (let ci = 0; ci < C; ci++, c++) {
      const o = c * p1, top = o + p1 - 1, r0 = (S[o] + S[o + p1] + S[o + pp] + S[o + ppp]) & 3 ? 0 : lows(c), r1 = (S[top] + S[top + p1] + S[top + pp] + S[top + ppp]) & 3 ? n + 1 : highs(c);
      if (r0 > r1) continue;
      for (let cj = r0, a = o + r0, last = S[a] + S[a + p1] + S[a + pp] + S[a + ppp]; cj <= r1; cj++, a++) {
        const b = a + 1, next = S[b] + S[b + p1] + S[b + pp] + S[b + ppp], t = last + next; last = next;
        if (t === 0 || t === 8) continue;
        if (cells === LIST.length) LIST = longer(LIST, cells + 4096);
        LIST[cells++] = (ck << 14) | (ci << 7) | cj; if (ck * ci * cj !== 0) quads = true;
        
        for (let j = 0, q = a; j < 2; j++, q++) { const d0 = D[q], d1 = D[q + p1], d2 = D[q + pp], d3 = D[q + ppp]; if (d0 !== d0 || d1 !== d1 || d2 !== d2 || d3 !== d3) for (let e = 0; e < 4; e++) { const i = ci + (e & 1), k = ck + (e >> 1), qo = q + (e & 1) * p1 + (e >> 1) * pp; if (D[qo] === D[qo]) continue; asks(qo, i, cj + j, k, changes); if (sides(qo, k * p1 + i, cj + j)) { again = true; last = -1; } } }
        if (last < 0) last = S[b] + S[b + p1] + S[b + pp] + S[b + ppp];
      }
    }
  }
  };
  
  
  
  
  
  const halves = (oa, A, up) => {
    const j = oa % P, c = (oa - j) / P, i = c % P, k = (c - i) / P;
    for (let e = -1; e < 2; e += 2) { const t = 0.5 + e / 64, x = (gx + i + (A === 0 ? t : 0)) * h, z = (gz + k + (A === 2 ? t : 0)) * h; if (land(x, (gy + j + (A === 1 ? t : 0)) * h, z, A === 1 ? hers(c) : column(x, z, sp), h, sp) > 0 !== (e < 0 ? up : !up)) return false; }
    return true;
  };
  
  const level = () => {
    const j = LO[0]; let lo = 1, hi = 0;
    for (let c = 0, o = j; c < PP; c++, o += P) { const a = D[o], b = D[o + 1], t = a / (a - b); if (LO[c] !== j || HI[c] !== j || S[o] !== S[j] || t !== t || a === -b || Math.abs(a) === half0 || Math.abs(b) === half0) return 0; if (t < lo) lo = t; if (!(t <= hi)) hi = t; }
    return j < 1 || j > n ? 1 : 2 * (hi - lo) * h <= seen ? 2 : 0;
  };
  const rear = (o) => (FEW === 1 && S[o] && D[o] !== D[o] && (FEW = -1, cells = 0), D[o]), cut = (oa, a, A) => {
    const ob = oa + (A === 0 ? P : A === 1 ? 1 : PP), va = D[oa], vb = D[ob], v = (QQ[0] = va / (va - vb)), even = (v === 0.5 || v !== v) && va === -vb; exact = 0; dug = mid = false;
    if (cubes || (!even && (va === half0 || vb === half0 || va === half1 || vb === half1) && halves(oa, A, va > 0))) { exact = 2; mid = true; QQ[0] = 0.5; }
    else if (even) { const off = Math.abs(va) / 64; if (Math.abs((a > 0 ? rear(2 * oa - ob) : NaN) - 3 * va) > off || Math.abs((a < P - 2 ? rear(2 * ob - oa) : NaN) - 3 * vb) > off) { exact = 2; mid = true; } }
    if (changes === 0) return;
    const up = va > 0, at = ((A === 0 ? gx : A === 1 ? gy : gz) + a) * h, og = OWN[up ? oa : ob], oair = OWN[up ? ob : oa]; let t = -1;
    if (og >= 0) { const b = ORDER[og], x = (CH[b + A] + (up ? CH[b + 3 + A] : -CH[b + 3 + A]) - at) / h; if (up ? x < 1 : x > 0) t = up ? Math.max(x, 0.05) : Math.min(x, 0.95); }
    if (oair >= 0) { const b = ORDER[oair]; if (CH[b + 7] === 0) { const x = (CH[b + A] + (up ? -CH[b + 3 + A] : CH[b + 3 + A]) - at) / h; if (x > 0 && x < 1 && (t < 0 || (oair > og && (up ? x < t : x > t)))) { t = x; dug = true; } } }
    if (t >= 0) { QQ[0] = t; exact = 1; mid = t === 0.5; }
  };
  
  
  const spot = (xa, xb, ya, yb, za, zb, whole) => {
    const hx = xa === xb, hy = ya === yb, hz = za === zb, held = hx || hy || hz, dx = (xb - xa) * P, dy = yb - ya;
    const o0 = (za * P + xa) * P + ya, o1 = o0 + dx, o2 = o0 + dy, o3 = o1 + dy, dz = (zb - za) * PP, o4 = o0 + dz, o5 = o1 + dz, o6 = o2 + dz, o7 = o3 + dz;
    let e0 = D[o0], e1 = D[o1], e2 = D[o2], e3 = D[o3], e4 = D[o4], e5 = D[o5], e6 = D[o6], e7 = D[o7];
    const m = (e0 > 0) | ((e1 > 0) << 1) | ((e2 > 0) << 2) | ((e3 > 0) << 3) | ((e4 > 0) << 4) | ((e5 > 0) << 5) | ((e6 > 0) << 6) | ((e7 > 0) << 7);
    const from = CROSSED[m], to = CROSSED[m + 1], cuts = to - from, T = SUMS, first = held && !whole;
    if (cuts === 0) return 0;
    let sx = 0, sy = 0, sz = 0, faces = 0, digs = 0, mids = 0, px = 0.5, py = 0.5, pz = 0.5, odd = held || changes !== 0;
    if (cubes && !odd) { faces = mids = cuts; EO[0] = o0; EO[1] = o1; EO[2] = o2; EO[3] = o3; EO[4] = o4; EO[5] = o5; EO[6] = o6; EO[7] = o7; }
    else if (!odd) {
      E[0] = e0; E[1] = e1; E[2] = e2; E[3] = e3; E[4] = e4; E[5] = e5; E[6] = e6; E[7] = e7;
      for (let q = from; q < to; q++) {
        const w = CROSS[q], A = w >> 3, p = w & 7, va = E[p], vb = E[p + (1 << A)], t = va / (va - vb);
        if (va === half0 || vb === half0 || va === half1 || vb === half1 || ((t === 0.5 || t !== t) && va === -vb)) { odd = true; break; }
        sx += A === 0 ? t : p & 1; sy += A === 1 ? t : (p >> 1) & 1; sz += A === 2 ? t : p >> 2;
      }
      px = sx / cuts; py = sy / cuts; pz = sz / cuts;
    }
    if (odd) {
      EO[0] = o0; EO[1] = o1; EO[2] = o2; EO[3] = o3; EO[4] = o4; EO[5] = o5; EO[6] = o6; EO[7] = o7;
      sx = sy = sz = 0;
      for (let q = from; q < to; q++) {
        const w = CROSS[q], A = w >> 3, p = w & 7, o = 5 * A; cut(EO[p], A === 0 ? xa : A === 1 ? ya : za, A); if (first && exact + changes === 0) { odd = false; break; } const t = QQ[0]; T[o] += t; T[o + 1]++; if (exact === 1) { T[o + 2] += t; T[o + 3]++; if (dug) digs++; } else if (exact === 2) T[o + 4]++; if (mid) mids++;
        sx += A === 0 ? t : p & 1; sy += A === 1 ? t : (p >> 1) & 1; sz += A === 2 ? t : p >> 2;
      }
      if (odd) {
        if (T[3] + T[8] + T[13] + T[4] + T[9] + T[14] === cuts) for (let o = 2; o < 15; o += 5) { T[o] += T[o + 2] / 2; T[o + 1] += T[o + 2]; }
        faces = T[3] + T[8] + T[13];
        px = hx ? 0 : T[3] !== 0 ? T[2] / T[3] : faces !== 0 && T[1] !== 0 ? T[0] / T[1] : sx / cuts;
        py = hy ? 0 : T[8] !== 0 ? T[7] / T[8] : faces !== 0 && T[6] !== 0 ? T[5] / T[6] : sy / cuts;
        pz = hz ? 0 : T[13] !== 0 ? T[12] / T[13] : faces !== 0 && T[11] !== 0 ? T[10] / T[11] : sz / cuts;
      }
      for (let o = 0; o < 15; o++) T[o] = 0;
    }
    const i0 = xa - hx, i1 = xb + hx, j0 = ya - hy, j1 = yb + hy, k0 = za - hz, k1 = zb + hz;
    SPOT[6] = faces; SPOT[7] = digs; SPOT[8] = mids === cuts; if (first && faces === 0) return cuts;
    if (held) {
      for (let e = 0; e < 8; e++) { const i = e & 1 ? i1 : i0, j = e & 2 ? j1 : j0, k = e & 4 ? k1 : k0, q = (k * P + i) * P + j; if (D[q] !== D[q]) { asks(q, i, j, k, changes); E[e] = QQ[1]; } else E[e] = D[q]; }
      e0 = E[0]; e1 = E[1]; e2 = E[2]; e3 = E[3]; e4 = E[4]; e5 = E[5]; e6 = E[6]; e7 = E[7];
    }
    SPOT[0] = px += xa; SPOT[1] = py += ya; SPOT[2] = pz += za; if (bare) return cuts;
    const rx = hx ? 0.5 : 1, ry = hy ? 0.5 : 1, rz = hz ? 0.5 : 1, u = (px - i0) * rx, v = (py - j0) * ry, w = (pz - k0) * rz, u1 = 1 - u, v1 = 1 - v, w1 = 1 - w;
    const sxr = (v1 * w1 * (e0 - e1) + v * w1 * (e2 - e3) + v1 * w * (e4 - e5) + v * w * (e6 - e7)) * rx;
    const syr = (u1 * w1 * (e0 - e2) + u * w1 * (e1 - e3) + u1 * w * (e4 - e6) + u * w * (e5 - e7)) * ry;
    const szr = (u1 * v1 * (e0 - e4) + u * v1 * (e1 - e5) + u1 * v * (e2 - e6) + u * v * (e3 - e7)) * rz;
    const long = Math.sqrt(sxr * sxr + syr * syr + szr * szr) || 1;
    SPOT[3] = sxr / long; SPOT[4] = syr / long; SPOT[5] = szr / long;
    return cuts;
  };
  
  const meet = (a, b, x, at) => { const d = SPOTS[b + x] - SPOTS[a + x], t = d > 1e-9 ? (at - SPOTS[a + x]) / d : 0.5; for (let q = 0; q < 6; q++) SPOTS[a + q] += t * (SPOTS[b + q] - SPOTS[a + q]); SPOTS[a + x] = at; };
  const crosses = (xa, xb, ya, yb, za, zb) => {
    const hx = xa === xb, hy = ya === yb, hz = za === zb, two = hx + hy + hz === 2, ax = hx ? 0 : hy ? 1 : 2, bx = hz ? 2 : 1;
    for (let e = 0; e < 2 << two; e++) {
      const i = xa - (hx & ~e), j = ya - (hy & ~(e >> hx)), k = za - (hz & ~(e >> (hx | hy)));
      if (spot(i, i + 1, j, j + 1, k, k + 1, true) === 0 || SPOT[6] !== 0) return false;
      for (let q = 0; q < 6; q++) SPOTS[6 * e + q] = SPOT[q];
    }
    const at = ax === 0 ? xa : ax === 1 ? ya : za; meet(0, 6, ax, at); if (two) { meet(12, 18, ax, at); meet(0, 12, bx, bx === 1 ? ya : za); }
    for (let q = 0; q < 6; q++) SPOT[q] = SPOTS[q]; unit(SPOT, 3);
    return true;
  };
  
  const drawnIn = (x, y, z, past) => {
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), fx = x - i, fy = y - j, fz = z - k, o = (k * P + i) * P + j; if (!(i >= 0 && j >= 0 && k >= 0 && i < P - 1 && j < P - 1 && k < P - 1)) { const X = (gx + x) * h, Y = (gy + y) * h, Z = (gz + z) * h; return past === true ? over(K.MADE, ownAt(X, Y, Z), X, Y, Z) : -h; }
    if (sure > 1 || (sure && four(o + 1) > 3)) return h;
    let s = 0; for (let c = 0; c < 8; c++) { const q = o + (c & 1) * P + ((c >> 1) & 1) + (c >> 2) * PP, d = D[q]; s += (c & 1 ? fx : 1 - fx) * (c & 2 ? fy : 1 - fy) * (c & 4 ? fz : 1 - fz) * (d === d ? d : (S[q] === 1 ? 1 : -1) * h); }
    return s;
  };
  const point = (xa, xb, ya, yb, za, zb, rim) => {
    const cuts = spot(xa, xb, ya, yb, za, zb, false); if (cuts === 0) return 0;
    if (SPOT[6] === 0 && rim !== 0) { if (!crosses(xa, xb, ya, yb, za, zb)) spot(xa, xb, ya, yb, za, zb, true); else for (let e = 0; e < 8; e++) EO[e] = ((e & 4 ? zb : za) * P + (e & 1 ? xb : xa)) * P + (e & 2 ? yb : ya); }
    const px = SPOT[0], py = SPOT[1], pz = SPOT[2], faces = SPOT[6], creased = faces !== 0 && faces !== cuts;
    const W = VW * verts++; if (W + VW > V.length) V = longer(V, W + VW, V.length + VW * PP);
    V[W] = (px - 1) * h; V[W + 1] = (py - 1) * h; V[W + 2] = (pz - 1) * h; V[W + FACES] = faces;
    V[W + HOLLOW] = 0.5; V[W + CUBE] = SPOT[8];
    
    if (SPOT[8] === 1) { let all = 0; for (let e = 0; e < 8; e++) all += S[EO[e]]; if (all > 4) V[W + HOLLOW] = 0.5 + (all - 4) / 8; }
    V[W + RIM] = rim; if (bare) return verts;
    
    const nx = (V[W + 3] = SPOT[3]), ny = (V[W + 4] = SPOT[4]), nz = (V[W + 5] = SPOT[5]), qx = (gx + px) * h, qy = (gy + py) * h, qz = (gz + pz) * h; let laid = 0, up = ny, near = false;
    if (changes !== 0) {
      let wild = false;
      if (creased) for (let e = 0; e < 8; e++) { const q = EO[e]; if (M[q] === 0 && S[q] === 1) { wild = true; break; } }
      if (!wild) { laid = M[(Math.round(pz - nz * 0.5) * P + Math.round(px - nx * 0.5)) * P + Math.round(py - ny * 0.5)]; if (laid === AIRED) laid = 0; }
      if (laid === 0) {
        let bent = false;
        for (let e = 0; e < 8; e++) { const q = EO[e], mo = M[q]; if (mo === DUG && !(wild && OWN[q] >= 0)) { laid = DUG; break; } if (mo !== 0) bent = true; }
        if (bent && laid === 0) {
          const e = h / 2, dx = ownAt(qx + e, qy, qz) - ownAt(qx - e, qy, qz), dz = ownAt(qx, qy, qz + e) - ownAt(qx, qy, qz - e), dy = ownAt(qx, qy + e, qz) - ownAt(qx, qy - e, qz), l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
          up = -dy / l;
          if (wild) { V[W + 3] = -dx / l; V[W + 4] = up; V[W + 5] = -dz / l; }
        }
      }
      
      if (RULED || !CUBIC) for (let e = 0; e < 8 && !near; e++) near = OWN[EO[e]] > -2;
    }
    const under = near ? ownAt(qx, qy, qz) : 0, dig = under > h / 4 ? under : 0;
    if (WEARS) { const d = CUBIC ? F / 4 : 0; WN[0] = qx - nx * d; WN[1] = qy - ny * d; WN[2] = qz - nz * d; WN[3] = up; WN[4] = dig; }
    V[W + SURF] = laid !== 0 && laid !== DUG ? laid - 1 : !WEARS || (cubes && changes === 0) ? BARE : worn();
    
    V[W + LIP] = !creased || SPOT[7] === 0 ? V[W + SURF] : WEARS ? ((WN[3] = 0), (WN[4] = Math.max(0.001, under)), worn()) : BARE;
    
    if (RULED) {
      const deep = V[W + QUARTERS] = quarters(Math.max(dig, DEEPS ? GROUND.deep(qx, qy, qz, hers(Math.round(pz) * P + Math.round(px)), h, sp) : 0));
      if (V[W + SURF] === BARE && (verts & 15) === 0) {
        const n = NAMED, m = n === 0 ? null : shares(qx, qy, qz, up, deep / 4, sp, 1); if (n !== 0 && m.length !== n && first("lies")) Promise.reject(sentence("land-lies", new Error(`land: lies of land/ground.js answers ${JSON.stringify(m)}, and it is a list of ${n} shares, one for each name of surfaces`)));
        const k = mostly(m), i = k < 0 ? BARE : k; if ((wornN[i] = (wornN[i] | 0) + 32) > (wornN[wornTop] | 0)) wornTop = i;
      }
    }
    
    V[W + HANGS] = 0;
    
    if (rim !== 0 && !(SPOT[8] === 1 && h === F)) for (let t = 0.5, on = false; t <= 4; t += 0.5, on = true) { if (drawnIn(px - V[W + 3] * t, py - V[W + 4] * t, pz - V[W + 5] * t) > 0) V[W + HANGS] = t * h; else if (on) break; }
    return verts;
  };
  
  const meets = (i, j, k, axis) => {
    const fi = axis === 0 ? 0 : i === 1 ? 1 : i === n + 1 ? 2 : 0, fj = axis === 1 ? 0 : j === 1 ? 4 : j === n + 1 ? 8 : 0, fk = axis === 2 ? 0 : k === 1 ? 16 : k === n + 1 ? 32 : 0;
    if ((fi !== 0) + (fj !== 0) + (fk !== 0) !== 1) return 0;
    MEET = fi | fj | fk;
    return UNIT < 2 || (axis === 0 ? (fj !== 0 ? gz + k : gy + j) : axis === 1 ? (fi !== 0 ? gz + k : gx + i) : fi !== 0 ? gy + j : gx + i) % UNIT !== 0 ? 0 : point(i, i + (axis === 0), j, j + (axis === 1), k, k + (axis === 2), MEET);
  };
  
  
  
  const sum = (a, b, c, d, f) => (V[VW * a + f] + V[VW * b + f] + V[VW * c + f] + V[VW * d + f]) | 0;
  const ways = (axis, out) => { fx = axis === 0 ? out : 0; fy = axis === 1 ? out : 0; fz = axis === 2 ? out : 0; };
  const faced = (T, t) => { const f = cubed ? T[t] : -1; if (f < 0) { kind = 0; fq = -1; return; } kind = 1; fid = (f >> 3) & 255; fq = f >> 11; ways((f >> 1) & 3, f & 1 ? -1 : 1); };
  const laps = (r) => {
    const x = V[r], y = V[r + 1], z = V[r + 2], dx = SPOT[0] - x, dz = SPOT[2] - z, by = (0.25 * h) / (Math.max(Math.abs(dx), Math.abs(SPOT[1] - y), Math.abs(dz)) || 1);
    QQ[1] = Math.max(fq, quarters(GROUND.deep(chunk.x + x, chunk.y + y, chunk.z + z, hers(Math.round((z + dz * by - fz * h * 0.5) / h + 1) * P + Math.round((x + dx * by - fx * h * 0.5) / h + 1)), h, sp)));
  };
  const quad = (a, b, c, d, i, j, k, axis, s) => {
    if (a === 0 || b === 0 || c === 0 || d === 0) return;
    a--; b--; c--; d--;
    const turned = s === 0, flat = sum(a, b, c, d, CUBE) === 4;
    if (flat || changes) { cut((k * P + i) * P + j, axis === 0 ? i : axis === 1 ? j : k, axis); ways(axis, turned ? -1 : 1); }
    kind = 0; let deep = 0;
    if (flat || exact === 1) {
      const si = i + (fx < 0), sj = j + (fy < 0), sk = k + (fz < 0), x = (gx + si) * h, y = (gy + sj) * h, z = (gz + sk) * h, at = sk * P + si, laid = changes === 0 ? 0 : M[at * P + sj], dig = (flat ? exact === 1 && dug : !bare) ? Math.max(0.001, land(x, y, z, hers(at), h, sp)) : 0;
      fid = bare ? BARE : laid !== 0 && laid < AIRED ? laid - 1 : WEARS ? ((WN[0] = x), (WN[1] = y), (WN[2] = z), (WN[3] = fy), (WN[4] = dig), worn(at)) : BARE;
      if (flat) deep = fid === BARE && RULED ? quarters(dig) : 0; else kind = 1;
    } else if (axis !== 1 && changes !== 0 && sum(a, b, c, d, FACES) !== 0) kind = 2;
    if (kind !== 0) return void STANDS.push(a, turned ? d : b, c, turned ? b : d, kind, fid, fx, fy, fz);
    if (tris + 9 > I.length) { I = longer(I, tris + 9); TF = longer(TF, I.length / 3); } const t3 = tris / 3;
    if (flat) {
      TF[t3] = TF[t3 + 1] = (deep << 11) | (fid << 3) | (axis << 1) | turned; cubed = true;
      
      if (V[VW * a + HOLLOW] + V[VW * c + HOLLOW] > V[VW * b + HOLLOW] + V[VW * d + HOLLOW]) { const t = a; a = b; b = c; c = d; d = t; }
    } else {
      TF[t3] = TF[t3 + 1] = TF[t3 + 2] = -1;
      let e = sum(a, b, c, d, RIM) === 0 ? 0 : meets(i, j, k, axis);
      if (e !== 0) {
        e--; const R = EO; R[0] = a; R[1] = turned ? d : b; R[2] = c; R[3] = turned ? b : d; let q = 0; while (q < 4 && (V[VW * R[q] + RIM] & V[VW * R[(q + 1) & 3] + RIM] & MEET) === 0) q++;
        if (q < 4) { for (let w = 1; w < 4; w++, tris += 3) { I[tris] = e; I[tris + 1] = R[(q + w) & 3]; I[tris + 2] = R[(q + w + 1) & 3]; } return; }
      }
    }
    I[tris] = a; I[tris + 1] = turned ? c : b; I[tris + 2] = turned ? b : c; I[tris + 3] = a; I[tris + 4] = turned ? d : c; I[tris + 5] = turned ? c : d; tris += 6;
  };
  const meshes_ = () => {
  
  V = longer(V, VW * cells, VW * (cells + PP));
  for (let nth = 0; nth < cells; nth++) {
    const at = LIST[nth], cj = at & 127, ci = (at >> 7) & 127, ck = at >> 14, here = (ck & 1) * CC + ci * C + cj, past = here + (ck & 1 ? -CC : CC);
    const fw = ci === 0, fe = ci === C - 1, fd = cj === 0, fu = cj === C - 1, fn = ck === 0, fs = ck === C - 1;
    if ((AT[here] = point(ci + fw, ci + !fe, cj + fd, cj + !fu, ck + fn, ck + !fs, fw | (fe << 1) | (fd << 2) | (fu << 3) | (fn << 4) | (fs << 5))) === 0) continue;
    if (fw || fd || fn) continue;
    const o = (ck * P + ci) * P + cj, s = S[o];
    if (!fe && s !== S[o + P]) quad(AT[past - 1], AT[past], AT[here], AT[here - 1], ci, cj, ck, 0, s);
    if (!fu && s !== S[o + 1]) quad(AT[past - C], AT[here - C], AT[here], AT[past], ci, cj, ck, 1, s);
    if (!fs && s !== S[o + PP]) quad(AT[here - C - 1], AT[here - 1], AT[here], AT[here - C], ci, cj, ck, 2, s);
  }
  };
  const put = (all, o, r) => { all[o] = V[r]; all[o + 1] = V[r + 1]; all[o + 2] = V[r + 2]; };
  
  const hangs = (u, v) => {
    if ((V[VW * u + RIM] & V[VW * v + RIM]) === 0) return;
    const lo = u < v ? u : v, at = KEY.length >> 1, mask = at - 1; let slot = (Math.imul(lo * 30 + u + v, 0x9e3779b1) >>> 8) & mask; while (KEY[slot] !== -1 && (KEY[slot] !== lo || HUNG[KEY[at + slot]] + HUNG[KEY[at + slot] + 1] !== u + v)) slot = (slot + 1) & mask;
    if (KEY[slot] === -1) { KEY[slot] = lo; KEY[at + slot] = HN; HUNG = grown("HUNG", HN + 8, 0); HUNG[HN++] = u; HUNG[HN++] = v; HUNG[HN++] = kind; HUNG[HN++] = fid; HUNG[HN++] = fx; HUNG[HN++] = fy; HUNG[HN++] = fz; HUNG[HN++] = 0; } else HUNG[KEY[at + slot] + 7] = -1;
  };
  
  const takes = (R, q) => { kind = R[q]; fid = R[q + 1]; fx = R[q + 2]; fy = R[q + 3]; fz = R[q + 4]; };
  
  
  const hangs_ = (thin) => {
  const U = grown("LOCK", verts); U.fill(0, 0, verts); KEY.fill(-1, 0, KEY.length >> 1);
  for (let t = 0; t < tris; t += 3) { const a = I[t], b = I[t + 1], c = I[t + 2], ra = V[VW * a + RIM], rb = V[VW * b + RIM]; U[a] = U[b] = U[c] = 1; if ((ra & rb) | ((ra | rb) & V[VW * c + RIM])) { faced(TF, t / 3); hangs(a, b); hangs(b, c); hangs(c, a); } }
  for (let q = 0; q < STANDS.length; q += 9) { takes(STANDS, q + 4); for (let k = 0; k < 4; k++) { U[STANDS[q + k]] = 1; hangs(STANDS[q + k], STANDS[q + ((k + 1) & 3)]); } }
  for (let q = 0; q < HN; q += 8) {
    if (HUNG[q + 2] !== 0 || HUNG[q + 7] < 0) continue; const a = VW * HUNG[q], b = VW * HUNG[q + 1], ex = V[b] - V[a], ey = V[b + 1] - V[a + 1], ez = V[b + 2] - V[a + 2];
    for (let k = 0; k < 2; k++) { const v = HUNG[q + k], r = VW * v, o = 3 * v, nx = V[r + 3], ny = V[r + 4], nz = V[r + 5], x = ey * nz - ez * ny, y = ez * nx - ex * nz, z = ex * ny - ey * nx, l = Math.sqrt(x * x + y * y + z * z) || 1; OUT[o] += x / l; OUT[o + 1] += y / l; OUT[o + 2] += z / l; }
  }
  if (thin) for (let v = 0; v < verts; v++) if (U[v]) unit(V, VW * v + 3);
  return U;
  };
  
  
  const is = (v) => { const r = VW * v; return kind === 0 ? V[r + SURF] : kind === 1 ? fid : V[r + LIP]; };
  const puts = (v, w, o) => { const R = PR; R[4] ||= +!(R[3] || R[5]); R[6] = V[VW * v + HOLLOW]; R[7] = ia; R[8] = ib; R[9] = ic; R[10] = w; for (let k = 0; k < LIED; k++) R[11 + k] = VLIES ? SH[4 * v + k] : 0; if (o >= 0) { for (let k = 0; k < RK; k++) RW[o + k] = R[k]; K.LOCK[v] = 2; ROW(RW, v, RK); } else if (R.p) R.p(RK); else m.vertex(...R.subarray(0, RK)); };
  const corner = (v, color) => {
    const r = VW * v, flat = fq >= 0, R = PR, one = ia === ib && ib === ic, o = ROW && kind === 0 && one ? RK * v : -1; if (o >= 0 && K.LOCK[v] > 1) return ROW(RW, v, RK);
    if (flat) { if (DEEPS && fid === BARE) laps(r); else QQ[1] = fq; } put(R, 0, r); if (kind === 0) put(R, 3, r + 3); else { R[3] = fx; R[4] = fy; R[5] = fz; } puts(v, (flat ? 3 : one ? 0 : color) + 4 * (flat ? QQ[1] : V[r + QUARTERS]), o);
  };
  const toe = (v, down, at) => {
    const r = VW * v, o = 3 * v, c = V[r + 3 + (face >> 1)];
    const n = root(OUT[o], OUT[o + 1], OUT[o + 2]), on = band && n > 1e-6 && V[r + HANGS] > 0;
    const w = on ? (down * Math.min(size / LEAST, Math.max(4 * WAY, 2 * WAY / Math.max(Math.sqrt(Math.max(0, 1 - c * c)), 1 / 64)))) / n : 0, d = on ? Math.min(V[r + HANGS], 2.5 * WAY * down) : V[r + HANGS] * down;
    for (let k = 0; k < 3; k++) TOE[at + k] = w * OUT[o + k] - d * V[r + 3 + k];
  };
  const foot = (v, color, at) => { const r = VW * v, R = PR; for (let k = 0; k < 3; k++) { R[k] = V[r + k] + TOE[at + k]; R[k + 3] = V[r + k + 3]; } puts(v, (ia === ib ? 0 : color) + 4 * V[r + QUARTERS], -1); };
  
  const hung = (u, v) => {
    const a = VW * u, b = VW * v, least = band ? 0.05 : 0.2; let down = 2;
    while ((down *= 0.5) > least) {
      toe(u, down, 0); toe(v, down, 3); let is = true;
      
      for (let s = sure > 1 ? 5 : 0; s < 5 && is; s++) for (let q = band ? 0 : 1, e = 0; q < 3 && is; q++) { const t = s / 4, o = q / 2; for (let k = 0; k < 3; k++) SPOT[k] = ((1 - t) * (V[a + k] + TOE[k] * o) + t * (V[b + k] + TOE[k + 3] * o)) / h + 1; const d = drawnIn(SPOT[0], SPOT[1], SPOT[2], band); if (q > 0) is = d >= e; else is = (e = Math.min(0, d)) > -(2 * WAY + h / 32); }
      if (is) break;
    }
    return down > least;
  };
  const strip = (u, v) => {
    const a = VW * u, b = VW * v, ex = V[b] - V[a], ey = V[b + 1] - V[a + 1], ez = V[b + 2] - V[a + 2], dx = TOE[3], dy = TOE[4], dz = TOE[5], axis = face >> 1, crossed = ex * (ex + dx - TOE[0]) + ey * (ey + dy - TOE[1]) + ez * (ez + dz - TOE[2]) < 0;
    
    const cx = ey * dz - ez * dy, cy = ez * dx - ex * dz, cz = ex * dy - ey * dx;
    let at = 3; if ((band ? cx * V[b + 3] + cy * V[b + 4] + cz * V[b + 5] : (axis === 0 ? cx : axis === 1 ? cy : cz) * (face & 1 ? 1 : -1)) < 0) { const t = u; u = v; v = t; at = 0; }
    ia = is(u); ib = ic = is(v);
    
    corner(u, 0); corner(v, 1); foot(v, 2, at); ic = ia; corner(u, 0); if (crossed) corner(v, 1); else foot(v, 1, at); foot(u, 2, 3 - at);
  };
  const tri = (a, b, c) => {
    ia = is(a); ib = is(b); ic = is(c);
    if ((ia !== BARE || MAKES) && (wornN[ia] = (wornN[ia] | 0) + 1) > (wornN[wornTop] | 0)) wornTop = ia;
    const L = ROW && kind === 0 && ia === ib && ib === ic && K.LOCK; L && L[a] > 1 ? ROW(RW, a, RK) : corner(a, 0); L && L[b] > 1 ? ROW(RW, b, RK) : corner(b, 1); L && L[c] > 1 ? ROW(RW, c, RK) : corner(c, 2);
  };
  const emits_ = () => {
  cubed || faced(); for (let t = 0; t < tris; t += 3) { cubed && faced(K.TU, t / 3); if (kind === 1 && DEEPS) { const p = VW * J[t], q = VW * J[t + 1], r = VW * J[t + 2]; for (let k = 0; k < 3; k++) SPOT[k] = (V[p + k] + V[q + k] + V[r + k]) / 3; } tri(J[t], J[t + 1], J[t + 2]); } fq = -1;
  for (let q = 0; q < STANDS.length; q += 9) { takes(STANDS, q + 4); tri(STANDS[q], STANDS[q + 1], STANDS[q + 2]); tri(STANDS[q], STANDS[q + 2], STANDS[q + 3]); }
  
  KEY.fill(-1, 0, verts); for (let q = 0; q < HN; q += 8) if (HUNG[q + 7] >= 0) KEY[HUNG[q]] = q;
  for (let s = 0, n = 0; s < HN; s += 8) for (let q = s, v; q >= 0 && HUNG[q + 7] >= 0; q = KEY[v]) {
    const u = HUNG[q]; v = HUNG[q + 1]; HUNG[q + 7] = -1; if (V[VW * u + HANGS] + V[VW * v + HANGS] === 0) continue;
    const f = V[VW * u + RIM] & V[VW * v + RIM]; face = 31 - Math.clz32(f & -f); band = HUNG[q + 2] === 0; let on = hung(u, v);
    if (!on && band) { band = false; on = hung(u, v); } if (!on) continue;
    if (n++ === 0) m.drawn();
    takes(HUNG, q + 2);
    strip(u, v);
  }
  };
  const steepest = () => { let most = STEEP, at = -1; for (let c = 0; c < PP; c++) AT[c] = TOP[c] === 2 && HI[c] >= 0 ? HI[c] : D[c * P + P - 1] > 0 ? P : -1; for (let k = 0, c = 0; k < P; k++) for (let i = 0; i < P; i++, c++) { const t = AT[c], a = i + 1 < P ? Math.abs(AT[c + 1] - t) : 0, b = k + 1 < P ? Math.abs(AT[c + P] - t) : 0; if (a > most || b > most) { most = Math.max(a, b); at = c; } } if (at >= 0) K.ODD.set([sp, (gx + (at % P)) * h - h / 2, (gz + Math.floor(at / P)) * h - h / 2, 2 * h]); };
  const spans = () => { let low = Infinity, high = -Infinity; for (let v = 0; v < verts; v++) { const y = V[VW * v + 1]; if (y < low) low = y; if (y > high) high = y; } return high - low; };
  
  const ends_ = () => { let air = false, up = false, rock = false, down = false; for (let k = 1; k <= n + 1; k++) for (let i = 1; i <= n + 1; i++) { const o = (k * P + i) * P; if (S[o + n + 1] === 0) air = true; else if (S[o + n + 2] === 1 || D[o + n + 1] > seen) up = true; if (S[o + 1] === 1) rock = true; else if (S[o] === 0 || D[o + 1] < -seen) down = true; } return !(air && up) && !(rock && down); };
  const lain = (low, wide, gy, ox = gx, oz = gz, p = P) => {
    const T = COLS.highs, e = 8 * (Math.imul(73 * ox + 151 * oz + p, 0x9e3779b1) >>> 25), under = (gy - 0.25) * h, over = (gy + n + 2.25) * h, row1 = (gy + 1) * h, last = (gy + n + 1) * h; let lo = T[e + 5], hi = T[e + 6];
    if (T[e] !== ox || T[e + 1] !== oz || T[e + 2] !== p || T[e + 3] !== h || T[e + 4] !== COLS.open) {
      lo = Infinity; hi = -lo;
      for (let k = 0; k < p; k++) for (let i = 0, z = (oz + k) * h, rz = zth(z); i < p; i++) { const x = (ox + i) * h, q = rz + nth(x), d = 3 * COLS.at[q], v = IS[kept(d, x, z) ? d : asked(q, x, z)]; if (!(v >= lo && v <= hi) && ((lo = Math.min(lo, v)), (hi = Math.max(hi, v)), !(hi < under || lo > over || (low && (hi <= row1 || (low > 1 && lo > last))) || (wide && 2 * (hi - lo) <= seen)))) return 0; }
      T.set([ox, oz, p, h, COLS.open, lo, hi], e);
    }
    if (hi < under || lo > over) return 1;
    const flat = wide && 2 * (hi - lo) <= seen; if (flat && most > 0) { let k = p; out: while (k--) for (let i = p; i--; ) if (!(8 * Math.abs(IS[rowAt((ox + i + 0.5) * h, (oz + k + 0.5) * h)] - (lo + hi) / 2) <= seen)) break out; if (k < 0) low = !(most = 0); }
    return !low ? 0 : hi <= row1 ? (hi > gy * h ? 8 : 16) : Math.fround(lo - last) > 0 ? 4 * !(Math.fround(lo - (gy + n + 2) * h) > 0) : flat && Math.fround(lo - row1) > 0 && hi <= last ? 2 : 0;
  };
  const works_ = (ring, lone, may) => {
  
  const all = PP * P, ends = ring > 7 ? 16 * most : most; let out = 0;
  verts = tris = wornTop = HN = exact = both = set = wornN.length = STANDS.length = 0; sure = LESS && !changes && !far && 1 + (n === LEAST && lain(1, 1, gy) === 2); FEW = FEW < 0 ? -2 : most ? 0 : sure;
  if (far) {
    SKY = 1; caves = lod < 5 && !LESS && walks(chunk, Math.ceil((h * WALK) / size));
    if (lod < 5 && !LESS && changes === 0 && !caves && AIR.sole < 3 && !((64 * SIDE) % 1)) return 0;
  }
  if (D.length < all) { D = longer(F0, all, all); AT = longer(I0, 2 * CC, 2 * CC); S = longer(B0, all, all); }
  if ((once = most > 0 && !LESS)) AT1 = longer(AT1, all, all);
  if (far) TOP.fill(2, 0, PP), D.fill(NaN, 0, all), S.fill(0, 0, all);
  QQ[0] = QQ[2] = QQ[3] = 0;
  for (let k = 0, step = most > 0 ? 1 : P; k < P; k += step) {
    both |= far ? skied(lod < 5, k, k + step) : (CUBIC ? walkedCubes : walked_)(S, D, TOP, LO, HI, P, gx, gy, gz, h, sp, k, k + step);
    if (!(most > 0) || both !== 3) continue;
    if (once) AT1.fill(NaN, set * PP, (k + 1) * PP); writes(k + 1);
    if (k > 0) { outBy(k - 1, ends); out = QQ[0]; if (out > ends) return out / most; }
  }
  if (changes === 0 && both !== 3) { if (!far && !cubes && h === F) { let c = 0; while (TOP[c] < 2 && ++c < PP); AIRY = 3 * (c === PP); } return 0; }
  
  if (!bare && ring === 0 && !CUBIC && changes === 0) steepest();
  
  if (CUBIC && h > F) for (let k = 0, c = 0; k < P; k++) for (let i = 0; i < P; i++, c++) for (let j = LO[c], o = c * P; j <= HI[c]; j++) {
    if (S[o + j] !== 1 || S[o + j + 1] !== 0) continue;
    let lo = 0, hi = 1; while ((hi - lo) * h > F) { const t = (lo + hi) / 2; if (land((gx + i) * h, (gy + j + t) * h, (gz + k) * h, COL[c], h, sp) > 0) lo = t; else hi = t; }
    D[o + j] = ((lo + hi) / 2) * h; D[o + j + 1] = D[o + j] - h;
  }
  writes(P);
  if (out > most && 5 * QQ[3] <= 4 * QQ[2]) return out / most;
  
  if (changes !== 0) { M = longer(M, all, all); OWN = longer(OWN, all, all); M.fill(0, 0, all); OWN.fill(-2, 0, all); }
  changes_();
  if (both !== 3) return 0;
  if (!bare) matters();
  if (far && lod < 5 && changes === 0) for (let c = 0; (LO[c] > n || HI[c] < 1) && S[c * P + 1] === S[1]; ) if (++c === PP) return 0;
  half0 = h === F ? half : NaN; half1 = -half0; UNIT = Math.round(SIDE / h); cubed = false;
  let is = may ? level() : 0;
  if (is === 0) { finds(); if (may) is = level(); }
  if (is === 0 && quads) meshes_(); if (FEW === -1) return works_(ring, lone, may);
  if (is < 2 && tris + STANDS.length === 0) return 0;
  
  if (bare) {
    const all = new Float32Array(3 * tris + 2 * STANDS.length);
    for (let t = 0; t < tris; t++) put(all, 3 * t, VW * I[t]);
    for (let q = 0, o = 3 * tris; q < STANDS.length; q += 9) for (let k = 0; k < 6; k++, o += 3) put(all, o, VW * STANDS[q + (k < 4 ? k % 3 : k - 2)]);
    return all;
  }
  
  
  
  const thin = lone || (lod < 5 && ring > 0 && (n > LEAST || FREE));
  if (thin) {
    
    
    m.within(lod > 4 ? h : ring && seen);
    if (may && !cubed && spans() <= seen && (is !== 0 || ends_())) return carved(m, lod, chunk, ring, LEAST, 0);
    const e = (ring ? size : h) / SEEN - (out > most ? 0 : Math.max(0, out - most / 2)), kinds = VLIES && e < 4 ? NAMED : 0, KS = kinds ? 3 : 0, K3 = KS + (lone ? 3 + (OPENS && 1 + (RULED && (DEEPS || changes !== 0))) : h > F ? 0 : 3);
    const L = grown("LOCK", verts), A = grown("A", K3 * verts);
    if (lone && OPENS && h <= 12 * F) shuts(L.fill(1, 0, verts));
    tris = plainer(V, VW, verts, I, tris, e, lone || FREE ? size : size / LEAST, L, A, holds(L, A, K3, KS, kinds), cubed ? TF : null, ring && e * LEAST / size, ring > 7 && n > FIRST ? 2 * h : 0);
  } else if (lod > 4) m.within(h);
  KEY = grown("KEY", 4 * verts, 0); OUT = grown("OUT", 3 * verts); OUT.fill(0, 0, 3 * verts);
  const USED = hangs_(thin);
  if (OPENS && h <= 12 * F && !lone) shuts(USED);
  if (VLIES) { SH = grown("SH", 4 * verts); liesAt(USED); }
  
  
  
  
  WAY = lod > 4 ? h / 16 : seen;
  J = grown("FA", tris); runs(verts, I, tris, J, TF, cubed ? grown("TU", tris / 3) : null);
  RK = 11 + LIED; PR = m.vertex.r?.p ? m.vertex.r : new Float64Array(RK); if ((ROW = m.vertex.row)) RW = grown("SR", RK * verts).subarray(0, RK * verts);
  emits_();
  if (wornTop !== BARE) m.dye(surfacesOf()[NAMES[wornTop]]);
  };
  return (m1, lod1, chunk1, ring, n1, most1, up = 0, MADE = DRAWN.MADE) => {
  m = m1; lod = lod1; chunk = chunk1; n = n1; most = most1; bare = m === null; AIRY = 0; if (!bare && m.rests?.(idles, 1) !== true) due ||= Promise.resolve().then(idles);
  sp = chunk.space; size = chunk.size; seen = size / SEEN; h = size / n; P = n + 3; PP = P * P; C = n + 2; CC = C * C; const plain = n > LEAST;
  far = ring >= FAR;
  CH = MADE.ch; ORDER = MADE.order; changes = MADE.n;
  
  gx = Math.round(chunk.x / h) - 1; gy = Math.round(chunk.y / h) - 1; gz = Math.round(chunk.z / h) - 1;
  
  F = CELL; cubes = CUBIC && h === F; half = h / 2; let w = 0;
  const lone = plainer.length > 11 && (plain ? !RULED && FREE && h <= F : (ring ? lod > 4 : changes === 0) && FREE), may = plain && !lone && !CUBIC && changes === 0;
  if (changes === 0 && LESS && (!far || lod > 4 || (n === WALK && !((64 * SIDE) % 1)))) for (let b = 4, y = gy - 3 * n; b < 512; b *= 2, y += n) if ((up || 32) & b) { const side = lain(!far && !(most > 0) && 2 - !!up, !up && may && !far, y); if (side & 25) { AIRY = h === F && 2; if (side & 8 && !bare) matters(); w += b; } else if (side && !up) { matters(); if (side & 4) return 0; m.within(seen); return carved(m, lod, chunk, ring, LEAST, 0); } }
  return w || up ? up && w + (h === F && 1024 * (lain(0, 0, gy - n / 2) + 2 * lain(0, 0, gy + n / 2))) : works_(ring, lone, may);
  };
})();









const WIDER = 6, FROM = 64, TO = 40;

const NAMES = Object.keys(surfacesOf()), NAMED = NAMES.length, CUBIC = voxels(), SIDE = sideOf(), FAR = Math.max(2, Math.ceil(Math.log2(SIGHT / SIDE)) + 1), CELL = SIDE / LEAST, LESS = HERS.LESS, RULED = GROUND.lies !== undefined, DEEPS = RULED && GROUND.deep !== undefined, MAKES = GROUND.made !== undefined, IDS = Object.fromEntries(NAMES.map((name, k) => [name, k])), LIED = lied(), WEARS = CUBIC || (!RULED && MAKES && NAMED !== 0);
const TEXT = GROUND.shader ?? "", FREE = !CUBIC && !/\bfn\s+vertex\b/.test(TEXT), OPENS = NAMED !== 0 || /\bfn\s+vertex\b|\.\s*hollow\b|groundOpen_/.test(TEXT), PAINTS = painted(), SEAM = 0.08, RELIEF = typeof GROUND.relief === "number" ? GROUND.relief : 1.6, widths = (of, none) => NAMES.map((name) => (of?.[name] > 0 ? of[name] : none)), ACROSS = widths(GROUND.across, CUBIC ? CELL : 0), FARS = widths(GROUND.farAcross, 0), LIES = typeof GROUND.lies === "function" && NAMED !== 0 && (shaded() || LIED !== 0), VLIES = carried(), AHEAD = LIES && !VLIES && !TEXT.includes("groundIs("), LEANS = /flat ?:|\.normal ?=/.test(TEXT) ? "" : "c.flat = false; ";

const SAYS = LIES ? alone(() => GROUND.lies(0, 0, 0, 1, 0, 1, 1)) : undefined, LONE = NAMED === 1 && typeof SAYS === "number", SHARES = !VLIES && Array.isArray(SAYS) ? SAYS.length : NAMED;
function alone(f) { try { return f(); } catch { return null; } }
const SPREAD = (k) => `let p${k} = groundWide_(${k}, m${k}); let w${k} = groundFarWide_(${k}, p${k}); let r${k} = select(${FROM}.0, at.pixels * p${k}, ${FARS.some(Boolean) ? `w${k} != p${k} && ` : ""}!whole);`;

const laidAt = (k) => `landShare_(v.lies${LIED === 1 ? "" : "." + "xyzw"[(k / 3) | 0]} >> ${5 * (k % 3)}u)`;
const SAID = VLIES ? `let m = array<f32, ${NAMED}>(${NAMES.map((name, k) => `c.lies${k >> 2}[${k & 3}]`).join(", ")});` : `let m = ${LONE ? "array<f32, 1>" : ""}(groundShares_(c.at.x, c.at.y, c.at.z, n.y, fract(c.made.x + 0.004) * 32.0 - 0.128, f32(mainCamera.space), groundOpen_(c)));`;
const TWO = (d, td, mid = "") => `${NAMES.slice(0, SHARES).map((name, k) => `{ let w = m[${k}]; if (w > 0.0) { if (tb > ta) { a = b; ta = tb; } b = ${d}; tb = ${td}; ${d} = ${k}; ${td} = w; } if (w >= 0.999) { f = ${k}; } }`).join("\n    ")}
    ${mid}if (a < f) { a = f; ta = 1.0; } if (b <= f) { b = -1; tb = 0.0; if (${d} == f) { ${d} = -1; ${td} = 0.0; } } tb /= clamp(ta + tb, 1.0 - ${td}, 1.0);`;

export const shader = `
// (what a vertex of the land wears; her vertex text says its place, so Spawn knows where its pieces lie; flat or a normal is hers)
fn landShare_(c: u32) -> f32 { let d = bitcast<f32>((c & 31u) | 0x4b000000u) - 8388623.0; return d * abs(d) / 64.0; }
fn landVertex(v: VertexInput) -> VertexOutput { var c: VertexOutput; ${LEANS}c.normal = v.normal.xyz; c.hollow = v.normal.w; c.made = bitcast<vec3f>(v.made.xyz | vec3u(0x4b000000u)) - 8388608.0; c.made.x += f32(v.made.w >> 2u) / 128.0; c.share = select(vec2f(f32((v.made.w & 3u) == 0u), f32((v.made.w & 3u) == 1u)), vec2f(2.0, 0.0), (v.made.w & 3u) == 3u); ${[0, 1, 2].filter((q) => VLIES && 4 * q < NAMED).map((q) => `c.lies${q} = vec4f(${[0, 1, 2, 3].map((j) => (4 * q + j < NAMED ? laidAt(4 * q + j) : "0.0")).join(", ")}); `).join("")}return c; }
// how open a place lies, 1 to 0: less under a ledge, in a crack, at a wall's foot
fn groundOpen_(c: VertexOutput) -> f32 { return 1.0 - 2.0 * max(c.hollow - 0.5, 0.0); }
// said by a land's vertex text: what its rule says lies at a vertex crosses to its pixels (VLIES)
fn landLies(c: VertexOutput) -> VertexOutput { return c; }
fn groundNames_(made: vec3f) -> vec3i { return bitcast<vec3i>(made + 8388608.0) & vec3i(255); }
fn groundOf(c: VertexOutput, first: i32) -> vec3i { let n = groundNames_(c.made); return select(n, vec3i(0), n == vec3i(255)) + first; }
// (a triangle's vertices say the same three names: no speck at its edge)
fn groundAt_(c: VertexOutput, n: vec3i) -> vec3f {
  let s = vec3f(c.share, 1.0 - c.share.x - c.share.y); let xy = n.y == n.x; let xz = n.z == n.x; let yz = !xz && n.z == n.y;
  return vec3f(s.x + select(0.0, s.y, xy) + select(0.0, s.z, xz), select(s.y, 0.0, xy) + select(0.0, s.z, yz), select(s.z, 0.0, xz || yz));
}
var<private> groundIs_: i32; var<private> groundSaid_: bool;
// (before its surfaces are asked: by its vertices' names)
fn groundIs(c: VertexOutput, first: i32) -> i32 {
  if (groundSaid_) { return select(-1, first + groundIs_, groundIs_ >= 0); }
  let n = groundOf(c, first); let w = groundAt_(c, n);
  if (w.x >= w.y && w.x >= w.z) { return n.x; }
  if (w.y >= w.z) { return n.y; }
  return n.z;
}
${NAMED === 0 ? `// (a land of no surface is all her paint: it reads no picture)
fn groundAll_(own: Surface, c: VertexOutput, meters: vec3f, bare: i32) -> Surface { var s = own; let grown = geometryGrows(c.at, normalize(c.normal)); s.color = grown.rgb + s.color * grown.a; s.normal = geometryLeans(s.normal, c.at); s.roughness = mix(1.0, s.roughness, grown.a); return s; }` : `${LIES && !VLIES ? ofShader() : ""}
const groundAcross_ = array<f32, ${NAMED}>(${ACROSS.join(", ")});
const groundFarAcross_ = array<f32, ${NAMED}>(${FARS.join(", ")});
// (each one's layer among the world's pictures: a set has one, however many files say it: they lie in no row)
const groundLayer_ = array<i32, ${NAMED}>(${NAMES.map((name, k) => "landWorn_" + k).join(", ")});
fn groundWide_(k: i32, meters: f32) -> f32 { let wide = groundAcross_[max(k, 0)]; return select(meters, wide, wide > 0.0); }
fn groundFarWide_(k: i32, meters: f32) -> f32 { let wide = groundFarAcross_[max(k, 0)]; return select(${WIDER}.0 * meters, wide, wide > 0.0); }
// groundWarp_: domain warp offset shared across dual-plane slope reads, faded over 16..32 px/repeat and skipped at <= 16 px/repeat where mipmaps hide a quarter-repeat warp (<= 4 px).
fn groundWarp_(name: i32, at: SurfaceAt, p: vec3f, w: f32, whole: bool) -> vec2f {
  let rw = at.pixels * w;
  if (whole || rw <= 16.0) { return vec2f(); }
  return surfaceWarp_(name, at, p, w) * smoothstep(16.0, 32.0, rw);
}
// groundRead_: A PICTURE AT A PLACE, or far off the wider one (r: its repeat's pixels): a hillside is no lattice of one picture, a cliff cracks, no bricks. A pixel reads
// one, both where they cross. (One wider step: with two, a leaf is a tree.) Always uses hardware derivatives (parted = false) so warps never compile or serialize textureSampleLevel.
fn groundRead_(name: i32, at: SurfaceAt, is: SurfacePlane_, q: vec3f, m: f32, wide: f32, r: f32, laid: vec2f, laidFar: vec2f) -> Surface {
  let w = select(m, wide, r <= ${TO}.0);
  let s = surfaceOne_(name, at, is, q, w, laid, false);
  if (r >= ${FROM}.0 || r <= ${TO}.0) { return s; }
  let o = surfaceOne_(name, at, is, q, wide, laidFar, false); let u = smoothstep(0.0, 1.0, (${Math.log2(FROM).toFixed(4)} - log2(r)) * ${(1 / Math.log2(FROM / TO)).toFixed(4)});
  return Surface(mix(s.color, o.color, u), normalize(mix(s.normal, o.normal, u)), mix(s.roughness, o.roughness, u), mix(s.metalness, o.metalness, u), mix(s.height, o.height, u));
}
const groundAlone_ = ${((1 - SEAM) / 4).toFixed(4)};
// Linking the dominant layer alone drops the second projection, height
// blend and all warp and distance sampling from the direct shader.
fn groundLayers__plainer(base: Surface, at: SurfaceAt, is: SurfacePlane_, p: vec3f, q: vec3f, whole: bool, pair: vec2i, size: vec2f, share: f32) -> Surface {
  let top = u32(pair.y >= 0 && share >= 0.5); let k = pair[top];
  if (k < 0) { return base; }
  return surfaceOne_(groundLayer_[k], at, is, q, groundWide_(k, size[top]), vec2f(), false);
}
fn groundLayers_(base: Surface, at: SurfaceAt, is: SurfacePlane_, p: vec3f, q: vec3f, whole: bool, pair: vec2i, size: vec2f, share: f32) -> Surface {
  // A stored material can still run on a slow GPU. It needs the same
  // dominant layer. Both numbers are constants for this program.
  if (gpuBenchmark > ${Math.min(dear.benchmark, 3.4028234e38)}) {
    return groundLayers__plainer(base, at, is, p, q, whole, pair, size, share);
  }
  let n = at.normal; var s = base;
  let x = pair.x; var y = pair.y; let mx = size.x; var my = size.y; var t = share;
  // (WHERE TWO OF THE SIX PLANES FACE A SLOPE NEARLY ALIKE THE ONE SURFACE THERE IS READ BY BOTH, the higher over, as two surfaces are: laid by the nearer alone it broke at a straight line across a bank.
  // other: the plane nearest to the slope leaned off the first; its share is a half where they face it alike and none a sixteenth apart, the level one (5) ahead by its lead, as surfaceLies_ has it; near a plane's own way the other is itself.
  // When is.id == 5 and abs(n.y) > 0.912, abs(n.y) - (abs(n.y) + sqrt(1 - n.y^2)) * SQRT1_2 + 0.06 > (0.5 - groundAlone_) / 8 = 0.03375, so tp <= groundAlone_ always.)
  var other = is; var same = false;
  if (x >= 0 && y < 0 && !(is.id == 5.0 && abs(n.y) > 0.912)) {
    let out = cross(is.x, is.y); let cand = surfacePlane_(n - 0.24 * out * sign(dot(n, out)));
    let tp = 0.5 - abs(abs(dot(n, out)) - abs(dot(n, cross(cand.x, cand.y))) + ${leads("abs(n.y)")} * select(-1.0, 1.0, is.id == 5.0)) * 8.0;
    if (tp > groundAlone_ && cand.id != is.id) { other = cand; t = tp; y = x; my = mx; same = true; }
  }
  ${SPREAD("x")}
  var laidX = vec2f(); var laidXFar = vec2f();
  if (x >= 0) {
    let lx = groundLayer_[x];
    laidX = groundWarp_(lx, at, p, select(px, wx, rx <= ${TO}.0), whole);
    if (rx < ${FROM}.0 && rx > ${TO}.0) { laidXFar = groundWarp_(lx, at, p, wx, whole); }
    s = groundRead_(lx, at, is, q, px, wx, rx, laidX, laidXFar);
  }
  if (y >= 0) {
    // A second projection shares the first layer and warp. Both kinds of seam sample and blend together.
    ${SPREAD("y")}
    let ly = groundLayer_[y]; var laidY = laidX; var laidYFar = laidXFar;
    if (!same) {
      laidY = groundWarp_(ly, at, p, select(py, wy, ry <= ${TO}.0), whole);
      if (ry < ${FROM}.0 && ry > ${TO}.0) { laidYFar = groundWarp_(ly, at, p, wy, whole); }
    }
    s = surfaceOver_(s, groundRead_(ly, at, other, q, py, wy, ry, laidY, laidYFar), t, ${SEAM});
  }
  return s;
}
// groundAll_: THE TWO THAT SHOW MOST AT A PIXEL, the later over the former: four reads, two for one alone (twice where it crosses to its wider). One no
// heights would let show, under a share of ALONE, is not read (surfaceOver_: its highest under the other's lowest by SEAM). ONE NAME (one: its last share all that is read, or its corners' same name)
// CHOOSES NOTHING: the choice is one branch. AHEAD: UNDER WHAT COVERS IT WHOLE NO RULE IS ASKED AT A PIXEL, unless her shader asks groundIs.
fn groundAll_(own: Surface, c: VertexOutput, meters: vec3f, bare: i32) -> Surface {
  // (one wholly shut is sent a fifth of the light from all round)
  let open = groundOpen_(c); occlusion(open);
  let n = normalize(c.normal); let grown = geometryGrows(c.at, n); var d = -1; var td = 1.0;
  ${!LIES ? "" : AHEAD ? `var a = bare; var b = -1; var f = -1; var ta = 0.0; var tb = 0.0; var e = -1; var te = 0.0;
  if (grown.a > 0.0) { ${SAID}
    ${TWO("e", "te", "if (e >= 0) { d = e; td = te; } ")} }` : `${SAID}
  ${NAMES.slice(0, SHARES).map((name, k) => `if (m[${k}] > 0.0) { d = ${k}; td = m[${k}]; }`).join(" ")}`}
  // (a vertex's names, the low bits of 2^23 more: a corner of none, 255, wears what lies most, or bare's: the first or her paint)
  let l = groundNames_(c.made); let one = l.x == l.y && l.x == l.z && (l.x < 255 || td >= 1.0 - groundAlone_);
  var x = select(l.x, max(bare, d), l.x == 255); var y = -1; var mx = select(meters.x, meters.z, one && l.x == 255 && td < 0.999); var my = meters.y; var t = 0.0; groundIs_ = x; groundSaid_ = true;
  if (!one) {
    ${AHEAD ? "d = e; td = te;" : `var a = bare; var b = -1; var f = -1; var ta = 0.0; var tb = 0.0; d = -1; td = 0.0;
    ${!LIES ? "" : TWO("d", "td")}`}
    // (f: the last whole share: none before it shows. 0.999: one is a hair under 1 across a face)
    if (l.x + l.y + l.z < 765) {
      let top = select(select(a, b, tb >= 0.5), d, td >= 0.5); let o = select(l, vec3i(top), l == vec3i(255)); let w = groundAt_(c, o);
      a = o.x; b = select(-1, o.y, w.y > 0.004); tb = select(0.0, w.y / max(w.x + w.y, 0.0001), b >= 0); d = select(-1, o.z, w.z > 0.004); td = w.z;
    }
    x = a; y = b; t = tb;
    if (d >= 0) {
      let sb = tb * (1.0 - td); let sa = 1.0 - td - sb; let low = b < 0 || (sb <= sa && sb <= td);
      if (low || sa <= td) { if (!low) { x = b; mx = meters.y; } y = d; my = meters.z; t = td / max(select(sb, sa, low) + td, 0.0001); }
    }
    groundIs_ = select(x, y, t >= 0.5);
    if (t >= 1.0 - groundAlone_) { x = y; mx = my; y = -1; } else if (t <= groundAlone_) { y = -1; }
  }
  // (far off, under whole cover, no surface of its own is read: it lies as the ground does. Of no way at all, the cover's blades leaned level toward the sun, and wide pieces of a lawn seen from above were lit from their backs, black)
  var s = own; if (grown.a <= 0.0) { x = -1; y = -1; s.normal = n; }
  // (p: its place, whole turns of 65,536 m left out: a place that far out is said in steps a blade is thinner than)
  let p = rel_ + vec3f((camera.origin << vec3u(16u)) >> vec3u(16u));
  let at = SurfaceAt(c.at, n, mat3x3f(), ${RELIEF}, false, pixels(1.0, c.at), false); let slope = cross(dpdxFine(rel_), dpdyFine(rel_)); let is = surfaceFaced_(n, slope * inverseSqrt(max(dot(slope, slope), 1e-24)));
  // (A CUBE'S OWN FACE WEARS ITS PICTURE WHOLE: unbent, begun at the cube's edge, near and far)
  let whole = c.share.x > 1.5; let q = select(p, p + ${CELL / 2}, whole);
  s = groundLayers_(s, at, is, p, q, whole, vec2i(x, y), vec2f(mx, my), t);
  let gaze = select(camera.forward, c.at - camera.at, camera.fov > 0.0);
  let filtered = surfaceFiltered_(s);
  if (x >= 0 || y >= 0) { s = filtered; }
  // (a picture's bumps lean a normal edge-on at most, or a block's side is lit from its back. gaze: the linker's and surfaceLevel_'s words, one sum)
  if (x >= 0) { let past = dot(s.normal, gaze); if (past > 0.0) { s.normal = normalize(s.normal - gaze * (past / dot(gaze, gaze))); } }
  // (its shade: its slope's, its lit facing's as far as covered)
  if (grown.a < 1.0) { s.color = grown.rgb + s.color * grown.a; s.roughness = mix(1.0, s.roughness, grown.a); s.metalness *= grown.a; s.normal = geometryLeans(s.normal, c.at); shadeNormal_(mix(n, s.normal, 1.0 - grown.a)); } else { shadeNormal_(n); }
  return s;
}`}
fn groundWide(c: VertexOutput, first: i32, meters: vec3f) -> Surface { return groundAll_(Surface(), c, meters, 0); }
fn ground(c: VertexOutput, first: i32, meters: f32) -> Surface { return groundAll_(Surface(), c, vec3f(meters), 0); }
fn groundOver(a: Surface, c: VertexOutput, meters: f32) -> Surface { return groundAll_(a, c, vec3f(meters), -1); }
`;

;$run.rule=2;$module("land/land.js",$m,{"step":"tool"});
