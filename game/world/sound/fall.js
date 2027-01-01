import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fall.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};
import { KEEPS } from "../matter/matter.js";
import { RINGS, LEAST } from "./said.js";
import { FLAT, DEEP, RAYS, FAR, SPREAD, dir, far, EAR, LINE, march, here, sdfAt, matter, space, took, roofs, softWas } from "./place.js";
const across = new Uint8Array(RAYS);
for (let k = 0; k < RAYS; k++) { let least = 2; for (let j = 0; j < RAYS; j++) { const c = dir[3 * k] * dir[3 * j] + dir[3 * k + 1] * dir[3 * j + 1] + dir[3 * k + 2] * dir[3 * j + 2]; if (c < least) { least = c; across[k] = j; } } }
const AIR = 0.0012;
const faces = new Float32Array(3 * RAYS + 3), HERE = 3 * RAYS, MEETS = new Float64Array(5);

function face(x, y, z, o) {
  let l = 0;
  if (sdfAt(space, x, y, z, MEETS)) l = Math.hypot(MEETS[0], MEETS[1], MEETS[2]);
  if (l > 1e-4) { faces[o] = -MEETS[0] / l; faces[o + 1] = -MEETS[1] / l; faces[o + 2] = -MEETS[2] / l; } else { faces[o] = -LINE[3]; faces[o + 1] = -LINE[4]; faces[o + 2] = -LINE[5]; }
}
export function faced(k) { const t = far[k] - 0.1; face(EAR[0] + dir[3 * k] * t, EAR[1] + dir[3 * k + 1] * t, EAR[2] + dir[3 * k + 2] * t, 3 * k); }


let ids = 0; const met = [];
function flats() {
  let n = 0;
  for (let k = 0; k < RAYS; k++) {
    const f = far[k]; if (f < 0 || f >= FAR) continue;
    const x = faces[3 * k], y = faces[3 * k + 1], z = faces[3 * k + 2], o = x * (EAR[0] + dir[3 * k] * f) + y * (EAR[1] + dir[3 * k + 1] * f) + z * (EAR[2] + dir[3 * k + 2] * f);
    let to = null; for (let i = 0; i < n; i++) { const p = met[i]; if (p.x * x + p.y * y + p.z * z > FLAT * p.w && Math.abs(p.o / p.w - o) < DEEP) { to = p; break; } }
    if (to === null) { to = met[n] ??= { id: 0, x: 0, y: 0, z: 0, o: 0, keeps: 0, w: 0 }; n++; to.x = to.y = to.z = to.o = to.keeps = to.w = 0; }
    $z(to.x += $adds(x)); $z(to.y += $adds(y)); $z(to.z += $adds(z)); to.o += o; $z(to.keeps += $adds(took[k])); $z(to.w += $adds(1));
  }
  const was = here.planes, now = [];
  for (let i = 0; i < n; i++) { const p = met[i], l = Math.hypot(p.x, p.y, p.z); if (p.w < 2 || l < 0.5 * p.w) continue; now.push({ id: 0, x: p.x / l, y: p.y / l, z: p.z / l, o: p.o / p.w, keeps: p.keeps / p.w, w: p.w }); }
  now.sort((a, b) => b.w - a.w);
  for (const p of now) { for (const q of was) if (q.x * p.x + q.y * p.y + q.z * p.z > FLAT && Math.abs(q.o - p.o) < 2 * DEEP && !now.some((r) => r.id === q.id)) { p.id = q.id; break; } if (p.id === 0) p.id = ++ids; }
  here.planes = now;
}






const HOPS = 12, TRACED = RAYS / 2, TIMES = Float32Array.from({ length: 10 }, (_, j) => 0.02 * 2 ** j), decay = new Float32Array(10).fill(-1), sum = new Float64Array(10), HOP = new Float64Array(8);
let goes = 0, told = 0, hop = 0, seed = 1, round = 4, looked = 0, inside = 0, outs = 0, long_ = 0;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };


let due = false, first = true;
export const ended = () => goes === 0, rests = () => goes === 0 && !due;
export function lined(whole, moved) { if (whole) { flats(); if (moved || goes === 0) starts(moved); else due = true; } if (whole || decay[0] < 0) says(); }
export function bounced(n) { if (goes === 0 && due) starts(false); const was = told, went = goes > 0 ? bounces(n) : 0; if (goes === 0 || told !== was) says(); return went; }
function starts(from) {
  first = from;
  due = false; goes = TRACED; told = hop = outs = long_ = 0; sum.fill(0); seed = 12345;
  let s1 = 0, n = 0; for (let k = 0; k < RAYS; k++) if (far[k] >= 0 && far[k] < FAR) { s1 += far[k]; n++; }
  round = n === 0 ? 4 : Math.max(4, (1.5 * s1) / n);
}

function spent(l0, l1, x, y, z, ux, uy, uz, e) {
  for (let j = 0; j < TIMES.length; j++) { const l = TIMES[j] * 343; if (l < l0 || l >= l1) continue; looked++; if (Math.hypot(x + ux * (l - l0) - EAR[0], y + uy * (l - l0) - EAR[1], z + uz * (l - l0) - EAR[2]) < round) { sum[j] += e; inside++; } }
}
function bounces(n) {
  let did = 0;
  while (goes > 0 && did < n) {
    const k = 2 * (TRACED - goes);
    if (hop === 0) {
      const d = far[k]; looked = inside = 0; if (d < 0 || d >= FAR) { outs++; long_ += FAR; goes--; continue; }
      HOP[0] = EAR[0] + dir[3 * k] * (d - 0.05); HOP[1] = EAR[1] + dir[3 * k + 1] * (d - 0.05); HOP[2] = EAR[2] + dir[3 * k + 2] * (d - 0.05); LINE[3] = HOP[3] = dir[3 * k]; LINE[4] = HOP[4] = dir[3 * k + 1]; LINE[5] = HOP[5] = dir[3 * k + 2]; HOP[6] = d; HOP[7] = 1 - took[k]; face(HOP[0], HOP[1], HOP[2], HERE);
    }
    
    let x = faces[HERE], y = faces[HERE + 1], z = faces[HERE + 2], ux = +HOP[3], uy = +HOP[4], uz = +HOP[5];
    if (rnd() > SPREAD) { const s = 2 * (ux * x + uy * y + uz * z); ux -= s * x; uy -= s * y; uz -= s * z; } else { const c = 2 * rnd() - 1, r = Math.sqrt(1 - c * c), a = 6.2831853 * rnd(); ux = x + r * Math.cos(a); uy = y + c; uz = z + r * Math.sin(a); const l = Math.hypot(ux, uy, uz) || 1; ux /= l; uy /= l; uz /= l; }
    LINE[0] = HOP[0] + x * 0.1; LINE[1] = HOP[1] + y * 0.1; LINE[2] = HOP[2] + z * 0.1; LINE[3] = ux; LINE[4] = uy; LINE[5] = uz; march(space, FAR); did++; hop++;
    const d = +LINE[6], l1 = HOP[6] + d;
    spent(+HOP[6], l1, +HOP[0], +HOP[1], +HOP[2], ux, uy, uz, hop === 1 ? SPREAD * HOP[7] : +HOP[7]);
    if (d >= FAR) { outs++; long_ += l1; goes--; hop = 0; continue; }
    HOP[0] += x * 0.1 + ux * (d - 0.05); HOP[1] += y * 0.1 + uy * (d - 0.05); HOP[2] += z * 0.1 + uz * (d - 0.05); HOP[3] = ux; HOP[4] = uy; HOP[5] = uz; HOP[6] = l1;
    HOP[7] *= 1 - KEEPS[matter(space, HOP[0] + ux * 0.2, HOP[1] + uy * 0.2, HOP[2] + uz * 0.2)];
    face(HOP[0], HOP[1], HOP[2], HERE);
    if (hop === HOPS || HOP[7] < 1e-5) {
      
      long_ += l1; const pace = Math.log(Math.max(1e-6, HOP[7])) / l1 - outs / long_, by = looked > 0 ? inside / looked : 1;
      for (let j = 0; j < TIMES.length; j++) { const l = TIMES[j] * 343; if (l >= l1) sum[j] += by * HOP[7] * Math.exp(pace * (l - l1)); }
      goes--; hop = 0;
    }
  }
  
  const done = TRACED - goes; if (goes === 0 || (first && done - told >= TRACED / 4)) { told = done; for (let j = 0; j < TIMES.length; j++) decay[j] = sum[j] / done; }
  return did;
}
function says() {
  let hit = 0, known = 0, s1 = 0, s3 = 0, all = 0, met = 0, both = 0, keeps = 0;
  
  
  for (let k = 0; k < RAYS; k++) if (far[k] >= 0 && far[k] < FAR) { all += far[k]; met++; }
  const out = met === 0 ? FAR : Math.min(FAR, (3 * all) / met + 4);
  for (let k = 0; k < RAYS; k++) {
    const d = far[k]; if (d < 0) continue;
    known++; { const c = Math.min(d, round); s3 += c * c * c; } if (d >= out && roofs(k) === 0) continue;
    hit++; s1 += d; keeps += took[k];
    
    const o = far[across[k]]; if (o >= 0 && (o < out || roofs(across[k]) === 1)) both++;
  }
  const h = here, open = known === 0 ? 1 : 1 - hit / known;
  
  if (decay[0] < 0 && hit > 0 && open === h.open && out === h.out && s1 / hit === h.radius && keeps / hit === h.keeps && both / known === h.closed) return;
  $z(h.stamp += $adds(1)); h.open = open; h.out = out;
  if (hit === 0) { h.radius = FAR; h.rt = h.level = h.closed = 0; h.rings.fill(0); h.planes = []; return; }
  
  
  const V = Math.max(1, (4 * Math.PI / (3 * known)) * s3);
  h.radius = s1 / hit; h.keeps = keeps / hit;
  
  h.closed = both / known;
  if (decay[0] < 0) return;
  const lost = 2 * AIR + softWas / (4 * V);
  for (let j = 0; j < TIMES.length; j++) left_[j] = decay[j] * Math.exp(-lost * 343 * TIMES[j]);
  fits();
  let rung = 0; for (let k = 0; k < RINGS; k++) { const e = ((4 * Math.PI * 343) / V) * share[k] * (LEAST * 2 ** k) / 13.8; h.rings[k] = Math.sqrt(e); rung += e; }
  h.level = Math.sqrt(rung); h.rt = falls();
}


const left_ = new Float64Array(10), share = new Float64Array(RINGS), ups = new Float64Array(RINGS), both_ = new Float64Array(RINGS * RINGS), basis = Float64Array.from({ length: 10 * RINGS }, (_, i) => Math.exp((-13.8 * TIMES[(i / RINGS) | 0]) / (LEAST * 2 ** (i % RINGS))));
function fits() {
  
  for (let k = 0; k < RINGS; k++) {
    let u = 0; for (let j = 0; j < 10; j++) u += (basis[j * RINGS + k] * left_[j]) / (left_[j] + 1e-4); ups[k] = u; share[k] = 0.1;
    for (let q = 0; q <= k; q++) { let s = 0; for (let j = 0; j < 10; j++) s += (basis[j * RINGS + k] * basis[j * RINGS + q]) / (left_[j] + 1e-4); both_[k * RINGS + q] = both_[q * RINGS + k] = s; }
  }
  for (let turn = 0; turn < 120; turn++) for (let k = 0; k < RINGS; k++) { let down = 0; for (let q = 0; q < RINGS; q++) down += both_[k * RINGS + q] * share[q]; share[k] *= ups[k] / (down + 1e-12); }
  for (let k = 0; k < RINGS; k++) if (share[k] < 1e-3) share[k] = 0;
}

const at_ = (t) => { let s = 0; for (let k = 0; k < RINGS; k++) s += share[k] * Math.exp((-13.8 * t) / (LEAST * 2 ** k)); return s; };
function falls() {
  const top = at_(0); if (top < 1e-3) return 0;
  const when = (db) => { let lo = 0, hi = 16; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (at_(m) > top * 10 ** (-db / 10)) lo = m; else hi = m; } return lo; };
  return 3 * (when(25) - when(5));
}

;$run.rule=2;$module("sound/fall.js",$m,{});
