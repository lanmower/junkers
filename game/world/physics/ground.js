import{WeakRef}from"../../../spawn/core/weak.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{intersectingAt as $intersectingAt,module as $module,time}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./ground.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("physics/ground.js",344,0);






import { S, ARG, MET, SINK, BALL, CAPSULE, BOX, HULL, TRI, STATIC, KINEMATIC, DYNAMIC, FLAT, TOLD, turned } from "./core.js";
import { VM, FM, EM, LM, BOX_FACES } from "./break.js";
import { H } from "./hull.js";
import { LAND } from "../land/words.js";
import { STOOD } from "./stood.js";
import { met, slope } from "../ray/land.js";
import { ROUND } from "../ray/round.js";
import { RING, BROAD, ring } from "../ray/ring.js";
import { FORE, fore } from "../ray/fore.js";
import { along, grown } from "./walk.js";
import { AHEAD, held as cubeIn, holds as keepOf, lapses, remember, rests as restsIn, spent } from "./cubes.js";
import { celled, cellOf, packTris, terrain } from "./celling.js";














const cubeOf = (field, space, ix, iy, iz, side, n, solid) => ({ field, space, ix, iy, iz, x: ix * side, y: iy * side, z: iz * side, n, solid, used: 0, met: 0, stale: false, queued: false, asked: null, part: null });

const fieldOf = (p) => { const f = { side: p.side, grid: p.grid, of: p, cells: Math.max(1, Math.min(8, Math.round(p.side * 2))), n: 0, one: null, ref: null }; f.one = [f]; f.ref = new WeakRef(f); return f; };

const tract = (side, cells) => ({ mesh: undefined, props: undefined, side, cell: 0, cells, places: new Map() });
export const G = { laid: Object.keys({ ...cubeOf(), ...fieldOf({ side: 1 }), ...keepOf() }), stamp: 0, touch: 0, heard: 0, told: null, fields: [], came: [], stale: [], borne: [], kept: new Set(), bound: new Set(), fresh: [], stands: tract(2, 4) };

S.faces = true;
S.from = S.hand = new Float64Array(0);
let NONE32 = new Float32Array(0);
const fields = G.fields, came = G.came, STALE = G.stale, borne = G.borne, kept = G.kept, bound = G.bound, STANDS = G.stands, NOCUBE = { n: 0, part: null };
let AT = new Float64Array(3), LOC = new Float64Array(9);

let generation = 0;
export function begins(was) { if (was?.fields.includes(was.stands)) STOOD.stale = [1]; generation++; turned1++; kept1++; ASKED_OF.clear(); borne.length = 0; kept.clear(); bound.clear(); }
export function bears(L, p) {
  if (p.by !== G) { p.by = G; p.K = keepOf(); p.laid = fieldOf(p); }
  const f = p.laid;
  if (borne[L] === f) return;
  unbears(L);
  borne[L] = f; if (!bound.has(f)) { f.n = 0; bound.add(f); kept.delete(f.ref); }
  $z(f.n += $adds(1));
}
export function unbears(L) { const f = borne[L]; if (f !== undefined && f !== null) { if ($z(f.n -= $adds(1)) === 0) { bound.delete(f); kept.add(f.ref); } borne[L] = null; } }

function to(L, x, y, z, w) {
  const X = S.x, R = S.R, l3 = L * 3, l9 = L * 9, qx = x - w * X[l3], qy = y - w * X[l3 + 1], qz = z - w * X[l3 + 2];
  AT[0] = qx * R[l9] + qy * R[l9 + 1] + qz * R[l9 + 2]; AT[1] = qx * R[l9 + 3] + qy * R[l9 + 4] + qz * R[l9 + 5]; AT[2] = qx * R[l9 + 6] + qy * R[l9 + 7] + qz * R[l9 + 8];
}
const here = (L, k, w) => to(L, LINE[k], LINE[k + 1], LINE[k + 2], w);
function back(L, o) {
  const R = S.R, l9 = L * 9, x = o[0], y = o[1], z = o[2];
  o[0] = x * R[l9] + y * R[l9 + 3] + z * R[l9 + 6]; o[1] = x * R[l9 + 1] + y * R[l9 + 4] + z * R[l9 + 7]; o[2] = x * R[l9 + 2] + y * R[l9 + 5] + z * R[l9 + 8];
}

export const CUTS = [];


const WIDE = 4096;



export function sets() {
  if (LAND.mesh === null) return false;
  HEARD.clear();
  let f = fields[0]; const side = LAND.side();
  if (f !== undefined && f.side === side) every(f);
  else { if (f !== undefined) f.places.forEach((cubes, space) => { for (const e of cubes.values()) { woken(f, space, e); empties(e); } }); f = fields[0] = tract(side, 8); kept1++; }
  f.mesh = LAND.mesh; f.props = LAND.props(); f.cell = LAND.cell(side, 1);
  return true;
}

const LATE = (G.late ??= new Set());

let kept1 = 0;
const ages = (e) => { e.stale = true; if (e.part !== null) e.part = 0; kept1++; }, stales = (e) => { if (!e.queued) STALE.push(e); e.queued = true; ages(e); };
const every = (f) => f.places.forEach((cubes) => { for (const e of cubes.values()) stales(e); });

const number = (ix, iy, iz) => { const a = ix + 512, b = iy + 512, c = iz + 512; return (a & 1023 | (b & 1023) << 10 | (c & 1023) << 20) + (a >> 10 & 127 | (b >> 10 & 127) << 7 | (c >> 10 & 127) << 14) * 2 ** 30; };

function gives(f, space, x, y, z, n, wide = n * f.side / f.cells, tall) { try { return f === STANDS ? STOOD.gives(space, x, y, z, wide, tall) : LAND.faces(space, x, y, z, n); } catch (e) { hears(e); return f === STANDS ? NONE32 : null; } }

const HEARD = new Set(), hears = (e) => { if (e?.name !== "" && !HEARD.has(e?.name)) { HEARD.add(e?.name); Promise.reject(e); } };



const isKept = (e) => (e.field === STANDS || e.field.mesh === LAND.mesh) && e.field.places.get(e.space)?.get(number(e.ix, e.iy, e.iz)) === e;

const due = ({ e, asked }) => e.asked === asked && ((e.asked = null), isKept(e));
function sends(e) {
  const f = e.field, s = f.side, asked = (e.asked = {}), job = { e, asked };
  e.stale = false;
  if (f !== STANDS) return void gpu.mesh(f.mesh, { space: e.space, x: e.x, y: e.y, z: e.z, size: s }, 0).then((n) => (n === 0 ? { vertices: NONE32 } : gpu.readMesh(n))).then((got) => {
    if (!due(job)) return;
    if (got === null) return void sends(e);
    if (got.vertices.length === 0) return void homes(e, laysIn({ field: f }, got.vertices));
    e.asked = asked;
    const began = generation;
    return terrain(got.vertices, s, f.cells).then(
      packed => { if (began === generation && due(job)) homes(e, packed); },
      () => { if (began === generation && due(job)) e.stale = true; });

  }, (o) => { if (due(job)) hears(o); });
  LATE.add(e);
  STOOD.asks([e.space, e.x, e.y, e.z, e.x + s, e.y + s, e.z + s], (cut) => {
    if (!due(job)) return;
    if (cut === null) return void (e.part ??= 0);
    const give = () => { let v; while ((v = cut()) === undefined); if (!cut.late) LATE.delete(e); return v; };
    if (e.part !== null) e.part = give; else homes(e, laysIn({ field: f }, give()));
  });
}



const HERE = 3, SPARE = 1e6; let eased = 0, home = 0;
const empties = (e) => { if (e.tris?.length) e.tris.buffer.transfer?.(0); e.tris = NONE32; e.n = 0; };
function eases(n) {
  const t = time.now | 0; if (t < eased) eased = t;
  if ((home += n) < SPARE || t - eased < HERE) return;
  fields.forEach((f) => f.places.forEach((cubes) => lapses(cubes, eased, null, empties)));
  eased = t; home = 0; kept1++;
}


function homes(e, built) {
  const f = e.field, was = e.part === null, met = e.part !== 0;
  if (was && same(e, built)) return;
  empties(e); e.part = e.seen = e.ids = null; Object.assign(e, built); eases(e.n);
  e.solid = e.n === 0 && filled(e);
  if (was || (met && f.props)) woken(f, e.space, e, f.props ? 3 : 1);
}

function partly(e, x0, y0, z0, x1, y1, z1) {
  const f = e.field, C = f.cells, h = f.side / C, P = e.part, at = (v) => cellOf(v / h, C);
  let i0 = at(x0 - e.x), j0 = at(y0 - e.y), k0 = at(z0 - e.z), i1 = at(x1 - e.x), j1 = at(y1 - e.y), k1 = at(z1 - e.z);
  if (P?.[3]) {
    const m = P[3] - 1;
    if (i0 >= P[0] && j0 >= P[1] && k0 >= P[2] && i1 <= P[0] + m && j1 <= P[1] + m && k1 <= P[2] + m) return true;
    i0 = Math.min(i0, P[0]); j0 = Math.min(j0, P[1]); k0 = Math.min(k0, P[2]); i1 = Math.max(i1, P[0] + m); j1 = Math.max(j1, P[1] + m); k1 = Math.max(k1, P[2] + m);
  }
  let n = Math.max(i1 - i0, j1 - j0, k1 - k0) + 1; if (n > C / 2) n = C;
  i0 = Math.min(i0, C - n); j0 = Math.min(j0, C - n); k0 = Math.min(k0, C - n);
  const c0 = spent.ms(), from = gives(f, e.space, e.x + i0 * h, e.y + j0 * h, e.z + k0 * h, n);
  spent.took += spent.ms() - c0;
  if (from !== null) { e.part = n === C ? null : [i0, j0, k0, n]; laysIn(e, from, null, 1e-9, i0 * h, j0 * h, k0 * h); }
  return from !== null;
}

const UNKEPT = cubeOf();
function passes(f, space, i, j, k) {
  const e = UNKEPT, s = f.side; e.field = f; e.space = space; e.x = i * s; e.y = j * s; e.z = k * s; e.part = 0;
  return partly(e, e.x, e.y, e.z, e.x + s, e.y + s, e.z + s) && e.n === 0 && !e.solid && !(f === STANDS && STOOD.owed);
}

function same(o, { n, tris }) {
  if (o.n !== n) return false;
  for (let i = 0; i < n * 9; i++) if (o.tris[i] !== tris[i]) return false;
  return n !== 0 || o.solid === filled(o);
}

function filled(e) { const f = e.field, h = f.side / 2; return f.mesh !== undefined && sunk(e.space, e.x + h, e.y + h, e.z + h) > 0; }
function woken(f, space, e, kind = 1) { fresh(space, e.x, e.y - f.side, e.z, e.x + f.side, e.y + f.side, e.z + f.side); came.push(space, e.x, e.y, e.z, f.side, kind); }

function laysIn(e, from, ids = null, room = 1e-9, ox = 0, oy = 0, oz = 0) {
  const c0 = spent.ms(), f = e.field;
  packTris(from, ids, room, ox, oy, oz, f.side, f.cells, e);
  e.seen = null;
  
  e.solid = e.n === 0 && e.part === null && filled(e);
  spent.took += spent.ms() - c0;
  return e;
}

const comes = (e, now) => { if (e.stale && e.asked === null) sends(e); e.used = now | 0; return e; };
function cubeAt(f, space, ix, iy, iz, now, ahead = false) {
  
  if (f === STANDS && STOOD.gives === null) return NOCUBE;
  
  
  if (f.of !== undefined) {
    const g = f.grid, a = ix - g[0], b = iy - g[1], c = iz - g[2];
    if (a < 0 || b < 0 || c < 0 || a >= g[3] || b >= g[4] || c >= g[5]) return NOCUBE;
    const e = cubeIn(f.of, ix, iy, iz, time.now), side = f.side;
    return (e.laid ??= e.length === 0 ? NOCUBE : laysIn(cubeOf(f, 0, ix, iy, iz, side), f.of.K.v, e, SEAM * SEAM, -ix * side, -iy * side, -iz * side));
  }
  let cubes = f.places.get(space), e = cubes === undefined ? undefined : cubes.get(number(ix, iy, iz));
  
  if (e !== undefined && (e.ix !== ix || e.iy !== iy || e.iz !== iz)) { e = undefined; kept1++; }
  const P = e?.part; if (typeof P === "function" && !ahead) { e.part = null; laysIn(e, P()); }
  if (now === undefined) return e;
  if (e === undefined) {
    if (cubes === undefined) f.places.set(space, (cubes = new Map()));
    const k = number(ix, iy, iz), m = cubes.size; cubes.set(k, (e = cubeOf(f, space, ix, iy, iz, f.side, 0, false))); if (cubes.size > m) remember(cubes, k, now | 0);
    e.stale = true; e.part = 0;
  }
  return comes(e, now);
}















const KEPT = 60, ASKED_STEPS = 4, ASKED_FIELDS = 2, ASKED_FIELD = 2 + ASKED_STEPS * 6, ASKED_N = 2 + ASKED_FIELDS * ASKED_FIELD;
let NEXT = new Int32Array(ASKED_STEPS * 6), ASKED = new Int32Array(0), ASKED_AT = new Float64Array(0);
const ASKED_OF = new Map(), WAS = new Int32Array(6);

function asked(o, m, i0, i1, j0, j1, k0, k1) {
  for (; m > 0; m--, o += 6) if (i0 >= ASKED[o] && i1 <= ASKED[o + 1] && j0 >= ASKED[o + 2] && j1 <= ASKED[o + 3] && k0 >= ASKED[o + 4] && k1 <= ASKED[o + 5]) return true;
  return false;
}
export function ready(b, QT, from, span, now, most, slot) {
  const a = b * 3, space = S.space[b], pos = S.x, r = S.rad[b];
  turned(b, true); course(b, QT[10]);
  const x = pos[a] + BW[0] * from, y = pos[a + 1] + BW[1] * from, z = pos[a + 2] + BW[2] * from;
  const dx = BW[0] * span, dy = BW[1] * span, dz = BW[2] * span, far = NEAR[3] * span;
  let here = true, met = true;
  if (!(far < 8e6 && r < 8e6 && Math.abs(+x) + Math.abs(+y) + Math.abs(+z) < 2.6e7)) return true;
  const spin = spins() * (from + span) * r;
  const hx = Math.min(r, HALF[0] + spin) + 0.07, hy = Math.min(r, HALF[1] + spin) + 0.07, hz = Math.min(r, HALF[2] + spin) + 0.07;
  const stamp = kept1 & 0x3fffffff, aside = Math.abs(BW[0]) + Math.abs(BW[2]), wide = aside + Math.max(hx, hz), tall = Math.abs(BW[1]) + hy;
  let whole = true, row = -1, at = -1;
  if (slot >= 0) {
    row = ASKED_OF.get(slot); if (row === undefined) ASKED_OF.set(slot, (row = ASKED_OF.size));
    at = row * ASKED_N;
    if (at + ASKED_N > ASKED.length) { const a = new Int32Array(Math.max(2 * ASKED.length, at + ASKED_N)), t = new Float64Array(a.length / ASKED_N); a.fill(-1); a.set(ASKED); t.set(ASKED_AT); ASKED = a; ASKED_AT = t; }
    if (!(ASKED[at] === stamp && ASKED[at + 1] === space && now >= ASKED_AT[row] && now - ASKED_AT[row] < KEPT / 2)) for (let q = 0; q < ASKED_FIELDS; q++) ASKED[at + 2 + q * ASKED_FIELD] = 0;
  }
  field: for (let q = 0; q < fields.length; q++) {
    const f = fields[q], inv = 1 / f.side, n = Math.ceil(far * inv) || 1, sx = dx / n, sy = dy / n, sz = dz / n;
    const o = at >= 0 && q < ASKED_FIELDS ? at + 2 + q * ASKED_FIELD : -1, m = o >= 0 ? ASKED[o] : 0, deep = m > 0 && ASKED[o + 1] === 1;
    let keeps = o >= 0 && n <= ASKED_STEPS, solid = false;
    WAS[1] = WAS[0] - 1;
    
    for (let s = 0; s < n; s++) {
      const ax = x + sx * s, ay = y + sy * s, az = z + sz * s, x0 = ax + Math.min(sx, 0) - hx, y0 = ay + Math.min(sy, 0) - hy, z0 = az + Math.min(sz, 0) - hz, x1 = ax + Math.max(sx, 0) + hx, y1 = ay + Math.max(sy, 0) + hy, z1 = az + Math.max(sz, 0) + hz;
      const i0 = Math.floor(x0 * inv), i1 = Math.floor(x1 * inv), j0 = Math.floor(y0 * inv), j1 = Math.floor(y1 * inv), k0 = Math.floor(z0 * inv), k1 = Math.floor(z1 * inv);
      if (!((i1 - i0 + 1) * (j1 - j0 + 1) * (k1 - k0 + 1) * n <= WIDE)) { keeps = false; break; }
      if (s === 0 && f === STANDS && clear(space, x + dx - wide, y + dy - tall, z + dz - wide, 2 * wide, 2 * tall, Math.abs(BW[1]) - aside)) continue field;
      if (keeps) { const b = s * 6; NEXT[b] = i0; NEXT[b + 1] = i1; NEXT[b + 2] = j0; NEXT[b + 3] = j1; NEXT[b + 4] = k0; NEXT[b + 5] = k1; }
      
      if (m > 0 && asked(o + 2, m, i0, i1, j0, j1, k0, k1)) { whole = false; if (deep) { met = 2; solid = true; } continue; }
      if (q + s === 0) {
        const e = cubeAt(f, space, Math.floor(x * inv), Math.floor(y * inv), Math.floor(z * inv), now, from > 0);
        
        if (most > 0 && e.part !== null && f.mesh !== undefined && sunk(space, x, y, z) > 0) partly(e, e.x, e.y, e.z, e.x + f.side, e.y + f.side, e.z + f.side);
        if (e.solid) return 2;
      }
      for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        if (m > 0 && asked(o + 2, m, i, i, j, j, k, k)) { whole = false; if (deep) { met = 2; solid = true; } continue; }
        if (most > 0 && n > 1 && cubeAt(f, space, i, j, k) === undefined && ((i >= WAS[0] && i <= WAS[1] && j >= WAS[2] && j <= WAS[3] && k >= WAS[4] && k <= WAS[5]) || passes(f, space, i, j, k))) { keeps = false; continue; }
        const e = cubeAt(f, space, i, j, k, now, from > 0);
        e.lain = true;
        if (e.part !== null && most > 0 && !partly(e, x0, y0, z0, x1, y1, z1)) here = false;
        if (e.solid) { met = 2; solid = true; } if ((e.part !== null && (from === 0 || typeof e.part !== "function")) || e.stale) keeps = false;
      }
      WAS[0] = i0; WAS[1] = i1; WAS[2] = j0; WAS[3] = j1; WAS[4] = k0; WAS[5] = k1;
    }
    if (o >= 0) { ASKED[o] = keeps ? n : 0; ASKED[o + 1] = solid ? 1 : 0; if (keeps) ASKED.set(NEXT, o + 2); }
  }
  if (at >= 0) { ASKED[at] = kept1 & 0x3fffffff; ASKED[at + 1] = space; if (whole) ASKED_AT[row] = now; }
  return here && met;
}

export const readyOf = () => true;







const FRESH = G.fresh, CAPPED = new Map();
let turned1 = 0;
function fresh(space, x0, y0, z0, x1, y1, z1) {
  const now = time.now;
  for (let k = FRESH.length - 1; k >= 0; k--) if (now - FRESH[k][7] > 3) FRESH.splice(k, 1);
  FRESH.push([space, x0, y0, z0, x1, y1, z1, now]);
}
export function changed(space, x0, y0, z0, x1, y1, z1) {
  turned1++;
  fresh(space, x0, y0, z0, x1, y1, z1);
  for (let q = 0; q < fields.length; q++) boxed(fields[q], space, x0, y0, z0, x1, y1, z1);
}

function boxed(f, space, x0, y0, z0, x1, y1, z1) {
  const cubes = f.places.get(space);
  if (cubes === undefined) return 0;
  const side = f.side, pad = side / 4, inv = 1 / side, i0 = Math.floor((x0 - pad) * inv), i1 = Math.floor((x1 + pad) * inv), j0 = Math.floor((y0 - pad) * inv), j1 = Math.floor((y1 + pad) * inv), k0 = Math.floor((z0 - pad) * inv), k1 = Math.floor((z1 + pad) * inv);
  let n = 0;
  
  if ((i1 - i0 + 1) * (j1 - j0 + 1) * (k1 - k0 + 1) > cubes.size) { for (const e of cubes.values()) if (e.ix >= i0 && e.ix <= i1 && e.iy >= j0 && e.iy <= j1 && e.iz >= k0 && e.iz <= k1) { stales(e); n++; } }
  else for (let c = 0; c <= k1 - k0; c++) for (let a = 0; a <= i1 - i0; a++) for (let b = 0; b <= j1 - j0; b++) { const i = i0 + a, j = j0 + b, k = k0 + c, e = cubes.get(number(i, j, k)); if (e !== undefined && e.ix === i && e.iy === j && e.iz === k) { stales(e); n++; } }
  return n;
}

export function again(mesh, c) {
  const f = fields[0];
  if (f === undefined || f.mesh !== mesh || c.size < f.side) return;
  turned1++;
  const side = f.side, n = boxed(f, c.space, c.x + side / 4, c.y + side / 4, c.z + side / 4, c.x + c.size - side / 2, c.y + c.size - side / 2, c.z + c.size - side / 2);
  if (n < (c.size / side) ** 3) came.push(c.space, c.x, c.y, c.z, c.size, 1);
}
export function landed(stirs, over) {const $q=$run.rule,$t=$run.thing;let $r=$q;try{
  
  const S = STOOD.stale;
  if (G.told !== S && S.length !== 0) {
    G.told = S; if (!fields.includes(STANDS)) fields.push(STANDS);
    every(STANDS);
  }
  
  if (STOOD.came !== G.heard) { G.heard = STOOD.came; for (const e of LATE) if (e.lain) stales(e); else ages(e); }
  
  if (STOOD.gives === null && STANDS.places.size !== 0) {
    STANDS.places.forEach((cubes, space) => { for (const e of cubes.values()) { if (e.n > 0) came.push(space, e.x, e.y, e.z, STANDS.side, 1); empties(e); } });
    STANDS.places.clear(); kept1++;
  }
  
  for (const e of STALE) {$run.rule=$r;
    const h = e.field.side / 2, x = e.x + h, y = e.y + h, z = e.z + h;
    e.queued = false;
    if (isKept(e)) {for (const t of $intersectingAt($s0, [e.space, x, y, z, x, y, z, h * 1.7320508], "size", "physics/body")) {let $g0=$run.rule=$runs($run.thing=t); comes(e, time.now); {$run.rule=$r=$g0;break;} };$run.rule=$r;$run.thing=$t;}
  };$run.rule=$r;
  STALE.length = 0;
  const any = came.length !== 0;
  for (let k = 0; k < came.length; k += 6) { const h = came[k + 4] * 0.5; stirs.push(came[k], came[k + 1] + h, came[k + 2] + h, came[k + 3] + h, h * 1.7320508 + over, came[k + 5]); }
  came.length = 0;
  return any;
}finally{$run.rule=$q;$run.thing=$t}}

const CORNERS = [0, 0, 0, 0, 0, 0];
export function news(t, from, box) {
  const n = LAND.news(t, from, CORNERS);
  box[0] = t.at.space; for (let a = 0; a < 3; a++) { box[1 + a] = (CORNERS[a] + CORNERS[3 + a]) / 2; box[4 + a] = (CORNERS[3 + a] - CORNERS[a]) / 2; }
  return n;
}
let rested = 0;
function rest(f) {
  if (f.of !== undefined) { if (restsIn(f.of, rested) && !f.n) kept.delete(f.ref); }
  else for (const cubes of f.places.values()) if (lapses(cubes, rested)) kept1++;
}
const weak = (ref) => { const f = ref.deref(); if (f === undefined) kept.delete(ref); else rest(f); };

export function rests(now) { PASSED.fill(0); rested = (now | 0) - KEPT; fields.forEach(rest); bound.forEach(rest); kept.forEach(weak); for (const e of LATE) if (!isKept(e)) LATE.delete(e); kept1 = kept1; ASKED = ASKED; ASKED_AT = ASKED_AT; turned1 = turned1; PART = PART; nigh = nigh; onward = onward; TR = TR; TL = TL; TN = TN; TF = TF; TM = TM; TS = TS; LN = LN; LG = LG; LW = LW; LD = LD; RD = RD; fine = fine; GN = GN; GT = GT; GS = GS; GO = GO; goN = goN; sought = sought; FS = FS; FN = FN; FB = FB; FW = FW; FH = FH; FOF = FOF; FL = FL; fewed = fewed; VIS = VIS; seenN = seenN; seenAt = seenAt; visStamp = visStamp; lastBar = lastBar; A1 = A1; A2 = A2; I1 = I1; I2 = I2; FAR = FAR; AS = AS; EV = EV; TK = TK; TH = TH; FP = FP; }

















const SEAM = 1e-3, LIES = 2 * SINK, EDGED = 2 * SEAM - SINK;
let KEYS = new Int32Array(4), WAYS = new Float64Array(12), BW = new Float64Array(3), BD = new Float64Array(3), BT = new Float64Array(3), BA = new Float64Array(3), RM = new Float64Array(9), RT = new Float64Array(9), AD = new Float64Array(7), P3 = new Float64Array(3), WAY = new Float64Array(3), US = new Float64Array(4), PLANE = new Float64Array(4);

const spins = () => Math.sqrt(BT[0] * BT[0] + BT[1] * BT[1] + BT[2] * BT[2]);
const SEEN_N = 8;
let CO = new Float64Array(9), CN = new Float64Array(4), Q = new Float64Array(3), SP = new Float64Array(6), WHEN = new Float64Array(5), MORE = new Float64Array(1), NEAR = new Float64Array(5), BACK = new Float64Array(5 * 8), IN = new Float64Array(9), AX = new Float64Array(9), HALF = new Float64Array(3), SEEN = new Float64Array(5 * SEEN_N), LID = new Float64Array(4), NIGH = new Int32Array(3), VIS = new Int32Array(64), seenN = 0, seenAt = 0, visStamp = 0, lastBar = -1;


const LANDS = 0, BOTH = 1, FACE = 2, AWAY = 3;

const ALONG = -0.9998;

const ringed = (p) => { let at = 0; for (let i = 0, f = 0; i < BOX_FACES.length; i += BOX_FACES[i] + 1, f++) { p.fs[f * 2] = at; p.fs[f * 2 + 1] = BOX_FACES[i]; for (let k = 1; k <= BOX_FACES[i]; k++) p.loop[at++] = BOX_FACES[i + k]; } p.nv = 8; p.nf = 6; return p; };
const part = () => ({ nv: 0, nf: 0, ne: 0, F: 0, L: 0, v: new Float64Array(3 * VM), p: new Float64Array(4 * FM), fs: new Int32Array(2 * FM), loop: new Int32Array(LM), e: new Float64Array(3 * EM) }), SOLID = part(), BOXED = ringed(part());
let SEP = new Float64Array(FM), PIECE = new Float64Array(3 * 96), TOP = new Float64Array(FM), SIDES = new Float64Array(6), PART = BOXED, spun = false, low = false, raised = false, nc = 0, nk = 0, nt = 0, nl = 0, held = -1, heldIn = -1, nigh = SEAM, onward = 0;
let TR = new Float64Array(13 * 64), TL = new Int32Array(64), TN = new Int32Array(64), TF = new Int32Array(64), TM = new Int32Array(64), TS = new Float64Array(4 * 64), LN = new Int32Array(4), LG = new Int32Array(4), LW = new Float64Array(12), LD = new Float64Array(12), RD = new Float64Array(12);


const ROOM = 32, KEEP = 17, DEEP = 16, OUTS = [1, Math.SQRT1_2, 0, -Math.SQRT1_2, -1, -Math.SQRT1_2, 0, Math.SQRT1_2], MOST = ROOM * KEEP;
let CT = new Float64Array(8 * MOST), CL = new Int32Array(MOST), GROUP = new Int32Array(MOST), RC = new Int32Array(MOST), WK = new Int32Array(ROOM), WG = new Float64Array(9 * ROOM), WV = new Float64Array(KEEP * ROOM), WP = new Int32Array(KEEP * ROOM), ng = 0;

function adds(li, id) {
  const x = AD[0], y = AD[1], z = AD[2], l = li * 3;
  let px = AD[3], py = AD[4], pz = AD[5], gap = AD[6] - x * RD[l] - y * RD[l + 1] - z * RD[l + 2], g = 0, one = false;
  if (spun) { px = RM[0] * AD[3] + RM[3] * AD[4] + RM[6] * AD[5]; py = RM[1] * AD[3] + RM[4] * AD[4] + RM[7] * AD[5]; pz = RM[2] * AD[3] + RM[5] * AD[4] + RM[8] * AD[5]; gap -= x * (AD[3] - px) + y * (AD[4] - py) + z * (AD[5] - pz); }
  AD[3] = px; AD[4] = py; AD[5] = pz; AD[6] = gap;
  if (gap < NEAR[4]) NEAR[4] = gap;
  while (g < ng && !(WK[g] === li && WG[g * 9] * x + WG[g * 9 + 1] * y + WG[g * 9 + 2] * z > 0.99)) g++;
  if (g === ng) {
    
    if (ng < ROOM) ng++;
    else { g = 0; for (let k = 1; k < ROOM; k++) if (WV[k * KEEP + DEEP] < WV[g * KEEP + DEEP]) g = k; if (WV[g * KEEP + DEEP] >= -gap) return; for (let d = 0; d < KEEP; d++) lets(WP[g * KEEP + d]); }
    const o = g * 9, tx = x * x < 0.33 ? 0 : y, ty = x * x < 0.33 ? z : -x, tz = x * x < 0.33 ? -y : 0;
    WK[g] = li; WG[o] = x; WG[o + 1] = y; WG[o + 2] = z; WG[o + 3] = tx; WG[o + 4] = ty; WG[o + 5] = tz; WG[o + 6] = y * tz - z * ty; WG[o + 7] = z * tx - x * tz; WG[o + 8] = x * ty - y * tx;
    one = true;
  }
  const o = g * 9, t = WG[o + 3] * px + WG[o + 4] * py + WG[o + 5] * pz, s = WG[o + 6] * px + WG[o + 7] * py + WG[o + 8] * pz, rt = t * Math.SQRT1_2, rs = s * Math.SQRT1_2;
  
  ROUND8[0] = t; ROUND8[1] = rt + rs; ROUND8[2] = s; ROUND8[3] = rs - rt; ROUND8[4] = -t; ROUND8[5] = -rt - rs; ROUND8[6] = -s; ROUND8[7] = rt - rs;
  const first = g * KEEP, last = gap > SINK ? 8 : DEEP;
  let at = -1;
  
  if (one) {
    at = taken(li, id, g);
    for (let d = 0; d < DEEP; d++) { WV[first + d] = d < last ? ROUND8[d & 7] : -Infinity; WP[first + d] = d < last ? at : -1; }
    WV[first + DEEP] = -gap; WP[first + DEEP] = at; RC[at] = last + 1;
    return;
  }
  for (let d = 0; d < last; d++) { const v = ROUND8[d & 7], w = first + d; if (v > WV[w] + 1e-9) { if (at < 0) at = taken(li, id, g); lets(WP[w]); WV[w] = v; WP[w] = at; RC[at]++; } }
  const w = first + DEEP;
  if (-gap > WV[w] + 1e-9) { if (at < 0) at = taken(li, id, g); lets(WP[w]); WV[w] = -gap; WP[w] = at; RC[at]++; }
}
let ROUND8 = new Float64Array(8);

function taken(li, id, g) {
  let at = 0;
  points = true;
  while (RC[at] > 0) at++;
  if (at >= nc) nc = at + 1;
  const c = at * 8;
  CL[at] = li;
  CT.set(AD, c); CT[c + 7] = (id + g * 0x1000000) & 0x7fffffff;
  return at;
}
function lets(c) { if (c >= 0 && --RC[c] === 0) CL[c] = -1; }

function takesUp(k) {
  const o = k * 13, l = TL[k] * 3, x = RD[l], y = RD[l + 1], z = RD[l + 2];
  for (let c = 0; c < 9; c += 3) { CO[c] = TR[o + c] - x; CO[c + 1] = TR[o + c + 1] - y; CO[c + 2] = TR[o + c + 2] - z; }
  const nx = TR[o + 9], ny = TR[o + 10], nz = TR[o + 11], h = TR[o + 12] + nx * x + ny * y + nz * z, both = TF[k] === BOTH, s = h < 0 && both ? -1 : 1;
  CN[0] = nx * s; CN[1] = ny * s; CN[2] = nz * s; CN[3] = h * s;
}

function aside(k) {
  const o = k * 13, l = TL[k] * 3, near = NEAR[1];
  for (let a = 0; a < 3; a++) { const x = TR[o + a], y = TR[o + a + 3], z = TR[o + a + 6], d = RD[l + a]; if ((x > y ? (x > z ? x : z) : y > z ? y : z) - d < SIDES[a] - near || (x < y ? (x < z ? x : z) : y < z ? y : z) - d > SIDES[a + 3] + near) return true; }
  return false;
}

function within(o, fine) {
  const nx = TR[o + 9], ny = TR[o + 10], nz = TR[o + 11], x = P3[0], y = P3[1], z = P3[2], e2 = fine ? SEAM * SEAM * 0.01 : SEAM * SEAM;
  for (let i = 0; i < 3; i++) {
    const a = o + i * 3, b = o + ((i + 1) % 3) * 3, c = o + ((i + 2) % 3) * 3, ax = TR[a], ay = TR[a + 1], az = TR[a + 2], ex = TR[b] - ax, ey = TR[b + 1] - ay, ez = TR[b + 2] - az, mx = ny * ez - nz * ey, my = nz * ex - nx * ez, mz = nx * ey - ny * ex;
    const d = (mx * (x - ax) + my * (y - ay) + mz * (z - az)) * (mx * (TR[c] - ax) + my * (TR[c + 1] - ay) + mz * (TR[c + 2] - az) < 0 ? -1 : 1);
    if (d >= 0) continue;
    const l2 = ex * ex + ey * ey + ez * ez, s = ((x - ax) * ex + (y - ay) * ey + (z - az) * ez) / l2, over = s < 0 ? s : s > 1 ? s - 1 : 0;
    if (d * d > e2 * l2 || over * over * l2 > e2) return false;
  }
  return true;
}


const MANY = 128, LIST = [new Int32Array(1024), new Int32Array(1024)];
let REG = new Float64Array(9), GH = new Int32Array(0), AT3 = new Int32Array(3), GL = new Int32Array(3), GM = new Int32Array(3), LEAST = new Float64Array(3), MOSTS = new Float64Array(3), fine = 8;

const LOOKS = 8;
let GN = new Int32Array(1024), GT = new Int32Array(1024), GS = new Int32Array(1024), GO = new Int32Array(64), goN = 0, sought = 0, gridded = false, looks = 0;
const cellIn = (v, a) => { const c = Math.floor((v - REG[a]) * REG[6 + a]); return c > 0 ? (c < fine ? c : fine - 1) : 0; };
function grid() {
  let n = 0, area = 0, edge = 0, bigArea = 0, bigEdge = 0;
  gridded = true; goN = 0;
  if (GS.length < nt) GS = new Int32Array(2 * nt);
  sought = (sought + 1) | 0;
  for (let j = 0; j < nt; j++) {
    const o = j * 13, N = o + 9, ax = Math.abs(TR[N]), ay = Math.abs(TR[N + 1]), az = Math.abs(TR[N + 2]), up = ax > ay ? (ax > az ? 0 : 2) : ay > az ? 1 : 2;
    let all = 1, own = 1, tEdge = 0, big = 0;
    for (let a = 0; a < 3; a++) {
      const x = TR[o + a], y = TR[o + 3 + a], z = TR[o + 6 + a], by = LIES * REG[3 + a], lo = ((x < y ? (x < z ? x : z) : y < z ? y : z) - REG[a]) * REG[3 + a], hi = ((x > y ? (x > z ? x : z) : y > z ? y : z) - REG[a]) * REG[3 + a], d = (hi < 1 ? (hi > 0 ? hi : 0) : 1) - (lo > 0 ? (lo < 1 ? lo : 1) : 0), wide = (hi + by < 1 ? (hi + by > 0 ? hi + by : 0) : 1) - (lo - by > 0 ? (lo - by < 1 ? lo - by : 1) : 0);
      if (wide > 0.25) big++;
      if (a !== up) { own *= d; all *= wide; tEdge += wide; }
    }
    const e = up === 2 ? 0 : up + 1, f = up === 0 ? 2 : up - 1, two = 0.5 * Math.abs((TR[o + 3 + e] - TR[o + e]) * (TR[o + 6 + f] - TR[o + f]) - (TR[o + 3 + f] - TR[o + f]) * (TR[o + 6 + e] - TR[o + e])) * REG[3 + e] * REG[3 + f];
    const tArea = all - own + (two < own ? two : own);
    
    if (big >= 2) {
      GS[j] = sought; bigArea += tArea; bigEdge += tEdge;
      if (goN === GO.length) GO = grown(GO, goN * 2);
      GO[goN++] = j;
    } else { area += tArea; edge += tEdge; }
  }
  if (goN * 8 > nt) { area += bigArea; edge += bigEdge; goN = 0; }
  
  const nGrid = nt - goN;
  for (fine = 64; fine > 2 && ((fine > 4 && fine * fine * fine > 16 * nGrid) || area * fine * fine + edge * fine > 7 * nGrid); fine /= 2);
  if (GH.length < fine ** 3) GH = new Int32Array(fine ** 3); GH.fill(-1, 0, fine ** 3);
  for (let a = 0; a < 3; a++) REG[6 + a] = fine * REG[3 + a];
  
  for (let i = 0; i < nt; i++) {
    const j = (i + LE) % nt;
    if (goN > 0 && GS[j] === sought) continue;
    const o = j * 13, N = o + 9, ax = Math.abs(TR[N]), ay = Math.abs(TR[N + 1]), az = Math.abs(TR[N + 2]), up = ax > ay ? (ax > az ? 0 : 2) : ay > az ? 1 : 2, e = up === 2 ? 0 : up + 1, f = up === 0 ? 2 : up - 1;
    for (let a = 0; a < 3; a++) { const b = Math.floor((Math.min(TR[o + a], TR[o + 3 + a], TR[o + 6 + a]) - LIES - REG[a]) * REG[6 + a]), c = Math.floor((Math.max(TR[o + a], TR[o + 3 + a], TR[o + 6 + a]) + LIES - REG[a]) * REG[6 + a]); GL[a] = b > 0 ? (b < fine ? b : fine - 1) : 0; GM[a] = c > 0 ? (c < fine ? c : fine - 1) : 0; }
    const se = e === 0 ? fine * fine : e === 1 ? fine : 1, sf = f === 0 ? fine * fine : f === 1 ? fine : 1, su = up === 0 ? fine * fine : up === 1 ? fine : 1, ne = TR[N + e] / TR[N + up], nf = TR[N + f] / TR[N + up], h = TR[N + 3] / TR[N + up], thin = GM[up] - GL[up] < 2;
    for (let u = GL[e]; u <= GM[e]; u++) {
      let w0 = GL[f], w1 = GM[f];
      
      if (w1 - w0 > 1) {
        const x0 = u > 0 ? REG[e] + u / REG[6 + e] - LIES : -Infinity, x1 = u < fine - 1 ? REG[e] + (u + 1) / REG[6 + e] + LIES : Infinity;
        let lo = Infinity, hi = -Infinity;
        for (let k = 0; k < 9; k += 3) {
          const l = k < 6 ? k + 3 : 0, a = TR[o + k + e], b = TR[o + l + e], c = TR[o + k + f], d = TR[o + l + f], m = b - a;
          let s = 0, t = 1;
          if (m > 1e-12 || m < -1e-12) { const p = (x0 - a) / m, q = (x1 - a) / m; s = p < q ? p : q; t = p < q ? q : p; if (s < 0) s = 0; if (t > 1) t = 1; } else if (a < x0 || a > x1) continue;
          if (!(s <= t)) continue;
          const y = c + (d - c) * s, z = c + (d - c) * t;
          if (y < lo) lo = y; if (z < lo) lo = z; if (y > hi) hi = y; if (z > hi) hi = z;
        }
        if (lo <= hi) { const b = Math.floor((lo - LIES - REG[f]) * REG[6 + f]), c = Math.floor((hi + LIES - REG[f]) * REG[6 + f]); if (b > w0) w0 = b; if (c < w1) w1 = c > w0 ? c : w0; if (w0 > GM[f]) w0 = w1 = GM[f]; }
      }
      for (let w = w0; w <= w1; w++) {
        let l = GL[up], m = GM[up];
        
        if (!thin) {
          const at = -(h + ne * (REG[e] + (u + 0.5) / REG[6 + e]) + nf * (REG[f] + (w + 0.5) / REG[6 + f])), r = 2 * LIES + Math.abs(ne) * (u > 0 && u < fine - 1 ? 0.5 : 1.5) / REG[6 + e] + Math.abs(nf) * (w > 0 && w < fine - 1 ? 0.5 : 1.5) / REG[6 + f];
          l = Math.max(l, Math.min(fine - 1, Math.floor((at - r - REG[up]) * REG[6 + up]))); m = Math.min(m, Math.max(0, Math.floor((at + r - REG[up]) * REG[6 + up])));
        }
        for (let c = u * se + w * sf + l * su; l <= m; l++, c += su) {
          if (n === GN.length) { GN = grown(GN, n * 2); GT = grown(GT, n * 2); }
          GN[n] = GH[c]; GT[n] = j; GH[c] = n++;
        }
      }
    }
  }
}




let FS = new Int32Array(4096), FN = new Int32Array(4096), FB = new Int32Array(4096), FW = new Float64Array(4096), FOF = new Int32Array(1024), FH = new Int32Array(1024), FL = new Float64Array(1024), fewed = 0;
function few(b) {
  const round = S.shape[b] < BOX;
  if (round) rounded(b);
  const ux = US[0], uy = US[1], uz = US[2], uu = ux * ux + uy * uy + uz * uz, q = 4 / (S.rad[b] + 1e-9), sx = S.x[b * 3], sy = S.x[b * 3 + 1], sz = S.x[b * 3 + 2], near = NEAR[1], spin = spins() * S.rad[b], fast = !(NEAR[3] + spin < 0.5 * S.rad[b]);
  let maxLW = 0;
  if (!fast) for (let m = 0; m < nl * 3; m += 3) { const d = LW[m] * LW[m] + LW[m + 1] * LW[m + 1] + LW[m + 2] * LW[m + 2]; if (d > maxLW) maxLW = d; }
  const stepPad = fast ? near : near + NEAR[3] + spin + Math.sqrt(maxLW);
  if (FOF.length < nt) { FOF = new Int32Array(2 * nt); FH = new Int32Array(2 * nt); FL = new Float64Array(2 * nt); }
  fewed = (fewed + 1) | 0;
  FL.fill(Infinity, 0, nt);
  let keys = 0, lands = 0, far = 0;
  for (let h = -1, s = 1; ; s += FM) {
    if (!round) h = shapes(b, h);
    const p = PART.p, nf = PART.nf, s0 = SIDES[0], s1 = SIDES[1], s2 = SIDES[2], s3 = SIDES[3], s4 = SIDES[4], s5 = SIDES[5];
    for (let k = 0; k < nt; k++) {
      if (TF[k] === LANDS) continue;
      const l = TL[k] * 3, u = k * 13, was = FL[k];
      
      if (round) {
        let on = false;
        for (let e = uu > 0 ? -2 : 0; e < 2 && !on; e++) { const s = e < 0 ? -1 : 1, t = e & 1, px = ux * s + RD[l] + t * (BW[0] - LW[l]), py = uy * s + RD[l + 1] + t * (BW[1] - LW[l + 1]), pz = uz * s + RD[l + 2] + t * (BW[2] - LW[l + 2]), d = TR[u + 9] * px + TR[u + 10] * py + TR[u + 11] * pz + TR[u + 12]; if (d > US[3] + near || d < -US[3] - near) continue; P3[0] = px - TR[u + 9] * d; P3[1] = py - TR[u + 10] * d; P3[2] = pz - TR[u + 11] * d; on = within(u, false); }
        if (on) { FL[k] = -Infinity; continue; }
      } else {
        const rx = RD[l], ry = RD[l + 1], rz = RD[l + 2];
        if (was <= 0 || was === Infinity) {
          const pad = was <= 0 ? 0 : stepPad;
          const x0 = TR[u] - rx, x1 = TR[u + 3] - rx, x2 = TR[u + 6] - rx;
          if ((x0 > s3 + pad && x1 > s3 + pad && x2 > s3 + pad) || (x0 < s0 - pad && x1 < s0 - pad && x2 < s0 - pad)) continue;
          const y0 = TR[u + 1] - ry, y1 = TR[u + 4] - ry, y2 = TR[u + 7] - ry;
          if ((y0 > s4 + pad && y1 > s4 + pad && y2 > s4 + pad) || (y0 < s1 - pad && y1 < s1 - pad && y2 < s1 - pad)) continue;
          const z0 = TR[u + 2] - rz, z1 = TR[u + 5] - rz, z2 = TR[u + 8] - rz;
          if ((z0 > s5 + pad && z1 > s5 + pad && z2 > s5 + pad) || (z0 < s2 - pad && z1 < s2 - pad && z2 < s2 - pad)) continue;
        }
        if (was < Infinity) {
          const x = TS[k * 4] - rx, y = TS[k * 4 + 1] - ry, z = TS[k * 4 + 2] - rz, r = was + TS[k * 4 + 3];
          let o = nf * 4;
          while (o > 0 && p[o - 4] * x + p[o - 3] * y + p[o - 2] * z - p[o - 1] < r) o -= 4;
          if (o > 0) continue;
        }
      }
      let least = Infinity, face = 0;
      for (let c = 0; c < 9; c += 3) {
        const x = TR[u + c] - RD[l], y = TR[u + c + 1] - RD[l + 1], z = TR[u + c + 2] - RD[l + 2];
        let most = -Infinity, f = 0;
        if (round) { const s = uu > 0 ? (x * ux + y * uy + z * uz) / uu : 0, t = s < -1 ? -1 : s > 1 ? 1 : s, dx = x - ux * t, dy = y - uy * t, dz = z - uz * t, ax = dx < 0 ? -dx : dx, ay = dy < 0 ? -dy : dy, az = dz < 0 ? -dz : dz; most = Math.sqrt(dx * dx + dy * dy + dz * dz) - US[3]; f = ax > ay ? (ax > az ? +(dx < 0) : 4 + (dz < 0)) : ay > az ? 2 + (dy < 0) : 4 + (dz < 0); }
        else for (let g = 0, o = 0; g < nf; g++, o += 4) { const d = p[o] * x + p[o + 1] * y + p[o + 2] * z - p[o + 3]; if (d > most) { most = d; f = g; } }
        if (most < least) { least = most; face = f; }
      }
      if (least < was) { FL[k] = least; FOF[k] = s + face; }
    }
    if (h < 0) break;
  }
  let mask = FS.length - 1;
  for (let k = 0; k < nt; k++) {
    const least = FL[k], u = k * 13;
    if (TF[k] === LANDS || least === -Infinity) { FH[k] = -1; lands++; continue; }
    if (least === Infinity || (fast && least > near)) { FH[k] = -1; far++; continue; }
    const cx = Math.floor((sx + (TR[u] + TR[u + 3] + TR[u + 6]) / 3) * q), cy = Math.floor((sy + (TR[u + 1] + TR[u + 4] + TR[u + 7]) / 3) * q), cz = Math.floor((sz + (TR[u + 2] + TR[u + 5] + TR[u + 8]) / 3) * q);
    const key = (Math.imul(FOF[k], 2654435761) ^ Math.imul(cx, 73856093) ^ Math.imul(cy, 19349663) ^ Math.imul(cz, 83492791)) | 0;
    let h = (key ^ (key >>> 13)) & mask;
    while (FS[h] === fewed && FN[h] !== key) h = (h + 1) & mask;
    FH[k] = h;
    if (FS[h] !== fewed) {
      if (keys * 4 >= FS.length * 3) {
        const cap = FS.length * 2;
        FS = new Int32Array(cap); FN = new Int32Array(cap); FB = new Int32Array(cap); FW = new Float64Array(cap);
        mask = cap - 1; fewed = (fewed + 1) | 0; keys = lands = far = 0; k = -1; continue;
      }
      FS[h] = fewed; FN[h] = key; FB[h] = k; FW[h] = least; keys++;
    } else if (least < FW[h] - 1e-4) { FB[h] = k; FW[h] = least; }
  }
  if ((keys + lands) * 2 >= nt - far) return;
  for (let k = 0; k < nt; k++) if (FH[k] >= 0 && FB[FH[k]] !== k) TM[k] = 2;
}

function lying(q, land = false) {
  if (!gridded && nt > MANY) grid();
  let out = LIST[q], n = 0;
  if (out.length < nt) out = LIST[q] = new Int32Array(2 * nt);
  if (GS.length < nt) GS = new Int32Array(2 * nt);
  sought = (sought + 1) | 0;
  const x0 = LEAST[0], y0 = LEAST[1], z0 = LEAST[2], x1 = MOSTS[0], y1 = MOSTS[1], z1 = MOSTS[2], i0 = cellIn(x0, 0), i1 = cellIn(x1, 0), j0 = cellIn(y0, 1), j1 = cellIn(y1, 1), k0 = cellIn(z0, 2), k1 = cellIn(z1, 2), cells = (i1 - i0 + 1) * (j1 - j0 + 1) * (k1 - k0 + 1);
  
  if (!gridded || cells > (land ? LE - LS : nt) || cells === fine * fine * fine) { if (land) return -1; for (let k = 0, t = 0; k < nt; k++, t += 4) { const r = TS[t + 3]; if (TS[t] - r <= x1 && TS[t] + r >= x0 && TS[t + 1] - r <= y1 && TS[t + 1] + r >= y0 && TS[t + 2] - r <= z1 && TS[t + 2] + r >= z0) out[n++] = k; } return n; }
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (let c = (i * fine + j) * fine + k0, e = c - k0 + k1; c <= e; c++) for (let w = GH[c]; w >= 0; w = GN[w]) {
    const k = GT[w], t = k * 4, r = TS[t + 3];
    if (land && (k < LS || k >= LE)) break;
    if (GS[k] === sought) continue;
    GS[k] = sought;
    if (TS[t] - r <= x1 && TS[t] + r >= x0 && TS[t + 1] - r <= y1 && TS[t + 1] + r >= y0 && TS[t + 2] - r <= z1 && TS[t + 2] + r >= z0) out[n++] = k;
  }
  for (let g = 0; g < goN; g++) {
    const k = GO[g];
    if (land && (k < LS || k >= LE)) continue;
    const t = k * 4, r = TS[t + 3];
    if (TS[t] - r <= x1 && TS[t] + r >= x0 && TS[t + 1] - r <= y1 && TS[t + 1] + r >= y0 && TS[t + 2] - r <= z1 && TS[t + 2] + r >= z0) out[n++] = k;
  }
  return n;
}
function about(x, y, z, r) { LEAST[0] = x - r; LEAST[1] = y - r; LEAST[2] = z - r; MOSTS[0] = x + r; MOSTS[1] = y + r; MOSTS[2] = z + r; }

function byBox(till, turn) {
  for (let a = 0; a < 3; a++) {
    LEAST[a] = Infinity; MOSTS[a] = -Infinity;
    for (let m = a; m < nl * 3; m += 3) { const w = (BW[a] - LW[m]) * till, lo = RD[m] + (w < 0 ? w : 0), hi = RD[m] + (w > 0 ? w : 0); if (lo < LEAST[a]) LEAST[a] = lo; if (hi > MOSTS[a]) MOSTS[a] = hi; }
    LEAST[a] += SIDES[a] - NEAR[1] - turn; MOSTS[a] += SIDES[a + 3] + NEAR[1] + turn;
  }
  const n = lying(0), out = LIST[0];
  for (let gap = n >> 1; gap > 0; gap >>= 1) for (let i = gap; i < n; i++) { const v = out[i]; let j = i; for (; j >= gap && out[j - gap] > v; j -= gap) out[j] = out[j - gap]; out[j] = v; }
  return n;
}


function ends() {
  if (onward < nt && past(onward) && !lidded(onward)) return false;
  if (nt > MANY && !gridded && looks++ >= LOOKS) grid();
  if (gridded) for (let q = 0; q < goN; q++) {
    const j = GO[q], g = LG[TL[j]] * 3, p = j * 4, ex = Q[0] + RD[g] - TS[p], ey = Q[1] + RD[g + 1] - TS[p + 1], ez = Q[2] + RD[g + 2] - TS[p + 2], r = TS[p + 3] + nigh;
    if (ex * ex + ey * ey + ez * ez <= r * r && past(j) && !lidded(j)) { onward = j; return false; }
  }
  
  for (let l = gridded ? 0 : nl - 1; l < nl; l++) {
    if (gridded && LG[l] !== l) continue;
    let was = l, x = Q[0] + RD[l * 3], y = Q[1] + RD[l * 3 + 1], z = Q[2] + RD[l * 3 + 2];
    for (let w = gridded ? GH[(cellIn(x, 0) * fine + cellIn(y, 1)) * fine + cellIn(z, 2)] : nt - 1; w >= 0; w = gridded ? GN[w] : w - 1) {
      const j = gridded ? GT[w] : w, g = LG[TL[j]];
      if (g !== was) { if (gridded) continue; was = g; x = Q[0] + RD[g * 3]; y = Q[1] + RD[g * 3 + 1]; z = Q[2] + RD[g * 3 + 2]; }
      const q = j * 4, ex = x - TS[q], ey = y - TS[q + 1], ez = z - TS[q + 2], r = TS[q + 3] + nigh;
      if (ex * ex + ey * ey + ez * ez <= r * r && past(j) && !lidded(j)) { onward = j; return false; }
    }
  }
  return true;
}

function lidded(j) {
  const o = j * 13, l = TL[j] * 3, x = LID[0], y = LID[1], z = LID[2], far = LID[3] + x * RD[l] + y * RD[l + 1] + z * RD[l + 2];
  return x * TR[o] + y * TR[o + 1] + z * TR[o + 2] >= far && x * TR[o + 3] + y * TR[o + 4] + z * TR[o + 5] >= far && x * TR[o + 6] + y * TR[o + 7] + z * TR[o + 8] >= far;
}
function past(j) {
  const nx = WAY[0], ny = WAY[1], nz = WAY[2], o = j * 13, l = TL[j] * 3, x = Q[0] + RD[l], y = Q[1] + RD[l + 1], z = Q[2] + RD[l + 2], tx = TR[o + 9], ty = TR[o + 10], tz = TR[o + 11], d = tx * x + ty * y + tz * z + TR[o + 12];
  if (d > nigh || d < -nigh) return false;
  const pad = nigh + 2 * SEAM;
  if ((TR[o] > x + pad && TR[o + 3] > x + pad && TR[o + 6] > x + pad) || (TR[o] < x - pad && TR[o + 3] < x - pad && TR[o + 6] < x - pad) || (TR[o + 1] > y + pad && TR[o + 4] > y + pad && TR[o + 7] > y + pad) || (TR[o + 1] < y - pad && TR[o + 4] < y - pad && TR[o + 7] < y - pad) || (TR[o + 2] > z + pad && TR[o + 5] > z + pad && TR[o + 8] > z + pad) || (TR[o + 2] < z - pad && TR[o + 5] < z - pad && TR[o + 8] < z - pad)) return false;
  const up = nx * tx + ny * ty + nz * tz, wx = nx - up * tx, wy = ny - up * ty, wz = nz - up * tz;
  if (wx * wx + wy * wy + wz * wz <= 4e-4) return false;
  const s2 = SEAM * SEAM;
  let into = true;
  for (let i = 0; i < 3; i++) {
    const a = o + i * 3, b = o + ((i + 1) % 3) * 3, c = o + ((i + 2) % 3) * 3, ex = TR[b] - TR[a], ey = TR[b + 1] - TR[a + 1], ez = TR[b + 2] - TR[a + 2], px = x - TR[a], py = y - TR[a + 1], pz = z - TR[a + 2];
    let mx = ty * ez - tz * ey, my = tz * ex - tx * ez, mz = tx * ey - ty * ex;
    const l2 = ex * ex + ey * ey + ez * ez, k = mx * (TR[c] - TR[a]) + my * (TR[c + 1] - TR[a + 1]) + mz * (TR[c + 2] - TR[a + 2]) < 0 ? -1 : 1;
    mx *= k; my *= k; mz *= k;
    const far = mx * px + my * py + mz * pz, sl2 = s2 * l2;
    if (far < 0) {
      if (far * far > sl2) return false;
      const s = (px * ex + py * ey + pz * ez) / l2, over = s < 0 ? s : s > 1 ? s - 1 : 0;
      if (over * over * l2 > s2) return false;
    }
    IN[i * 3] = mx; IN[i * 3 + 1] = my; IN[i * 3 + 2] = mz;
    const nearEdge = far < 0 || far * far < sl2;
    NIGH[i] = nearEdge ? 1 : 0;
    if (nearEdge && mx * nx + my * ny + mz * nz < 0) into = false;
  }
  if (into) return true;
  for (let i = 0; i < 3; i++) {
    if (NIGH[i] === 0) continue;
    
    const a = o + i * 3, b = o + ((i + 1) % 3) * 3, ex = TR[b] - TR[a], ey = TR[b + 1] - TR[a + 1], ez = TR[b + 2] - TR[a + 2], e = ex * nx + ey * ny + ez * nz, sg = e < 0 ? -1 : 1;
    if (e * e <= 4e-4 * (ex * ex + ey * ey + ez * ez)) continue;
    let on = true;
    for (let g = 0; g < 3; g++) if (g !== i && NIGH[g] !== 0 && (IN[g * 3] * ex + IN[g * 3 + 1] * ey + IN[g * 3 + 2] * ez) * sg < 0) on = false;
    if (on) return true;
  }
  return false;
}

let TO = new Float64Array(3);
function sees(k) {
  const o = k * 13, l = TL[k] * 3, cx = (TR[o] + TR[o + 3] + TR[o + 6]) / 3 - RD[l] - Q[0], cy = (TR[o + 1] + TR[o + 4] + TR[o + 7]) / 3 - RD[l + 1] - Q[1], cz = (TR[o + 2] + TR[o + 5] + TR[o + 8]) / 3 - RD[l + 2] - Q[2];
  const s = Math.min(0.5, (2 * SEAM) / (Math.sqrt(cx * cx + cy * cy + cz * cz) + 1e-12));
  TO[0] = Q[0] + cx * s; TO[1] = Q[1] + cy * s; TO[2] = Q[2] + cz * s;
  if (lastBar >= 0 && lastBar !== k && bars(lastBar)) return false;
  if (nt <= MANY || (!gridded && looks++ < LOOKS)) { for (let j = 0; j < nt; j++) if (j !== k && bars(j)) { lastBar = j; return false; } return true; }
  if (!gridded) grid();
  for (let q = 0; q < goN; q++) { const j = GO[q]; if (j !== k && bars(j)) { lastBar = j; return false; } }
  if (GS.length < nt) GS = new Int32Array(2 * nt);
  sought = (sought + 1) | 0;
  for (let l = 0; l < nl; l++) {
    if (LG[l] !== l) continue;
    
    let t = 0;
    for (let a = 0; a < 3; a++) AT3[a] = cellIn(RD[l * 3 + a], a);
    while (t <= 1) {
      for (let w = GH[(AT3[0] * fine + AT3[1]) * fine + AT3[2]]; w >= 0; w = GN[w]) {
        const j = GT[w];
        if (j === k || GS[j] === sought || LG[TL[j]] !== l) continue;
        GS[j] = sought;
        if (bars(j)) { lastBar = j; return false; }
      }
      let best = Infinity, by = -1;
      for (let a = 0; a < 3; a++) { if (TO[a] === 0) continue; const e = (REG[a] + (AT3[a] + (TO[a] > 0 ? 1 : 0)) / REG[6 + a] - RD[l * 3 + a]) / TO[a]; if (e < best) { best = e; by = a; } }
      if (by < 0) break;
      t = best; AT3[by] += TO[by] > 0 ? 1 : -1;
      if (AT3[by] < 0 || AT3[by] >= fine) break;
    }
  }
  return true;
}

function seen(k, li) {
  if (VIS[k] === visStamp) return true;
  for (let i = 0, e = seenN * 5; i < e; i += 5) if (SEEN[i] === li && Math.abs(SEEN[i + 4] - CN[3]) < SEAM && SEEN[i + 1] * CN[0] + SEEN[i + 2] * CN[1] + SEEN[i + 3] * CN[2] > 0.9999) { VIS[k] = visStamp; return true; }
  if (!sees(k)) return false;
  VIS[k] = visStamp;
  const o = seenAt * 5; SEEN[o] = li; SEEN.set(CN, o + 1);
  seenAt = (seenAt + 1) & (SEEN_N - 1); if (seenN < SEEN_N) seenN++;
  return true;
}
function bars(j) {
  const u = j * 13, m = TL[j] * 3, x = RD[m], y = RD[m + 1], z = RD[m + 2], nx = TR[u + 9], ny = TR[u + 10], nz = TR[u + 11], h = TR[u + 12] + nx * x + ny * y + nz * z, d = h + nx * TO[0] + ny * TO[1] + nz * TO[2];
  if (!(h * d < 0)) return false;
  const t = h / (h - d);
  if ((1 - t) * (1 - t) * (TO[0] * TO[0] + TO[1] * TO[1] + TO[2] * TO[2]) <= SEAM * SEAM * 0.01) return false;
  const px = TO[0] * t + x, py = TO[1] * t + y, pz = TO[2] * t + z, q = j * 4, dx = px - TS[q], dy = py - TS[q + 1], dz = pz - TS[q + 2], r = TS[q + 3] + SEAM;
  if (dx * dx + dy * dy + dz * dz > r * r) return false;
  P3[0] = px; P3[1] = py; P3[2] = pz;
  return within(u, true);
}

function nearest() {
  const px = P3[0], py = P3[1], pz = P3[2], ax = CO[0], ay = CO[1], az = CO[2], abx = CO[3] - ax, aby = CO[4] - ay, abz = CO[5] - az, acx = CO[6] - ax, acy = CO[7] - ay, acz = CO[8] - az, apx = px - ax, apy = py - ay, apz = pz - az, d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz;
  let v = 0, w = 0, face = false;
  if (!(d1 <= 0 && d2 <= 0)) {
    const bpx = apx - abx, bpy = apy - aby, bpz = apz - abz, d3 = abx * bpx + aby * bpy + abz * bpz, d4 = acx * bpx + acy * bpy + acz * bpz, cpx = apx - acx, cpy = apy - acy, cpz = apz - acz, d5 = abx * cpx + aby * cpy + abz * cpz, d6 = acx * cpx + acy * cpy + acz * cpz;
    const vc = d1 * d4 - d3 * d2, vb = d5 * d2 - d1 * d6, va = d3 * d6 - d5 * d4;
    if (d3 >= 0 && d4 <= d3) v = 1;
    else if (d6 >= 0 && d5 <= d6) w = 1;
    else if (vc <= 0 && d1 >= 0 && d3 <= 0) v = d1 / (d1 - d3);
    else if (vb <= 0 && d2 >= 0 && d6 <= 0) w = d2 / (d2 - d6);
    else if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { w = (d4 - d3) / (d4 - d3 + (d5 - d6)); v = 1 - w; }
    else { const den = 1 / (va + vb + vc); v = vb * den; w = vc * den; face = true; }
  }
  Q[0] = ax + abx * v + acx * w; Q[1] = ay + aby * v + acy * w; Q[2] = az + abz * v + acz * w;
  if (face) return true;
  const d = CN[0] * px + CN[1] * py + CN[2] * pz + CN[3], ex = px - Q[0], ey = py - Q[1], ez = pz - Q[2];
  return ex * ex + ey * ey + ez * ez - d * d < SEAM * SEAM;
}

function across(i) {
  const ux = US[0], uy = US[1], uz = US[2], a = i * 3, b = ((i + 1) % 3) * 3, ax = CO[a], ay = CO[a + 1], az = CO[a + 2], ex = CO[b] - ax, ey = CO[b + 1] - ay, ez = CO[b + 2] - az, aa = ux * ux + uy * uy + uz * uz, bb = ux * ex + uy * ey + uz * ez, c = ex * ex + ey * ey + ez * ez, d = -(ux * ax + uy * ay + uz * az), f = -(ex * ax + ey * ay + ez * az), den = aa * c - bb * bb;
  if (!(den > 1e-6 * aa * c)) return false;
  let t = (aa * f - bb * d) / den;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const s = (bb * t - d) / aa;
  if (s <= -1 || s >= 1) return false;
  SP[0] = ux * s; SP[1] = uy * s; SP[2] = uz * s; SP[3] = ax + ex * t; SP[4] = ay + ey * t; SP[5] = az + ez * t;
  return true;
}

function pushed(li, id) {
  const far = NEAR[0], half = (far + US[3]) * 0.5;
  for (let a = 0; a < 3; a++) { AD[a] = WAY[a]; AD[3 + a] = P3[a] - WAY[a] * half; }
  AD[6] = far - US[3]; adds(li, id);
}

let OFF = new Float64Array(1);
function clears(k) {
  const l = TL[k] * 3, x = TS[k * 4] - RD[l], y = TS[k * 4 + 1] - RD[l + 1], z = TS[k * 4 + 2] - RD[l + 2], ux = US[0], uy = US[1], uz = US[2], uu = ux * ux + uy * uy + uz * uz;
  let s = uu > 0 ? (x * ux + y * uy + z * uz) / uu : 0;
  s = s < -1 ? -1 : s > 1 ? 1 : s;
  const dx = x - ux * s, dy = y - uy * s, dz = z - uz * s;
  OFF[0] = Math.sqrt(dx * dx + dy * dy + dz * dz) - TS[k * 4 + 3];
}

function tipped(li, e, far) { P3[0] = US[0] * e; P3[1] = US[1] * e; P3[2] = US[2] * e; WAY[0] = CN[0]; WAY[1] = CN[1]; WAY[2] = CN[2]; NEAR[0] = far; pushed(li, e + 1); }
function round() {
  const near = NEAR[1], ux = US[0], uy = US[1], uz = US[2], r = US[3], two = ux !== 0 || uy !== 0 || uz !== 0;
  const invUU = two ? 1 / (ux * ux + uy * uy + uz * uz) : 0;
  LID[3] = Infinity;
  for (let k = cameTo < 0 ? 0 : cameTo, n = cameTo < 0 ? nt : cameTo + 1; k < n && !(NEAR[4] < S.under); k++) {
    if (TM[k] > 0) continue;
    const l = TL[k] * 3, q4 = k * 4, sr = TS[q4 + 3];
    const rx = TS[q4] - RD[l], ry = TS[q4 + 1] - RD[l + 1], rz = TS[q4 + 2] - RD[l + 2];
    let s = two ? (rx * ux + ry * uy + rz * uz) * invUU : 0;
    if (s < -1) s = -1; else if (s > 1) s = 1;
    const dx = rx - ux * s, dy = ry - uy * s, dz = rz - uz * s, d2 = dx * dx + dy * dy + dz * dz, maxW = near + r + sr;
    if (d2 > maxW * maxW && TF[k] !== LANDS) continue;
    if (aside(k)) continue;
    takesUp(k);
    const li = TL[k], nx = CN[0], ny = CN[1], nz = CN[2], h = CN[3], lean = nx * ux + ny * uy + nz * uz, solid = TF[k] === FACE;
    if (h - Math.abs(lean) - r > near || (h < 0 && solid)) continue;
    if (AS[k] === serial && k !== cameTo) continue;
    AS[k] = serial;
    if (TF[k] === AWAY) { for (let e = two ? -1 : 1; e < 2; e += 2) tipped(li, e, h + lean * e); TM[k] = 1; continue; }
    let other = 0, hit = false;
    for (let e = two ? -1 : 1; e < 2; e += 2) {
      const px = ux * e, py = uy * e, pz = uz * e, d = h + lean * e;
      if (d < 0) {
        
        if (TF[k] === LANDS) { low = true; continue; }
        const s = h / (h - d), l = li * 3;
        P3[0] = px * s + RD[l]; P3[1] = py * s + RD[l + 1]; P3[2] = pz * s + RD[l + 2];
        if (within(k * 13, false)) { tipped(li, e, d); hit = true; continue; }
      }
      P3[0] = px; P3[1] = py; P3[2] = pz;
      const face = nearest();
      let x = nx, y = ny, z = nz, far = d;
      if (!face) { x = px - Q[0]; y = py - Q[1]; z = pz - Q[2]; far = Math.sqrt(x * x + y * y + z * z); if (!(far > 1e-9)) continue; x /= far; y /= far; z /= far; }
      else if (d < 0) { x = -x; y = -y; z = -z; far = -d; }
      else if (far - r > near) { other = e; continue; }
      
      if (far - r > (face ? near : EDGED)) continue;
      WAY[0] = x; WAY[1] = y; WAY[2] = z;
      if (!face && !ends()) continue;
      NEAR[0] = far; pushed(li, e + 1);
      hit = true;
    }
    const maxE = EDGED + r + sr;
    if (two && d2 <= maxE * maxE && h - Math.abs(lean) - r <= EDGED) for (let i = 0; i < 3; i++) {
      if (!across(i)) continue;
      const x = SP[0] - SP[3], y = SP[1] - SP[4], z = SP[2] - SP[5], far = Math.sqrt(x * x + y * y + z * z);
      if (far - r > EDGED || !(far > 1e-9)) continue;
      WAY[0] = x / far; WAY[1] = y / far; WAY[2] = z / far; Q[0] = SP[3]; Q[1] = SP[4]; Q[2] = SP[5];
      if (!ends()) continue;
      P3[0] = SP[0]; P3[1] = SP[1]; P3[2] = SP[2]; NEAR[0] = far; pushed(li, 0x100 | (TN[k] & 0xfffe00) | i);
      hit = true;
    }
    
    if (hit && other !== 0 && h + lean * other - r <= near + MORE[0]) tipped(li, other, h + lean * other);
    if (hit) TM[k] = 1;
  }
}



let OPEN = new Float64Array(4 * 32), opens = 0;
function sunken(id) {
  const px = P3[0], py = P3[1], pz = P3[2], li = lands;
  let back = Infinity, nb = 0;
  if (li < 0) return false;
  const l = li * 3, rx = RD[l], ry = RD[l + 1], rz = RD[l + 2];
  for (let o = 0; o < opens; o += 4) { const x = px + rx - OPEN[o], y = py + ry - OPEN[o + 1], z = pz + rz - OPEN[o + 2]; if (x * x + y * y + z * z < OPEN[o + 3]) return false; }
  
  
  for (let r = MET, whole = LE - LS <= MANY, all = false; ; ) {
    let front = Infinity, edge = Infinity, least = Infinity, n = LE;
    back = Infinity; nb = 0;
    if (!whole) { about(px + rx, py + ry, pz + rz, r); n = lying(1, true); if (n < 0) { whole = true; n = LE; } }
    for (let q = whole ? LS : 0; q < n; q++) {
      const k = whole ? q : LIST[1][q], o = k * 13, u = k * 4;
      
      const ex = TS[u] - px - rx, ey = TS[u + 1] - py - ry, ez = TS[u + 2] - pz - rz, far = (front < back ? front : back) + 0.02 + TS[u + 3], off = ex * ex + ey * ey + ez * ez;
      if (off > far * far) continue;
      const d = TR[o + 9] * (px + rx) + TR[o + 10] * (py + ry) + TR[o + 11] * (pz + rz) + TR[o + 12];
      if (d >= 0 ? d > front || d > back : -d > back + 0.02 || -d > front + 0.02) continue;
      
      if (d < 0 && !all) { const t = Math.sqrt(off - d * d) - TS[u + 3]; if (t > SEAM) { if (d * d + t * t < least) least = d * d + t * t; continue; } }
      takesUp(k);
      const face = nearest();
      if (d >= 0 || !face) { const x = px - Q[0], y = py - Q[1], z = pz - Q[2], f = Math.sqrt(x * x + y * y + z * z); if (d < 0) { if (f < edge) edge = f; } else if (f < front) front = f; continue; }
      if (-d < back) back = -d;
      
      let w = nb;
      if (nb < 8) nb++; else { w = 0; for (let g = 1; g < 8; g++) if (BACK[g * 5 + 3] < BACK[w * 5 + 3]) w = g; if (d <= BACK[w * 5 + 3]) continue; }
      BACK[w * 5] = CN[0]; BACK[w * 5 + 1] = CN[1]; BACK[w * 5 + 2] = CN[2]; BACK[w * 5 + 3] = d; BACK[w * 5 + 4] = k;
    }
    if (front <= back && (front <= r || whole)) {
      
      if (least < front * front) { all = true; continue; }
      if (edge < front) return false;
      let o = opens;
      if (o < OPEN.length) opens += 4; else { o = 0; for (let q = 4; q < opens; q += 4) if (OPEN[q + 3] < OPEN[o + 3]) o = q; }
      if (o === opens - 4 || front * front > OPEN[o + 3]) { OPEN[o] = px + rx; OPEN[o + 1] = py + ry; OPEN[o + 2] = pz + rz; OPEN[o + 3] = 0.999 * front * front; }
      return false;
    }
    if (back + 0.02 <= r || whole) break;
    r *= 2;
  }
  if (nb === 0) return false;
  
  for (let last = -1; ; ) {
    let g = -1;
    for (let w = 0; w < nb; w++) if (BACK[w * 5 + 4] > last && -BACK[w * 5 + 3] <= back + 0.02 && (g < 0 || BACK[w * 5 + 4] < BACK[g * 5 + 4])) g = w;
    if (g < 0) break;
    last = BACK[g * 5 + 4];
    WAY[0] = BACK[g * 5]; WAY[1] = BACK[g * 5 + 1]; WAY[2] = BACK[g * 5 + 2]; NEAR[0] = BACK[g * 5 + 3]; pushed(li, id);
  }
  return true;
}


function asTurned(v, i, out, o) { const x = v[i], y = v[i + 1], z = v[i + 2]; if (spun) { out[o] = RM[0] * x + RM[1] * y + RM[2] * z; out[o + 1] = RM[3] * x + RM[4] * y + RM[5] * z; out[o + 2] = RM[6] * x + RM[7] * y + RM[8] * z; } else { out[o] = x; out[o + 1] = y; out[o + 2] = z; } }

function shapes(b, h) {
  let next = -1;
  if (S.shape[b] === BOX) {
    PART = BOXED; BOXED.ne = 3;
    const R = S.R, b9 = b * 9, b3 = b * 3, v = PART.v, p = PART.p, w = PART.e;
    for (let a = 0; a < 3; a++) {
      asTurned(R, b9 + a * 3, w, a * 3);
      const x = w[a * 3], y = w[a * 3 + 1], z = w[a * 3 + 2], e = S.ext[b3 + a], f = (a === 2 ? 0 : a === 0 ? 2 : 4) * 4;
      p[f] = -x; p[f + 1] = -y; p[f + 2] = -z; p[f + 3] = e; p[f + 4] = x; p[f + 5] = y; p[f + 6] = z; p[f + 7] = e;
    }
    
    for (let c = 0; c < 3; c++) {
      const x = S.ext[b3] * w[c], y = S.ext[b3 + 1] * w[3 + c], z = S.ext[b3 + 2] * w[6 + c];
      v[c] = -x - y - z; v[3 + c] = x - y - z; v[6 + c] = x + y - z; v[9 + c] = -x + y - z; v[12 + c] = -x - y + z; v[15 + c] = x - y + z; v[18 + c] = x + y + z; v[21 + c] = -x + y + z;
      SIDES[3 + c] = Math.abs(x) + Math.abs(y) + Math.abs(z); SIDES[c] = -SIDES[3 + c];
    }
    return -1;
  }
  {
    PART = SOLID; SOLID.ne = 0;
    if (h < 0) h = S.hull[b] - 1;
    SOLID.nv = h < 0 ? 0 : H.nv[h]; SOLID.nf = h < 0 ? 0 : H.nf[h];
    if (h >= 0) {
      const V = h * VM * 3, P = h * FM * 4, nf = SOLID.nf, T = S.R, b9 = b * 9;
      for (let a = 0; a < 3; a++) asTurned(T, b9 + a * 3, AX, a * 3);
      ofHull(H.v, V, SOLID.nv * 3, 3, SOLID.v); ofHull(H.p, P, nf * 4, 4, SOLID.p);
      SOLID.fs = H.fs; SOLID.F = h * FM * 2; SOLID.loop = H.loop; SOLID.L = h * LM;
      next = H.next[h] - 1;
    }
  }
  const v = PART.v;
  SIDES[0] = SIDES[1] = SIDES[2] = Infinity; SIDES[3] = SIDES[4] = SIDES[5] = -Infinity;
  for (let i = 0, n = PART.nv * 3; i < n; i++) { const a = i % 3; if (v[i] < SIDES[a]) SIDES[a] = v[i]; if (v[i] > SIDES[a + 3]) SIDES[a + 3] = v[i]; }
  return next;
}

function ofHull(from, at, n, step, to) {
  for (let i = 0; i < n; i += step) { const x = from[at + i], y = from[at + i + 1], z = from[at + i + 2]; to[i] = x * AX[0] + y * AX[3] + z * AX[6]; to[i + 1] = x * AX[1] + y * AX[4] + z * AX[7]; to[i + 2] = x * AX[2] + y * AX[5] + z * AX[8]; if (step === 4) to[i + 3] = from[at + i + 3]; }
}

function after(b, h) { if (S.shape[b] === BOX) return -1; if (h < 0) h = S.hull[b] - 1; return h < 0 ? -1 : H.next[h] - 1; }

let A1 = new Float64Array(3 * 96), A2 = new Float64Array(3 * 96), I1 = new Int32Array(96), I2 = new Int32Array(96);
function cut(n, by) {
  const x = PLANE[0], y = PLANE[1], z = PLANE[2], far = PLANE[3];
  let m = 0, j = n - 1, e = n === 0 ? 0 : x * A1[j * 3] + y * A1[j * 3 + 1] + z * A1[j * 3 + 2] - far;
  for (let i = 0; i < n; i++) {
    const o = i * 3, u = j * 3, f = x * A1[o] + y * A1[o + 1] + z * A1[o + 2] - far;
    if (f <= 0 !== e <= 0) { const t = e / (e - f), w = m * 3; A2[w] = A1[u] + (A1[o] - A1[u]) * t; A2[w + 1] = A1[u + 1] + (A1[o + 1] - A1[u + 1]) * t; A2[w + 2] = A1[u + 2] + (A1[o + 2] - A1[u + 2]) * t; I2[m++] = 64 + ((I1[j] * 7 + I1[i] * 31 + by * 211) & 0x3ff); }
    if (f <= 0) { const w = m * 3; A2[w] = A1[o]; A2[w + 1] = A1[o + 1]; A2[w + 2] = A1[o + 2]; I2[m++] = I1[i]; }
    j = i; e = f;
  }
  const a = A1, b = I1; A1 = A2; A2 = a; I1 = I2; I2 = b;
  return m;
}

function fills(f, far) {
  const p = PART.p, slack = far * NEAR[1];
  A1.set(CO);
  I1[0] = 0; I1[1] = 1; I1[2] = 2;
  let n = 3;
  for (let g = 0; g < PART.nf && n > 0; g++) if (g !== f && TOP[g] > slack) { PLANE[0] = p[g * 4]; PLANE[1] = p[g * 4 + 1]; PLANE[2] = p[g * 4 + 2]; PLANE[3] = p[g * 4 + 3] + slack; n = cut(n, g); }
  return n;
}

function edged() {
  const v = PART.v, w = PART.e;
  let n = 0;
  for (let f = 0; f < PART.nf; f++) for (let i = 0, from = PART.L + PART.fs[PART.F + f * 2], m = PART.fs[PART.F + f * 2 + 1]; i < m; i++) {
    const a = PART.loop[from + i], c = PART.loop[from + (i + 1) % m];
    if (a > c || n === EM) continue;
    const x = v[c * 3] - v[a * 3], y = v[c * 3 + 1] - v[a * 3 + 1], z = v[c * 3 + 2] - v[a * 3 + 2], l = Math.sqrt(x * x + y * y + z * z) || 1;
    w[n * 3] = x / l; w[n * 3 + 1] = y / l; w[n * 3 + 2] = z / l; n++;
  }
  PART.ne = n;
}


let EW = new Float64Array(6);
function crosses() {
  const near = NEAR[1], v = PART.v, nv = PART.nv * 3;
  if (PART.ne === 0) edged();
  EW[0] = -Infinity;
  for (let i = 0; i < 3; i++) {
    const a = i * 3, c = ((i + 1) % 3) * 3, o = ((i + 2) % 3) * 3, ax = CO[a], ay = CO[a + 1], az = CO[a + 2], ex = CO[c] - ax, ey = CO[c + 1] - ay, ez = CO[c + 2] - az, ox = CO[o] - ax, oy = CO[o + 1] - ay, oz = CO[o + 2] - az, e2 = ex * ex + ey * ey + ez * ez;
    for (let g = 0; g < PART.ne; g++) {
      const dx = PART.e[g * 3], dy = PART.e[g * 3 + 1], dz = PART.e[g * 3 + 2];
      let x = ey * dz - ez * dy, y = ez * dx - ex * dz, z = ex * dy - ey * dx;
      const l2 = x * x + y * y + z * z, up = x * ox + y * oy + z * oz;
      
      if (l2 < 1e-4 * e2 || up * up < 1e-4 * l2 * (ox * ox + oy * oy + oz * oz)) continue;
      const l = (up > 0 ? -1 : 1) / Math.sqrt(l2);
      x *= l; y *= l; z *= l;
      
      const at = x * ax + y * ay + z * az;
      let least = Infinity;
      for (let q = 0; q < nv && least - at > EW[0]; q += 3) { const d = x * v[q] + y * v[q + 1] + z * v[q + 2]; if (d < least) least = d; }
      const s = least - at;
      if (s > near) return false;
      if (s > EW[0]) { EW[0] = s; EW[1] = x; EW[2] = y; EW[3] = z; EW[4] = i; EW[5] = g; }
    }
  }
  return true;
}

function crossed() {
  const v = PART.v, x = EW[1], y = EW[2], z = EW[3], a = EW[4] * 3, c = ((EW[4] + 1) % 3) * 3, g = EW[5] * 3, dx = PART.e[g], dy = PART.e[g + 1], dz = PART.e[g + 2];
  let least = Infinity, lo = Infinity, hi = -Infinity, px = 0, py = 0, pz = 0;
  for (let q = 0, n = PART.nv * 3; q < n; q += 3) { const d = x * v[q] + y * v[q + 1] + z * v[q + 2]; if (d < least) { least = d; px = v[q]; py = v[q + 1]; pz = v[q + 2]; } }
  for (let q = 0, n = PART.nv * 3; q < n; q += 3) if (x * v[q] + y * v[q + 1] + z * v[q + 2] < least + 1e-4) { const t = dx * (v[q] - px) + dy * (v[q + 1] - py) + dz * (v[q + 2] - pz); if (t < lo) lo = t; if (t > hi) hi = t; }
  const ex = CO[c] - CO[a], ey = CO[c + 1] - CO[a + 1], ez = CO[c + 2] - CO[a + 2], rx = CO[a] - px, ry = CO[a + 1] - py, rz = CO[a + 2] - pz, ee = ex * ex + ey * ey + ez * ez, b = ex * dx + ey * dy + ez * dz, e = ex * rx + ey * ry + ez * rz, d = dx * rx + dy * ry + dz * rz, den = ee - b * b, s = (b * d - e) / den, t = (ee * d - b * e) / den;
  if (!(s > -0.01 && s < 1.01 && t > lo - LIES && t < hi + LIES)) return false;
  Q[0] = CO[a] + ex * s; Q[1] = CO[a + 1] + ey * s; Q[2] = CO[a + 2] + ez * s;
  AD[3] = (Q[0] + px + dx * t) * 0.5; AD[4] = (Q[1] + py + dy * t) * 0.5; AD[5] = (Q[2] + pz + dz * t) * 0.5;
  return true;
}



function meets(b, k, s) {
  const near = NEAR[1], kind = TF[k], l = TL[k] * 3, u = k * 13, h0 = TR[u + 12] + TR[u + 9] * RD[l] + TR[u + 10] * RD[l + 1] + TR[u + 11] * RD[l + 2];
  if (((h0 < 0 ? -h0 : h0) > S.rad[b] + near && (kind === BOTH || h0 > 0)) || (kind === FACE && h0 < 0)) return;
  if (aside(k)) return;
  if (kind === LANDS && h0 < 0) {
    for (let f = 0, x = TS[k * 4] - RD[l], y = TS[k * 4 + 1] - RD[l + 1], z = TS[k * 4 + 2] - RD[l + 2], r = TS[k * 4 + 3] + near, p = PART.p, n = PART.nf * 4; f < n; f += 4) if (p[f] * x + p[f + 1] * y + p[f + 2] * z - p[f + 3] > r) return;
    low = true; return;
  }
  takesUp(k);
  const li = TL[k], nx = CN[0], ny = CN[1], nz = CN[2], h = CN[3], nv = PART.nv, nf = PART.nf, v = PART.v, p = PART.p;
  let flat = Infinity;
  for (let i = 0; i < nv; i++) { const d = nx * v[i * 3] + ny * v[i * 3 + 1] + nz * v[i * 3 + 2]; if (d < flat) flat = d; }
  flat += h;
  if (flat > near) return;
  for (let f = 0; f < nf; f++) {
    const o = f * 4, x = p[o], y = p[o + 1], z = p[o + 2], a = x * CO[0] + y * CO[1] + z * CO[2], e = x * CO[3] + y * CO[4] + z * CO[5], c = x * CO[6] + y * CO[7] + z * CO[8], d = (a < e ? (a < c ? a : c) : e < c ? e : c) - p[o + 3];
    if (d > near) return;
    SEP[f] = d; TOP[f] = (a > e ? (a > c ? a : c) : e > c ? e : c) - p[o + 3];
  }
  AS[s * nt + k] = serial;
  
  const piece = fills(-1, 1);
  if (piece === 0) return;
  for (let f = 0; f < nf; f++) { let d = Infinity; for (let i = 0, o = f * 4; i < piece * 3; i += 3) { const s = p[o] * A1[i] + p[o + 1] * A1[i + 1] + p[o + 2] * A1[i + 2]; if (s < d) d = s; } SEP[f] = d - p[f * 4 + 3]; }
  PIECE.set(A1);
  const b3 = b * 3, L3 = LN[li] * 3, gx0 = S.v[b3] - S.v[L3], gy0 = S.v[b3 + 1] - S.v[L3 + 1], gz0 = S.v[b3 + 2] - S.v[L3 + 2];
  let edge = (S.lock[b] & FLAT) !== 0 ? 2 : 0, own = true, lies = false;
  for (let tries = 0; tries < nf + 2 && kind !== AWAY; tries++) {
    let f = -1, most = -Infinity, least = own && flat >= -LIES && flat <= LIES ? -(nx * gx0 + ny * gy0 + nz * gz0) : Infinity;
    for (let g = 0; g < nf; g++) if (SEP[g] <= LIES && SEP[g] >= -LIES) { const c = p[g * 4] * gx0 + p[g * 4 + 1] * gy0 + p[g * 4 + 2] * gz0; if (c < least) { least = c; f = g; } }
    if (f < 0 && least < Infinity) { lies = true; if (faces(k, s)) return; own = false; continue; }
    
    if (f >= 0) lies = true; else if (lies) return;
    if (f < 0) {
      for (let g = 0; g < nf; g++) if (SEP[g] > most) { most = SEP[g]; f = g; }
      
      if (edge === 0) { if (!crosses()) return; edge = 1; }
      if (edge === 1 && EW[0] > most + LIES && EW[0] > flat + LIES) {
        edge = 2; LID[3] = Infinity; WAY[0] = EW[1]; WAY[1] = EW[2]; WAY[2] = EW[3];
        if (crossed() && ends()) { AD[0] = EW[1]; AD[1] = EW[2]; AD[2] = EW[3]; AD[6] = EW[0]; adds(li, 0x800000 | (((TN[k] & 0xfff) << 11 | 0x400 | EW[4] << 6 | (EW[5] & 63)) & 0x7fffff)); if (TM[k] === 0) TM[k] = -1; return; }
        continue;
      }
      if (f < 0 || most < flat) break;
    }
    let n = 0, m = 0, deep = SEP[f];
    SEP[f] = -Infinity;
    const o = f * 4, x = p[o], y = p[o + 1], z = p[o + 2], far = p[o + 3];
    
    if (x * nx + y * ny + z * nz < ALONG) { if (own && faces(k, s)) return; own = false; continue; }
    Q[0] = Q[1] = Q[2] = 0;
    for (let i = 0; i < piece * 3; i += 3) if (x * PIECE[i] + y * PIECE[i + 1] + z * PIECE[i + 2] - far < deep + SEAM * 0.1) { Q[0] += PIECE[i]; Q[1] += PIECE[i + 1]; Q[2] += PIECE[i + 2]; m++; }
    Q[0] /= m; Q[1] /= m; Q[2] /= m;
    WAY[0] = -x; WAY[1] = -y; WAY[2] = -z; LID[0] = x; LID[1] = y; LID[2] = z; LID[3] = far - LIES;
    
    nigh = deep >= -LIES && deep <= LIES ? LIES : SEAM;
    const at = ends(); nigh = SEAM;
    if (!at) continue;
    n = fills(f, 0); deep = Infinity;
    for (let i = 0; i < n; i++) { const d = x * A1[i * 3] + y * A1[i * 3 + 1] + z * A1[i * 3 + 2] - far; if (d < deep) deep = d; }
    if (!(deep <= near)) return;
    found(n, k, s, p, o, -1);
    return;
  }
  if (own) faces(k, s);
}


function plate(k, n, s) {
  const li = TL[k], kind = TF[k], l = li * 3, nx = CN[0], ny = CN[1], nz = CN[2];
  
  for (let i = 0; i < n; i++) {
    const q = i * 3, d = nx * A1[q] + ny * A1[q + 1] + nz * A1[q + 2] + CN[3], some = nt > MANY && (gridded || looks >= LOOKS);
    if (!some) looks++;
    P3[0] = A1[q] - nx * d + RD[l]; P3[1] = A1[q + 1] - ny * d + RD[l + 1]; P3[2] = A1[q + 2] - nz * d + RD[l + 2];
    if (some) about(P3[0], P3[1], P3[2], SEAM);
    let on = false;
    for (let w = 0, m = some ? lying(1) : nt; w < m && !on; w++) { const j = some ? LIST[1][w] : w; on = beside(j, li, kind) && within(j * 13, false); }
    if (!on) return false;
  }
  Q[0] = -nx * CN[3]; Q[1] = -ny * CN[3]; Q[2] = -nz * CN[3];
  if (kind !== LANDS && kind !== AWAY && !seen(k, li)) return false;
  for (let j = 0; j < nt; j++) if (beside(j, li, kind)) { TM[j] = 1; AS[s * nt + j] = serial; }
  return true;
}

function beside(j, li, kind) {
  const u = j * 13, l = li * 3;
  if (TL[j] !== li || TF[j] !== kind) return false;
  const x = TR[u + 9], y = TR[u + 10], z = TR[u + 11], h = TR[u + 12] + x * RD[l] + y * RD[l + 1] + z * RD[l + 2], t = x * CN[0] + y * CN[1] + z * CN[2], s = kind === BOTH && h < 0 ? -1 : 1;
  return s * t > -ALONG && h * s - CN[3] < SEAM && CN[3] - h * s < SEAM;
}

function faces(k, s) {
  const near = NEAR[1], kind = TF[k], li = TL[k], nx = CN[0], ny = CN[1], nz = CN[2], h = CN[3], nf = PART.nf, v = PART.v, p = PART.p;
  let f = 0, most = Infinity;
  for (let g = 0; g < nf; g++) { const d = p[g * 4] * nx + p[g * 4 + 1] * ny + p[g * 4 + 2] * nz; if (d < most) { most = d; f = g; } }
  let n = PART.fs[PART.F + f * 2 + 1], met = false;
  for (let i = 0; i < n; i++) { const c = PART.loop[PART.L + PART.fs[PART.F + f * 2] + i]; A1[i * 3] = v[c * 3]; A1[i * 3 + 1] = v[c * 3 + 1]; A1[i * 3 + 2] = v[c * 3 + 2]; I1[i] = c; }
  if (most < ALONG && nt > n && plate(k, n, s)) met = true;
  else for (let i = 0; i < 3 && n > 0; i++) {
    const a = i * 3, e = ((i + 1) % 3) * 3, c = ((i + 2) % 3) * 3, ex = CO[e] - CO[a], ey = CO[e + 1] - CO[a + 1], ez = CO[e + 2] - CO[a + 2];
    let mx = ny * ez - nz * ey, my = nz * ex - nx * ez, mz = nx * ey - ny * ex;
    if (mx * (CO[c] - CO[a]) + my * (CO[c + 1] - CO[a + 1]) + mz * (CO[c + 2] - CO[a + 2]) > 0) { mx = -mx; my = -my; mz = -mz; }
    PLANE[0] = mx; PLANE[1] = my; PLANE[2] = mz; PLANE[3] = mx * CO[a] + my * CO[a + 1] + mz * CO[a + 2];
    n = cut(n, 32 + i);
  }
  
  for (let i = 0; i < n && !met; i++) {
    const x = A1[i * 3], y = A1[i * 3 + 1], z = A1[i * 3 + 2], d = nx * x + ny * y + nz * z + h;
    if (d > near) continue;
    Q[0] = x - nx * d; Q[1] = y - ny * d; Q[2] = z - nz * d;
    met = kind === LANDS || kind === AWAY || seen(k, li);
  }
  if (met) found(n, k, s, CN, 0, 1);
  
  return n === 0 || met;
}

function found(n, k, s, P, o, w) {
  const x = P[o], y = P[o + 1], z = P[o + 2], far = P[o + 3] * w, most = NEAR[1] + MORE[0];
  AD[0] = x * w; AD[1] = y * w; AD[2] = z * w;
  for (let i = 0; i < n; i++) {
    const gx = A1[i * 3], gy = A1[i * 3 + 1], gz = A1[i * 3 + 2], d = x * gx + y * gy + z * gz + far;
    if (d > most) continue;
    AD[3] = gx - x * d * 0.5; AD[4] = gy - y * d * 0.5; AD[5] = gz - z * d * 0.5; AD[6] = d;
    adds(TL[k], w > 0 && I1[i] < 64 ? (s << 11 | I1[i]) & 0x7fffff : 0x800000 | (((TN[k] & 0xfff) << 11 | I1[i]) & 0x7fffff)); TM[k] = 1;
  }
}

function rounded(b) {
  const l = S.shape[b] === CAPSULE ? S.ext[b * 3 + 1] : 0, b9 = b * 9;
  for (let a = 0; a < 3; a++) US[a] = S.R[b9 + 3 + a] * l;
  asTurned(US, 0, US, 0); US[3] = S.ext[b * 3];
  for (let a = 0; a < 3; a++) { SIDES[a + 3] = Math.abs(US[a]) + US[3]; SIDES[a] = -SIDES[a + 3]; }
}


let FAR = new Uint8Array(64), serial = 0, first = false, inRounds = false, cameTo = -1, points = false, AS = new Int32Array(64);

function stands(b) {
  seenN = seenAt = 0; lastBar = -1; if ((visStamp = (visStamp + 1) | 0) === 0) { visStamp = 1; VIS.fill(0); } low = raised;
  if (S.shape[b] === BALL || S.shape[b] === CAPSULE) {
    rounded(b); round();
    for (let e = S.shape[b] === BALL ? 1 : -1; e < 2 && low; e += 2) { P3[0] = US[0] * e; P3[1] = US[1] * e; P3[2] = US[2] * e; sunken(e + 1); }
  } else for (let h = -1, s = 0; ; s++) {
    const gone = !first && s < FAR.length && FAR[s] === 1;
    h = gone ? after(b, h) : shapes(b, h);
    
    const many = s > 0 || h >= 0;
    const some = many || inRounds;
    let out = false, in1 = false;
    if (first && many) { if (s >= FAR.length) FAR = grown(FAR, 2 * FAR.length); if (AS.length < (s + 1) * nt) AS = grown(AS, 2 * (s + 1) * nt); out = nt > MANY && byBox(1, spins() * S.rad[b]) === 0; }
    if (!gone) {
      for (let q = 0, n = out ? 0 : some ? byBox(0, 0) : nt; q < n && !(NEAR[4] < S.under); q++) {
        const k = some ? LIST[0][q] : q, is = TM[k];
        if (is > 1 || (is === 1 && s === 0) || AS[s * nt + k] === serial) continue;
        meets(b, k, s);
      }
      US[3] = 0;
      for (let i = 0; i < PART.nv && low; i++) { P3[0] = PART.v[i * 3]; P3[1] = PART.v[i * 3 + 1]; P3[2] = PART.v[i * 3 + 2]; if (sunken((s << 11 | i) & 0x7fffff)) in1 = true; }
      if (first && many) FAR[s] = out && !in1 ? 1 : 0;
    }
    if (h < 0) break;
  }
  first = false;
}

function comesRound(k) {
  const near = NEAR[1], l = TL[k] * 3, wx = BW[0] - LW[l], wy = BW[1] - LW[l + 1], wz = BW[2] - LW[l + 2], ux = US[0], uy = US[1], uz = US[2], r = US[3], long = Math.sqrt(ux * ux + uy * uy + uz * uz), turn = Math.sqrt(BT[0] * BT[0] + BT[1] * BT[1] + BT[2] * BT[2]) * long;
  const till = WHEN[0];
  const go = Math.sqrt(wx * wx + wy * wy + wz * wz);
  
  if (turn <= near && go <= near) return;
  clears(k);
  if (OFF[0] - r > (go + turn) * till) return;
  for (let a = 0, o = k * 13; a < 3; a++) { const u = (turn > 0 ? long : Math.abs(US[a])) + r, w = a === 0 ? wx : a === 1 ? wy : wz, x = TR[o + a], y = TR[o + a + 3], z = TR[o + a + 6], d = RD[l + a]; if ((x < y ? (x < z ? x : z) : y < z ? y : z) - d > u + (w > 0 ? w : 0) || (x > y ? (x > z ? x : z) : y > z ? y : z) - d < -u + (w < 0 ? w : 0)) return; }
  takesUp(k);
  const nx = CN[0], ny = CN[1], nz = CN[2], lean = turn > 0 ? long : Math.abs(nx * ux + ny * uy + nz * uz), flat = CN[3] - lean - r, toward = nx * wx + ny * wy + nz * wz, sided = TF[k] !== BOTH;
  if ((CN[3] < 0 && sided) || (flat > 0 && flat + toward > 0)) return;
  let t = 0, met = false;
  for (let it = 0; it < 24 && !met; it++) {
    
    let best = Infinity;
    NEAR[0] = 0; takesUp(k);
    for (let c = 0; c < 9; c += 3) { CO[c] -= wx * t; CO[c + 1] -= wy * t; CO[c + 2] -= wz * t; }
    CN[3] += CN[0] * wx * t + CN[1] * wy * t + CN[2] * wz * t;
    if (turn > 0 && it > 0) { AD[0] = BT[0] * t; AD[1] = BT[1] * t; AD[2] = BT[2] * t; turns(AD, RT); US[0] = RT[0] * ux + RT[1] * uy + RT[2] * uz; US[1] = RT[3] * ux + RT[4] * uy + RT[5] * uz; US[2] = RT[6] * ux + RT[7] * uy + RT[8] * uz; }
    for (let e = long > 0 ? -1 : 1; e < 2; e += 2) {
      P3[0] = US[0] * e; P3[1] = US[1] * e; P3[2] = US[2] * e;
      const face = nearest(), x = P3[0] - Q[0], y = P3[1] - Q[1], z = P3[2] - Q[2], d = Math.sqrt(x * x + y * y + z * z), g = face ? d - r : d - r + SINK;
      if (g < best) { best = g; WAY[0] = x; WAY[1] = y; WAY[2] = z; NEAR[0] = d; }
    }
    if (long > 0) for (let i = 0; i < 3; i++) if (across(i)) { const x = SP[0] - SP[3], y = SP[1] - SP[4], z = SP[2] - SP[5], d = Math.sqrt(x * x + y * y + z * z), g = d - r + SINK; if (g < best) { best = g; WAY[0] = x; WAY[1] = y; WAY[2] = z; NEAR[0] = d; } }
    const far = NEAR[0], gap = best, close = turn - (WAY[0] * wx + WAY[1] * wy + WAY[2] * wz) / far;
    if (gap < SEAM || !(far > 1e-9)) met = true;
    else if (!(close > 0) || (t += gap / close) >= till) { t = till; met = true; }
  }
  if (t < till) WHEN[0] = t;
  US[0] = ux; US[1] = uy; US[2] = uz;
}

let U1 = new Float64Array(2 * 64), U2 = new Float64Array(2 * 64);
function comesFlat(b, k) {
  const near = NEAR[1], l = TL[k] * 3, wx = BW[0] - LW[l], wy = BW[1] - LW[l + 1], wz = BW[2] - LW[l + 2], tx = BT[0], ty = BT[1], tz = BT[2], turn = Math.sqrt(tx * tx + ty * ty + tz * tz) * S.rad[b];
  const gone = wx * wx + wy * wy + wz * wz;
  if (gone <= near * near && turn <= near) return;
  for (let a = 0, o = k * 13; a < 3; a++) { const w = a === 0 ? wx : a === 1 ? wy : wz, x = TR[o + a], y = TR[o + a + 3], z = TR[o + a + 6], d = RD[l + a]; if ((x < y ? (x < z ? x : z) : y < z ? y : z) - d > SIDES[a + 3] + (w > 0 ? w : 0) + turn || (x > y ? (x > z ? x : z) : y > z ? y : z) - d < SIDES[a] + (w < 0 ? w : 0) - turn) return; }
  takesUp(k);
  const nx = CN[0], ny = CN[1], nz = CN[2], h = CN[3], toward = nx * wx + ny * wy + nz * wz, v = PART.v, p = PART.p, nf = PART.nf, o = k * 13, rx = RD[l], ry = RD[l + 1], rz = RD[l + 2];
  if (h < 0 && TF[k] !== BOTH) return;
  let best = WHEN[0], least = Infinity;
  for (let i = 0, n = PART.nv * 3; i < n; i += 3) { const d = nx * v[i] + ny * v[i + 1] + nz * v[i + 2]; if (d < least) least = d; }
  
  if (least + h > 0 && least + h + toward - turn > 0) return;
  for (let i = 0, n = PART.nv * 3; i < n; i += 3) {
    const d = nx * v[i] + ny * v[i + 1] + nz * v[i + 2] + h;
    
    const gx = wx + ty * v[i + 2] - tz * v[i + 1], gy = wy + tz * v[i] - tx * v[i + 2], gz = wz + tx * v[i + 1] - ty * v[i], go = nx * gx + ny * gy + nz * gz;
    if (!(d > 0 && d + go < 0) || d / -go >= best) continue;
    const t = d / -go;
    P3[0] = v[i] + gx * t + rx; P3[1] = v[i + 1] + gy * t + ry; P3[2] = v[i + 2] + gz * t + rz;
    if (within(o, false)) best = t;
  }
  WHEN[0] = best;
  for (let i = 0; i < 3; i++) {
    const a = i * 3, c = ((i + 1) % 3) * 3, ax = CO[a], ay = CO[a + 1], az = CO[a + 2], ex = CO[c] - ax, ey = CO[c + 1] - ay, ez = CO[c + 2] - az;
    
    let s0 = -(ax * ex + ay * ey + az * ez) / (ex * ex + ey * ey + ez * ez);
    s0 = s0 < 0 ? 0 : s0 > 1 ? 1 : s0;
    const ox = ax + ex * s0, oy = ay + ey * s0, oz = az + ez * s0, gx = wx + ty * oz - tz * oy, gy = wy + tz * ox - tx * oz, gz = wz + tx * oy - ty * ox;
    let P = U1, N = U2, n = 4, t = WHEN[0];
    P[0] = 0; P[1] = 0; P[2] = 1; P[3] = 0; P[4] = 1; P[5] = t; P[6] = 0; P[7] = t;
    for (let f = 0; f < nf && n > 0; f++) {
      const q = f * 4, c0 = p[q] * ax + p[q + 1] * ay + p[q + 2] * az - p[q + 3], cu = p[q] * ex + p[q + 1] * ey + p[q + 2] * ez, ct = -(p[q] * gx + p[q + 1] * gy + p[q + 2] * gz);
      let m = 0, j = n - 1, e = c0 + cu * P[j * 2] + ct * P[j * 2 + 1];
      for (let g = 0; g < n; g++) {
        const d = c0 + cu * P[g * 2] + ct * P[g * 2 + 1];
        if (d <= 0 !== e <= 0) { const s = e / (e - d); N[m * 2] = P[j * 2] + (P[g * 2] - P[j * 2]) * s; N[m * 2 + 1] = P[j * 2 + 1] + (P[g * 2 + 1] - P[j * 2 + 1]) * s; m++; }
        if (d <= 0) { N[m * 2] = P[g * 2]; N[m * 2 + 1] = P[g * 2 + 1]; m++; }
        j = g; e = d;
      }
      n = m; const s = P; P = N; N = s;
    }
    for (let g = 0; g < n; g++) if (P[g * 2 + 1] < t) t = P[g * 2 + 1];
    
    if (t > 1e-9 && t < WHEN[0]) WHEN[0] = t;
  }
}

let stood = -1, lands = -1, LS = 0, LE = 0;
function ours(L, b) {
  if (nl * 3 + 3 > LW.length) { const n = LN.length * 2; LN = grown(LN, n); LG = grown(LG, n); LW = grown(LW, n * 3); LD = grown(LD, n * 3); RD = grown(RD, n * 3); }
  const m3 = nl * 3, x = S.x, v = S.v, w = S.w, l3 = L * 3, b3 = b * 3, ax = x[b3] - x[l3], ay = x[b3 + 1] - x[l3 + 1], az = x[b3 + 2] - x[l3 + 2], dt = S.dt > 0 ? S.dt : 0, on = L !== 0 ? dt : 0;
  LN[nl] = L; LD[m3] = LD[m3 + 1] = LD[m3 + 2] = RD[m3] = RD[m3 + 1] = RD[m3 + 2] = 0;
  LW[m3] = (v[l3] + w[l3 + 1] * az - w[l3 + 2] * ay) * on; LW[m3 + 1] = (v[l3 + 1] + w[l3 + 2] * ax - w[l3] * az) * on; LW[m3 + 2] = (v[l3 + 2] + w[l3] * ay - w[l3 + 1] * ax) * on;
  
  const still = LW[m3] === 0 && LW[m3 + 1] === 0 && LW[m3 + 2] === 0;
  if (nl === 0) stood = lands = -1;
  if (L === 0 && lands < 0) lands = nl;
  LG[nl] = still && stood >= 0 ? stood : nl;
  if (still && stood < 0) stood = nl;
  return nl++;
}

function balled(li, n, kind) {
  const o = nt * 13, x = (TR[o] + TR[o + 3] + TR[o + 6]) / 3, y = (TR[o + 1] + TR[o + 4] + TR[o + 7]) / 3, z = (TR[o + 2] + TR[o + 5] + TR[o + 8]) / 3;
  let r = 0;
  for (let k = o; k < o + 9; k += 3) { const d = (TR[k] - x) * (TR[k] - x) + (TR[k + 1] - y) * (TR[k + 1] - y) + (TR[k + 2] - z) * (TR[k + 2] - z); if (d > r) r = d; }
  TL[nt] = li; TN[nt] = n; TF[nt] = kind; TM[nt] = 0;
  TS[nt * 4] = x; TS[nt * 4 + 1] = y; TS[nt * 4 + 2] = z; TS[nt * 4 + 3] = Math.sqrt(r);
  if (++nt === TL.length) { TR = grown(TR, nt * 26); TS = grown(TS, nt * 8); TL = grown(TL, nt * 2); TN = grown(TN, nt * 2); TF = grown(TF, nt * 2); TM = grown(TM, nt * 2); }
}



function gathers(L, b) {
  const x = S.x, b3 = b * 3, b9 = b * 9, shape = S.shape[b], on = L !== 0, R = LOC, RL = S.R, l9 = L * 9;
  let f0 = null;
  if (on && ((f0 = borne[L]) === undefined || f0 === null)) { NEAR[2] = -Infinity; return; }
  if (on && S.dt > 0 && S.kind[L] === KINEMATIC && S.hull[L] === 0 && CUTS.indexOf(L) < 0) CUTS.push(L);
  const li = ours(L, b), m3 = li * 3;
  let space = S.space[b], px = x[b3], py = x[b3 + 1], pz = x[b3 + 2], dx = BW[0] - LW[m3], dy = BW[1] - LW[m3 + 1], dz = BW[2] - LW[m3 + 2], fs = fields;
  
  if (on) {
    fs = f0.one; space = 0;
    to(L, dx, dy, dz, 0); dx = AT[0]; dy = AT[1]; dz = AT[2]; to(L, px, py, pz, 1); px = AT[0]; py = AT[1]; pz = AT[2];
    for (let k = 0; k < 9; k += 3) { to(L, RL[b9 + k], RL[b9 + k + 1], RL[b9 + k + 2], 0); R[k] = AT[0]; R[k + 1] = AT[1]; R[k + 2] = AT[2]; }
  }
  
  const far = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (!(far < 8e6 && S.rad[b] < 8e6 && Math.abs(px) + Math.abs(py) + Math.abs(pz) < 2.6e7)) { NEAR[2] = -Infinity; return; }
  const rad = S.rad[b], spin = spins() * rad, half = on ? HALF : MINE;
  if (on) halved(b, R, 0);
  const hx = Math.min(rad, half[0] + spin) + MET, hy = Math.min(rad, half[1] + spin) + MET, hz = Math.min(rad, half[2] + spin) + MET;
  
  let up = 0;
  if (!on) for (let k = FRESH.length - 1; k >= 0; k--) {
    const F = FRESH[k];
    if (time.now - F[7] > 3) { FRESH.splice(k, 1); continue; }
    if (F[0] === space && px >= F[1] && px <= F[4] && py >= F[2] && py <= F[5] && pz >= F[3] && pz <= F[6] && F[5] + 0.5 - py - hy > up) up = F[5] + 0.5 - py - hy;
  }
  if (up > 0) raised = true;
  
  
  const off = (on ? Math.min(MET, SINK + MORE[0] + (S.dt > 0 ? Math.sqrt(LW[m3] * LW[m3] + LW[m3 + 1] * LW[m3 + 1] + LW[m3 + 2] * LW[m3 + 2]) : MET)) : MET) + LIES + spin + far, ring = on && shape < BOX;
  if (ring) rounded(b);
  NEAR[2] = Math.min(NEAR[2], hx, hy, hz, ring ? US[3] + off : Infinity);
  
  
  let pf = 0, clear = 0;
  if (shape >= BOX && up === 0) for (let h = -1; ; ) {
    h = shapes(b, h);
    const pp = PART.p, e = pf + 2 + PART.nf * 4;
    let least = Infinity;
    if (e > FP.length) FP = grown(FP, 2 * e);
    FP[pf] = e; FP[pf + 1] = pf + 2;
    for (let f = pf + 2, q = 0; f < e; f += 4, q += 4) { AT[0] = pp[q]; AT[1] = pp[q + 1]; AT[2] = pp[q + 2]; if (on) to(L, pp[q], pp[q + 1], pp[q + 2], 0); FP[f] = AT[0]; FP[f + 1] = AT[1]; FP[f + 2] = AT[2]; FP[f + 3] = Math.max(0, pp[q + 3]) + off; if (FP[f + 3] < least) least = FP[f + 3]; }
    if (least > clear) clear = least;
    pf = e;
    if (h < 0) break;
  }
  if (pf > 0 && clear < NEAR[2]) NEAR[2] = clear;
  const x0 = (dx < 0 ? dx : 0) - hx, x1 = (dx > 0 ? dx : 0) + hx, y0 = (dy < 0 ? dy : 0) - hy, y1 = (dy > 0 ? dy : 0) + hy + up, z0 = (dz < 0 ? dz : 0) - hz, z1 = (dz > 0 ? dz : 0) + hz, now = ++G.touch;
  for (let q = 0; q < fs.length; q++) {
    const f = fs[q], g = f.grid, side = f.side, inv = 1 / side, C = f.cells, cells = C * inv, n = Math.ceil(far * inv) || 1, sx = dx / n, sy = dy / n, sz = dz / n, kind = f.mesh === undefined ? BOTH : LANDS, from = nt;
    for (let s = 0; s < n; s++) {
      const ax = px + sx * s, ay = py + sy * s, az = pz + sz * s;
      let i0 = Math.floor((ax + (sx < 0 ? sx : 0) - hx) * inv), i1 = Math.floor((ax + (sx > 0 ? sx : 0) + hx) * inv), j0 = Math.floor((ay + (sy < 0 ? sy : 0) - hy) * inv), j1 = Math.floor((ay + (sy > 0 ? sy : 0) + hy + up) * inv), k0 = Math.floor((az + (sz < 0 ? sz : 0) - hz) * inv), k1 = Math.floor((az + (sz > 0 ? sz : 0) + hz) * inv);
      if (g !== undefined) { if (i0 < g[0]) i0 = g[0]; if (j0 < g[1]) j0 = g[1]; if (k0 < g[2]) k0 = g[2]; if (i1 >= g[0] + g[3]) i1 = g[0] + g[3] - 1; if (j1 >= g[1] + g[4]) j1 = g[1] + g[4] - 1; if (k1 >= g[2] + g[5]) k1 = g[2] + g[5] - 1; if (i1 < i0 || j1 < j0 || k1 < k0) continue; }
      if (!((i1 - i0 + 1) * (j1 - j0 + 1) * (k1 - k0 + 1) * n <= WIDE)) { NEAR[2] = -Infinity; break; }
      for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        
        const cube = cubeAt(f, space, i, j, k, up > 0 ? time.now : undefined);
        if (cube === undefined || cube.n === 0 || cube.met === now) continue;
        cube.met = now;
        const first = cube.first, list = cube.list, seen = (cube.seen ??= new Uint32Array(cube.n)), ids = cube.ids, stamps = ids === null ? null : f.of.K.stamps, mark = ++G.stamp, lx = px - cube.x, ly = py - cube.y, lz = pz - cube.z, T = cube.tris, name = Math.imul(cube.ix, 73856093) ^ Math.imul(cube.iy, 19349663) ^ Math.imul(cube.iz, 83492791);
        const bx0 = lx + x0, bx1 = lx + x1, by0 = ly + y0, by1 = ly + y1, bz0 = lz + z0, bz1 = lz + z1;
        
        if (pf > 0) {
          const X0 = (bx0 > 0 ? bx0 : 0) - lx - SEAM, X1 = (bx1 < side ? bx1 : side) - lx + SEAM, Y0 = (by0 > 0 ? by0 : 0) - ly - SEAM, Y1 = (by1 < side ? by1 : side) - ly + SEAM, Z0 = (bz0 > 0 ? bz0 : 0) - lz - SEAM, Z1 = (bz1 < side ? bz1 : side) - lz + SEAM;
          let p = 0;
          for (let f1; p < pf; p = f1) {
            f1 = FP[p] | 0;
            let f = FP[p + 1] | 0, n = p + 2;
            for (; n < f1; n += 4, f = f + 4 < f1 ? f + 4 : p + 2) { const ex = FP[f], ey = FP[f + 1], ez = FP[f + 2]; if (ex * (ex > 0 ? X0 : X1) + ey * (ey > 0 ? Y0 : Y1) + ez * (ez > 0 ? Z0 : Z1) > FP[f + 3]) break; }
            if (n === f1) break;
            FP[p + 1] = f;
          }
          if (p === pf) continue;
        }
        let a0 = Math.floor(bx0 * cells), a1 = Math.floor(bx1 * cells), b0 = Math.floor(by0 * cells), b1 = Math.floor(by1 * cells), c0 = Math.floor(bz0 * cells), c1 = Math.floor(bz1 * cells);
        if (a0 < 0) a0 = 0; if (b0 < 0) b0 = 0; if (c0 < 0) c0 = 0; if (a1 >= C) a1 = C - 1; if (b1 >= C) b1 = C - 1; if (c1 >= C) c1 = C - 1;
        for (let c = c0; c <= c1; c++) for (let a = a0; a <= a1; a++) for (let e = b0; e <= b1; e++) {
          const cell = (c * C + a) * C + e;
          for (let w = first[cell], end = first[cell + 1]; w < end; w++) {
            const t = list[w];
            if (seen[t] === mark) continue;
            seen[t] = mark;
            
            const q = t * 9, tx = T[q], ty = T[q + 1], tz = T[q + 2], ux = T[q + 3], uy = T[q + 4], uz = T[q + 5], vx = T[q + 6], vy = T[q + 7], vz = T[q + 8];
            if ((tx > bx1 && ux > bx1 && vx > bx1) || (tx < bx0 && ux < bx0 && vx < bx0) || (ty > by1 && uy > by1 && vy > by1) || (ty < by0 && uy < by0 && vy < by0) || (tz > bz1 && uz > bz1 && vz > bz1) || (tz < bz0 && uz < bz0 && vz < bz0)) continue;
            if (pf > 0) {
              let p = 0;
              for (let f1; p < pf; p = f1) {
                f1 = FP[p] | 0;
                let f = FP[p + 1] | 0, n = p + 2;
                for (; n < f1; n += 4, f = f + 4 < f1 ? f + 4 : p + 2) { const ex = FP[f], ey = FP[f + 1], ez = FP[f + 2], d = FP[f + 3] + ex * lx + ey * ly + ez * lz; if (ex * tx + ey * ty + ez * tz > d && ex * ux + ey * uy + ez * uz > d && ex * vx + ey * vy + ez * vz > d) break; }
                if (n === f1) break;
                FP[p + 1] = f;
              }
              if (p === pf) continue;
            }
            
            if (ids !== null) { if (stamps[ids[t]] === now) continue; stamps[ids[t]] = now; }
            const o = nt * 13;
            if (on) for (let k = 0; k < 9; k += 3) { const ax = T[q + k] - lx, ay = T[q + k + 1] - ly, az = T[q + k + 2] - lz; TR[o + k] = ax * RL[l9] + ay * RL[l9 + 3] + az * RL[l9 + 6]; TR[o + k + 1] = ax * RL[l9 + 1] + ay * RL[l9 + 4] + az * RL[l9 + 7]; TR[o + k + 2] = ax * RL[l9 + 2] + ay * RL[l9 + 5] + az * RL[l9 + 8]; }
            else { TR[o] = tx - lx; TR[o + 1] = ty - ly; TR[o + 2] = tz - lz; TR[o + 3] = ux - lx; TR[o + 4] = uy - ly; TR[o + 5] = uz - lz; TR[o + 6] = vx - lx; TR[o + 7] = vy - ly; TR[o + 8] = vz - lz; }
            const normal = T.length - 3 * t - 3;
            let nx = T[normal], ny = T[normal + 1], nz = T[normal + 2];
            if (on) { const ax = nx, ay = ny, az = nz; nx = ax * RL[l9] + ay * RL[l9 + 3] + az * RL[l9 + 6]; ny = ax * RL[l9 + 1] + ay * RL[l9 + 4] + az * RL[l9 + 7]; nz = ax * RL[l9 + 2] + ay * RL[l9 + 5] + az * RL[l9 + 8]; }
            let h = -(nx * TR[o] + ny * TR[o + 1] + nz * TR[o + 2]);
            if (kind === BOTH && h < 0) { nx = -nx; ny = -ny; nz = -nz; h = -h; }
            if (ring && h > Math.abs(nx * US[0] + ny * US[1] + nz * US[2]) + US[3] + off) continue;
            TR[o + 9] = nx; TR[o + 10] = ny; TR[o + 11] = nz; TR[o + 12] = h; if (h < NEAR[2]) NEAR[2] = h;
            balled(li, Math.imul(ids === null ? name ^ t : ids[t] + 1, 2654435761) >>> 8, kind);
          }
        }
      }
    }
    if (kind === LANDS) { LS = from; LE = nt; }
  }
}

function faced(o, b) {
  const X = S.x, dx = X[o * 3] - X[b * 3], dy = X[o * 3 + 1] - X[b * 3 + 1], dz = X[o * 3 + 2] - X[b * 3 + 2], far = S.rad[b] + MET, r = far + S.rad[o];
  
  if (S.kind[o] !== KINEMATIC && (dx * dx + dy * dy + dz * dz > (r + NEAR[3]) * (r + NEAR[3]) || apart(o, b))) return;
  const li = ours(o, b), m = li * 3;
  
  const turn = spins() * S.rad[b], hx = Math.min(S.rad[b], MINE[0] + turn) + MET, hy = Math.min(S.rad[b], MINE[1] + turn) + MET, hz = Math.min(S.rad[b], MINE[2] + turn) + MET;
  const x0 = -hx + Math.min(0, BW[0] - LW[m]), x1 = hx + Math.max(0, BW[0] - LW[m]), y0 = -hy + Math.min(0, BW[1] - LW[m + 1]), y1 = hy + Math.max(0, BW[1] - LW[m + 1]), z0 = -hz + Math.min(0, BW[2] - LW[m + 2]), z1 = hz + Math.max(0, BW[2] - LW[m + 2]);
  for (let h = -1, s = 0; ; s++) {
    h = shapes(o, h);
    const v = PART.v, p = PART.p;
    if (SIDES[0] + dx <= x1 && SIDES[3] + dx >= x0 && SIDES[1] + dy <= y1 && SIDES[4] + dy >= y0 && SIDES[2] + dz <= z1 && SIDES[5] + dz >= z0) {
      let out = -1, most = -Infinity;
      for (let f = 0; f < PART.nf; f++) { const d = -p[f * 4] * dx - p[f * 4 + 1] * dy - p[f * 4 + 2] * dz - p[f * 4 + 3]; if (d > most) { most = d; out = f; } }
      if (most > 0 && most < NEAR[2]) NEAR[2] = most;
      for (let f = 0; f < PART.nf; f++) for (let i = 1, from = PART.L + PART.fs[PART.F + f * 2], n = PART.fs[PART.F + f * 2 + 1]; i + 1 < n; i++) {
        const u = nt * 13;
        for (let c = 0; c < 3; c++) { const q = PART.loop[from + (c === 0 ? 0 : i + c - 1)] * 3; TR[u + c * 3] = v[q] + dx; TR[u + c * 3 + 1] = v[q + 1] + dy; TR[u + c * 3 + 2] = v[q + 2] + dz; }
        if (Math.min(TR[u], TR[u + 3], TR[u + 6]) > x1 || Math.max(TR[u], TR[u + 3], TR[u + 6]) < x0 || Math.min(TR[u + 1], TR[u + 4], TR[u + 7]) > y1 || Math.max(TR[u + 1], TR[u + 4], TR[u + 7]) < y0 || Math.min(TR[u + 2], TR[u + 5], TR[u + 8]) > z1 || Math.max(TR[u + 2], TR[u + 5], TR[u + 8]) < z0) continue;
        TR[u + 9] = p[f * 4]; TR[u + 10] = p[f * 4 + 1]; TR[u + 11] = p[f * 4 + 2]; TR[u + 12] = -(p[f * 4] * TR[u] + p[f * 4 + 1] * TR[u + 1] + p[f * 4 + 2] * TR[u + 2]);
        balled(li, Math.imul(((s << 12) | (f << 6) | i) + 1, 2654435761) >>> 8, most < 0 && f === out ? AWAY : FACE);
      }
    }
    if (h < 0) break;
  }
}

let MINE = new Float64Array(3), FP = new Float64Array(4 * FM + 2);
function halved(i, R, i9) {
  const s = S.shape[i], e = S.ext, i3 = i * 3, V = H.v;
  let h = s === HULL ? S.hull[i] - 1 : -1;
  for (let a = 0; a < 3; a++) HALF[a] = s === BOX ? Math.abs(R[i9 + a]) * e[i3] + Math.abs(R[i9 + 3 + a]) * e[i3 + 1] + Math.abs(R[i9 + 6 + a]) * e[i3 + 2] : s === CAPSULE ? Math.abs(R[i9 + 3 + a]) * e[i3 + 1] + e[i3] : h >= 0 ? 0 : S.rad[i];
  for (; h >= 0; h = H.next[h] - 1) for (let v = h * VM * 3, n = v + H.nv[h] * 3; v < n; v += 3) for (let a = 0; a < 3; a++) { const d = Math.abs(V[v] * R[i9 + a] + V[v + 1] * R[i9 + 3 + a] + V[v + 2] * R[i9 + 6 + a]); if (d > HALF[a]) HALF[a] = d; }
}

function apart(o, b) {
  const X = S.x, r = S.rad[b] + MET;
  halved(o, S.R, o * 9);
  for (let a = 0; a < 3; a++) { const d = X[o * 3 + a] - X[b * 3 + a], w = BW[a]; if (d - HALF[a] > r + (w > 0 ? w : 0) || d + HALF[a] < -r + (w < 0 ? w : 0)) return true; }
  return false;
}

function course(b, dt) {
  const b3 = b * 3, gs = S.kind[b] === DYNAMIC && (S.lock[b] & TOLD) === 0 ? dt * dt : 0;
  for (let a = 0; a < 3; a++) { BW[a] = S.v[b3 + a] * dt + S.g[a] * gs; BT[a] = S.shape[b] === BALL ? 0 : S.w[b3 + a] * dt; BD[a] = BA[a] = 0; }
  if (S.lock[b] & FLAT) BW[2] = 0;
  NEAR[3] = Math.sqrt(BW[0] * BW[0] + BW[1] * BW[1] + BW[2] * BW[2]);
  halved(b, S.R, b * 9);
}
function starts(b) {
  const b3 = b * 3, dt = S.dt;
  course(b, dt);
  
  MORE[0] = 2 * dt * Math.sqrt(S.v[b3] * S.v[b3] + S.v[b3 + 1] * S.v[b3 + 1] + S.v[b3 + 2] * S.v[b3 + 2]) + spins() * S.rad[b];
  for (let a = 0; a < 3; a++) { const r = (MINE[a] = HALF[a]) + MET, w = BW[a]; REG[a] = (w < 0 ? w : 0) - r; REG[3 + a] = 1 / (2 * r + (w < 0 ? -w : w)); }
}

function nears() {
  NEAR[1] = ARG[0] < MET ? ARG[0] : MET;
  if (S.dt > 0) { let go = 0; for (let m = 0; m < nl * 3; m += 3) go = Math.max(go, LW[m] * LW[m] + LW[m + 1] * LW[m + 1] + LW[m + 2] * LW[m + 2]); NEAR[1] = Math.min(NEAR[1], SINK + MORE[0] + Math.sqrt(go)); }
}


function paces(b, n) {
  const most = Math.sqrt((2 * MET) / (S.rad[b] + 1e-9)), turn = spins(), till = turn > most ? most / turn : 1;
  inRounds = n > 0 || till < 1;
  if (!farther(b)) return false;
  let pace = 0;
  for (let m = 0; m < nl * 3; m += 3) { const x = BW[0] - LW[m], y = BW[1] - LW[m + 1], z = BW[2] - LW[m + 2]; pace = Math.max(pace, turn * S.rad[b] + Math.sqrt(x * x + y * y + z * z)); }
  WHEN[1] = till; WHEN[2] = (0.1 * SEAM) / pace; WHEN[3] = turn; WHEN[4] = 0;
  BEGAN.set(BW); BEGAN.set(BT, 3);
  return true;
}


function touches(L, b) {
  RC.fill(0, 0, nc); CL.fill(-1, 0, nc);
  nc = ng = nt = nl = opens = looks = goN = LS = LE = 0; held = -1; lastBar = -1; gridded = raised = false; NEAR[4] = Infinity;
  
  if (S.shape[b] > 3) return;
  starts(b);
  spun = false;
  const dt = S.dt;
  let allStatic = false;
  if (dt > 0) {
    NEAR[2] = Infinity;
    allStatic = FRESH.length === 0;
    for (let w = 0; w < 2; w++) for (let p = S.th[b]; p !== 0; p = S.tn[p - 1]) {
      const o = S.pa[p - 1] + S.pb[p - 1] - b;
      if (w === 0) { if (o !== 0 && S.kind[o] !== STATIC) allStatic = false; if (o === 0 || (S.shape[o] === TRI && S.hull[o] === 0)) gathers(o, b); }
      else if (!(o === 0 || (S.shape[o] === TRI && S.hull[o] === 0))) faced(o, b);
    }
    S.clear[b] = NEAR[2]; held = b; heldIn = S.tests;
  } else gathers(L, b);
  if (nt === 0) return;
  nears();
  first = true; inRounds = false; serial = (serial + 1) | 0; FAR[0] = 0; cameTo = -1;
  if (AS.length < nt) AS = new Int32Array(2 * nt);
  if (VIS.length < nt) VIS = new Int32Array(2 * nt);
  if (dt > 0 && nt > MANY) few(b);
  stands(b);
  if (!(dt > 0)) return;
  const round1 = S.shape[b] === BALL || S.shape[b] === CAPSULE;
  if (!(S.im[b] > 0)) return;
  
  
  
  
  pushedOff(b);
  if (!farther(b)) return;
  {
    const b3 = b * 3, spin = spins() * S.rad[b];
    let maxGo2 = 0;
    for (let m = 0; m < nl * 3; m += 3) { const x = BW[0] - LW[m], y = BW[1] - LW[m + 1], z = BW[2] - LW[m + 2], d = x * x + y * y + z * z; if (d > maxGo2) maxGo2 = d; }
    const maxGo = Math.sqrt(maxGo2);
    const minH = S.shape[b] < BOX ? S.ext[b3] : S.shape[b] === BOX ? Math.min(S.ext[b3], S.ext[b3 + 1], S.ext[b3 + 2]) : Math.min(MINE[0], MINE[1], MINE[2]);
    let discrete = maxGo + spin <= (minH < MET ? minH : MET);
    if (!discrete && round1 && allStatic && spin <= MET && maxGo <= 0.75 * minH) {
      let crossesBoth = false;
      for (let k = 0; k < nt; k++) {
        if (TF[k] !== BOTH) continue;
        const o = k * 13, h0 = TR[o + 12];
        if (h0 >= 0 && h0 + TR[o + 9] * BW[0] + TR[o + 10] * BW[1] + TR[o + 11] * BW[2] < 0) { crossesBoth = true; break; }
      }
      discrete = !crossesBoth;
    }
    if (discrete) {
      WHEN[0] = 1; goes();
      serial = (serial + 1) | 0;
      stands(b);
      return;
    }
  }
  
  for (let n = 0; n < 64; n++) {
    if (n > 0) pushedOff(b);
    if (!paces(b, n)) return;
    comesTo(b, round1);
    
    let on = true;
    for (let q = 0; q < ne && on; q++) {
      const k = EV[q];
      if (TM[k] > 0) continue;
      
      if (WHEN[4] > 0 && !farther(b)) return stands(b);
      WHEN[0] = (TK[k] - WHEN[4]) / (1 - WHEN[4]); goes(); WHEN[4] = TK[k];
      cameTo = k; points = false;
      asks(b, k, round1);
      cameTo = -1;
      const met = points;
      if (met) stands(b);
      
      if (TM[k] <= 0) TM[k] = WHEN[3] > 0 && TM[k] > -3 ? TM[k] - 1 : 2;
      if (met) {
        pushedOff(b);
        let off = 0, spin = 0;
        for (let a = 0; a < 3; a++) { const x = BW[a] - BEGAN[a] * (1 - WHEN[4]), y = BT[a] - BEGAN[3 + a] * (1 - WHEN[4]); off += x * x; spin += y * y; }
        if (Math.sqrt(off) + Math.sqrt(spin) * S.rad[b] > 0.1 * SEAM) on = false;
      }
      if (on && TM[k] < 0) {
        WHEN[0] = 1;
        if (round1) { rounded(b); comesRound(k); } else { shapes(b, TH[k]); comesFlat(b, k); }
        const left = 1 - WHEN[4], t = WHEN[4] + WHEN[0] * left;
        if (WHEN[0] <= WHEN[2] / left) TM[k] = 2;
        else if (WHEN[0] < 1 && t < WHEN[1]) { TK[k] = t; let w = q; while (w + 1 < ne && TK[EV[w + 1]] < t) { EV[w] = EV[w + 1]; w++; } EV[w] = k; q--; }
      }
    }
    if (!on) continue;
    if (WHEN[1] === 1) return;
    WHEN[0] = (WHEN[1] - WHEN[4]) / (1 - WHEN[4]); goes();
  }
}

let BEGAN = new Float64Array(6);
function pushedOff(b) {
  const IW = S.iw, i6 = b * 6, im = S.im[b];
  
  for (let pass = 0, any = true; pass < 4 && any; pass++) { any = false; for (let c = 0; c < nc; c++) {
    if (RC[c] < 1) continue;
    const o = c * 8, m = CL[c] * 3, x = CT[o], y = CT[o + 1], z = CT[o + 2], ax = CT[o + 3], ay = CT[o + 4], az = CT[o + 5];
    asTurned(CT, o + 3, P3, 0);
    const px = P3[0], py = P3[1], pz = P3[2], gap = CT[o + 6] + x * (RD[m] + px - ax) + y * (RD[m + 1] + py - ay) + z * (RD[m + 2] + pz - az), over = (gap > 0 ? -gap : 0) - (x * (BW[0] - LW[m] + BT[1] * pz - BT[2] * py) + y * (BW[1] - LW[m + 1] + BT[2] * px - BT[0] * pz) + z * (BW[2] - LW[m + 2] + BT[0] * py - BT[1] * px));
    if (!(over > 0)) continue;
    any = true;
    const tx = py * z - pz * y, ty = pz * x - px * z, tz = px * y - py * x, ix = IW[i6] * tx + IW[i6 + 1] * ty + IW[i6 + 2] * tz, iy = IW[i6 + 1] * tx + IW[i6 + 3] * ty + IW[i6 + 4] * tz, iz = IW[i6 + 2] * tx + IW[i6 + 4] * ty + IW[i6 + 5] * tz;
    const j = over / (im + tx * ix + ty * iy + tz * iz), q = im * j;
    BW[0] += x * q; BW[1] += y * q; BW[2] += z * q; BT[0] += ix * j; BT[1] += iy * j; BT[2] += iz * j;
  } }
}

function farther(b) {
  const near = NEAR[1];
  if (spins() * S.rad[b] > near) return true;
  for (let m = 0; m < nl * 3; m += 3) { const x = BW[0] - LW[m], y = BW[1] - LW[m + 1], z = BW[2] - LW[m + 2]; if (x * x + y * y + z * z > near * near) return true; }
  return false;
}

let EV = new Int32Array(64), TK = new Float64Array(64), TH = new Int32Array(64), ne = 0;
function comesTo(b, round1) {
  const till = WHEN[1], here = WHEN[2];
  ne = 0;
  if (TK.length < nt) { TK = new Float64Array(2 * nt); TH = new Int32Array(2 * nt); EV = new Int32Array(2 * nt); }
  for (let k = 0; k < nt; k++) TK[k] = till;
  for (let h = -1, s = 0; ; s++) {
    const by = h;
    if (s < FAR.length && FAR[s] === 1) { h = after(b, h); if (h < 0) break; continue; }
    if (round1) rounded(b); else h = shapes(b, h);
    const some = !round1 && (s > 0 || h >= 0 || inRounds);
    for (let q = 0, n = some ? byBox(till, till * spins() * S.rad[b]) : nt; q < n; q++) {
      const k = some ? LIST[0][q] : q;
      if (TM[k] > 0) continue;
      WHEN[0] = TK[k]; if (round1) comesRound(k); else comesFlat(b, k);
      if (WHEN[0] <= here) TM[k] = 2; else if (WHEN[0] < TK[k]) { TK[k] = WHEN[0]; TH[k] = by; }
    }
    if (h < 0) break;
  }
  for (let k = 0; k < nt; k++) if (TM[k] <= 0 && TK[k] < till) EV[ne++] = k;
  for (let gap = ne >> 1; gap > 0; gap >>= 1) for (let i = gap; i < ne; i++) { const v = EV[i], t = TK[v]; let j = i; for (; j >= gap && (TK[EV[j - gap]] > t || (TK[EV[j - gap]] === t && EV[j - gap] > v)); j -= gap) EV[j] = EV[j - gap]; EV[j] = v; }
}

function asks(b, k, round1) {
  seenN = seenAt = 0; lastBar = -1; if ((visStamp = (visStamp + 1) | 0) === 0) { visStamp = 1; VIS.fill(0); }
  if (round1) { rounded(b); round(); }
  else { let s = 0; for (let h = -1; h !== TH[k]; s++) h = after(b, h); shapes(b, TH[k]); meets(b, k, s); }
}

function goes() {
  const t = WHEN[0];
  for (let a = 0; a < 3; a++) { BD[a] += BW[a] * t; BW[a] *= 1 - t; BA[a] += BT[a] * t; BT[a] *= 1 - t; }
  for (let m = 0; m < nl * 3; m++) { LD[m] += LW[m] * t; LW[m] *= 1 - t; RD[m] = BD[m % 3] - LD[m]; }
  spun = BA[0] !== 0 || BA[1] !== 0 || BA[2] !== 0;
  if (spun) turns(BA, RM);
}

function turns(by, out) {
  const x = by[0], y = by[1], z = by[2], t = Math.sqrt(x * x + y * y + z * z) || 1e-300, a = x / t, b = y / t, c = z / t, s = Math.sin(t), k = Math.cos(t), m = 1 - k;
  out[0] = k + a * a * m; out[1] = a * b * m - c * s; out[2] = a * c * m + b * s; out[3] = a * b * m + c * s; out[4] = k + b * b * m; out[5] = b * c * m - a * s; out[6] = a * c * m - b * s; out[7] = b * c * m + a * s; out[8] = k + c * c * m;
}


function groups(L) {
  let li = -1;
  for (let m = 0; m < nl; m++) if (LN[m] === L) li = m;
  grouped(li, L === 0);
  if (L !== 0 && nk === 4) for (let k = 0; k < nc; k++) if (GROUP[k] === -1) { grouped(li, true); break; }
}
function grouped(li, wide) {
  nk = 0;
  for (let k = 0; k < nc; k++) GROUP[k] = RC[k] > 0 && CL[k] === li ? -1 : -2;
  while (nk < 4) {
    let seed = -1;
    for (let k = 0; k < nc; k++) if (GROUP[k] === -1 && (seed < 0 || CT[k * 8 + 6] < CT[seed * 8 + 6])) seed = k;
    if (seed < 0) break;
    const sx = CT[seed * 8], sy = CT[seed * 8 + 1], sz = CT[seed * 8 + 2];
    let mx = 0, my = 0, mz = 0;
    for (let k = 0; k < nc; k++) if (GROUP[k] === -1 && CT[k * 8] * sx + CT[k * 8 + 1] * sy + CT[k * 8 + 2] * sz > (wide ? 0.9 : 0.99)) { GROUP[k] = nk; mx += CT[k * 8]; my += CT[k * 8 + 1]; mz += CT[k * 8 + 2]; }
    const l = Math.sqrt(mx * mx + my * my + mz * mz) || 1;
    mx /= l; my /= l; mz /= l;
    
    let key = ((Math.round(mx * 4) + 4) * 9 + Math.round(my * 4) + 4) * 9 + Math.round(mz * 4) + 4;
    for (let g = 0; g < nk; g++) if (KEYS[g] === key) key += 729 * (g + 1);
    KEYS[nk] = key; WAYS[nk * 3] = mx; WAYS[nk * 3 + 1] = my; WAYS[nk * 3 + 2] = mz; nk++;
  }
}


export function under(i, space, x, y, z) {
  const f = fields[0], side = f.side, cube = cubeAt(f, space, Math.floor(x / side), Math.floor(y / side), Math.floor(z / side));
  if (cube?.solid !== true) return 0;
  let was = 0, up = 0, at = CAPPED.get(i);
  if (at !== undefined && at[0] === turned1 && at[1] === space && at[2] === x && at[3] === y && at[4] === z) return -1;
  for (let d; (d = sunk(space, x, y + up, z)) > 0; ) { was = up; up += Math.max(d, f.cell * (1 + up / side)); if (!(up < 8e6)) { if (at === undefined) CAPPED.set(i, (at = new Float64Array(5))); at[0] = turned1; at[1] = space; at[2] = x; at[3] = y; at[4] = z; return -1; } }
  for (let k = 0; k < 6; k++) { const h = (was + up) / 2; if (sunk(space, x, y + h, z) > 0) was = h; else up = h; }
  return up;
}



export function parts(L, b, from, cn, cp, cid) {
  if (from === 0) { if (S.dt === 0 || held !== b || heldIn !== S.tests) touches(L, b); if (S.under !== -Infinity) S.deep = NEAR[4]; groups(L); }
  let g = -1;
  for (let k = 0; k < nk; k++) if (KEYS[k] >= from && (g < 0 || KEYS[k] < KEYS[g])) g = k;
  if (g < 0) return -1;
  cn[0] = WAYS[g * 3]; cn[1] = WAYS[g * 3 + 1]; cn[2] = WAYS[g * 3 + 2];
  const X = S.x, b3 = b * 3, wx = cn[0], wy = cn[1], wz = cn[2];
  let n = 0, its = g;
  for (let k = 0; k < nc; k++) if (GROUP[k] === g) n++;
  
  if (n > 8) {
    its = g + 8;
    const tx = wx * wx < 0.33 ? 0 : wy, ty = wx * wx < 0.33 ? wz : -wx, tz = wx * wx < 0.33 ? -wy : 0, sx = wy * tz - wz * ty, sy = wz * tx - wx * tz, sz = wx * ty - wy * tx;
    let deep = Infinity;
    for (let k = 0; k < nc; k++) if (GROUP[k] === g && CT[k * 8 + 6] < deep) deep = CT[k * 8 + 6];
    n = 0;
    for (let all = 0; all < 2 && n < 4; all++) for (let d = 0; d < 8; d++) {
      const c = OUTS[d], e = OUTS[(d + 6) % 8], ax = tx * c + sx * e, ay = ty * c + sy * e, az = tz * c + sz * e;
      let best = -Infinity, at = -1;
      for (let k = 0; k < nc; k++) { const o = k * 8; if ((GROUP[k] !== g && GROUP[k] !== g + 8) || (all === 0 && CT[o + 6] > Math.max(deep, -SINK) + SINK)) continue; const u = CT[o + 3] * ax + CT[o + 4] * ay + CT[o + 5] * az; if (u > best) { best = u; at = k; } }
      if (at >= 0 && GROUP[at] === g) { GROUP[at] = g + 8; n++; }
    }
  }
  n = 0;
  for (let k = 0; k < nc; k++) {
    if (GROUP[k] !== its) continue;
    const o = k * 8;
    cp[n * 4] = X[b3] + CT[o + 3]; cp[n * 4 + 1] = X[b3 + 1] + CT[o + 4]; cp[n * 4 + 2] = X[b3 + 2] + CT[o + 5]; cp[n * 4 + 3] = CT[o + 6]; cid[n++] = CT[o + 7];
  }
  S.landed = n;
  return KEYS[g];
}













const FEW = 24, BLOCK = 4, HALF3 = 0.8660254037844387, cellsOf = (n) => Math.max(2, Math.min(16, Math.ceil(Math.sqrt(n / 8))));

const linesOf = (f, i, j, k, e) => (e.lines ??= celled(f.of.K.v, e, e.length, f.side, cellsOf(e.length), i * f.side, j * f.side, k * f.side));
function hits(T, o, two) {
  const lx = LINE[0], ly = LINE[1], lz = LINE[2], dx = LINE[3], dy = LINE[4], dz = LINE[5], near = LINE[11], ax = T[o], ay = T[o + 1], az = T[o + 2], ux = T[o + 3] - ax, uy = T[o + 4] - ay, uz = T[o + 5] - az, vx = T[o + 6] - ax, vy = T[o + 7] - ay, vz = T[o + 8] - az;
  const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, along = nx * dx + ny * dy + nz * dz;
  if (two ? along === 0 : along >= 0) return;
  const rx = ax - lx, ry = ay - ly, rz = az - lz, d = (nx * rx + ny * ry + nz * rz) / along;
  if (!(d >= 0 && d <= LINE[10]) || (near >= 0 && d >= near)) return;
  
  const wx = ry * dz - rz * dy, wy = rz * dx - rx * dz, wz = rx * dy - ry * dx, a = (wx * vx + wy * vy + wz * vz) / along;
  const c = -(wx * ux + wy * uy + wz * uz) / along;
  if (!(a >= -1e-5 && c >= -1e-5 && a + c <= 1 + 1e-5)) return;
  const l = (along > 0 ? -1 : 1) / Math.sqrt(nx * nx + ny * ny + nz * nz);
  HIT[0] = nx * l; HIT[1] = ny * l; HIT[2] = nz * l; LINE[10] = LINE[11] = d;
}
const eitherSide = (T) => hits(T, 0, true);



function struck(T, ids, n, by, two) {
  if (by === null) { for (let m = 0; m < n; m++) hits(T, ids === null ? m * 9 : ids[m] * 9, two); return; }
  const dx = LINE[3], dy = LINE[4], dz = LINE[5], lx = LINE[6], ly = LINE[7], lz = LINE[8], t = LINE[9], C = by.C, first = by.first, list = by.list, h = LINE[12] / C, si = dx > 0 ? 1 : -1, sj = dy > 0 ? 1 : -1, sk = dz > 0 ? 1 : -1;
  let i = cellOf((lx + dx * t) / h, C), j = cellOf((ly + dy * t) / h, C), k = cellOf((lz + dz * t) / h, C);
  for (let a = 0; a < 3; a++) { const d = a === 0 ? dx : a === 1 ? dy : dz, c = a === 0 ? i : a === 1 ? j : k, c1 = c + 1; LINE[24 + a] = h / Math.abs(d); LINE[17 + a] = c === (d > 0 ? C - 1 : 0) ? LINE[14 + a] : d !== 0 ? ((d > 0 ? c1 : c) * h - (a === 0 ? lx : a === 1 ? ly : lz)) / d : 1 / 0; }
  for (;;) {
    const ni = LINE[17], nj = LINE[18], leave = Math.min(ni, nj, LINE[19]);
    for (let c = (k * C + i) * C + j, m = first[c], end = first[c + 1]; m < end; m++) hits(T, ids === null ? list[m] * 9 : ids[list[m]] * 9, two);
    if ((LINE[11] >= 0 && LINE[11] <= leave) || !(leave <= LINE[10])) return;
    const b = leave === nj, r = leave === ni ? 17 : b ? 18 : 19, at = r === 17 ? (i += si) : r === 18 ? (j += sj) : (k += sk);
    if (at < 0 || at >= C) return;
    LINE[r] = at === (LINE[r - 14] > 0 ? C - 1 : 0) ? LINE[r - 3] : LINE[r] + LINE[r + 7];
  }
}

export function hollow(space, x0, y0, z0, x1, y1, z1, now, f = fields[0], C = f.cells) {
  const v = C / f.side, i0 = Math.floor(x0 * v), j0 = Math.floor(y0 * v), k0 = Math.floor(z0 * v), i1 = Math.ceil(x1 * v), j1 = Math.ceil(y1 * v), k1 = Math.ceil(z1 * v);
  let is = (i1 - i0) * (j1 - j0) * (k1 - k0) <= WIDE;
  if (is) for (let k = k0; k < k1; k++) for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const a = Math.floor(i / C), b = Math.floor(j / C), d = Math.floor(k / C), c = cubeAt(f, space, a, b, d, now), o = ((k - d * C) * C + i - a * C) * C + j - b * C;
    if (c.part !== null) is = false; else if (c.n > 0 && (C === 1 || c.first[o] !== c.first[o + 1])) return false;
  }
  return is;
}

export const bare = (space, x0, y0, z0, x1, y1, z1, now) => !fields.includes(STANDS) || !(Math.abs(x0) + Math.abs(y0) + Math.abs(z0) + Math.abs(x1) + Math.abs(y1) + Math.abs(z1) < 1e8) || clear(space, x0, y0, z0, Math.max(x1 - x0, z1 - z0) + 1, y1 - y0 + 1, y1 - y0 - x1 + x0) || hollow(space, x0, y0, z0, x1 + 1, y1 + 1, z1 + 1, now, STANDS, 1);


const clear = (space, x, y, z, wide, tall, way) => way > STANDS.side && STOOD.gives !== null && gives(STANDS, space, x, y, z, 1, wide, tall).length === 0 && !STOOD.owed;

let through = 0;
function goesThrough(T) {
  const ux = T[3] - T[0], uy = T[4] - T[1], uz = T[5] - T[2], vx = T[6] - T[0], vy = T[7] - T[1], vz = T[8] - T[2], dx = LINE[3], dy = LINE[4], dz = LINE[5], wx = LINE[0] - T[0], wy = LINE[1] - T[1], wz = LINE[2] - T[2];
  const px = dy * vz - dz * vy, py = dz * vx - dx * vz, pz = dx * vy - dy * vx, det = ux * px + uy * py + uz * pz, s = det > 0 ? 1 : -1, all = det * s, a = (wx * px + wy * py + wz * pz) * s;
  if (!(all > 0 && a >= 0 && a < all)) return;
  const qx = wy * uz - wz * uy, qy = wz * ux - wx * uz, qz = wx * uy - wy * ux, c = (dx * qx + dy * qy + dz * qz) * s, t = (vx * qx + vy * qy + vz * qz) * s;
  if (c >= 0 && a + c < all && t >= 0 && t < all) through += s;
}
export function between(L, ax, ay, az, bx, by, bz) {
  const f = borne[L];
  through = 0;
  if (f === undefined || f === null) return 0;
  turned(L, true); to(L, bx - ax, by - ay, bz - az, 0); LINE.set(AT, 3); to(L, ax, ay, az, 1); LINE.set(AT);
  LINE[10] = 1; along(f.of, LINE, goesThrough);
  return through;
}



let LO = new Float64Array(3), HI = new Float64Array(3), O3 = new Float64Array(3), WAY3 = new Float64Array(9), LEVEL = new Float64Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
function reaches() {
  const R = ROUND, my = (R.hi - R.lo) / 2, w = R.d === 0 ? R.r * Math.sqrt(Math.max(0, 1 - R.most * R.most)) : R.r, l = (R.d + R.r) / 2;
  for (let a = 0; a < 3; a++) { const u = WAY3[a] * l, at = O3[a] + u, h = Math.abs(u) + Math.abs(WAY3[3 + a]) * w + Math.abs(WAY3[6 + a]) * my; LO[a] = at - h - 1e-6; HI[a] = at + h + 1e-6; }
}
export function roundOf(L, space) {
  const R = ROUND, on = L !== 0, f = on ? borne[L] : fields.includes(STANDS) ? STANDS : null;
  if (f === undefined || f === null) return;
  const T = on ? S.R : LEVEL, l3 = L * 3, l9 = L * 9, side = f.side, inv = 1 / side, g = f.grid, now = ++G.touch, when = Math.ceil(time.now);
  if (on) turned(L, true);
  
  const px = on ? S.x[l3] - R.x : -R.x, py = on ? S.x[l3 + 1] : 0, pz = on ? S.x[l3 + 2] - R.z : -R.z, up = (R.lo + R.hi) / 2 - py;
  for (let a = 0; a < 3; a++) { const x = T[l9 + a * 3], y = T[l9 + a * 3 + 1], z = T[l9 + a * 3 + 2]; O3[a] = up * y - px * x - pz * z; WAY3[a] = x * R.ux + z * R.uz; WAY3[3 + a] = z * R.ux - x * R.uz; WAY3[6 + a] = y; }
  reaches();
  
  if (on) for (let a = 0, b = f.of.box; a < 3; a++) if (LO[a] > b[3 + a] || HI[a] < b[a]) return;
  let i0 = Math.floor(LO[0] * inv), i1 = Math.floor(HI[0] * inv), j0 = Math.floor(LO[1] * inv), j1 = Math.floor(HI[1] * inv), k0 = Math.floor(LO[2] * inv), k1 = Math.floor(HI[2] * inv);
  if (g !== undefined) { i0 = Math.max(i0, g[0]); j0 = Math.max(j0, g[1]); k0 = Math.max(k0, g[2]); i1 = Math.min(i1, g[0] + g[3] - 1); j1 = Math.min(j1, g[1] + g[4] - 1); k1 = Math.min(k1, g[2] + g[5] - 1); }
  if (i1 < i0 || j1 < j0 || k1 < k0 || !((i1 - i0 + 1) * (j1 - j0 + 1) * (k1 - k0 + 1) <= WIDE)) return;
  const xx = T[l9], xy = T[l9 + 3], xz = T[l9 + 6], yx = T[l9 + 1], yy = T[l9 + 4], yz = T[l9 + 7], zx = T[l9 + 2], zy = T[l9 + 5], zz = T[l9 + 8], ball = side * HALF3, ux = R.ux, uz = R.uz, r = R.r, rr = r * r;
  BROAD[0] = r;
  for (let pass = 0; pass < 2; pass++) for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    let V = null, ids = null, stamps = null, n = 0, by = null;
    const ox = i * side, oy = j * side, oz = k * side, cx = on ? 0 : ox, cy = on ? 0 : oy, cz = on ? 0 : oz, bx0 = (i + 0.5) * side, by0 = (j + 0.5) * side, bz0 = (k + 0.5) * side, X = px + bx0 * xx + by0 * xy + bz0 * xz, Z = pz + bx0 * zx + by0 * zy + bz0 * zz, off = Math.abs(Z * ux - X * uz);
    FORE[0] = X; FORE[1] = Z; FORE[2] = ball;
    if ((pass === 0 && off > ball) || !fore(R)) continue;
    if (on) { ids = cubeIn(f.of, i, j, k, when); n = ids.length; if (n === 0) continue; V = f.of.K.v; stamps = f.of.K.stamps; }
    else { const cube = cubeAt(f, space, i, j, k, when); if (cube.part !== null) partly(cube, LO[0], LO[1], LO[2], HI[0], HI[1], HI[2]); if (cube.n === 0) continue; V = cube.tris; n = cube.n; by = cube; }
    
    const C = by !== null ? by.C : n > FEW ? cellsOf(n) : 1, h = side / C;
    let a0 = 0, a1 = 0, b0 = 0, b1 = 0, c0 = 0, c1 = 0;
    if (C > 1) { if (on) by = linesOf(f, i, j, k, ids); a0 = cellOf((LO[0] - ox) / h, C); a1 = cellOf((HI[0] - ox) / h, C); b0 = cellOf((LO[1] - oy) / h, C); b1 = cellOf((HI[1] - oy) / h, C); c0 = cellOf((LO[2] - oz) / h, C); c1 = cellOf((HI[2] - oz) / h, C); } else { by = null; if (pass === 1 && off <= ball) continue; }
    const part = h * HALF3, first = by === null ? null : by.first, list = by === null ? null : by.list;
    for (let C0 = c0 - (c0 % BLOCK); C0 <= c1; C0 += BLOCK) for (let A0 = a0 - (a0 % BLOCK); A0 <= a1; A0 += BLOCK) for (let B0 = b0 - (b0 % BLOCK); B0 <= b1; B0 += BLOCK) {
      if (first !== null) {
        const e = BLOCK / 2, qx = ox + (A0 + e) * h, qy = oy + (B0 + e) * h, qz = oz + (C0 + e) * h, X = (FORE[0] = px + qx * xx + qy * xy + qz * xz), Z = (FORE[1] = pz + qx * zx + qy * zy + qz * zz); FORE[2] = part * BLOCK;
        if ((pass === 0 && Math.abs(Z * ux - X * uz) > part * BLOCK) || !fore(R)) continue;
      }
      const b3 = Math.max(b0, B0), b2 = Math.min(b1, B0 + BLOCK - 1);
      for (let c = Math.max(c0, C0), c2 = Math.min(c1, C0 + BLOCK - 1); c <= c2; c++) for (let a = Math.max(a0, A0), a2 = Math.min(a1, A0 + BLOCK - 1); a <= a2; a++) {
      const row = (c * C + a) * C;
      if (first !== null && first[row + b3] === first[row + b2 + 1]) continue;
      for (let b = b3; b <= b2; b++) {
      let m = 0, end = n;
      if (first !== null) {
        m = first[row + b]; end = first[row + b + 1]; if (m === end) continue;
        const qx = ox + (a + 0.5) * h, qy = oy + (b + 0.5) * h, qz = oz + (c + 0.5) * h, X = (FORE[0] = px + qx * xx + qy * xy + qz * xz), Z = (FORE[1] = pz + qx * zx + qy * zy + qz * zz); FORE[2] = part;
        if (Math.abs(Z * ux - X * uz) <= part !== (pass === 0) || !fore(R)) continue;
      }
      for (; m < end; m++) {
        const q = first === null ? m : list[m], id = ids === null ? q : ids[q], o = id * 9; if (stamps !== null) { if (stamps[id] === now) continue; stamps[id] = now; }
        const ax = V[o] + cx, ay = V[o + 1] + cy, az = V[o + 2] + cz, bx = V[o + 3] + cx, bY = V[o + 4] + cy, bz = V[o + 5] + cz, dx = V[o + 6] + cx, dy = V[o + 7] + cy, dz = V[o + 8] + cz, x0 = LO[0], x1 = HI[0], y0 = LO[1], y1 = HI[1], z0 = LO[2], z1 = HI[2];
        if ((ax > x1 && bx > x1 && dx > x1) || (ax < x0 && bx < x0 && dx < x0) || (ay > y1 && bY > y1 && dy > y1) || (ay < y0 && bY < y0 && dy < y0) || (az > z1 && bz > z1 && dz > z1) || (az < z0 && bz < z0 && dz < z0)) continue;
        const Xa = px + ax * xx + ay * xy + az * xz, Za = pz + ax * zx + ay * zy + az * zz, Xb = px + bx * xx + bY * xy + bz * xz, Zb = pz + bx * zx + bY * zy + bz * zz, Xd = px + dx * xx + dy * xy + dz * xz, Zd = pz + dx * zx + dy * zy + dz * zz;
        
        const sa = Xa * ux + Za * uz, sb = Xb * ux + Zb * uz, sd = Xd * ux + Zd * uz, va = Za * ux - Xa * uz, vb = Zb * ux - Xb * uz, vd = Zd * ux - Xd * uz, d = R.d, most = R.most;
        const far = sa > sb ? (sa > sd ? sa : sd) : sb > sd ? sb : sd, near = (sa < sb ? (sa < sd ? sa : sd) : sb < sd ? sb : sd) - d, v = va > 0 && vb > 0 && vd > 0 ? (va < vb ? (va < vd ? va : vd) : vb < vd ? vb : vd) : va < 0 && vb < 0 && vd < 0 ? -(va > vb ? (va > vd ? va : vd) : vb > vd ? vb : vd) : 0;
        if (!(far > 0) || v > r || (near > 0 && near * near + v * v > rr * (1 + 1e-9)) || (d === 0 && v > 0 && far * far * (1 - most * most) <= most * most * v * v)) continue;
        RING[0] = Xa; RING[1] = py + ax * yx + ay * yy + az * yz; RING[2] = Za; RING[3] = Xb; RING[4] = py + bx * yx + bY * yy + bz * yz; RING[5] = Zb; RING[6] = Xd; RING[7] = py + dx * yx + dy * yy + dz * yz; RING[8] = Zd;
        ring(R, 3);
        if (R.in) return;
        if (R.d !== d || R.most !== most) reaches();
      }
      }
      }
    }
  }
}
const EVEN = 8;
let HIT = new Float64Array(3), LINE = new Float64Array(28), PASSED = new Uint8Array(4093);
function sunk(s, x, y, z) { const Y = LAND.y; if (!Y) return +LAND.depth(s, x, +y, z); Y[0] = +y; LAND.depth(s, x, undefined, z); return +Y[0]; }

export const FOUND = new Float64Array(5), AIM = LINE.subarray(3, 6), SAID = LINE;
export function ray(L, space, sx, sy, sz, wx, wy, wz, far, now, out, still = false) {
  let fs = fields;
  out[3] = 0; FOUND[4] = -1;
  
  if (sx !== undefined) { LINE[0] = sx; LINE[1] = sy; LINE[2] = sz; } else if (L !== 0) { const P = S.line; LINE[0] = P[0]; LINE[1] = P[1]; LINE[2] = P[2]; } else if (LAND.y?.[2] !== undefined) { LAND.y[1] = LINE[0]; LAND.y[2] = LINE[2]; } else if (LAND.depth) { sx = LINE[0]; sz = LINE[2]; }
  if (wx !== undefined) { LINE[3] = wx; LINE[4] = wy; LINE[5] = wz; } else if (L !== 0) { const P = S.line; LINE[3] = P[3]; LINE[4] = P[4]; LINE[5] = P[5]; }
  if (far === undefined) LINE[27] = S.line[6]; else LINE[27] = far;
  
  if (!(LINE[27] < 8e6 && Math.abs(LINE[0]) + Math.abs(LINE[1]) + Math.abs(LINE[2]) < 2.6e7)) return -1;
  if (L !== 0) {
    const f = borne[L];
    if (f === undefined || f === null) return -1;
    turned(L, true); here(L, 3, 0); LINE[3] = AT[0]; LINE[4] = AT[1]; LINE[5] = AT[2]; here(L, 0, 1); LINE[0] = AT[0]; LINE[1] = AT[1]; LINE[2] = AT[2];
    fs = f.one;
  }
  now ??= Math.ceil(time.now);
  const ox = LINE[0], oy = LINE[1], oz = LINE[2], dx = LINE[3], dy = LINE[4], dz = LINE[5];
  for (let q = 0; q < fs.length; q++) {
    const f = fs[q], g = f.grid;
    LINE[12] = STANDS.side; LINE[20] = 0;
    if (g !== undefined) LINE[12] = f.of.side; else if (f !== STANDS) { LINE[12] = f.side; LINE[20] = f.cell; }
    
    const side = LINE[12], inv = 1 / side, cell = LINE[20], had = FOUND[4];
    let said = 0, wide = 1;
    LINE[9] = 0; LINE[10] = had < 0 ? LINE[27] : had; LINE[13] = Infinity;
    if (g === undefined) { if (still) { if (f !== STANDS) { const d = met(space, sx, sy, sz, wx ?? dx, wy ?? dy, wz ?? dz, far, out) - 0; if (d >= 0) FOUND[4] = d; } continue; } const sub = f !== STANDS && sunk(space, sx, oy, sz) > 0, o = sub ? out : HIT; o[0] = -dx; o[1] = -dy; o[2] = -dz; FOUND[4] = sub ? 0 : FOUND[4]; if (sub) return 0; }
    else {
      
      for (let a = 0; a < 3; a++) {
        const o = a === 0 ? ox : a === 1 ? oy : oz, d = a === 0 ? dx : a === 1 ? dy : dz, lo = g[a] * side, hi = (g[a] + g[3 + a]) * side;
        const t0 = (lo - o) / d, t1 = (hi - o) / d, off = o < lo | o > hi;
        
        const exits = d === 0 ? (off ? -1 : 1 / 0) : Math.max(t0, t1);
        LINE[9] = Math.max(LINE[9], d === 0 ? 0 : Math.min(t0, t1)); LINE[10] = Math.min(LINE[10], exits + 1e-9 * (1 + Math.abs(exits)));
      }
      if (!(LINE[9] <= LINE[10])) continue;
    }
    let i = Math.floor((ox + dx * LINE[9]) * inv), j = Math.floor((oy + dy * LINE[9]) * inv), k = Math.floor((oz + dz * LINE[9]) * inv);
    if (g !== undefined) { const a = g[0], b = a + g[3] - 1, c = g[1], d = c + g[4] - 1, e = g[2], h = e + g[5] - 1; i = i < a ? a : i > b ? b : i; j = j < c ? c : j > d ? d : j; k = k < e ? e : k > h ? h : k; }
    const si = dx > 0 ? 1 : -1, sj = dy > 0 ? 1 : -1, sk = dz > 0 ? 1 : -1;
    for (let a = 0; a < 3; a++) { const d = a === 0 ? dx : a === 1 ? dy : dz, c = a === 0 ? i : a === 1 ? j : k, c1 = c + 1; LINE[21 + a] = side / Math.abs(d); LINE[14 + a] = d !== 0 ? ((d > 0 ? c1 : c) * side - (a === 0 ? ox : a === 1 ? oy : oz)) / d : 1 / 0; }
    let walked = 0;
    LINE[0] = ox; LINE[1] = oy; LINE[2] = oz;
    while (LINE[9] <= LINE[10]) {
      if (++walked > WIDE) break;
      const t = LINE[9], ni = LINE[14], nj = LINE[15], nk2 = LINE[16], leave = Math.min(ni, nj, nk2);
      let T = null, ids = null, n = 0, by = null;
      const lx = ox - i * side, ly = oy - j * side, lz = oz - k * side;
      LINE[6] = lx; LINE[7] = ly; LINE[8] = lz; LINE[11] = -1;
      if (g === undefined) {
        LINE[0] = lx; LINE[1] = ly; LINE[2] = lz;
        let cube = cubeAt(f, space, i, j, k);
        if (cube?.part === null) comes(cube, now);
        else {
          const at = number(i, j, k) % 4093; let due = false;
          if (f !== STANDS) {
            const end = Math.min(LINE[10], leave + cell), from = Math.max(said, t);
            if (LINE[13] === Infinity && from < end) { said = Math.min(LINE[10], Math.max(end, from + wide * side)); wide = wide < 64 ? 4 * wide : 1 / 0; const d = LAND.cast(space, ox + dx * from, oy + dy * from, oz + dz * from, wx ?? dx, wy ?? dy, wz ?? dz, said - from); if (d >= 0) LINE[13] = from + d; }
            due = LINE[13] - cell <= leave;
          } else if (t >= said) { said = Math.min(LINE[10], ni, nk2, t + WIDE * side); for (let a = 0; a < 3; a++) LINE[a] = SEAM - LINE[3 + a] * (LINE[3 + a] < 0 ? said : t); n = (T = gives(f, space, ox - LINE[0], oy - LINE[1], oz - LINE[2], 1, Math.hypot(dx, dz) * (said - t) + 2 * SEAM, Math.abs(dy) * (said - t) + 2 * SEAM)).length / 9; }
          if (due || ++PASSED[at] > EVEN) { PASSED[at] = 0; cube = cubeAt(f, space, i, j, k, now); }
          if (!due) cube = undefined;
          else { const d = LINE[13], x = ox + dx * d, y = oy + dy * d, z = oz + dz * d; if (!(spent.took < AHEAD && partly(cube, x - cell, y - cell, z - cell, x + cell, y + cell, z + cell))) break; }
        }
        if (cube !== undefined) { T = cube.tris; n = cube.n; if (n > FEW) by = cube; }
      } else {
        if (i < g[0] || j < g[1] || k < g[2] || i >= g[0] + g[3] || j >= g[1] + g[4] || k >= g[2] + g[5]) break;
        const at = (number(i, j, k) + 31 * L) % 4093;
        ids = cubeIn(f.of, i, j, k, now, true);
        if (ids === null && spent.took < AHEAD && ++PASSED[at] > EVEN) ids = cubeIn(f.of, i, j, k, now);
        
        if (ids === null) { along(f.of, LINE, eitherSide); walked = WIDE; }
        else { n = ids.length; T = f.of.K.v; if (n > FEW) by = linesOf(f, i, j, k, ids); }
      }
      if (n !== 0) struck(T, ids, n, by, f.mesh === undefined);
      const near = LINE[11], was = FOUND[4];
      
      if (near >= 0) { LINE[13] = Infinity; if (near < (was < 0 ? 1 / 0 : was)) { FOUND[4] = near; out[0] = HIT[0]; out[1] = HIT[1]; out[2] = HIT[2]; out[3] = f === STANDS ? 1 : 0; } }
      if (leave > LINE[10]) break;
      if (LINE[13] + cell <= leave) { if (sunk(space, ox + dx * leave, oy + dy * leave, oz + dz * leave) > 0) break; LINE[13] = Infinity; said = leave; }
      const c = nj <= nk2, r = ni <= nj & ni <= nk2 ? 14 : c ? 15 : 16;
      LINE[9] = LINE[r]; LINE[r] += LINE[r + 7]; i += r === 14 ? si : 0; j += r === 15 ? sj : 0; k += r === 16 ? sk : 0;
    }
    if (LINE[13] <= LINE[10]) { const d = LINE[13]; FOUND[4] = d; slope(space, ox + dx * d, oy + dy * d, oz + dz * d, out); }
  }
  if (L !== 0 && FOUND[4] >= 0) back(L, out);
  if (out === FOUND) return 0;
  return FOUND[4];
}

;$run.rule=2;$module("physics/ground.js",$m,{});
