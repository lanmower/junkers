import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./eyes.js";$run.rule=3;headRim.wgsl=`fn headRim(x: f32, to: f32) -> f32 {
  let a: f32 = min(max(x, 0.0), to);
  let b: f32 = min((x + 4.0), 0.0);
  return (((-0.038) * (a * a)) - (0.025 * (b * b)));
}`;
"no things";
import { hersIn } from "./hers.js";
import { FI as F, FACE_BIT, smooth } from "./person.js";
import { PUPIL } from "./pupils.js";
import { rimsOf } from "./rims.js";
export const IRIS = [1.06, 0.947];



export function tucked(p, balls, H, mm, cut) {
  const { at } = rimsOf(H), b0 = balls[0], b1 = balls[1], b0Pos = b0[0] > 0, invMm = 1 / mm;
  for (let v = 0, o = 0, nv = H.nv; v < nv; v++, o += 3) {
    const x = at[v * 2], y = at[v * 2 + 1]; if (x === 0 && y === 0) continue;
    const b = b0Pos === (p[o] > 0) ? b0 : b1, dx = p[o] - b[0], dy = p[o + 1] - b[1], dz = p[o + 2] - b[2], r = Math.sqrt(dx * dx + dy * dy + dz * dz), off = (r - b[3]) * invMm, may = 2.2 + 0.95 * (y + 8.2);
    if (off >= 1 && (cut || x < 5 || y < -8.2 || y > 5 || off <= may)) continue;   
    const w = smooth(5, 10, x) * (1 - smooth(24, 34, x)) * (1 - smooth(0, 5, y)), g = off < 1 ? 1 + ((1 - off) * mm) / r : 1 - (w * (off - may) * mm) / r;
    p[o] = b[0] + dx * g; p[o + 1] = b[1] + dy * g; p[o + 2] = b[2] + dz * g;
  }
}


const UNDER = 0.005;
export function shuts(p, balls, H) {
  const { E } = rimsOf(H), nv = H.nv, turns = new Float32Array(nv * 3).fill(1, nv * 2), hTurn = H.turn;
  for (let e = 0; e < 2; e++) {
    const b = balls[e], by = b[1], bz = b[2], br = b[3], invBr = 1 / br;
    const L = E[e].low.map((v) => { const y = p[v * 3 + 1] - by, z = p[v * 3 + 2] - bz; return [p[v * 3], Math.atan2(y, z), Math.sqrt(y * y + z * z)]; }).sort((a, c) => a[0] - c[0]);
    const R = E[e].up, nL = L.length, nR = R.length; if (nL < 2 || !nR) continue;
    const low = (x, k) => { let i = 1; while (i < nL - 1 && L[i][0] < x) i++; const a = L[i - 1], c = L[i]; return a[k] + (c[k] - a[k]) * Math.min(1, Math.max(0, (x - a[0]) / (c[0] - a[0] || 1))); };
    const lx0 = L[0][0], lx1 = L[nL - 1][0], rx = new Float64Array(nR), ry = new Float64Array(nR), rn0 = new Float64Array(nR), rn1 = new Float64Array(nR), rt = new Float64Array(nR);
    for (let i = 0; i < nR; i++) {
      const r = R[i], ro = r * 3, x = p[ro], y = p[ro + 1] - by, z = p[ro + 2] - bz, a = Math.atan2(y, z), rad = Math.sqrt(y * y + z * z), to = low(x, 1) - UNDER - a;
      rx[i] = x; ry[i] = p[ro + 1]; rt[i] = hTurn[r];
      if (x < lx0 || x > lx1) { rn0[i] = Math.min(0, to); rn1[i] = 0; } else { rn0[i] = to; rn1[i] = Math.max(0, low(x, 2) - rad - UNDER * br); }
    }
    const lids = E[e].lid;
    for (let li = 0; li < lids.length; li++) {
      const v = lids[li], vo = v * 3, vx = p[vo], vy = p[vo + 1];
      let a = 0, o = 0, c = 0, s = 0;
      for (let i = 0; i < nR; i++) { const dx = (vx - rx[i]) * invBr, dy = (vy - ry[i]) * invBr, q = 2.6 * dy * dy, d = dx * dx + q * q + 1e-4, w = 1 / (d * d); a += w * rn0[i]; o += w * rn1[i]; c += w * rt[i]; s += w; }
      if (c < 0) {
        const u = 1 - Math.min(1, (hTurn[v] * s) / c), u2 = u * u, t = 1 - u2 * u2 * u;
        const to = low(vx, 1) - UNDER - Math.atan2(vy - by, p[vo + 2] - bz);
        turns[v] = Math.max((a / s) * t, to < 0 ? to : 0); turns[nv + v] = (o / s) * t;
      }
    }
    const edges = E[e].edge;
    for (let ei = 0; ei < edges.length; ei++) {
      const v = edges[ei], vx = p[v * 3]; let a = 0, s = 0;
      for (let i = 0; i < nR; i++) { const dx = vx - rx[i], d = dx * dx + 1e-7, w = 1 / (d * d); a += w * rn0[i]; s += w; }
      if (turns[v] < 0) turns[2 * nv + v] = Math.min(4, Math.max(1, a / s / turns[v]));
    }
  }
  return turns;
}


export function lashes(put, p, balls, H, angles, wing, mm, lod, full = 0) {
  if (full) return; const { E, at } = rimsOf(H);
  for (let e = 0; e < 2; e++) {
    const b = balls[e], s = b[0] > balls[1 - e][0] ? 1 : -1, all = E[e].up.filter((v) => at[v * 2] > 1 && at[v * 2 + 1] > -4.9).sort((a, c) => at[a * 2] - at[c * 2]), end = all.length - 1,  rim = all.filter((v, i) => i === end || (at[v * 2] < at[all[end] * 2] - 2.5 && (lod < 2 || i % 2 === 0))); if (rim.length < 2) continue;
    const rows = rim.map((v) => { const t = smooth(1, at[rim[rim.length - 1] * 2], at[v * 2]), root = [0, 1, 2].map((k) => p[v * 3 + k]), d = [s * (0.15 + 0.75 * t), 0.5 - 0.06 * t, 0.85 - 0.47 * t], l = ((0.6 + (5.6 + 9 * wing) * t * t) * mm) / Math.hypot(...d);
      return [root, root.map((x, k) => x + d[k] * l)].map((q) => { const y = q[1] - b[1], z = q[2] - b[2], g = 1 + angles[H.nv + v] / Math.hypot(root[1] - b[1], root[2] - b[2]), c = g * Math.cos(angles[v]), n = g * Math.sin(angles[v]); return [...q, 0.3 * s, 0.7, 0.65, 0, y * c + z * n - y, z * c - y * n - z, v]; }); });
    for (let i = 0; i < rows.length - 1; i++) { const [a, c] = rows[i], [f, g] = rows[i + 1]; for (const q of [a, f, g, a, g, c, a, g, f, a, c, g]) put(...q); }
  }
}

export function headRim(x, to) { const a = Math.min(Math.max(x, 0), to), b = Math.min(x + 4, 0); return -0.038 * (a * a) - 0.025 * (b * b); }
export const eyes = `${PUPIL}
// THE LASHES, 0 to 1 dark, on the skin of the lids, so they go with them. Everyone has a thin line along the upper one; a liner makes it thick toward the outer end, where a wing's own lashes go on from it (lashes). That of a plainly grown woman, whose head is whole (hers.js HEADS), is a soft dark band that grows from the nose outward, covers the lid's own edge, and runs out past the corner to a point, as far as her liner and her wing say; out of hers stand single lashes, as many as she was drawn with and her text leaves her (none of many), each a fine stroke that comes from one point under the eye, so they fan, and curls up; and short ones under the outer half of her lower lid.
// It is no thinner than a pixel and a half (aa, ay: half a pixel's width and height on the face, millimeters): far off what is finer than a pixel is its own average, a soft dark over the lid. Of a shut eye (lid: how far) the band is one even line, and the lashes lie down over the cheek.
// headFan: one row of them at a place, from: where they fan from, out: how far outside their roots it is, long: how long they are there, thin: half as wide as one, much: how many a radian; px: half a pixel
fn headFan(from_: vec2f, out: f32, long: f32, thin: f32, much: f32, curl: f32, px: f32) -> f32 {
  let r = max(length(from_), 1.0); let id = atan2(from_.x, abs(from_.y)) * (1.0 + curl * max(out, 0.0) * max(out, 0.0)) * much; let i = floor(id); let a = avatarHash(vec2f(i, 3.0)); let b = avatarHash(vec2f(i, 8.0));
  let tall = long * (0.62 + 0.38 * a); let w = thin * saturate(1.0 - out / max(tall, 0.05)); let gap = r / much; let d = abs(fract(id) - 0.5 + (0.3 + 0.1 * max(out, 0.0)) * (b - 0.5)) * gap; let p = max(px, 0.05);
  return mix(min(1.0, w / p) * (1.0 - smoothstep(max(w - p, 0.0), w + p, d)), min(1.0, 2.0 * w / gap), smoothstep(0.3, 0.55, px / gap)) * smoothstep(-0.9, -0.4, out) * smoothstep(0.2, 0.8, long);
}
${headRim.wgsl}
fn headLine(k: Thing, fx: f32, fy: f32, aa: f32, ay: f32, lid: f32, grown: bool) -> f32 {
  let whole = avatar_face(k, ${F.own}) > 0.5; let wing = avatar_face(k, ${F.wing}); let rim = headRim(fx, select(99.0, 11.0, whole));
  let liner = avatar_face(k, ${F.liner}); var low = max(rim - 3.2, -6.2); /* (no lower than the eye's corner: the rim falls there, and 3.2 under it is the lower lid, which had a black speck on it) */
  if (!whole) { let thick = max((0.9 + 2.3 * liner / (1.0 + 1.8 * lid)) * mix(0.4, 1.0, smoothstep(-11.0, 9.0, fx)), 1.5 * ay) + 0.8 * lid; let soft = max(ay, 0.12); let top = rim + mix(thick, max(0.5, 1.5 * ay), lid * smoothstep(8.5, 12.0, fx));
    return avatarBand(fy, low - soft, low + soft, top - soft, top + soft) * avatarBand(fx, -10.5, -6.5, 12.6, 13.4); }
  let much = saturate((liner - 0.05) / 0.9); let full = mix(0.3, 1.0, much); let tip = 11.5 + 3.2 * much + 4.5 * wing; let lash = avatar_face(k, ${F.lash}); let px = max(ay, 0.7 * aa); let far = smoothstep(0.35, 1.3, ay);
  // (the band: how many millimeters it is thick over the lid's edge, or over the line that goes on from it past the corner: a fine line from the point by the nose, thicker over the iris and outward; from there its upper side goes straight to the tip while the lid's edge falls away under it, so it is thickest at the corner, and its lower side goes from the corner to the tip. Of a lid that comes down the corner's part is skin that stays)
  let goes = (tip - 10.5) / 0.72; let side_ = 2.65 * full; let corner = mix(2.4 + side_, 0.7 * goes, 4.8 / (4.8 + goes)); let out_ = saturate((fx - 6.5) / 4.0);
  var thick = select(full * mix(0.2 + 0.25 * smoothstep(-13.0, -8.0, fx) + 1.1 * smoothstep(-9.0, 1.0, fx) + 1.1 * smoothstep(0.0, 8.0, fx), 0.4 + 0.5 * smoothstep(-9.0, 0.0, fx) - 0.4 * smoothstep(5.0, 10.0, fx), smoothstep(0.45, 0.8, lid)) + max(corner - side_, 0.0) * out_ * (1.0 - smoothstep(0.4, 0.7, lid)), corner * (1.0 - saturate((fx - 10.5) / (tip - 10.5))), fx > 10.5); thick = max(thick, far * min(1.5 * ay, 3.6) * (1.0 - 0.7 * smoothstep(8.0, 14.0, fx))); let top = rim + 0.9 * thick; let soft = max(ay, 0.12 + 0.2 * much * smoothstep(-6.0, 8.0, fx)) * (1.0 - 0.6 * smoothstep(9.0, tip, fx));
  low = mix(max(low, rim - mix(1.0, 1.9, smoothstep(-7.5, -6.0, fx))), low, smoothstep(-5.5, -4.0, fx)); low = mix(low, -4.7 + (1.3 - much) * exp(-0.8 * (fx - 10.8) * (fx - 10.8)), smoothstep(9.9, 10.7, fx)); /* (by the nose the sliver past the ball's end is white, facepaint.js headBrows; round the outer corner the edge of her lid goes down to the lower one: black there hung under the wing as a drop) */
  let band = avatarBand(fy, low - max(ay, 0.12), low + max(ay, 0.12), top - soft, top + soft) * avatarBand(fx, -12.6, -11.6, tip - 0.6, tip) * (1.0 - smoothstep(0.4, 0.8, lid) * smoothstep(9.4, 10.2, fx));
  // (the single ones)
  let long = 1.2 * sqrt(lash) * (1.1 + 2.9 * smoothstep(-3.0, 7.0, fx) - 1.6 * smoothstep(9.0, 12.0, fx)) * avatarBand(fx, -10.0, -4.0, 9.5, 12.5) * smoothstep(-1.0, 4.0, tip - fx);
  let up = headFan(vec2f(fx + 4.5, fy + 15.0), fy - top, long, 0.16 + 0.12 * lash, 32.0, 0.0015, px) * (1.0 - smoothstep(0.45, 0.8, lid));
  let down = -9.8 - fy; let side = avatarBand(fx, -4.0, 6.0, 9.0, 12.0);
  let under = max(headFan(vec2f(fx - 1.0, fy - 5.5), down, mix(2.6 * sqrt(lash), 4.0 * smoothstep(0.0, 0.2, lash), lid) * side, 0.2 + 0.06 * lid, 23.0, -0.02, px), 0.7 * much * lash * side * avatarBand(down, -0.5, 0.0, 0.1, 0.8 + ay));
  // (of a shut eye the lower lid's edge is dark as far as the upper one's lies on it: by that one alone the line was broken wherever her lower lid stands before it)
  let meets = smoothstep(0.7, 0.95, lid) * avatarBand(fx, -8.5, -7.0, 8.0, 10.0) * avatarBand(down, -0.9, -0.5, 0.15, 0.4 + ay);
  return max(max(band, 0.9 * meets), max(0.94 * up, 0.92 * under));
}
// AN EYE IS DRAWN: a calm white, in the shade of the lid over it and darker toward its corners, with a little red in the corner by the nose; an iris in the color their text says, with a dark ring and its lower half lit; a large pupil; and one soft glint, that lags behind where it looks. Of a shut one what still shows by the nose is the flesh of its corner.
// spot: the place on the ball from its middle, radii; looks: x y where it looks, z that it is seen near, w how far its lid is shut; R0: an iris; first: their right eye. -> what it is, and w: how much of it is its own light
fn headEye(k: Thing, spot: vec2f, looks: vec4f, reach: f32, first: bool) -> vec4f {
  let hers = ${hersIn(F.hers)}; let grown = avatar_face(k, ${F.inside}) >= -1.5; let R0 = max(reach * mix(${IRIS[0]}, ${IRIS[1]}, hers), 1.0e-3); let q = (spot - looks.xy * reach) / R0; let rr = length(q);
  // (far off, where a pixel is wider than what an eye is drawn of, each of it is as soft as the pixel and what is finer than one is its own average. few: an eye of a handful of pixels. THERE AN IRIS IS AS WIDE AS NEAR BY, with white beside it, its edge half a pixel soft and no more, its dark ring as wide as a pixel, and its glint is none: an edge any softer, and the glint spread over its two or three pixels, made each half white, and a dark brown eye read light gray at 1280 by 720)
  let wide = max(length(dpdx(spot)), length(dpdy(spot))) / R0; let far = smoothstep(0.12, 0.6, wide); let few = smoothstep(0.2, 0.5, wide); let aa = mix(clamp(length(vec2f(dpdx(rr), dpdy(rr))), 0.015, 0.5), 0.5 * wide, far);
  let round_ = atan2(q.y, q.x); let irised = 1.0 - smoothstep(1.0 - aa - 0.03, 1.0 + aa, rr); let pupil = 1.0 - smoothstep(-aa - 0.02, aa + 0.02, headPupil(u32(avatar_face(k, ${F.pupil}) + 0.5), q * 0.9, rr * 0.9, round_));
  let twin = avatar_face(k, ${F.other}); let outer = avatarTone(select(avatar_face(k, ${F.iris}), twin, twin >= 0.0 && first)); let core = avatar_face(k, ${F.inner}); let hue = mix(outer, avatarTone(max(core, 0.0)), select(0.0, 1.0 - smoothstep(0.42, 0.74, rr + 0.05 * sin(round_ * 13.0)), core >= 0.0));
  // (dark at its ring and under the lid, lit in its lower half, most beside the pupil)
  let lit_ = smoothstep(-0.7, 0.75, q.y); let pigment = select(vec3f(0.43, 1.24, 0.09), vec3f(0.31, 1.64, 0.195), grown); let iris = hue * (1.0 + 0.6 * far) * mix(pigment.x, pigment.y, lit_) * mix((1.0 + pigment.z * sin(round_ * 23.0 + 2.0 * sin(round_ * 7.0)) * smoothstep(0.5, 0.8, rr)) * (1.0 - 0.8 * smoothstep(0.7, 0.96, rr)), 1.0 - 0.6 * smoothstep(0.4, 1.2, rr), far) + (0.05 + 0.1 * lit_ * (1.0 - smoothstep(0.6, 0.9, rr))) * hue;
  let nose = spot.x / R0 * select(-1.0, 1.0, first); let lidded = smoothstep(-0.95 - few, 0.0 + few, spot.y / R0 - 0.2 * nose * nose - 1.9 * looks.w);
  let said = avatar_face(k, ${F.ball}); let white = select(vec3f(0.74, 0.72, 0.71) * (1.0 - mix(0.04, 0.36, few) * hers), avatarTone(max(said, 0.0)), said >= 0.0) * mix(vec3f(1.0), vec3f(0.8, 0.68, 0.65), smoothstep(1.1, 1.9, nose)) * mix(vec3f(1.0), vec3f(0.74, 0.64, 0.6), smoothstep(1.0, 1.8, -nose)) * mix(vec3f(1.0), vec3f(0.95, 0.5, 0.44), smoothstep(1.75, 1.9, nose) * (1.0 - step(0.5, avatar_face(k, ${F.own})))); /* (of a whole head the white goes on past the ball's end, and the red is at the point of her opening: facepaint.js headBrows) */
  // (a glint is a bright place of the eye, lit as the rest of it is, so it is as dim as the light they stand in, and it lies on the pupil's edge; an eye that glows is light)
  let lag = (spot - looks.xy * reach * 0.8) / R0 - vec2f(-0.3, -0.25); let edge = mix(aa, 0.4 * wide, far); let point = select(vec3f(0.1, 0.2, 1.25), vec3f(0.098, 0.145, 1.52), grown); let glint = (1.0 - smoothstep(point.x - edge, point.y + edge, length(lag * vec2f(1.0, 0.9)))) * (1.0 - smoothstep(0.25, 0.6, wide));
  let hid = smoothstep(0.75, 1.0, looks.w); let shines = select(0.0, irised * (1.0 - pupil) * (1.0 - hid), (u32(avatar_face(k, ${F.bits}) + 0.5) & ${FACE_BIT.glow}u) != 0u);
  let eye = mix(mix(white, iris, irised), vec3f(0.006), pupil * irised) * mix(vec3f(0.42, 0.37, 0.37), vec3f(1.0), lidded);
  // (one that glows is brightest about its pupil, has its ring and its lid's shade as any other, and its glint)
  let light = hue * (mix(2.1, 0.42, smoothstep(0.5, 1.0, rr)) * mix(0.5, 1.0, lidded)) + (0.3 * hue + 0.12) * (1.0 - smoothstep(0.2, 0.7, rr));
  return vec4f(mix(mix(mix(eye, avatarTone(avatar_face(k, ${F.skinTone})) * vec3f(0.5, 0.34, 0.3), hid), light, shines), vec3f(point.z), glint * (1.0 - hid)), shines);
}
// (and its light lies on the skin about it, in that skin's own tone: no veil over the lids. uv, a place of the head's own layout)
fn headGlow(k: Thing, uv: vec2f) -> vec3f {
  if ((u32(avatar_face(k, ${F.bits}) + 0.5) & ${FACE_BIT.glow}u) == 0u) { return vec3f(0.0); }
  let twin = avatar_face(k, ${F.other}); let d = vec2f((abs(uv.y - 0.4484) - 0.096) * 532.0, (0.306 - uv.x) * 347.0 + 3.5);
  return avatarTone(select(avatar_face(k, ${F.iris}), twin, twin >= 0.0 && uv.y > 0.4484)) * 0.9 * exp(-dot(d, d) / 90.0);
}
`;

;$run.rule=2;$module("avatar/eyes.js",$m,{});
