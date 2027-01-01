import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./place.js";$run.rule=3;



import { KEEPS } from "../matter/matter.js";
import { RINGS, LONG } from "./said.js";
import { LAND } from "../land/words.js";
export let sdf = null, raymarch = null, sdfAt = () => false, matter = null, march = null;
let fall = null, LINE = null, sent = false, marches = null, SPOT = null, held = null, met = null;
export function shape(m) { ({ sdf, raymarch, sdfAt, matter, marches, at: SPOT, held, met } = m); left = RAYS; stale.fill(1); }




export const FLAT = 0.94, DEEP = 0.35, RAYS = 192, FAR = 48, dir = new Float32Array(3 * RAYS), far = new Float32Array(RAYS), EAR = new Float64Array(3);
far.fill(FAR);
for (let k = 0; k < RAYS; k++) { const y = 1 - (2 * k + 1) / RAYS, r = Math.sqrt(1 - y * y), a = k * 2.399963229728653; dir[3 * k] = r * Math.cos(a); dir[3 * k + 1] = y; dir[3 * k + 2] = r * Math.sin(a); }

const roofed = new Uint8Array(RAYS), took = new Float32Array(RAYS), stale = new Uint8Array(RAYS).fill(1), owed = new Float64Array(RAYS), read = new Uint8Array(RAYS);
let rung = false;

let again = false, moved = true, turn = 0;







export const here = { stamp: 0, known: false, whole: false, open: 1, closed: 0, radius: FAR, out: FAR, rt: 0, level: 0, rings: new Float32Array(RINGS), keeps: KEEPS[0], planes: [], echo: new Float32Array(10) };
let space = 0, px = 0, py = 0, pz = 0, left = 0, next = 0, at = 0, step = DEEP;




const CLOSE = 0.1;
export let body = null;
let box = null;
export function stands(t, b) { body = t; box = b; }
export function leaves(x, y, z, ux, uy, uz) { return box !== null && holds(box, +x, +y, +z) ? clears(+ux, +uy, +uz) : 0; }
export const within = (b, x, y, z) => b !== null && holds(b, +x, +y, +z);


const OB = new Float64Array(8);
function holds(b, x, y, z) {
  if (b.at === undefined || b.size === undefined || b.at.space !== space || b.at.parent) return false;
  const a = b.at, s = b.size; if (!(Math.abs((OB[1] = y - a.y)) < (OB[4] = s.y / 2))) return false;
  const r = b.rotation !== undefined ? b.rotation.y : 0, c = (OB[6] = Math.cos(r)), n = (OB[7] = Math.sin(r)), wx = x - a.x, wz = z - a.z;
  return Math.abs((OB[0] = c * wx - n * wz)) < (OB[3] = s.x / 2) && Math.abs((OB[2] = n * wx + c * wz)) < (OB[5] = s.z / 2);
}
function clears(ux, uy, uz) {
  const ox = OB[0], oy = OB[1], oz = OB[2], hx = OB[3], hy = OB[4], hz = OB[5], dx = OB[6] * ux - OB[7] * uz, dz = OB[7] * ux + OB[6] * uz;
  let t = 1e9;
  if (dx > 1e-9) t = Math.min(t, (hx - ox) / dx); else if (dx < -1e-9) t = Math.min(t, (-hx - ox) / dx);
  if (uy > 1e-9) t = Math.min(t, (hy - oy) / uy);
  if (dz > 1e-9) t = Math.min(t, (hz - oz) / dz); else if (dz < -1e-9) t = Math.min(t, (-hz - oz) / dz);
  
  const under = uy < -1e-9 ? (-hy - oy) / uy : 1e9;
  return under < t ? under : +(t + CLOSE);
}


export function hears(sp, x, y, z) {
  if (sp !== space || (x - px) ** 2 + (y - py) ** 2 + (z - pz) ** 2 > step * step) { space = sp; EAR[0] = px = x; EAR[1] = py = y; EAR[2] = pz = z; left = RAYS * (rung && next - at < RAYS ? 2 : 1); at = next; stale.fill(1); again = false; moved = true; }
}

export function ages(x, y, z, r) {
  x -= px; y -= py; z -= pz; if (x * x + y * y + z * z > (FAR + 1 + r) ** 2) return;
  for (let k = 0, o = 0; k < RAYS; k++, o += 3) if (stale[k] === 0) {
    const f = far[k], t = Math.max(0, Math.min(f < 0 ? FAR : f + 0.3, x * dir[o] + y * dir[o + 1] + z * dir[o + 2]));
    if (!((x - dir[o] * t) ** 2 + (y - dir[o + 1] * t) ** 2 + (z - dir[o + 2] * t) ** 2 > r * r)) stale[k] = 1;
  }
}

export function stirs() { if (left === 0) left = RAYS; else again = true; }

export function probe(n, soft, depth) {
  if (space === 0) return 0;
  if (fall === null) { if (held && !sent) { sent = true; Promise.all([$later("sound/fall.js", () => import("./fall.js")), marches()]).then(([s, m]) => { LINE = m.AT; march = m.march; fall = s; left = RAYS; stale.fill(1); moved = true; }); } here.whole = true; return 0; }
  const still = left === 0 && soft === softWas && fall.rests();
  if (here.whole && still) return 0;
  SPOT[0] = px; SPOT[1] = py; SPOT[2] = pz;
  const knows = held(space);
  here.known = knows;
  here.whole = knows && left === 0;
  if (!knows || still) return 0;
  softWas = soft; land = depth;
  if (left === 0) { const went = fall.bounced(n); rung ||= fall.ended(); return went; }
  
  const all = n; if (!moved && !fall.rests()) { const half = (n + (turn ^= 1)) >> 1; if (half > 0) { fall.bounced(half); rung ||= fall.ended(); n -= half; } }
  let boxed = null;
  for (let i = 0; i < n && left > 0; i++, left--) {
    const k = (73 * next++) % RAYS;
    if (stale[k] === 0 || (left > RAYS && read[k] === 0)) continue; stale[k] = 0; read[k] &= 2;
    const was = out_(k);
    const ux = +dir[3 * k], uy = +dir[3 * k + 1], uz = +dir[3 * k + 2], a = (boxed ??= box !== null && holds(box, +EAR[0], +EAR[1], +EAR[2])) ? clears(ux, uy, uz) : 0;
    LINE[0] = px + ux * a; LINE[1] = py + uy * a; LINE[2] = pz + uz * a; LINE[3] = ux; LINE[4] = uy; LINE[5] = uz; march(space, FAR); const d = LINE[6];
    far[k] = d >= 0.05 ? Math.min(FAR, a + d) : -1; owed[k] = a + d + 0.15; 
    roofed[k] = a + d >= 8 && a + d < FAR ? 2 : 0;
    if (out_(k) !== was) skies++;
  }
  if (left > 0 && boxed === null) return all;
  here.whole = left === 0;
  if (left === 0) { let m = FAR; for (let k = 0; k < RAYS; k++) if (far[k] >= 0 && far[k] < m) m = far[k]; step = Math.max(DEEP, (2 * m) / Math.sqrt(RAYS)); }
  if (left === 0 || !rung) for (let k = 0; k < RAYS; k++) {
    const t = owed[k], f = far[k]; if (t === 0) continue; owed[k] = 0;
    const ux = (LINE[3] = +dir[3 * k]), uy = (LINE[4] = +dir[3 * k + 1]), uz = (LINE[5] = +dir[3 * k + 2]);
    SPOT[0] = px + ux * t; SPOT[1] = py + uy * t; SPOT[2] = pz + uz * t; took[k] = KEEPS[f < 0 || f >= FAR ? 0 : met(space)];
    if (f >= 0 && f < FAR) fall.faced(k);
  }
  fall.lined(left === 0, moved);
  if (left === 0) { moved = false; if (again) { again = false; left = RAYS; } }
  return all;
}
let softWas = 0, land = null;
export { space, took, roofs, softWas, LINE, SPOT, held };
function under(depth, sp, x, y, z) { const Y = LAND.y; if (Y?.[2] === undefined) return +depth(sp, x, y, z); Y[0] = y; Y[1] = x; Y[2] = z; depth(sp); return +Y[0]; }

function roofs(k) {
  if (roofed[k] > 1) { const t = far[k] - 0.5, ex = +px + dir[3 * k] * t, ey = +py + dir[3 * k + 1] * t, ez = +pz + dir[3 * k + 2] * t; roofed[k] = 0; for (let up = 2; land !== null && up <= 16; up *= 2) if (under(land, space, ex, ey + up, ez) > 0.25) { roofed[k] = 1; break; } }
  return roofed[k];
}

const out_ = (k) => far[k] > Math.min(here.out, FAR - 1) && roofs(k) === 0;
export let skies = 0;

const GRID = 12, cells = new Int16Array(6 * GRID * GRID).fill(-1);
const cellOf = (x, y, z) => { const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z), m = Math.max(ax, ay, az) || 1, f = m === ax ? (x > 0 ? 0 : 1) : m === ay ? (y > 0 ? 2 : 3) : z > 0 ? 4 : 5, u = (m === ax ? y : x) / m, v = (m === az ? y : z) / m; return (f * GRID + Math.min(GRID - 1, ((u + 1) * 0.5 * GRID) | 0)) * GRID + Math.min(GRID - 1, ((v + 1) * 0.5 * GRID) | 0); };
export function nearest(x, y, z) {
  const c = cellOf(+x, +y, +z);
  if (cells[c] < 0) { let best = 0, most = -2; for (let k = 0; k < RAYS; k++) { const d = dir[3 * k] * x + dir[3 * k + 1] * y + dir[3 * k + 2] * z; if (d > most) { most = d; best = k; } } cells[c] = best; } read[cells[c]] |= 1;
  return +far[cells[c]];
}
export const SPREAD = 0.3;


export function wide(x0, y0, z0, x1, y1, z1, out) {
  const past = Math.min(here.out, FAR - 1); read.fill(2);
  let e = 0, ex = 0, ez = 0;
  for (let k = 0; k < RAYS; k++) {
    const ux = dir[3 * k], uy = dir[3 * k + 1], uz = dir[3 * k + 2], t = far[k] >= FAR ? 1e9 : far[k] < 0 ? 0 : far[k];
    let b = 1e9;
    if (ux > 1e-6) b = Math.min(b, (x1 - px) / ux); else if (ux < -1e-6) b = Math.min(b, (x0 - px) / ux);
    if (uy > 1e-6) b = Math.min(b, (y1 - py) / uy); else if (uy < -1e-6) b = Math.min(b, (y0 - py) / uy);
    if (uz > 1e-6) b = Math.min(b, (z1 - pz) / uz); else if (uz < -1e-6) b = Math.min(b, (z0 - pz) / uz);
    if (!(Math.min(t, b) > past && roofs(k) === 0) && !(b < t - 0.5)) continue;
    e++; ex += ux; ez += uz;
  }
  const l = Math.hypot(ex, ez);
  out[0] = Math.min(1, (2 * e) / RAYS); out[2] = 0;
  if (l < 1e-6 || e === 0) { out[1] = 0; out[3] = -1; out[4] = 0; return; }
  out[1] = ex / l; out[3] = ez / l; out[4] = l / e;
}





const WAYS = 16, NEAR = 80, long = new Float32Array(WAYS).fill(-1);
let ew = 0, eleft = 0, ex = 1e9, ey = 0, ez = 0, eo = NEAR / 16;
export function echoes(depth, sp, x, y, z, keeps) {
  if (Math.abs(x - ex) + Math.abs(y - ey) + Math.abs(z - ez) > eo) { ex = x; ey = y; ez = z; eleft = WAYS; }
  if (eleft === 0) return 0;
  const k = ew, a = (k * 2 * Math.PI) / WAYS, ux = 0.996 * Math.cos(a), uz = 0.996 * Math.sin(a), uy = 0.087;
  ew = (ew + 7) % WAYS; eleft--;
  
  let t = 2, n = 0, d = 0;
  for (;;) { d = under(depth, sp, Math.round(x + ux * t), +y + uy * t, Math.round(z + uz * t)); if (!(d <= -0.5 && t < LONG && n++ < 48)) break; t += Math.max(2, -0.7 * d); }
  long[k] = t < LONG && d > -0.5 && t >= NEAR ? t : -1;
  if (eleft === 0) {
    let one = -1, two = -1;
    for (let i = 0; i < WAYS; i++) if (long[i] > 0 && (one < 0 || long[i] < long[one])) one = i;
    for (let i = 0; i < WAYS; i++) { const apart = Math.min((i - one + WAYS) % WAYS, (one - i + WAYS) % WAYS); if (one >= 0 && long[i] > 0 && apart >= 4 && (two < 0 || long[i] < long[two])) two = i; }
    const e = here.echo; eo = Math.min((one < 0 ? LONG : long[one]) / 16, (Math.PI * NEAR) / WAYS);
    for (let o = 0; o < 10; o += 5) {
      const i = o ? two : one; if (i < 0) { e[o + 1] = 0; continue; }
      const b = (i * 2 * Math.PI) / WAYS;
      e[o] = (2 * long[i]) / 343; e[o + 1] = Math.min(0.6, Math.sqrt(((1 - keeps(sp, Math.round(x + 0.996 * Math.cos(b) * long[i]), y + 0.087 * long[i], Math.round(z + 0.996 * Math.sin(b) * long[i]))) * 60) / long[i])); e[o + 2] = Math.cos(b); e[o + 3] = 0; e[o + 4] = Math.sin(b);
    }
    here.stamp++;
  }
  return n / 2 + 1;
}

;$run.rule=2;$module("sound/place.js",$m,{});
