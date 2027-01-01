import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./soft.js";$run.rule=3;



import { BI, BONES, J0, STD, TALL, clamp, chestOf, held, place, sculpts, smooth, MATTER } from "./person.js";
import { formOf } from "./chestground.js";
import { CHAINS, PEGS, RIGGED, SOFTS } from "./rigged.js";
import * as rigged from "./rigged.js";
export { BACK, BACKS, CHAINS, EACH, LOCKS, RIGGED, RINGS, ROUND, SLEEVES, SOFTS, WIDES } from "./rigged.js";

export { chainRest, moves, rests } from "./rests.js";

export { halved, hangsOn } from "./halves.js";

const SWAYS = rigged.SWAYS ?? rigged.RIGGED;

export const SOFTROWS = (rigged.HUNG ?? 12) + 2 * (PEGS - 4 - CHAINS) + 1 + 2 * ((rigged.HINGES ?? RIGGED) - SWAYS);



export const swung = `fn swungAt(d: vec3f, v: vec3f, pace: f32, most: f32) -> f32 { let m = pace * pace; let k = m / (most * most); let p = m + k * dot(d, d); return sqrt(0.5 * (p + sqrt(p * p + 4.0 * k * dot(v, v)))); }
fn swung(d: vec3f, v: vec3f, pace: f32, ebbs: f32, dt: f32) -> mat2x3f {
  let q = pace * sqrt(1.0 - ebbs * ebbs); let e = exp(-ebbs * pace * dt); let c = cos(q * dt); let s = sin(q * dt) / q;
  return mat2x3f(e * (d * (c + ebbs * pace * s) + v * s), e * (v * (c - ebbs * pace * s) - d * (pace * pace * s)));
}`;
export const softJoint = (sk, s) => place(sk, s.on, s.at);

const WHOLE = { slime: 1, rubber: 0.3, knit: 0.3, cloth: 0.3, moss: 0.2 }, HARD = ["metal", "stone", "glass", "wood", "plastic", "bone", "paper"];

const HOLDS = { metal: 0, plastic: 0.2, leather: 0.4, denim: 0.5, rubber: 0.45, bone: 0, wood: 0, stone: 0, glass: 0 };

export const FAIR = 0.35;
export function softOf(P, sk) {
  const B = P.body, word = P.move.jiggle ?? FAIR, thing = !!sk.out || P.hide.includes("trunk"), stuff = P.skin.matter, of = thing ? P.also.filter((a) => !a.fx && a.join !== "skin" && a.matter) : [];
  if (word <= 0 || P.move.machine || (!thing && HARD.includes(stuff))) return null;
  const main = of.length ? of.map((a) => [a.matter, Math.max(...a.shapes.map((s) => { const r = s.r ?? s.size ?? 0.1; return Array.isArray(r) ? Math.max(...r) : r; }), 0)]).sort((a, b) => b[1] - a[1])[0][0] : stuff;
  if (thing && HARD.includes(main)) return null;
  const whole = (thing && main === "fur" ? 0.3 : WHOLE[main] ?? (P.also.some((a) => a.fx === "gel" || a.fx === "slime") && thing ? 1 : 0)), sc = sculpts(P), build = Object.fromEntries(B.build ?? []), she = sc[0] + sc[3] + (build.curvy ?? 0), heavy = clamp(sc[2] + (build.heavy ?? 0) + 0.7 * (build.giant ?? 0)), m = 1 - 0.6 * clamp(B.muscle);
  const on = (kinds, supported = false) => P.wear.filter(kinds).reduce((k, w) => Math.min(k, w.kind === "plate" ? 0 : (HOLDS[w.matter] ?? 1) * (supported ? 1 : 0.55 + 0.45 * smooth(0.05, 0.5, w.fit)) * (w.fabric && /vinyl|mail|quilt|canvas/.test(w.fabric) ? 0.5 : 1)), 1);
  const torso = (w) => (w.kind === "top" && !w.under) || (w.kind === "plate" && w.on === "chest");
  const top = on(torso), low = on((w) => (w.kind === "legs" && !w.under) || (w.kind === "plate" && (w.on === "hips" || w.on === "thighs")));
  const plain = !held(P), grown = !thing && plain, hid = (k) => P.hide.includes(k), part = (size, k, motion = word) => (size > 0.04 ? clamp((0.15 + 0.85 * clamp(size)) * motion * k) : 0);
  const chest = grown && top > 0 && chestOf(P, sk.r), support = chest && formOf(chest);
  
  
  const wraps = (w) => (w.kind === "legs" && (!w.leg?.cut || w.leg.cut === "boy")) || (w.kind === "plate" && w.on === "thighs");
  const out = {
    
    
    bust: support ? part(chest.size * m, on(torso, true) * support.give, P.move.jiggle ?? 0.85) : 0,
    belly: !grown ? 0 : part((0.85 * B.belly + 0.6 * Math.max(0, B.bulk - 1) + 0.35 * heavy + (stuff === "fur" ? 0.15 : 0)) * m, top),
    seat: grown ? part((0.22 * she + 0.6 * B.butt + 0.35 * Math.max(0, B.hips - 0.3) + 0.35 * heavy + 0.4 * (build.curvy ?? 0)) * m, low) : 0,
    limbs: grown && !hid("legs") ? part((0.3 * she + 0.65 * Math.max(0, B.thighs) + 0.45 * heavy) * m, on(wraps), P.move.jiggle ?? 0.85) : 0,
    cheeks: hid("head") || !P.face || !plain ? 0 : clamp(1.5 * (P.head.cheeks - 0.6) + 0.5 * heavy) * word,
    crown: hid("head") ? 0 : clamp((0.3 + 0.7 * clamp((P.hair?.falls ?? P.hair?.length ?? 0.2) / 0.6)) * word * 1.4), whole: (thing || plain ? whole : 0) * clamp(word * 1.6), loose: plain,
  };
  
  const own = { bust: out.bust, belly: out.belly, seat: out.seat }; for (const k of ["bust", "belly", "seat", "crown"]) out[k] = Math.max(out[k], k === "crown" && hid("head") ? 0 : out.whole); if (out.whole > 0.5 && !hid("legs")) out.limbs = Math.max(out.limbs, 0.6 * out.whole);
  return out.bust + out.belly + out.seat + out.limbs + out.crown > 0 ? { ...out, own, thing, support, ribs: chest?.sculpt ? 0.143 : 0.105 } : null;
}

export function softBits(o) { if (!o) return 0; const n = (v, most) => (v > 0 ? Math.max(1, Math.round(v * most)) : 0); return (n(o.bust, 15) | (n(o.belly, 15) << 4) | (n(o.seat, 15) << 8) | (n(o.crown, 15) << 12) | (n(o.limbs, 7) << 16) | ((o.whole > 0.5 ? 1 : 0) << 19) | ((o.loose && o.crown > 0 ? 1 : 0) << 20)) * 16; }

export const boxed = (J, i, at, o) => { at[o] = -J[i] / TALL; at[o + 1] = J[i + 1] / TALL - 0.5; at[o + 2] = -J[i + 2] / TALL; return at; };

export const swings = (soft) => !!soft && soft.crown > 0;



const LOOSE = ["hair", "fur", "slime", "moss"].reduce((a, k) => a | (1 << MATTER[k]), 0), hill = (x, w) => Math.exp(-x * x * w);
export function softens(P, sk, soft = softOf(P, sk)) {
  if (!soft) return null;
  
  const mended = !held(P);
  const [bust, belly, seat, crown] = SOFTS.map((s, i) => BONES.length + i), from = new Int8Array(RIGGED), W = soft.whole, V = W < 0.5 ? W : 1, own = soft.own, cup = soft.support, part = W < 0.5 && !soft.thing, { chest, spine, hips, neck, head } = BI, top = sk.J[head][1] + STD.head * sk.S[head][1];
  for (const b of [chest, spine, hips, neck, head]) from[b] = 1;
  
  
  const base = cup && cup.fold - 0.5 * cup.deep, high = cup && cup.top + 0.2 * cup.deep;
  const { leftUpperLeg: left, rightUpperLeg: right } = BI, legs = rigged.THIGHS != null && soft.limbs > 0;
  if (legs) from[left] = from[right] = 2;
  const hip = sk.J[left][1], span = hip - sk.J[left + 1][1];
  
  const std = (b) => [0, 1, 2].flatMap((k) => [J0[b][k], sk.J[b][k], 1 / sk.S[b][k]]), C = std(chest), S = std(spine), H = std(head).map((v, k) => (k % 3 === 2 ? v * (sk.r?.big ?? 1) : v)),  cut = sk.J[spine][1] + 0.1 * sk.u, feet = sk.J[hips][1] - 0.35 * sk.u, wb = [0, 0, 0, 0, 0, 0, 0, 0, 0], wn = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  let n = 0; const add = (b, w) => { if (w <= 0.002) return; for (let k = 0; k < n; k++) if (wb[k] === b) { wn[k] += w; return; } wb[n] = b; wn[n++] = w; };
  return (p, bones, weights, matter, out, body = false) => {
    let trunk = 0, hd = 0, leg = 0;
    for (let k = 0; k < 4; k++) {
      const w = weights[k], b = bones[k];
      if (w > 0) {
        if (from[b] === 2) leg += w;
        else if (b === head) hd += w;
        else if (from[b] === 1) trunk += w;
      }
    }
    
    
    const t = leg > 0 && span > 0 ? (hip - p[1]) / span : 0;
    const thigh = t > 0 && t < 0.9 ? smooth(0, rigged.THIGH_AT, t) * smooth(0.9, rigged.THIGH_AT, t) : 0;
    if (trunk + hd + leg * thigh < 0.05) return false;
    const lock = matter >= 0 && (LOOSE >> matter) & 1, hangs = lock && (!mended || (!body && matter === MATTER.hair)); let a = 0, e = 0, c = 0, h = 0;
    if (trunk > 0.02) {
      if (soft.thing) { if (W > 0) a = W * smooth(feet, top, p[1]); }
      else {
        const F = p[1] > cut ? C : S, x = F[0] + (p[0] - F[1]) * F[2], y = F[3] + (p[1] - F[4]) * F[5], z = F[6] + (p[2] - F[7]) * F[8], ax = x < 0 ? -x : x;
        if (part) {
          

          if (own.bust > 0 && z > 0.02 && y > base && y < high && ax < cup.out + 1.55 * cup.wo) {
            const rim = smooth(base, cup.up, y) * smooth(high, cup.up, y);
            const out = smooth(-0.015, cup.deep, Math.sqrt(ax * ax + z * z) - soft.ribs);
            const side = smooth(cup.out + 1.55 * cup.wo, cup.out, ax);
            a = rim * (0.4 + 0.6 * out) * side * (0.8 + 0.2 * smooth(0, cup.out, ax)) * smooth(0.02, 0.1, z);
          }
          if (own.belly > 0 && z > -0.03 && y > 0.8 && y < 1.26) e = hill(x, 34) * hill(y - 1.05, y > 1.05 ? 60 : 85) * smooth(-0.03, 0.08, z);
          if (own.seat > 0 && z < -0.01 && y > 0.7 && y < 1.08 && ax < 0.26) c = hill(ax - 0.07, 120) * hill(y - 0.885, 110) * smooth(-0.01, -0.09, z);
        }
        if (W > 0 && y > 0.72) { const up = smooth(1.02, 1.3, y), lo = smooth(1.02, 0.86, y), s = 0.92 * V * smooth(0.72, 0.9, y) * (0.6 + 0.4 * smooth(0.04, 0.12, Math.sqrt(x * x + z * z))); a = Math.max(a, s * up); c = Math.max(c, s * lo); e = Math.max(e, s * (1 - up) * (1 - lo)); }
        const sum = a + e + c; if (sum > 1) { a /= sum; e /= sum; c /= sum; }
      }
    }
    if (soft.crown > 0 && (hangs ? hd + trunk > 0.02 : lock ? hd > 0.02 : hd > 0.02 && (W > 0 || soft.cheeks > 0))) {
      const x = H[0] + (p[0] - H[1]) * H[2], y = H[3] + (p[1] - H[4]) * H[5], z = H[6] + (p[2] - H[7]) * H[8], dy = y - 1.585, dz = z + 0.005, d = Math.sqrt(x * x + dy * dy + dz * dz);
      if (lock) {
        
        
        
        const drop = mended && hangs ? Math.max(0, 1.55 - y) * smooth(0.11, 0.15, d) : 0;
        
        
        const free = Math.max(0, d + drop - 0.115);
        h = free * free / (free * free + 0.115 * 0.115);
      } else if (soft.cheeks > 0 && d < 0.14 && z > 0.03) h = 0.08 * soft.cheeks * hill(Math.abs(x) - 0.052, 900) * hill(y - 1.535, 900) * smooth(0.03, 0.07, z);
      if (W > 0) h = Math.max(h, 0.9 * V * smooth(1.44, 1.6, y));
    }
    if (a + e + c + h + thigh * leg < 0.02) return false;
    
    n = 0; let ta = 0, te = 0, tc = 0, th = 0;
    for (let k = 0; k < 4; k++) { const b = bones[k], w = weights[k]; if (w <= 0) continue; if (from[b] === 2 && thigh > 0) {
        add(b, w * (1 - thigh));
        add(rigged.THIGHS + (b === right ? 1 : 0), w * thigh);
      } else if (from[b] !== 1) add(b, w); else if (b === head) { th += w * h; add(b, w * (1 - h)); } else { const r = hangs && !(mended && (b === spine || b === hips)) ? w * (1 - h) : w; th += w - r; ta += r * a; te += r * e; tc += r * c; add(b, r * (1 - a - e - c)); } }
    add(bust, ta); add(belly, te); add(seat, tc); add(crown, th);
    
    for (; n > 4; n--) { let lo = -1, hi = -1; if (thigh > 0) {
        
        
        for (let j = 0; j < n; j++) if (from[wb[j]] === 2) for (let k = 0; k < n; k++) if (wb[k] === rigged.THIGHS + (wb[j] === right ? 1 : 0)) {
          const smaller = wn[j] < wn[k] ? j : k;
          if (lo < 0 || wn[smaller] < wn[lo]) { lo = smaller; hi = smaller === j ? k : j; }
        }
      }
      if (lo < 0 && mended) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) if (wb[k] >= BONES.length && SOFTS[wb[k] - BONES.length]?.on === wb[j] && (lo < 0 || wn[j] < wn[lo])) { lo = j; hi = k; } if (lo < 0) for (let j = 0; j < n; j++) if (wb[j] >= BONES.length || from[wb[j]] === 1) { if (lo < 0 || wn[j] < wn[lo]) lo = j; if (hi < 0 || wn[j] >= wn[hi]) hi = j; } if (lo === hi) break; wn[hi] += wn[lo]; wb[lo] = wb[n - 1]; wn[lo] = wn[n - 1]; }
    let s = 0; for (let k = 0; k < 4; k++) { let i = -1; for (let j = 0; j < n; j++) if (wn[j] > 0 && (i < 0 || wn[j] > wn[i])) i = j; if (i < 0) { out.b[k] = 0; out.w[k] = 0; } else { out.b[k] = wb[i]; s += out.w[k] = wn[i]; wn[i] = 0; } }
    let left = 255; for (let k = 3; k > 0; k--) { const v = Math.round((out.w[k] / s) * 255); out.w[k] = v / 255; left -= v; } out.w[0] = left / 255;
    return true;
  };
}


export function softRow(f, bi, mi, fi = -1) {
  if (!f) return null;
  const out = { b: [0, 0, 0, 0], w: [0, 0, 0, 0] }, b = [0, 0, 0, 0], w = [0, 0, 0, 0], p = [0, 0, 0];
  return (a, o) => {
    p[0] = -a[o] * TALL; p[1] = (a[o + 1] + 0.5) * TALL; p[2] = -a[o + 2] * TALL;
    const ob = o + bi; b[0] = a[ob]; b[1] = a[ob + 1]; b[2] = a[ob + 2]; b[3] = a[ob + 3];
    w[0] = a[ob + 4]; w[1] = a[ob + 5]; w[2] = a[ob + 6]; w[3] = a[ob + 7];
    if (f(p, b, w, mi < 0 ? -1 : Math.round(a[o + mi] * 255), out, fi >= 0 && (a[o + fi] & 1) !== 0)) {
      a[ob] = out.b[0]; a[ob + 1] = out.b[1]; a[ob + 2] = out.b[2]; a[ob + 3] = out.b[3];
      a[ob + 4] = out.w[0]; a[ob + 5] = out.w[1]; a[ob + 6] = out.w[2]; a[ob + 7] = out.w[3];
    }
  };
}
export function softened(m, f, bi, mi, fi = -1) {
  if (!f) return m;
  const step = softRow(f, bi, mi, fi), put = m.vertex, putR = put.r?.p ? put.r : null, putRp = putR ? putR.p : null;
  const vertex = (...a) => { step(a, 0); put(...a); };
  if (putR) { const r = (vertex.r = new Float64Array(putR.length)); r.p = (w, y) => { step(r, 0); for (let k = 0; k < w; k++) putR[k] = r[k]; return putRp(w, y); }; }
  return { table: (k) => m.table(k), dye: (...a) => m.dye(...a), vertex };
}

;$run.rule=2;$module("avatar/soft.js",$m,{});
