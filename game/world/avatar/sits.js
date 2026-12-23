import{module as $module,nearAt as $nearAt,watch,worldPosition}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./sits.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("avatar/sits.js",82,0),$s1=$site("avatar/sits.js",83,1);

import { bodies } from "../lib/bodies.mjs";
import { raycast } from "../ray/ray.js";
import { turned } from "../lib/turn.mjs";
import { own } from "../physics/share.js";
import { asked } from "../physics/asked.js";
import { standing } from "../motion/goes.js";
import { personOf } from "./motion.js";
import { turns } from "./acts.js";
import { ANCHORS, TALL } from "./person.js";
import { roomOf } from "./forms.js";
import { backOf } from "./plans.js";
import { FXSOLID } from "./fxs.js";
import { wordsWorn } from "./words.js";
import { beltOn } from "./cuts.js";
import { TIED, deepOf } from "./hangs.js";
const W = new Float64Array(7), G = new Float64Array(7), R = new Float64Array(9), C = new Float64Array(7), T = new Float64Array(9), V = [0, 0, 0], Q = new Float64Array(6), FROM = [0, 0, 0, 0], DOWN = [0, -1, 0], BEHIND = [0, 0, 0];

const root = (c) => { for (let p = c.at?.parent; p; p = c.at?.parent) c = p; return c; };
const SEAT = 0.16, held = (c, a) => c?.size !== undefined && c.physics?.body !== undefined && c.physics.body.shape !== "mesh" && Math.abs(a.x) < c.size.x / 2 && Math.abs(a.y) < c.size.y / 2 && Math.abs(a.z) < c.size.z / 2;
let who = null, of = null, bore = null, box = null; const passes = (c) => c === who || c === box || c.avatar !== undefined || ((box !== null || (c.player !== undefined && c.player !== who.player)) && root(c) !== root(who));


const meets = (x, y, z, way, far, soft) => {
  FROM[0] = W[0]; FROM[1] = x; FROM[2] = y; FROM[3] = z; bore = null; const s = of, met = soft ? (of.asks.drawn(W[0], x, y, z, way[0], way[1], way[2], far, passes) ? own.hit : null) : raycast(FROM, way, far, passes), none = met === null || !(met.distance > 0) || (met.thing === null && box !== null), b = s.b, o = 6 * ($z(s.n += $adds(1)) - 1); if (soft) s.softs |= 1 << (o / 6); s.asks?.waits(s.waits);
  for (let k = 0; k < 3; k++) { let p = 0, q = 0; for (let j = 0; j < 3; j++) { p += T[3 * k + j] * (FROM[j + 1] - C[j + 1]); q += T[3 * k + j] * way[j]; } q = p + q * (none ? far : met.distance); b[o + k] = Math.min(p, q); b[o + 3 + k] = Math.max(p, q); }
  if (none) return NaN; const g = (bore = met.thing);
  if (g !== null && !s.lay.has(g)) { keeps(s, g); hears(s, g); }
  if (g !== null && s.asks !== null && s.asks.solids(g) === null) s.waits.push(g); return met.distance;
};
const under = (x, y, z, far, soft = false) => y - meets(x, y, z, DOWN, far, soft);
const lies = (s, g, q) => g === s.ride || !(!lain(s.t, g, Q) || Math.abs(Q[0] - q[0]) + Math.abs(Q[1] - q[1]) + Math.abs(Q[2] - q[2]) >= 0.02 || Math.abs(Math.sin((Q[3] - q[3]) / 2)) >= 0.05 || Math.abs(Q[4] - q[4]) + Math.abs(Q[5] - q[5]) >= 0.02);
const hears = (s, g) => { if (!s.on.has(g)) { s.on.add(g); watch(g, (s.h ??= (g, ended) => { const q = s.lay.get(g); s.on.delete(g); if (ended) s.due = true; else { if (q && lies(s, g, q)) hears(s, g); else s.stirs = true; s.rides?.(s); } })); } };
const bears = (s) => { if (s.ride === null) for (let c = s.g; c !== null; c = c.at?.parent ?? null) hears(s, c); };

function lain(t, g, q) {
  const a = t.at, b = g.at; if (a === undefined || b === undefined) return false; if (g === a.parent) return true; let x, y, z, turn = t.rotation?.y ?? 0;
  if (a.parent === b.parent) { const r = g.rotation; x = b.x - a.x; y = b.y - a.y; z = b.z - a.z; q[3] = (r?.y ?? 0) - turn; q[4] = r?.x ?? 0; q[5] = r?.z ?? 0; }
  else { if (!worldPosition(g, G)) return false; x = G[1]; y = G[2]; z = G[3]; turn = 0; if (a.parent === null || root(g) === root(t)) { if (!worldPosition(t, W)) return false; x -= W[1]; y -= W[2]; z -= W[3]; turn = W[4]; } q[3] = G[4] - turn; q[4] = G[5]; q[5] = G[6]; }
  const c = Math.cos(turn), k = Math.sin(turn); q[0] = c * x - k * z; q[1] = y; q[2] = k * x + c * z; return true;
}
const keeps = (s, g) => { const q = new Float64Array(6); if (lain(s.t, g, q)) s.lay.set(g, q); };

export const comes = (s) => s.asks !== own.asks || s.asks?.came(s.waits);

export function holds(s) {
  const t = s.t, a = t.at, f = s.f; if ((s.open || s.ride) && (Math.abs(a.x - f[0]) + Math.abs(a.y - f[1]) + Math.abs(a.z - f[2]) >= 0.02 || Math.abs((t.rotation?.y ?? 0) - f[3]) >= 0.1)) return false;
  for (const [g, q] of s.lay) { if (!lies(s, g, q)) return false; hears(s, g); }
  bears(s); return true;
}


const lays = (s) => { s.g = s.ride ?? s.by; if (s.g !== null && turned(s.g, G, R)) { const x = W[1] - G[1], y = W[2] - G[2], z = W[3] - G[3], l = s.l; for (let k = 0; k < 3; k++) l[k] = R[3 * k] * x + R[3 * k + 1] * y + R[3 * k + 2] * z; l[3] = G[4]; } else s.g = null; };
const now = (s) => { if (s.g === null || !turned(s.g, G, R)) return false; const l = s.l; for (let k = 0; k < 3; k++) V[k] = G[k + 1] + R[k] * l[0] + R[3 + k] * l[1] + R[6 + k] * l[2]; return true; };
export function gone(s, soon) {
  if (!worldPosition(s.t, W)) return false; const x = W[1], z = W[3];
  if (soon || s.ax !== s.ax) { s.ax = x; s.az = z; lays(s); return false; }
  return Math.abs(x - s.ax) + Math.abs(z - s.az) > 0.15 && (!now(s) || Math.abs(x - V[0]) + Math.abs(z - V[2]) > 0.15);
}

const loose = (c) => c && ((c.physics?.body && !c.physics.body.fixed) || loose(c.at?.parent));
function goes(s) {
  const t = s.t, a = t.at; if (s.ride !== null || s.ax !== s.ax || !loose(s.g) || !now(s)) return; if (Math.abs(V[0] - a.x) + Math.abs(V[1] - a.y) + Math.abs(V[2] - a.z) > 1e-4) { a.x = V[0]; a.y = V[1]; a.z = V[2]; }
  const by = G[4] - s.l[3]; if (Math.abs(by) > 1e-4) { s.l[3] = G[4]; if (t.rotation !== undefined) $z(t.rotation.y += $adds(by)); }
}

const LAP = 0.86, OBI = 0.06, PACK = 0.08;
export function loadOf(P, high, sk) {
  let far = P.wear.some((w) => w.tie === "obi" && high > beltOn(P.wear, TIED, (y) => y, w) - LAP) ? OBI : 0; if (wordsWorn(P).some(([, w]) => w === "backpack")) far = PACK; const deep = deepOf(P, sk); if (deep) far = Math.max(far, deep[1] - deep[0]);
  for (const A of P.also) { if (A.on !== "back" || !A.shapes || (A.fx && !FXSOLID[A.fx])) continue; let out = 0, near = -9; for (const s of A.shapes) if (!s.carve) { const r = roomOf(s); near = Math.max(near, r.hi[2]); if (ANCHORS.back[1][1] + r.lo[1] - LAP < high) out = Math.min(out, r.lo[2]); } far = Math.max(far, Math.min(near, 0) - out); }
  if (deep) for (const A of P.also) if (A.on === "hips" && A.shapes && !A.fx) for (const s of A.shapes) if (!s.carve) far = Math.max(far, -(ANCHORS.hips[1][2] + roomOf(s).lo[2]) - deep[0]);
  return far;
}


const BACK = [0, 0], AROUND = 4, carries = (m, x, y, z, tall) => {
  const who = m.size === undefined ? undefined : personOf(m), L = who?.P.body.plan ? (who.who.back ??= backOf(who.P, who.who.sk) ?? []) : []; if (L.length === 0 || !turned(m, C9, T9)) return false;
  const u = m.size.y / TALL, dx = x - C9[1], dz = z - C9[3], a = -(T9[6] * dx + T9[8] * dz) / u, k = L.findIndex((q) => q[0] > a); if (k < 1) return false;
  const [p, q] = [L[k - 1], L[k]], f = (a - p[0]) / (q[0] - p[0]), wide = (p[2] + (q[2] - p[2]) * f) * u, high = C9[2] + T9[4] * ((p[1] + (q[1] - p[1]) * f) * u - m.size.y / 2) - T9[7] * a * u; if (Math.abs(T9[0] * dx + T9[2] * dz) > wide || Math.abs(high - y) > 0.5 * tall) return false; BACK[0] = high; BACK[1] = wide; return true;
};
const C9 = new Float64Array(7), T9 = new Float64Array(9), mountOf = (t, x, y, z, tall) => {const $r=$run.rule,$t=$run.thing;try{ for (let p = t.at.parent; p; p = p.at?.parent) if (p.avatar !== undefined && carries(p, x, y, z, tall)) return p; for (const m of $nearAt($s0, [W[0], x, y, z], AROUND * Math.max(tall, TALL), "avatar")) {let $g0=$run.rule=$runs($run.thing=m);if (m !== t && carries(m, x, y, z, tall)) return m;;};$run.rule=$r;$run.thing=$t; return null; }finally{$run.rule=$r;$run.thing=$t}};
export const rouse = (t, sat) => {const $r=$run.rule,$t=$run.thing;try{ if (t.at !== undefined && t.size !== undefined) {for (const m of $nearAt($s1, t, AROUND * Math.max(t.size.y, TALL), "avatar")) {let $g1=$run.rule=$runs($run.thing=m); const s = sat(m); if (s !== undefined) s.due = true; };$run.rule=$r;$run.thing=$t;} }finally{$run.rule=$r;$run.thing=$t}};


export function finds(t, s) {
  const size = t.size, is = t.avatar?.sit, back = t.avatar?.back; if (size === undefined || is === undefined || t.at === undefined || !worldPosition(t, W)) return;
  who = t; of = s; box = held(s.ride, t.at) ? s.ride : null; if (!turned(s.ride, C, T)) { C.fill(0); T.fill(0); T[0] = T[4] = T[8] = 1; } s.waits.length = 0; s.lay.clear(); s.b ??= new Float64Array(360); s.n = s.softs = 0; s.asks = asked(); s.goes = goes; standing.add(s); const tall = size.y, x = W[1], y = W[2], z = W[3], turn = W[4], base = y - tall / 2, from = y + tall / 7, bx = Math.sin(turn), bz = Math.cos(turn), leg = 0.28 * tall, down = (k, a = 0) => under(x + k * Math.sin(turn + a), from, z + k * Math.cos(turn + a), from - y + 1.2 * tall), fore = (h) => under(x - bx * leg, h, z - bz * leg, tall), found = down(0), rides = s.ride !== null, off = found < base - 0.1 * tall && (rides ? bore === null || root(bore) !== root(t) : t.avatar.grounded), met = off ? NaN : found; let top = met === met ? met : off && !rides ? base : y - 0.02 * tall, soft = false; s.by = off ? null : bore;
  const least = from - (met === met ? met + 0.1 * tall : y - 1.2 * tall), wide = 0.07 * tall;
  if (least > 0 && s.asks?.drawn !== undefined) { const p = under(x, from, z, least, true), g = bore; if (g?.passable && own.hit.ny > 0.9 && [1, -1].every((k) => Math.abs(under(x + k * bz * wide, from, z - k * bx * wide, least, true) - p) < 0.02 * tall && own.hit.ny > 0.9)) { top = p; s.by = g; soft = true; } }
  
  let aft = 0; const stood = met === met ? met : base, seat9 = (p) => p > base + 0.1 * tall && p < base + 0.5 * tall;
  
  const on = mountOf(t, x, y, z, tall); if (on !== null && !((soft ? top : met) > BACK[0])) { top = BACK[0]; s.by = on; soft = false; }  const rides9 = on !== null && top < BACK[0] + 0.1 * tall; if (rides9 && !s.lay.has(on)) keeps(s, on);
  let drops = true; if (!rides9 && !s.put && !rides && !soft && !(top > base + 0.1 * tall)) { const bar = meets(x, stood + 0.05 * tall, z, [-bx, 0, -bz], leg, false); drops = bar !== bar && !(fore(stood + 0.05 * tall) > stood - 0.1 * tall); }
  if (!drops) { let edge = 0, to = 0;
    
    for (const a of s.asis ? [0] : [0, Math.PI, 2.356, -2.356, 1.571, -1.571, 0.785, -0.785]) { for (const k of [0.1, 0.15, 0.2, 0.25, 0.3]) { const p = down(k * tall, a); if (seat9(p)) { edge = k; break; } } if (edge > 0) { to = a; break; } }
    if (to !== 0) { turns(s, to); who = of = null; return; }
    aft = edge > 0 ? Math.min(0.3, edge + 0.07) * tall : leg; top = down(aft); if (edge > 0 ? !seat9(top) : !(top > stood - 0.2 * tall)) top = down(aft = edge * tall); if (!(edge > 0)) top = top === top ? Math.min(top, stood + 0.1 * tall) : stood; s.by = bore; }
  const hx = x + bx * aft, hz = z + bz * aft;
  let low = aft > 0 ? stood : fore(top + 0.06 * tall), broad = rides9 ? BACK[1] : 0; s.open = aft > 0 || s.by === null || bore === null; BEHIND[0] = bx; BEHIND[2] = bz;
  
  
  const N = own.hit, HALF = Math.PI / 2, edge = (a, far = 0.5 * tall, deep = 0.03 * tall) => { const wx = Math.sin(turn + a), wz = Math.cos(turn + a); return far - meets(x + wx * far, top - deep, z + wz * far, [-wx, 0, -wz], far); };
  const on9 = s.by && root(s.by), level = top - 0.1 * tall;
  if (!(aft > 0) && !rides9 && low > level && on9 && (loose(s.by) || bodies.moves?.(on9) !== undefined || ((on9 === root(t) || on9.player === (t.player ?? 0)) && [1, -1].every((k) => !(down(k * tall) > level))))) { const far = 0.25 * tall; broad = Math.max(edge(HALF, far, far), edge(-HALF, far, far)); if (broad > 0) low = under(x + 1.2 * bz * far, top, z - 1.2 * bx * far, tall); }
  const floor = low === low ? low : top - (box === null ? 1 : SEAT) * tall; let wall = 9, high = 0; if (broad > 0) aft = -broad; else for (const h of [0.13, 0.27]) { const d = meets(hx, top + h * tall, hz, BEHIND, 0.42 * tall, soft); if (d < wall) wall = d; } if (wall < 9) { const q = wall + 0.015 * tall, over = under(hx + bx * q, top + 0.8 * tall, hz + bz * q, 0.8 * tall, soft); high = over > top + 0.1 * tall ? over - base : 9; const o = personOf(t), P = o?.P;  if (P) wall = Math.max(0.01 * tall, wall - (loadOf(P, ((high - top + base) * TALL) / tall, o.who.sk) * tall) / TALL); }
  
  
  let aside = 0, ahead = 0; if (aft === 0 && box === null) {
    const on = low > level; for (const k of on ? [HALF, -HALF] : [Math.PI]) {
      const m = edge(k), f = Math.atan2(N.nx, N.nz) - turn, a = Math.atan(Math.tan(f + (on ? HALF : 0))), is = on ? 0 : Math.min(0.6, Math.abs(a));
      if (Math.abs(N.ny) < 0.5 && m * Math.cos(f - k) + (0.5 * Math.cos(f) - 0.07) * tall < 0) { aside = a - Math.sign(a) * is; if (!on && wall === 9) ahead = Math.max(0, (m * Math.cos(a) + (0.035 + 0.055 * is) * tall) / Math.cos(is) - 0.25 * tall); }
    }
  }
  who = of = null;
  s.f[0] = t.at.x; s.f[1] = t.at.y; s.f[2] = t.at.z; s.f[3] = t.rotation?.y ?? 0; if ((s.ride ?? s.by) !== s.g && Math.abs(x - s.ax) + Math.abs(z - s.az) <= 0.15) lays(s); bears(s);
  const legs = t.avatar.legs; for (const [o, k, v] of [[is, "y", top - base], [is, "z", floor - base], [back, "x", wall < 9 ? wall : 0], [back, "y", high], [t.avatar, "aft", aft], [legs, "x", aside], [legs, "y", ahead], [is, "x", 1]]) { const e = Math.fround(v); if (o[k] !== e) o[k] = e; }
}

export const ends = (s) => { standing.delete(s); s.rides = null; s.lay.clear(); };

;$run.rule=2;$module("avatar/sits.js",$m,{});
