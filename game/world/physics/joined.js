import{hasAuthority}from"../../../spawn/net/authority.mjs";import{destroy,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./joined.js";$run.rule=3;
import { S, turnedBy as turned } from "./core.js";
import { J, JS, active, reserve } from "./joints.js";
import { K, aside, rouse, seen, stir, unmoved } from "./glue.js";
export { J, begin } from "./joints.js";


const KINDS = ["ball", "hinge", "fixed", "rope", "spring", "wheel"];
export function lays(k, j, sa, sb, top) {
  const { jnew, jplaced, jdirty, off } = K, o = k * JS;
  if (jnew[k] === 1) { jnew[k] = 0; reserve(top); J.f.fill(0, o, o + JS); J.on[k] = 0; }
  const f = J.f;
  if (jplaced[k] === 0) return;
  if (jdirty[k] === 1) {
    jdirty[k] = 0;
    const jt = j.physics.joint, at = KINDS.indexOf(jt.kind), kind = at < 0 ? 6 : at, A = jt.anchorA, B = jt.anchorB, x = jt.axis, l = jt.axle, q = jt.frame;
    
    if (J.kind[k] !== kind) f.fill(0, o + 30, o + 39);
    if (!(jt.force > 0)) f[o + 36] = 0; if (!(jt.min < jt.max)) f[o + 37] = 0; if (kind === 5 && !(jt.stiffness > 0)) f[o + 38] = 0;
    J.kind[k] = kind;
    
    f.set([A.x - off[sa * 3], A.y - off[sa * 3 + 1], A.z - off[sa * 3 + 2], B.x - off[sb * 3], B.y - off[sb * 3 + 1], B.z - off[sb * 3 + 2]], o);
    f.set([x.x, x.y, x.z], o + 6); f.set([l.x, l.y, l.z], o + 12); f.set([q.x, q.y, q.z, q.w], o + 18);
    
    turned(f, o + 18, f[o + 12], f[o + 13], f[o + 14], true, f, o + 15);
    if (kind === 5) f.copyWithin(o + 9, o + 15, o + 18); else turned(f, o + 18, f[o + 6], f[o + 7], f[o + 8], true, f, o + 9);
    f.set([jt.min, jt.max, jt.speed, jt.force, jt.stiffness, jt.damping, jt.breaks, jt.steer], o + 22);
  }
  J.a[k] = sa; J.b[k] = sb;
  active(k);
}

export function places(j, sa, sb) {
  const jt = j.physics.joint, X = S.x, Q = S.q, t = GO, off = K.off, axis = jt.axis, axle = jt.axle, f = jt.frame;
  if (j.at !== undefined) {
    const px = j.at.x, py = j.at.y, pz = j.at.z;
    for (const [A, s] of [[jt.anchorA, sa], [jt.anchorB, sb]]) { turned(Q, s * 4, px - X[s * 3], py - X[s * 3 + 1], pz - X[s * 3 + 2], true, t, 0); A.x = t[0] + off[s * 3]; A.y = t[1] + off[s * 3 + 1]; A.z = t[2] + off[s * 3 + 2]; }
    
    let ax = axis.x, ay = axis.y, az = axis.z, l = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
    ax /= l; ay /= l; az /= l;
    let ux = axle.x, uy = axle.y, uz = axle.z, d = ux * ax + uy * ay + uz * az;
    ux -= ax * d; uy -= ay * d; uz -= az * d; l = Math.sqrt(ux * ux + uy * uy + uz * uz);
    if (l < 1e-6) { if (ax * ax < 0.8) { ux = 1 - ax * ax; uy = -ax * ay; uz = -ax * az; } else { ux = -ay * ax; uy = 1 - ay * ay; uz = -ay * az; } l = Math.sqrt(ux * ux + uy * uy + uz * uz); }
    turned(Q, sa * 4, ax, ay, az, true, t, 0); axis.x = t[0]; axis.y = t[1]; axis.z = t[2];
    turned(Q, sa * 4, ux / l, uy / l, uz / l, true, t, 0); axle.x = t[0]; axle.y = t[1]; axle.z = t[2];
  }
  
  const a4 = sa * 4, b4 = sb * 4, ax = -Q[a4], ay = -Q[a4 + 1], az = -Q[a4 + 2], aw = Q[a4 + 3], bx = Q[b4], by = Q[b4 + 1], bz = Q[b4 + 2], bw = Q[b4 + 3];
  f.x = aw * bx + ax * bw + ay * bz - az * by; f.y = aw * by + ay * bw + az * bx - ax * bz; f.z = aw * bz + az * bw + ax * by - ay * bx; f.w = aw * bw - ax * bx - ay * by - az * bz;
  jt.grounded = jt.b === null; jt.placed = true;
}





const BY = [], SETS = new Set(), TURN = new Float64Array(8), GO = new Float64Array(9);

const turnsBy = (a, b, o, out) => { const x = a[0], y = a[1], z = a[2], w = a[3], p = b[o], q = b[o + 1], r = b[o + 2], s = b[o + 3], nx = w * p + x * s + y * r - z * q, ny = w * q - x * r + y * s + z * p, nz = w * r + x * q - y * p + z * s, nw = w * s - x * p - y * q - z * r, m = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz + nw * nw) || 1); out[o] = nx * m; out[o + 1] = ny * m; out[o + 2] = nz * m; out[o + 3] = nw * m; };
export function carries(PUT, links, owner) {
  const X = S.x, Q = S.q, V = S.v, W = S.w, gone = new Set(), { last, ja, jb, askedIn, went, laid, LF, off } = K;
  SETS.clear();
  for (let n = 0; n < PUT.length; n += 15) SETS.add(PUT[n]);
  for (let n = 0; n < PUT.length; n += 15) {
    const i = PUT[n], i3 = i * 3, i4 = i * 4, sp = last[i * 20];
    
    TURN[4] = -PUT[n + 5]; TURN[5] = -PUT[n + 6]; TURN[6] = -PUT[n + 7]; TURN[7] = PUT[n + 8];
    for (let a = 0; a < 4; a++) TURN[a] = Q[i4 + a];
    turnsBy(TURN, TURN, 4, TURN); TURN.copyWithin(0, 4);
    let far = sp !== PUT[n + 1];
    for (const k of links[i]) for (const o of [ja[k], jb[k]]) {
      const t = o > 0 && o !== i ? owner[o] : null, o3 = o * 3, b = t?.physics?.body;
      if (unmoved(b) || SETS.has(o)) continue;
      const rx = X[o3] - PUT[n + 2], ry = X[o3 + 1] - PUT[n + 3], rz = X[o3 + 2] - PUT[n + 4];
      turned(TURN, 0, rx, ry, rz, false, GO, 6);
      const dx = X[i3] + GO[6] - X[o3], dy = X[i3 + 1] + GO[7] - X[o3 + 1], dz = X[i3 + 2] + GO[8] - X[o3 + 2];
      if (dx * dx + dy * dy + dz * dz > rx * rx + ry * ry + rz * rz) far = true;
    }
    if (!far) continue;
    BY.length = 0; BY.push(i);
    while (BY.length > 0) {
      const l = links[BY.pop()];
      if (l === undefined || l === null) continue;
      for (const k of l) for (const o of [ja[k], jb[k]]) {
        const t = o > 0 && o !== i && !SETS.has(o) && !gone.has(o) ? owner[o] : null, L = o * 20, o3 = o * 3, b = t?.physics?.body;
        if (unmoved(b) || !hasAuthority(t) || !seen(L) || last[L] !== PUT[n + 1]) continue;
        gone.add(o); BY.push(o);
        const rx = X[o3] - PUT[n + 2], ry = X[o3 + 1] - PUT[n + 3], rz = X[o3 + 2] - PUT[n + 4], wx = PUT[n + 12], wy = PUT[n + 13], wz = PUT[n + 14];
        
        GO[0] = V[o3] - PUT[n + 9] - (wy * rz - wz * ry); GO[1] = V[o3 + 1] - PUT[n + 10] - (wz * rx - wx * rz); GO[2] = V[o3 + 2] - PUT[n + 11] - (wx * ry - wy * rx);
        turned(TURN, 0, GO[0], GO[1], GO[2], false, GO, 0); turned(TURN, 0, W[o3] - wx, W[o3 + 1] - wy, W[o3 + 2] - wz, false, GO, 3);
        turned(TURN, 0, rx, ry, rz, false, GO, 6);
        const sx = GO[6], sy = GO[7], sz = GO[8], ux = W[i3], uy = W[i3 + 1], uz = W[i3 + 2];
        X[o3] = X[i3] + sx; X[o3 + 1] = X[i3 + 1] + sy; X[o3 + 2] = X[i3 + 2] + sz;
        turnsBy(TURN, Q, o * 4, Q);
        V[o3] = V[i3] + (uy * sz - uz * sy) + GO[0]; V[o3 + 1] = V[i3 + 1] + (uz * sx - ux * sz) + GO[1]; V[o3 + 2] = V[i3 + 2] + (ux * sy - uy * sx) + GO[2];
        W[o3] = ux + GO[3]; W[o3 + 1] = uy + GO[4]; W[o3 + 2] = uz + GO[5];
        S.movedAt[o] = S.tick;
        if (sp !== PUT[n + 1]) { stir(o); askedIn[o] = -1; went[o] = 0; t.at.space = last[L] = S.space[o] = sp; }
        rouse(t);
        
        if (laid[o] !== laid[0]) {
          const q = o * 4; let x = X[o3], y = X[o3 + 1] - LF[o], z = X[o3 + 2];
          if (aside(o)) { turned(Q, q, off[o3], off[o3 + 1], off[o3 + 2], false, GO, 6); x -= GO[6]; y -= GO[7]; z -= GO[8]; }
          const a = t.at, r = t.rotation;
          a.x = x; a.y = y; a.z = z; last[L + 1] = a.x; last[L + 2] = a.y; last[L + 3] = a.z;
          r.qx = Q[q]; r.qy = Q[q + 1]; r.qz = Q[q + 2]; r.qw = Q[q + 3]; last[L + 4] = NaN; last[L + 16] = r.qx; last[L + 17] = r.qy; last[L + 18] = r.qz; last[L + 19] = r.qw;
        }
      }
    }
  }
  PUT.length = 0;
}

export function ends(jowner) { for (let n = 0; n < J.m; n++) { const k = J.list[n], most = J.f[k * JS + 28]; if (most > 0 && J.f[k * JS + 39] > most && jowner[k] !== null) destroy(jowner[k]); } }

;$run.rule=2;$module("physics/joined.js",$m,{});
