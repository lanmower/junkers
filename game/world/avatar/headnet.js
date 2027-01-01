import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./headnet.js";$run.rule=3;
import { read, faceBlock, smooth, PLAIN, FI as F, plainlyGrown, surely } from "./person.js";
import { jawOf, cheekOf, chinOf, earOf, browOf } from "./features.js";
import { PS, animal, outsideOf } from "./shell.js";
import { restOf } from "./species.js";
import { skull } from "./hats.js";
import { movesOf, moved } from "./ownface.js";
import { SMILES, HEADS } from "./hers.js";



export const S = 0.5, K = 1.209;
const C0 = [0, 0.68, 0.02], HC = [0, 0.6754, 0.0512];
export const std = (v, k) => (v * S + C0[k] - HC[k]) * K;
export const parts = (buf, from) => { let at = from; return (Kind, n) => { const a = new Kind(buf, at, n); at += (n * Kind.BYTES_PER_ELEMENT + 3) & ~3; return a; }; };





const nets = new WeakMap();
export function headOf(buf) {
  if (nets.has(buf)) return nets.get(buf);
  const head = new Uint32Array(buf, 0, 8), nv = head[0], part = parts(buf, 32), own = head[7] > 15; if (head[2] !== 0x48454144 || head[3] !== 7) throw new Error("lib/avatar: tables/head.bin is another head's");
  const H = { nv, turn: part(Int16Array, nv), kind: part(Uint8Array, nv), marks: part(Uint16Array, head[7]),
    corners: part(Uint16Array, head[1] * 3), faces: part(Uint16Array, head[4]), farCorners: part(Uint16Array, head[5] * 3), farFaces: part(Uint16Array, head[6]), own: null };
  if (own) H.own = { pos: part(Int16Array, nv * 3), bare: part(Uint8Array, nv), rows: part(Float32Array, 16) }; nets.set(buf, H); return H;
}

export const faceOf = (buf, nv) => { const part = parts(buf, 0); return { pos: part(Int16Array, nv * 3), bare: part(Uint8Array, nv), rows: part(Float32Array, 16) }; };

export function pointsOf(A, B, share) { const a = A.pos, b = B.pos, n = a.length, p = new Float32Array(n), w = 1 - share; for (let k = 0; k < 3; k++) { const c = C0[k], h = HC[k]; for (let i = k; i < n; i += 3) p[i] = ((w * a[i] + share * b[i]) * PS * S + c - h) * K; } return p; }
const halves = new WeakMap();

export function jawHalf(A) { const p = A.pos; let w = halves.get(p.buffer); if (w !== undefined) return w; w = 0; for (let o = 0; o < p.length; o += 3) { const y = Math.fround((p[o + 1] * PS * S + C0[1] - HC[1]) * K); if (y < -0.06 && y > -0.095 && Math.fround(std(p[o + 2] * PS, 2)) > 0) w = Math.max(w, Math.abs(Math.fround(std(p[o] * PS, 0)))); } halves.set(p.buffer, w); return w; }

export function facing(p, n, faces, of, step, on, even) {
  const nr = new Float32Array(n * 3);
  for (let i = 0, L = faces.length; i < L; i += 3) {
    const a = (of ? of[faces[i] * step] : faces[i]) * 3, b = (of ? of[faces[i + 1] * step] : faces[i + 1]) * 3, c = (of ? of[faces[i + 2] * step] : faces[i + 2]) * 3; if (on && !(on[a] | on[b] | on[c])) continue;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    let fa = 1, fb = 1, fc = 1; if (even) { const lu = Math.sqrt(ux * ux + uy * uy + uz * uz) + 1e-9, lv = Math.sqrt(vx * vx + vy * vy + vz * vz) + 1e-9, wx = vx - ux, wy = vy - uy, wz = vz - uz, lw = Math.sqrt(wx * wx + wy * wy + wz * wz) + 1e-9; fa = 1 / (lu * lv); fb = 1 / (lu * lw); fc = 1 / (lv * lw); }
    nr[a] += x * fa; nr[a + 1] += y * fa; nr[a + 2] += z * fa; nr[b] += x * fb; nr[b + 1] += y * fb; nr[b + 2] += z * fb; nr[c] += x * fc; nr[c + 1] += y * fc; nr[c + 2] += z * fc;
  }
  for (let o = 0, L = nr.length; o < L; o += 3) { if (on && !on[o]) continue; const x = nr[o], y = nr[o + 1], z = nr[o + 2], l = Math.sqrt(x * x + y * y + z * z) || 1; nr[o] = x / l; nr[o + 1] = y / l; nr[o + 2] = z / l; }
  return nr;
}

export const cornersOf = (curve) => 0.0012 + (curve < 0 ? 0.009 : 0.008) * curve;

function lipsOf(H, p) { let t = -1, b = -1; for (let v = 0; v < H.nv; v++) if ((H.kind[v] & 15) === 3 && Math.abs(p[v * 3]) < 0.004) { if (t < 0 || p[v * 3 + 1] > p[t * 3 + 1]) t = v; if (b < 0 || p[v * 3 + 1] < p[b * 3 + 1]) b = v; } return [p[t * 3 + 1], p[t * 3 + 2], p[b * 3 + 1], p[b * 3 + 2]]; }

export const markedAt = (H, p) => Array.from(H.marks, (v) => [p[v * 3], p[v * 3 + 1], p[v * 3 + 2]]);
export const MARK = { tip: 0, bridge: 1, under: 2, chin: 3, lipUp: 4, lipLow: 5, cornerA: 6, cornerB: 7, lipTop: 8, lipFoot: 9, browA: 10, browB: 11, cheekA: 12, cheekB: 13, fore: 14 };


const lipsAre = new WeakMap();
function lipOf(H) {
  let is = lipsAre.get(H); if (is) return is; const { nv, kind, faces, corners: C, marks } = H, n = faces.length, to = (H.to = new Int32Array(n + nv).fill(-1)), lip = (v) => (kind[v] & 15) === 3, of = new Uint8Array(nv); lipsAre.set(H, is = new Uint8Array(nv));
  for (let k = n - 1; k >= 0; k--) { const v = n + C[faces[k] * 3]; to[k] = to[v]; to[v] = k; }
  let ring = []; for (let v = 0; v < nv; v++) if (lip(v)) of[v] = 1; else if (kind[v] & 8) { of[v] = 1; ring.push(v); }
  for (let g = 0; g < 2; g++, ring = [marks[MARK.lipUp], marks[MARK.lipLow]], is[ring[0]] = 1, is[ring[1]] = 2) while (ring.length) { const next = []; for (const v of ring) for (let k = to[n + v]; k >= 0; k = to[k]) for (let j = k % 3, f = k - j, e = 0; e < 2; e++) { const w = C[faces[e ? (j === 2 ? f : f + 2) : j === 1 ? f : f + 1] * 3]; if (g ? of[w] && !is[w] : !of[w]) { if (g) is[w] = (is[v] & 3) | (lip(w) ? 0 : 4); else of[w] = 1; next.push(w); } } ring = next; }
  return is;
}



let G;

function worded(q, n, mk, balls, P, f, man, painted, lips, lip, whole) {
  const H = P.head, PH = PLAIN.head, g = (G ??= faceBlock(read("{}"))), e = P.face.eyes, cheek = new Float32Array(n), jaw = new Float32Array(n * 3);
  
  
  
  const adult = surely(P), less = adult ? [0.07, 0.14, 0.16] : [0.2, 0.38, 0.4], free = !painted, past = (v, lo, hi) => (free ? v - Math.max(lo, Math.min(hi, v)) : 0);
  const soft = man ? 0 : 1, tall = e.shape === "almond" ? 0.9 + 0.1 * soft : e.shape === "sleepy" ? 0.92 : 1, small = e.shape === "dot" ? 0.72 : 1, size = Math.min(1.14, Math.max(0.86, (f[F.eyeSize] / g[F.eyeSize]) * small * (!painted && whole ? (adult ? 1.07 : 0.98) : 1))), apart = Math.max(-0.1, Math.min(0.1, f[F.eyeX] / H.wide / g[F.eyeX] - 1)), high = Math.max(-0.008, Math.min(0.008, f[F.eyeY] - g[F.eyeY])), open = painted ? 0 : f[F.open], turned = (adult && !painted ? (whole ? 0.046 : 0.02) : 0) + f[F.eyeTilt] - (whole ? 0.22 * 0.3 : 0), tilt = Math.max(-0.22, Math.min(0.22, turned)) + past(turned, -0.22, 0.22), ew = (size - 1) + Math.max(-0.1, Math.min(0.1, (f[F.eyeWide] - g[F.eyeWide]) * 0.5)), eh = size * tall * (adult && !painted ? (whole ? (HEADS[P.face.own - 1].opening ?? 0.94) : 1.04) : 1) - 1;   
  const mouthY = (mk[MARK.lipUp][1] + mk[MARK.lipLow][1]) / 2, half = Math.abs(mk[MARK.cornerA][0] - mk[MARK.cornerB][0]) / 2, browY = (mk[MARK.browA][1] + mk[MARK.browB][1]) / 2,  cat = P.face.mouth.shape === "cat" ? 0.12 * half : 0;
  const [, ty, tz] = mk[MARK.tip], br = mk[MARK.bridge][1], [hx, hy, hz] = mk[MARK.chin], [cx, cy, cz] = mk[MARK.cheekA], noseK = (f[F.nose] || g[F.nose] / 2) / g[F.nose];   
  const smile = Math.max(0, Math.min(1, (f[F.curve] - 0.2) / 0.4));   
  const widthAtJaw = man ? 0.007 : -0.0024 + 0.0054 * smooth(PH.jaw, 1, H.jaw);
  const jawK = jawOf(H) / jawOf(PH), browD = browOf(H) - browOf(PH), cheekD = cheekOf(H) - cheekOf(PH), chinY = chinOf(H)[0] - chinOf(PH)[0], chinZ = chinOf(H)[1] - chinOf(PH)[1], left = balls[0][0] < 0 ? 0 : 1, earK = Math.min(whole && H.point > 0.05 ? 1.7 : 1.35, earOf(H) / earOf(PH)), broad = Math.sqrt(f[F.mouthWide] / g[F.mouthWide]), wideK = Math.max(0.88, Math.min(1.14, broad)) + past(broad, 0.88, 1.14) * (broad < 1 ? 1.8 : 1), up = (half / 0.0265) * (whole ? cornersOf(f[F.curve]) - cornersOf(SMILES) : cornersOf(f[F.curve]) - ((mk[MARK.cornerA][1] + mk[MARK.cornerB][1]) / 2 - mouthY) * (0.0265 / half) * (lips ? 0.8 : 1));   
  (() => { for (let v = 0; v < n; v++) {
    
    const o = v * 3; let x = q[o], y = q[o + 1], z = q[o + 2]; const side = x < 0 ? -1 : 1, ax = Math.abs(x), front = z > 0.03 ? smooth(0.03, 0.06, z) : 0;
    
    const ball = balls[side < 0 ? left : 1 - left], ex = x - ball[0], ey = y - ball[1], de = front > 0 && ex < 0.053 && ex > -0.053 && ey < 0.053 && ey > -0.053 ? Math.sqrt(ex * ex + ey * ey) : 1, we = de < 0.03 ? (1 - smooth(0.017, 0.03, de)) * front : 0, wm = de < 0.05 ? (1 - smooth(0.03, 0.05, de)) * front * smooth(0.002, 0.012, ax) : 0;
    if (we > 0) { const a = side * tilt * we, c = tilt !== 0 ? Math.cos(a) : 1, s = tilt !== 0 ? Math.sin(a) : 0, sx = 1 + ew * we, sy = 1 + eh * we, rx = ex * sx, ry = ey * sy; x = ball[0] + rx * c - ry * s; y = ball[1] + rx * s + ry * c + (ey < 0 ? 0.0012 * smile * we : 0); }
    if (wm > 0) { x += side * apart * Math.abs(ball[0]) * wm; y += high * wm; }
    
    const by = Math.abs(y - browY + 0.004); if (front > 0 && ax < 0.06 && by < 0.016) z += browD * (1 - smooth(0.006, 0.016, by)) * smooth(0.06, 0.035, ax) * front;
    const wn = ax < 0.024 && z > 0.07 && y < br + 0.006 && y > ty - 0.018 ? (1 - smooth(0.011, 0.024, ax)) * smooth(br + 0.006, br - 0.012, y) * smooth(ty - 0.018, ty - 0.008, y) * smooth(0.07, 0.085, z) : 0;
    if (wn > 0) { const foot = tz - 0.03; x *= 1 + (noseK - 1) * wn; z = foot + (z - foot) * (1 + (noseK - 1) * wn); }
    const dcy = y - cy, dcz = z - cz, dcx = ax - Math.abs(cx), wc = dcy < 0.04 && dcy > -0.04 && dcz < 0.04 && dcz > -0.04 ? 1 - smooth(0.012, 0.036, Math.sqrt(dcx * dcx + dcy * dcy + dcz * dcz)) : 0; cheek[v] = wc;
    if (wc > 0) { if (smile > 0) y += 0.002 * smile * wc; const l = Math.sqrt(ax * ax + z * z) || 1, push = cheekD * wc; x += side * (ax / l) * push; z += (z / l) * push; }
    const wear = ax > 0.071 ? smooth(0.071, 0.077, ax) * smooth(-0.06, -0.045, q[o + 1]) * smooth(0.045, 0.03, q[o + 1]) * smooth(-0.07, -0.055, q[o + 2]) * smooth(0.03, 0.015, q[o + 2]) : 0;
    
    if (jawK !== 1 && y < -0.02 && y > -0.13 && ax > 0.012) x += side * 0.035 * (jawK - 1) * smooth(-0.015, -0.066, y) * smooth(-0.13, -0.092, y) * smooth(0.012, 0.045, ax) * smooth(0.1, 0.05, z);
    const dhy = y - hy, dhz = z - hz; if (dhy < 0.04 && dhy > -0.04 && dhz < 0.04 && dhz > -0.04) { const dhx = x - hx, wch = 1 - smooth(0.012, 0.036, Math.sqrt(dhx * dhx + dhy * dhy + dhz * dhz)); y -= chinY * wch; z += chinZ * wch; }
    
    
    if (!painted && adult) {
      const under = smooth(mouthY, hy, y) * smooth(hy - 0.043, hy, y);
      const tip = smooth(hz - 0.046, hz - 0.01, z);
      
      y += under * (0.009 * (1 - tip) + (man ? 0.0042 : 0.0015) * tip);
      
      if (wn) {
        const end = smooth(br, ty, y) * smooth(tz - 0.020, tz - 0.004, z) * wn;
        y += (man ? 0.001 : 0.0025) * end;
        z -= 0.001 * end + 0.0016 * wn * smooth(ty, br, y);
      }
      z += under * (man ? 0.002 : 0.003) * tip;
      
      if (tip && y < mouthY && y > hy) {
        const h = (y - mouthY) / (hy - mouthY);
        z -= tip * (man ? 0.0015 : 0.0009) * smooth(0.6, 0.28, Math.abs(x) / half) * smooth(0.24, 0.41, h) * smooth(0.63, 0.41, h);
      }
      const jawline = smooth(mouthY+0.012, mouthY-0.02, y) * smooth(hy-0.02, hy, y);
      x += side * widthAtJaw * jawline * smooth(0.005, 0.04, ax) * smooth(-0.035, 0.01, z);
      z += 0.0048 * wc * smooth(-0.006, 0.014, dcy);
      z -= 0.0035 * wc * smooth(0, -0.014, dcy);
      z -= 0.006 * smooth(-0.04, -0.074, z) * smooth(-0.12, -0.064, y) * smooth(-0.012, -0.054, y);
    }
    
    if (wear && !painted) {
      const u = (y + 0.017) / 0.024, v = (z + 0.015) / 0.017, r = u*u + v*v;
      const ridge = smooth(0.5, 0, Math.abs(v + 0.22 - 0.52*u*u)) * smooth(0.92, 0.46, r);
      x += side * wear * (0.007 * ridge + 0.005 * smooth(0.16, 0, (u+0.16)**2 + (v-0.45)**2));
    }
    
    if (wear > 0) { const k = 1 + (earK - 1) * wear; x = side * (0.071 + (Math.abs(x) - 0.071) * k); y = -0.008 + (y + 0.008) * k; z = -0.02 + (z + 0.02) * k;
      
      if (H.point > 0.05) { const qy = q[o + 1], qz = q[o + 2], d = Math.sqrt(ax * ax + qy * qy + qz * qz), off = smooth(0, 0.004, d - skull(ax, qy, qz, d) + 0.0025), a = H.point * wear * off * smooth(-0.008, -0.008 + 0.04, y); x += side * 0.05 * a; y += 0.07 * a; z -= 0.018 * a; } }
    
    
    const my0 = y - mouthY, wl = lips && z > 0.06 && ax < half * 1.3 ? (1 - (my0 > 0 ? smooth(lips[0] - mouthY, lips[0] - mouthY + 0.004, my0) : smooth(mouthY - lips[2], mouthY - lips[2] + 0.005, -my0))) * (1 - smooth(half * 1.05, half * 1.3, ax)) * smooth(0.06, 0.08, z) : 0;
    if (wl > 0) { const s = Math.min(1, Math.max(0, (y - lips[2]) / (lips[0] - lips[2]))); z -= less[2] * wl * (1 - smooth(0, half * 1.2, ax)) * Math.max(0, z - (lips[3] + (lips[1] - lips[3]) * s)); y = mouthY + my0 * (1 - (my0 > 0 ? less[0] : less[1]) * wl); }
    const my = y - mouthY, wmo = z > 0.06 && my < 0.04 && my > -0.04 ? (1 - smooth(0.018, 0.034, Math.sqrt(ax * ax * 0.36 + my * my))) * smooth(0.06, 0.08, z) : 0;
    
    
    if (adult && !painted && wmo > 0) {
      const t = ax / half, edge = smooth(1.05, 0.45, t) * wmo;
      
      const roll = smooth(0, 0.003, Math.abs(my)) * smooth(0.0105, 0.004, Math.abs(my));
      z += edge * ((man ? 0.0008 : 0.0019) * smooth(0.014, 0.004, Math.abs(my)) + roll * (man ? 0.0016 : 0.0020));
      y += (man ? 0.0003 : -0.0004) * wmo * smooth(0.50, 0.93, t);
      y += edge * (man ? 0.21 : 0.31) * my * smooth(0.017, 0.006, Math.abs(my));
      y += edge * 0.00115 * smooth(0.003, 0.006, my) * smooth(0.012, 0.007, my) * smooth(0.28, 0, Math.abs(t - 0.24));
    }
    if (wmo > 0) { x *= 1 + (wideK - 1) * wmo; y += up * smooth(half * 0.3, half, ax) * wmo + (cat > 0 ? cat * Math.cos(6.2832 * Math.min(1, ax / half)) * (1 - smooth(0, my > 0 ? 0.011 : 0.014, Math.abs(my))) * wmo : 0); }
    
    const in_ = lip?.[v] & 4; if (in_) { z += open * (jaw[o + 2] = -0.004) - 0.006; if (lip[v] & 1) y += 0.002; } if (lip !== null && ax < 0.055 && my > -0.075 && (in_ || z + 0.03 > 0.02) && (lip[v] ? lip[v] & 2 : my < -0.0004)) { const beside = Math.min(1, ax / half) ** 4, drop = -0.016 * (1 - beside + beside * smooth(0, -0.016, my)) * smooth(0.055, 0.02, ax) * smooth(-0.075, -0.045, my) * smooth(in_ ? 0.04 : 0.02, 0.1, z), back = drop * (0.3 - 4 * my); y += open * drop; z += open * back; jaw[o + 1] = drop * H.long; jaw[o + 2] += back; }
    q[o] = x * H.wide; q[o + 1] = y * H.long; q[o + 2] = z; jaw[o] = open;
  } })();
  for (const b of balls) { b[0] = (b[0] + Math.sign(b[0]) * apart * Math.abs(b[0])) * H.wide; b[1] = (b[1] + high) * H.long; b[2] -= b[3] * (size - 1); b[3] *= size; }
  return { cheek, size, jaw };
}

export function shaped(P, W, f, pair, A, B, H) {
  const [fa, , wb] = pair, wa = 1 - wb, NV = H.nv, whole = P.face.own > 0, p = pointsOf(A, B, wb), bare = new Float32Array(NV);
  (() => { for (let v = 0; v < NV; v++) { bare[v] = (wa * A.bare[v] + wb * B.bare[v]) / 255; } })();
  const row = (at, places) => { const o = [0, 0, 0, 0]; for (let k = 0; k < 4; k++) o[k] = wa * A.rows[at * 4 + k] + wb * B.rows[at * 4 + k]; for (let k = 0; k < places; k++) o[k] = std(o[k], k); return o; };
  
  if (H.own === null && W.own < 0 && !whole) moved(p, NV, movesOf(P, W));
  const balls = [row(0, 3), row(1, 3)], irises = [row(2, 2), row(3, 2)], mk = markedAt(H, p);
  for (let e = 0; e < 2; e++) { balls[e][3] *= K * S; irises[e][0] -= balls[e][0]; irises[e][1] -= balls[e][1]; }
  const lip = H.own === null ? lipOf(H) : null, lips = H.own === null && !whole && !P.beard && !W.man && plainlyGrown(P) ? lipsOf(H, p) : null;   
  const kin = W.own >= 0 && A.more ? [...(balls[0][0] > 0 ? balls[0] : balls[1])] : null;
  return { p, bare, balls, irises, mk, lip, shell: kin && (() => outsideOf(A, B, wb, P, kin, 0, restOf(...W.halves))), said: W.own >= 0 ? animal(p, NV, balls, P) : worded(p, NV, mk, balls, P, f, W.man, H.own !== null, lips, lip, whole && H.own === null), fa };
}

;$run.rule=2;$module("avatar/headnet.js",$m,{});
