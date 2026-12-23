import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fx.js";$run.rule=3;


import { read, figure, carries, asStored, place, BI, TALL, J0 } from "./person.js";
import { lacksFor } from "./pieces.js";
import { posedAt } from "./plans.js";
import { FX } from "./fxs.js";
import { roomOf } from "./forms.js";
import { SENDS } from "./corner.js";
import { body } from "./art.js";
import * as art from "./art.js";
import { avatarHash } from "./prints.js";
import { noise2 } from "../noise/noise.js";
import { SHEER } from "../frame/over.js";
export const schema = {};
export const local = true;

export const listed = [];
export const pointerEvents = "none";
export const lods = [280, 120, 40];
export const bounds = 4;
export const pipeline = { ...SHEER, cullMode: "none" };
export const attributes = { how: "float32x4", go: "float32x4", tone: "unorm8x4", tone2: "unorm8x4" };


const RULE = {
  gel: [0, 0, 0, 0, 0, 0, 1, 0], steam: [7, 6, 26, 0.75, 0.28, 0.07, 3.2, 0], smoke: [7, 6, 26, 0.8, 0.34, 0.09, 3.6, 0], fire: [9, 8, 34, 0.62, 0.2, 0.03, 0.85, 1], water: [4, 4, 16, 0.14, -0.5, 0.1, 0.8, 1], bubbles: [6, 6, 24, 0.22, 0.35, 0.06, 2.6, 0], slime: [3, 2, 8, 0.12, -0.3, 0.01, 1.6, 1], ice: [4, 3, 12, 0.1, -0.1, 0.06, 2.2, 3],
  wisps: [4, 4, 14, 0.9, 0.22, 0.12, 2.8, 0], embers: [6, 6, 28, 0.05, 0.6, 0.14, 1.9, 0], sparks: [6, 6, 24, 0.06, -0.15, 0.22, 0.5, 3], frost: [6, 6, 20, 0.8, 0.03, 0.14, 3.4, 1], snow: [7, 8, 30, 0.05, -0.8, 0.16, 3.6, 2], leaves: [4, 6, 16, 0.1, -0.4, 0.3, 3.4, 0], petals: [4, 6, 18, 0.08, -0.4, 0.3, 3.4, 0], hearts: [3, 4, 12, 0.16, 0.35, 0.08, 2.2, 0], stars: [5, 6, 20, 0.09, 0.12, 0.1, 1.6, 0], notes: [3, 4, 10, 0.16, 0.35, 0.1, 2.4, 0],
  lightning: [3, 3, 9, 0.9, 0, 0.02, 0.5, 0], aura: [0, 34, 34, 0.5, 0.3, 0.03, 1.1, 3], glow: [0, 1, 1, 2.6, 0, 0, 4, 0], shadow: [0, 22, 22, 0.6, 0.16, 0.1, 2.4, 3], dust: [5, 5, 16, 0.8, 0.1, 0.2, 2.6, 1], rain: [7, 10, 26, 0.07, -1.1, 0.02, 0.9, 2],
};
const rolls = (seed) => { let s = seed >>> 0 || 1; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };

const mean = (lo, hi) => hi.reduce((x, v, k) => x + v - lo[k], 0) / 3;
const sized = (s) => { const { lo, hi } = roomOf(s); return { s, lo, hi, big: mean(lo, hi) }; };
const spot = (s, how, rnd) => { const { lo, hi } = roomOf(s); let d; do d = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1]; while (d[0] * d[0] + d[1] * d[1] + d[2] * d[2] > 1); if (how === 3) { const l = Math.hypot(...d) || 1; d = d.map((v) => v / l); } const y = how === 1 ? -0.9 + 0.5 * rnd() : how === 2 ? 0.6 + 0.4 * rnd() : d[1], k = s.shape === "box" || (how !== 1 && how !== 2) ? 1 : Math.sqrt(Math.max(0.2, 1 - y * y)); return [0, 1, 2].map((i) => (lo[i] + hi[i]) / 2 + ((hi[i] - lo[i]) / 2) * (i === 1 ? y : d[i] * k)); };

const LINES = [["hips", "chest", 0.13], ["chest", "neck", 0.13], ["head", "head", 0.11], ["leftUpperArm", "leftLowerArm", 0.06], ["leftLowerArm", "leftHand", 0.05], ["rightUpperArm", "rightLowerArm", 0.06], ["rightLowerArm", "rightHand", 0.05], ["leftUpperLeg", "leftLowerLeg", 0.09], ["leftLowerLeg", "leftFoot", 0.06], ["rightUpperLeg", "rightLowerLeg", 0.09], ["rightLowerLeg", "rightFoot", 0.06]];

const BESIDE = LINES.filter(([b]) => b !== "head" && b !== "chest");

const BEHIND = 0.3 * TALL;
export function mesh(m, lod, thing) {
  const text = thing.avatar?.drawn; if (!text) return; const read9 = read(text), P = asStored(read9, lacksFor(m, read9)); if (lod > 3) return;
  const who = figure(P, body()), sk = who.sk, SHARE = [1, 0.45, 0.18][lod - 1];
  const lay = (p, b, kind, seed, size, rise, side, life, much, tone, tone2) => { if (sk.stance) p = posedAt(sk.stance, sk, b, p); const x = -p[0] / TALL, y = p[1] / TALL - 0.5, z = -p[2] / TALL; for (const c of [0, 1, 2, 0, 2, 3]) m.vertex(x, y, z, seed, kind, size / TALL, life, rise / TALL, side / TALL, much, c, tone[0] / 255, tone[1] / 255, tone[2] / 255, b / 255, tone2[0] / 255, tone2[1] / 255, tone2[2] / 255, 1); };
  const TONES = { fire: [[255, 120, 20], [255, 232, 120]], steam: [[244, 248, 252], [255, 255, 255]], smoke: [[70, 70, 78], [130, 130, 140]], water: [[120, 200, 255], [236, 250, 255]], aura: [[255, 210, 60], [255, 255, 220]], shadow: [[20, 10, 34], [70, 30, 110]], frost: [[216, 240, 255], [255, 255, 255]], snow: [[255, 255, 255], [220, 236, 255]], embers: [[255, 120, 30], [255, 220, 120]], lightning: [[150, 210, 255], [255, 255, 255]], hearts: [[255, 60, 110], [255, 150, 180]], notes: [[60, 50, 110], [110, 90, 190]], petals: [[255, 170, 200], [255, 220, 232]], leaves: [[112, 158, 52], [178, 190, 84]], stars: [[255, 214, 90], [255, 246, 200]], sparks: [[255, 190, 60], [255, 246, 190]], wisps: [[150, 220, 255], [236, 250, 255]], bubbles: [[200, 236, 255], [255, 255, 255]], glow: [[255, 236, 160], [255, 255, 255]], rain: [[170, 200, 240], [220, 236, 255]], dust: [[196, 172, 138], [226, 208, 178]] };
  const twoOf = (a) => { const plain = a.tone[0] === 216 && a.tone[1] === 216 && a.tone[2] === 216, d = TONES[a.fx], one = plain && d ? d[0] : a.tone; return [one, a.tone2 ?? (plain && d ? d[1] : one.map((v) => Math.min(255, v + (255 - v) * 0.6)))]; };
  for (const a0 of P.also) {
    const a = a0.over ? { ...a0, fx: a0.over } : a0; if (!a.fx) continue; const R = RULE[a.fx], kind = FX[a.fx], [tone, tone2] = twoOf(a), rnd = rolls(avatarHash([kind * 3.1 + a.name.length, a.tone[0] * 0.7 + a.tone[2]]) * 4e9);
    if (a.whole) {
      const n = Math.max(1, Math.round((R[2] + 10 * a.much) * SHARE)); if (a.fx === "glow") { lay(place(sk, BI.spine, [0, 1.0, 0]), BI.spine, kind, rnd(), 2.0 * sk.u, 0, BEHIND, R[6], a.much, tone, tone2); continue; }
      for (let i = 0; i < n; i++) { if (a.fx === "snow" || a.fx === "rain") { lay(place(sk, BI.head, [(rnd() - 0.5) * 0.9, 1.9, (rnd() - 0.5) * 0.9]), BI.hips, kind, rnd(), 0.035, -1.7 * sk.u, 0.1, R[6], a.much, tone, tone2); continue; } if (a.fx === "frost") { const q = rnd() * 6.283; lay(place(sk, BI.hips, [Math.cos(q) * 0.3, 0.06, Math.sin(q) * 0.3]), BI.root ?? BI.hips, kind, rnd(), 0.34, 0.05, 0.16, R[6], a.much, tone, tone2); continue; }
        const own = a.fx === "wisps" ? BESIDE : LINES, [b0, b1, out] = own[i % own.length], f = rnd(), A = J0[BI[b0]], E = b1 === b0 ? [A[0], A[1] + 0.2, A[2]] : J0[BI[b1]], q = rnd() * 6.283, o = out * (0.6 + 0.5 * rnd()), p = [A[0] + (E[0] - A[0]) * f + Math.cos(q) * o, A[1] + (E[1] - A[1]) * f, A[2] + (E[2] - A[2]) * f + Math.sin(q) * o - 0.02], b = BI[b0]; lay(place(sk, b, p), b, kind, rnd(), (a.fx === "aura" ? 0.2 : a.fx === "wisps" ? 0.13 : 0.26) * (0.7 + 0.6 * rnd()), R[4] * (a.fx === "wisps" ? 0.5 : 0.7 + 0.6 * a.much), a.fx === "wisps" ? 0.03 : R[5], R[6], a.much, tone, tone2); }
      continue;
    }
    for (const t of carries({ ...P, also: [a] }, sk, true)) {
      const toneOf = (s) => (s.tone && !(s.tone[0] === 216 && s.tone[1] === 216) && s.tone !== a.tone ? s.tone : tone);
      
      if (a.over === "glow") { const own = t.shapes.filter((s) => !s.carve && s.matter === "glow"), of = (own.length ? own : t.shapes.filter((s) => !s.carve)).map(sized), B = of.reduce((x, y) => (y.big > x.big ? y : x)), lo = [0, 1, 2].map((k) => Math.min(...of.map((x) => x.lo[k]))), hi = lo.map((_, k) => Math.max(...of.map((x) => x.hi[k]))); lay(place(sk, t.b, lo.map((v, k) => (v + hi[k]) / 2)), t.b, kind, rnd(), R[3] * mean(lo, hi), 0, 0, R[6], a.much, toneOf(B.s), a.tone2 ?? tone2); continue; }
      const boxes = t.shapes.map(sized), all = boxes.reduce((x, y) => x + y.big, 0), n0 = Math.min(R[2], Math.max(R[1], (R[0] * all) / 0.1)), n = a.fx === "glow" ? 1 : Math.round(n0 * (0.5 + 0.8 * a.much) * SHARE);
      for (let i = 0; i < n; i++) { let pick = rnd() * all, B = boxes[0]; for (const x of boxes) { B = x; if ((pick -= x.big) < 0) break; } const { s, lo, hi, big } = B, wide = Math.max(hi[0] - lo[0], hi[2] - lo[2]), tall = hi[1] - lo[1], p = spot(s, R[7], rnd), b = t.b, sz = a.fx === "fire" ? Math.max(0.05, Math.min(0.3, wide * (0.55 + 0.35 * rnd()))) : R[3] >= 0.4 ? Math.max(0.05, Math.min(0.4, big * R[3] * (0.7 + 0.6 * rnd()))) : Math.max(0.012, Math.min(0.09, 0.55 * R[3], Math.max(0.1, big) * R[3]) * (0.6 + 0.8 * rnd()));
        const tn = toneOf(s), rise = a.fx === "fire" ? Math.max(0.06, tall * 0.95) : a.fx === "steam" || a.fx === "smoke" || a.fx === "wisps" ? R[4] * (0.6 + Math.min(1.2, big * 4)) : R[4];
        lay(place(sk, b, p), b, kind, rnd(), sz, rise, a.fx === "glow" ? BEHIND : R[5] * (0.6 + Math.min(1.5, big * 5)), R[6] * (0.8 + 0.4 * rnd()), a.much, tn, a.tone2 ?? tone2); }
    }
  }
}

const CUTS = art.CUBE || art.PIXEL ? 1 : art.cut ? 2 : 0;
export const shader = `
struct VertexOutput { at: vec3f, uv: vec2f, tone: vec3f, tone2: vec3f, how: vec4f }
${avatarHash.wgsl}${noise2.wgsl}
fn castShadow(c: VertexOutput) -> bool { return false; }
fn hides(c: VertexOutput) -> bool { return false; }
${SENDS}fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput; let H = size_y(k); let kind = u32(v.how.y + 0.5); let life = max(v.how.w, 0.05); let now = camera.time / life + v.how.x * 7.0; let turn = floor(now); let ph = fract(now);
  let r1 = avatarHash(vec2f(turn * 0.731 + v.how.x * 13.0, 1.7)); let r2 = avatarHash(vec2f(turn * 0.317 + v.how.x * 29.0, 4.1)); let way = r1 * 6.2832;
  let base = toWorld(skinned(v.at, vec4u(u32(v.tone.a * 255.5)), vec4f(1.0, 0.0, 0.0, 0.0), k), k); var size = v.how.z * H * (0.75 + 0.5 * r2); var up = v.go.x * H; let side = v.go.y * H; var tall = 1.0; var show = smoothstep(0.0, 0.18, ph) * (1.0 - smoothstep(0.55, 1.0, ph)); var turned = 0.0;
  var off = vec3f(cos(way), 0.0, sin(way)) * (side * ph) + vec3f(sin(now * 5.0 + v.how.x * 40.0), 0.0, cos(now * 4.3 + v.how.x * 23.0)) * (0.18 * side);
  var go = ph;
  switch kind {
    case 1u, 2u, 22u: { size *= 0.55 + 1.0 * ph; turned = (r2 - 0.5) * 2.0 * ph + r1 * 6.0; }
    case 3u: { size *= 1.0 - 0.72 * ph * ph; tall = 1.5; off *= 1.0 - ph; }
    case 4u, 6u: { go = ph * ph; tall = 1.0 + 1.6 * ph; }
    case 5u: { size *= 0.4 + 0.6 * smoothstep(0.0, 0.3, ph); show = smoothstep(0.0, 0.1, ph) * (1.0 - smoothstep(0.93, 1.0, ph)); off += vec3f(sin(now * 7.0), 0.0, cos(now * 6.0)) * 0.02 * H; }
    case 8u: { tall = 1.7; turned = 0.5 * sin(now * 2.0 + r1 * 6.0); size *= 0.6 + 0.5 * ph; }
    case 9u, 10u: { off += vec3f(sin(now * 9.0 + r1 * 30.0), 0.0, cos(now * 8.0 + r2 * 30.0)) * 0.03 * H; tall = select(1.0, 2.4, kind == 10u); turned = select(0.0, way, kind == 10u); size *= 1.0 - 0.6 * ph; if (kind == 10u) { off *= 1.0 + ph; go = ph * ph * 2.0 - ph; } }
    case 11u: { size *= 0.7 + 0.5 * ph; turned = r1 * 6.0; show *= 0.8; }
    case 13u, 14u: { turned = now * 5.0 + r1 * 6.0; off += vec3f(sin(now * 4.0 + r1 * 9.0), 0.0, cos(now * 3.0)) * 0.08 * H; }
    case 15u, 17u: { off += vec3f(sin(now * 4.0), 0.0, 0.0) * 0.02 * H; size *= 0.5 + 0.5 * smoothstep(0.0, 0.25, ph); }
    case 16u: { size *= sin(ph * 3.1416); turned = now; }
    case 18u: { size *= 0.9 + 0.4 * r2; tall = 1.5; turned = way; show = step(avatarHash(vec2f(floor(camera.time * 14.0) * 0.37, v.how.x * 51.0)), 0.42); go = 0.0; off = vec3f(cos(way), r2 - 0.5, sin(way)) * 0.04 * H; }
    case 19u: { tall = 2.1; size *= 1.0 - 0.6 * ph; off *= 1.0 - ph; }
    case 20u: { size *= 1.0 + 0.04 * sin(camera.time * 2.0); show = 1.0; go = 0.0; off = vec3f(0.0); }
    case 21u: { size *= 0.5 + 0.9 * ph; turned = r1 * 6.0; tall = 1.2; }
    case 23u: { tall = 4.0; show = 1.0; off = vec3f(0.0); }
    default: {}
  }
  let corner = array<vec2f, 4>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0))[u32(v.go.w + 0.5)]; let q = corner * vec2f(1.0, tall) * (0.5 * size); let cs = cos(turned); let sn = sin(turned);
  let mid = base + off + vec3f(0.0, up * go, 0.0);
  c.at = mid + camera.right * (q.x * cs - q.y * sn) + camera.up * (q.x * sn + q.y * cs); if (kind == 20u) { c.at += normalize(mid - camera.at) * side; }
  if (show <= 0.004) { c.at = mid; } _ = unseen_;
  c.at = avatarAt(c.at, k, avatarRest(v.at), 1.0);
  c.uv = corner; c.tone = avatarLinear(v.tone.rgb); c.tone2 = avatarLinear(v.tone2.rgb); c.how = vec4f(f32(kind), ph, v.how.x + turn * 0.137, show * (0.45 + 0.75 * v.go.z));
  return c;
}
fn fxGlyph(kind: u32, p: vec2f) -> f32 {
  let a = abs(p.x);
  if (kind == 15u) { let h = vec2f(a, p.y + 0.15) / 0.8; let y = h.y - 0.75 * sqrt(h.x) + 0.1; return (h.x * h.x + y * y - 0.75) * 0.4; }
  if (kind == 16u) { return min(a * 6.0 + abs(p.y), a + abs(p.y) * 6.0) - 0.95; }
  if (kind == 17u) { let head = length((p - vec2f(-0.25, -0.6)) * vec2f(1.0, 1.3)) - 0.34; let stem = max(abs(p.x - 0.05) - 0.07, abs(p.y - 0.1) - 0.75); let tip = max(abs(p.x - 0.3) - 0.3, abs(p.y - 0.75 + 0.35 * (p.x - 0.05)) - 0.12); return min(head, min(stem, tip)); }
  if (kind == 12u) { return length(p) - 0.55 - 0.3 * abs(cos(atan2(p.y, p.x) * 3.0)); }
  if (kind == 13u || kind == 14u) { let w = select(0.5, 0.62, kind == 14u) * (1.0 - p.y * p.y); return max(a - w, abs(p.y) - 1.0); }
  return length(p) - 0.8;
}
fn fragment(c: VertexOutput) -> vec4f {
  let kind = u32(c.how.x + 0.5); let ph = c.how.y; let seed = c.how.z; var p = c.uv; ${CUTS === 1 ? "p = (floor(p * 3.5 + 0.5)) / 3.5;" : ""} let much = c.how.w; let r = length(p);
  // (most of a sheet is empty, and what burns is its own light: only what shows is lit, and only what is no flat drawing has noise)
  var n1 = 0.0; var n2 = 0.0; if (kind < 4u || kind == 11u || (kind > 17u && kind < 23u && kind != 20u)) { let q = select(vec4f(p.x * 1.3 + seed * 17.0, p.y * 1.3 - ph * 2.2 + seed * 5.0, p.x * 3.1 - seed * 7.0, p.y * 2.6 - ph * 4.0 + seed * 11.0), vec4f(p.y * 2.3 + seed * 31.0, seed * 9.0, p.y * 6.0, seed * 4.0), kind == 18u); n1 = noise2(q.x, q.y); if (kind != 11u) { n2 = noise2(q.z, q.w); } }
  var lamped = -1.0;
  var color = c.tone; var alpha = 0.0; var adds = 0.0;
  switch kind {
    case 1u, 2u, 22u: { let d = r + 0.42 * n1 + 0.16 * n2; alpha = (1.0 - smoothstep(0.3, 0.95, d)) * 0.55; color = mix(c.tone, c.tone2, smoothstep(-0.8, 0.9, p.y + 0.5 * n1)) * 0.95; lamped = 0.0; }
    case 3u, 19u: { let y = p.y * 0.5 + 0.5; let w = 0.78 * sqrt(max(y, 0.0)) * pow(max(1.0 - y, 0.0), 0.75) * 2.0; let d = abs(p.x + 0.28 * n1 * y) - w * 0.62 - 0.12 * n2 * y; let body = 1.0 - smoothstep(-0.22, 0.04, d); let core = (1.0 - smoothstep(-0.5, -0.16, d)) * (1.0 - smoothstep(0.2, 0.65, y)); color = mix(c.tone, c.tone2, core) * select(1.35, 1.25, kind == 19u); alpha = body * select(0.85, 0.5, kind == 19u); adds = 0.35; }
    case 4u, 6u: { let d = r - 0.6 + 0.3 * p.y; alpha = (1.0 - smoothstep(0.0, 0.14, d)) * select(0.75, 0.9, kind == 6u); let shine = 1.0 - smoothstep(0.1, 0.26, length(p - vec2f(-0.2, -0.05))); color = mix(c.tone, c.tone2, 0.35 + 0.65 * shine); lamped = 0.25; }
    case 5u: { let rim = smoothstep(0.5, 0.86, r) * (1.0 - smoothstep(0.88, 0.96, r)); let shine = 1.0 - smoothstep(0.08, 0.2, length(p - vec2f(-0.34, 0.36))); alpha = max(rim * 0.75, max(shine, 0.14 * (1.0 - smoothstep(0.9, 0.95, r)))); color = mix(c.tone, c.tone2, rim * (0.5 + 0.5 * sin(atan2(p.y, p.x) * 2.0 + seed * 9.0)) + shine); lamped = 0.35; }
    case 7u: { alpha = (1.0 - smoothstep(0.0, 0.5, min(abs(p.x) * 5.0 + abs(p.y), abs(p.x) + abs(p.y) * 5.0) - 0.45)) * 0.9; color = c.tone2 * 1.3; adds = 0.6; }
    case 8u: { let x = p.x + 0.35 * sin(p.y * 3.0 + seed * 20.0 + ph * 5.0); let d = abs(x) - 0.3 * (1.0 - p.y * p.y); alpha = (1.0 - smoothstep(-0.3, 0.12, d)) * (1.0 - smoothstep(0.6, 1.0, abs(p.y))) * 0.55; color = mix(c.tone, c.tone2, 1.0 - smoothstep(-0.28, -0.1, d)) * 1.25; adds = 0.55; }
    case 9u, 10u: { alpha = 1.0 - smoothstep(0.25, 0.9, r); color = mix(c.tone, c.tone2, 1.0 - smoothstep(0.0, 0.5, r)) * 2.4; adds = 0.85; }
    case 11u: { let d = r + 0.4 * n1; alpha = (1.0 - smoothstep(0.2, 0.95, d)) * 0.35; color = mix(c.tone, c.tone2, 0.5); lamped = 0.3; }
    case 18u: { let x = p.x - 0.5 * (n1 + 0.4 * n2) * (1.0 - p.y * p.y * 0.6); let d = abs(x); alpha = (1.0 - smoothstep(0.02, 0.34, d)) * (1.0 - smoothstep(0.75, 1.0, abs(p.y))); color = mix(c.tone, vec3f(1.0), 1.0 - smoothstep(0.0, 0.09, d)) * 2.2; adds = 0.8; }
    case 20u: { let d = length(p * vec2f(1.15, 0.95)); alpha = pow(max(1.0 - d, 0.0), 2.0) * 0.42; color = c.tone * 1.4; adds = 0.7; }
    case 21u: { let d = r + 0.5 * n1 + 0.2 * n2; alpha = (1.0 - smoothstep(0.15, 0.95, d)) * 0.7; color = mix(c.tone, c.tone2, smoothstep(0.1, 0.9, d)) * 0.8; }
    case 23u: { alpha = (1.0 - smoothstep(0.1, 0.7, abs(p.x))) * (1.0 - smoothstep(0.6, 1.0, abs(p.y))) * 0.5; color = c.tone2; lamped = 0.3; }
    default: { let d = fxGlyph(kind, p); let w = max(fwidth(d), 0.02); alpha = 1.0 - smoothstep(-w, w, d); let lights = kind == 16u; color = select(mix(c.tone, c.tone2, smoothstep(-0.6, 0.7, p.y)), mix(c.tone, c.tone2, 0.6) * 1.8, lights); lamped = select(0.35, -1.0, lights); adds = select(0.0, 0.6, lights); }
  }
  alpha = clamp(alpha * much, 0.0, 1.0); ${CUTS === 1 ? "if (kind != 20u) { alpha = select(0.0, 0.92, alpha > 0.2); }" : CUTS === 2 ? "if (kind != 20u) { let edge = smoothstep(0.16, 0.24, alpha); color = mix(vec3f(0.94), color, smoothstep(0.26, 0.32, alpha)); alpha = edge * 0.97; adds = 0.0; }" : ""}
  if (alpha < 0.004) { return vec4f(0.0); }
  let air = fogged(vec3f(0.0), c.at);
  if (lamped >= 0.0) { color *= max(lit_(vec3f(1.0), c.at, normalize(vec3f(0.0, 1.0, 0.0) + 0.4 * (camera.at - c.at) / max(length(camera.at - c.at), 1.0e-3))) - air, vec3f(lamped)); }
  return vec4f((color + air) * alpha, alpha * (1.0 - adds));
}
`;

;$run.rule=2;$module("avatar/fx.js",$m,{});
