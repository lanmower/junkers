import{hasAuthority,runs as $runs}from"../../../spawn/net/authority.mjs";import{destroy,drop as $drop,havingAt as $havingAt,module as $module,random as $random,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./shatters.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("physics/shatters.js",78,0),$s1=$site("physics/shatters.js",100,1);
import { DENSITY, MET, S, turnedBy as turned } from "./core.js";
import * as breaks from "./break.js";
import { shape } from "../ray/box.js";
import { K, BS, BC, BN, SC, cutOf, depth, relays, rootOf, scatters, stands, unread, worded } from "./glue.js";


const broke = new Map();





function shatters(broken, t, i, x, y, z, count, by = 0, closed = 0, jx = 0, jy = 0, jz = 0) {
  const X = S.x, Q = S.q, V = S.v, W = S.w, { last, off, weight, heft, mine } = K, i3 = i * 3, i4 = i * 4, b = t.physics.body, tp = [];
  const had = t.physics.piece, levels = depth(had);
  
  if (levels === 3 || (had === undefined && unread(i))) return false;
  const ours = hasAuthority(t);
  if (!ours) try { if (broke.get(t)?.physics.piece.of === t) return false; } catch (e) {}
  const root = rootOf(t, had, S.shape[i], i);
  
  if (!root?.polys) return false;
  if (had !== undefined) worded(had); else for (const a of [BN, BS, BC]) a.fill(0);
  scatters(t);
  const sx = t.size.x, sy = t.size.y, sz = t.size.z, s = [sx, sy, sz], flat = (S.lock[i] & 1) !== 0;
  
  let mx = off[i3], my = off[i3 + 1], mz = off[i3 + 2];
  if (had !== undefined) { const own = breaks.pieceSolid(root, BS, BC, BN, SC); if (own === null) return false; mx = own.x; my = own.y; mz = own.z; }
  turned(Q, i4, x - X[i3], y - X[i3 + 1], z - X[i3 + 2], true, tp, 0);
  BS[levels] = breaks.struck(root, BS, BC, BN, tp[0] + mx, tp[1] + my, flat ? 0 : tp[2] + mz, $random, SC);
  
  const thin = flat || (sz < sx && sz < sy) ? 2 : sx < sy ? 0 : 1;
  BN[levels] = Math.max(2, Math.min(31, count | 0)) | (flat || s[thin] < 0.34 * Math.min(s[(thin + 1) % 3], s[(thin + 2) % 3]) ? (thin + 1) << 5 : 0);
  const cells = breaks.newest(root, BS, BC, BN, SC), all = breaks.breaking(cells, MET);
  
  const qx = Q[i4], qy = Q[i4 + 1], qz = Q[i4 + 2], qw = Q[i4 + 3], ux = 2 * (qx * qy + qw * qz), uy = 1 - 2 * (qx * qx + qz * qz), uz = 2 * (qy * qz - qw * qx);
  
  
  
  const M = [], N = [], low = [];
  let vol = 0, some = 0, base = Infinity, near = 0;
  for (const p of all) {
    let least = Infinity;
    if (p !== null) { vol += p.volume; some++; for (let c = 0; c < p.verts.length; c += 3) { const h = ux * (p.verts[c] + p.x - mx) + uy * (p.verts[c + 1] + p.y - my) + uz * (p.verts[c + 2] + p.z - mz); if (h < least) least = h; } }
    low.push(least);
    if (least < base) base = least;
  }
  if (some < 2) return false;
  const moving = S.kind[i] === 3, fixed = b.fixed === true, made = [], reach = breaks.reach(SC) * Math.sqrt(sx * sx + sy * sy + sz * sz);
  
  
  const part = shape(t), drawn = had !== undefined ? had.drawn : part === null ? 0 : part.model !== undefined ? 2 : 1, kind = had !== undefined ? had.root : root.kind;
  const from = had !== undefined ? [had.from.x, had.from.y, had.from.z] : s;
  for (let k = 0; k < all.length; k++) {
    const p = all[k];
    if (p === null) continue;
    turned(Q, i4, p.x - mx, p.y - my, p.z - mz, false, tp, 0);
    const fx = X[i3] + tp[0] - x, fy = X[i3 + 1] + tp[1] - y, fz = X[i3 + 2] + tp[2] - z, far = Math.sqrt(fx * fx + fy * fy + fz * fz);
    const m = fixed && far > reach && low[k] < base + MET ? -1 : b.mass > 0 && !fixed ? b.mass * p.volume / vol : 0, n = m >= 0 && far < reach ? 1 - far / reach : 0;
    M[k] = m; N[k] = n;
    if (fixed) near += n * (m > 0 ? m : (weight[i] < 0 ? -weight[i] : DENSITY) * p.volume);
  }
  
  
  let share = 0;
  if (fixed && by > 0 && near > 0 && mine[by] === 1 && S.kind[by] === 3 && heft[by] > 0) {
    const b3 = by * 3, along = V[b3] * jx + V[b3 + 1] * jy + V[b3 + 2] * jz, more = heft[by] * closed / (heft[by] + near) - along;
    if (more > 0) { share = along + more; V[b3] += jx * more; V[b3 + 1] += jy * more; V[b3 + 2] += jz * more; }
  }
  for (let k = 0; k < all.length; k++) {
    const p = all[k];
    if (p === null) continue;
    BC[levels] = k;
    turned(Q, i4, p.x - mx, p.y - my, p.z - mz, false, tp, 0);
    const kick = share * N[k], vx = (moving ? V[i3] + W[i3 + 1] * tp[2] - W[i3 + 2] * tp[1] : 0) + jx * kick, vy = (moving ? V[i3 + 1] + W[i3 + 2] * tp[0] - W[i3] * tp[2] : 0) + jy * kick, vz = (moving ? V[i3 + 2] + W[i3] * tp[1] - W[i3 + 1] * tp[0] : 0) + jz * kick;
    
    const piece = $spawnAt($s0, { ...t,
      "physics/body": { mass: M[k] > 0 ? M[k] : 0, fixed: M[k] < 0, parts: b.parts, friction: b.friction, restitution: b.restitution, toughness: M[k] < 0 ? b.toughness : 0, linearDamping: b.linearDamping, angularDamping: b.angularDamping, rolling: b.rolling, layer: b.layer, mask: b.mask },
      "physics/piece": { of: t, root: kind, from, seed0: BS[0], seed1: BS[1], seed2: BS[2], count0: BN[0], count1: BN[1], count2: BN[2], cell0: BC[0], cell1: BC[1], cell2: BC[2], drawn, faces: breaks.pieceFaces(root, BS, BC, BN, SC) },
      "physics/awake": { angularVelocity: moving ? [W[i3], W[i3 + 1], W[i3 + 2]] : [0, 0, 0] },
      at: [last[i * 20], X[i3] + tp[0], X[i3 + 1] + tp[1], X[i3 + 2] + tp[2]], size: flat ? [p.size[0], p.size[1], 0] : p.size, rotation: [Q[i4], Q[i4 + 1], Q[i4 + 2], Q[i4 + 3]], velocity: [vx, vy, vz],
    });
    if (piece.ends !== undefined) $drop(piece, "ends");
    cutOf(piece, root, Math.fround(from[0]), Math.fround(from[1]), Math.fround(from[2]) || 1, cells);
    made.push(piece);
  }
  destroy(t);
  if (!ours) broke.set(t, made[0]);
  broken.rows[($z(broken.n += $adds(1)) - 1)] = { pieces: made };
  return true;
}




export function asked(want, broken) {const $q=$run.rule,$t=$run.thing;let $r=$q;try{
  const tick = K.laid[0];
  let kept = 0, any = false;
  for (const hand of $havingAt($s1, "physics/body")) {let $g0=$run.rule=$runs($run.thing=hand);if (hasAuthority(hand) && want.indexOf(hand) < 0) { any = true; {$run.rule=$r=$g0;break;} };};$run.rule=$r;$run.thing=$t;
  
  $run.rule=2;for (let k = 0; k < want.length; k += 3) {
    const t = want[k], at = want[k + 1];
    let j = 0, here = false, mine = false;
    try { here = t.physics?.body !== undefined; if (here) { mine = hasAuthority(t); j = stands(t); } } catch (e) { continue; }
    if (!here || (!mine && !any) || j > -2 && j < 1) continue;
    if (j < 1 || unread(j) || K.struck[j] === tick) { want.copyWithin(kept, k, k + 3); kept += 3; continue; }
    if (K.laid[j] !== tick) relays(j);
    K.struck[j] = tick;
    const p = at ?? S.x.subarray(j * 3);
    shatters(broken, t, j, p[0], p[1], p[2], Math.max(2, Math.round(want[k + 2]) || 3));
  }
  want.length = kept;;$run.rule=$r;
}finally{$run.rule=$q;$run.thing=$t}}

export function blown(blows, i, owner, broken) {
  let ended = false;
  for (let k = 0; k < blows.length; k += 11) {
    const [j, under, x, y, z, hard, ...more] = blows.slice(k, k + 11), t = owner[j];
    if (under !== i || t === null) continue;
    scatters(t);
    if (shatters(broken, t, j, x, y, z, Math.min(SC[4], SC[3] + Math.max(0, Math.floor(hard) - 1)), ...more) && j === i) ended = true;
  }
  return ended;
}

;$run.rule=2;$module("physics/shatters.js",$m,{});
