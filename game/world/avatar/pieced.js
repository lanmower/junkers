import{createImageBitmap,pointer}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./pieced.js";$run.rule=3;

import { wordAt } from "./words.js";
import { stored } from "./made.js";
import * as made from "./made.js";
import { avatarTurned } from "./turns.js";
import { STUFF, stuffAt, stuffLies } from "./stuffs.js";

export const PIECED = `${avatarTurned.wgsl}
fn avatarPieced(uv: vec2f, said: u32, two: u32, strip: vec2f, first: vec3f) -> vec4f {
  let li = said & 255u; let hair = said > 255u; if (li >= textureNumLayers(pieceSheet)) { return vec4f(first, 0.0); } let e = 0.75 / vec2f(textureDimensions(pieceSheet)); let q = clamp(vec2f(uv.x * 0.25, 0.8 + uv.y * 0.2), vec2f(0.0, 0.8) + e, vec2f(0.25, 1.0) - e);
  let z = pieceSheet(q, li).rgb; let all = max(z.x, max(z.y, z.z));
  let p = pieceSheet(vec2f(uv.x, min(uv.y * 0.8, 0.8 - e.y)), li).rgb; var c = p; var to = array<vec3f, 3>(unpack4x8unorm(two).rgb, avatarSaid(strip.x), avatarSaid(strip.y));
  // (a zone's square is a quarter as fine as the painting: along its edge a pixel is in it as far as it is of its hue, and no great deal brighter)
  let l = avatarLuma(p) + 0.02;
  for (var i = 0u; i < 3u; i++) { if (z[i] > 0.004 && dot(to[i], vec3f(1.0)) > 0.0) { let own = textureSampleLevel(pieceSheet, linearSampler, vec2f(0.875, 0.8 + 0.2 * (f32(i) + 0.5) / 3.0), li, 0.0).rgb; let h = length(p - own - avatarLuma(p - own)); let of_ = (1.0 - smoothstep(0.04, 0.2, h) * smoothstep(0.35, 0.8, h / l)) * (1.0 - 0.8 * smoothstep(1.8, 3.6, log2(l / (avatarLuma(own) + 0.02))));
    c += (avatarTurned(select(p, own * (avatarLuma(p) / max(avatarLuma(own), 0.002)), hair), avatarLinear(to[i]), own) - p) * clamp(z[i] + 4.0 * z[i] * (1.0 - z[i]) * (of_ - 0.5), 0.0, 1.0); } }
  return vec4f(max(c, vec3f(0.0)), all);
}`;


const sheet = typeof OffscreenCanvas === "undefined" ? null : new OffscreenCanvas(0, 0), W = sheet !== null && pointer.touch ? 256 : 512, H = 1.25 * W, Z = W / 4, MOST = 32, on = [], pen = sheet?.getContext("2d"), lain = sheet && made.celled(sheet, pen, W, H);

export const pieceSheet = { source: sheet, cell: [W, H] }, textures = { pieceSheet };

export const pieceHas = (word) => on.includes(word), leaves = (old) => { const n = on.indexOf(old); on[n] = null; if (STUFF[old] !== undefined) stuffLies(old, 255); return n; };
export const pieceLets = (word) => {const $r=$run.rule,$t=$run.thing;try{ if (pieceHas(word)) leaves(word); while (on.length > 1 && on.at(-1) === null) on.pop(); $run.rule=2;lain?.room(on.length);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};

let most9 = MOST; export const pieceMost = (n) => { n = Math.max(1, Math.min(MOST, n)); if (n === most9) return; most9 = n; const lost = []; while (on.length > most9) { lost.push(on.at(-1)); pieceLets(on.at(-1)); } return lost; };
export function pieceCell(word, idle) {
  let n = on.indexOf(word); if (n >= 0 || !sheet) return n; n = on.indexOf(null); if (n < 0 && on.length < most9) n = on.length; if (n >= 0) return lies(word, n);
  const old = on.find(idle); return old ? lies(word, leaves(old)) : -1;
}

export function pieceTakes(word, far) {
  let old = "", most = 2.25 * (far.get(word) ?? Infinity); for (const k of on) { const d = far.get(k) ?? Infinity; if (d > most) { most = d; old = k; } }
  if (old) lies(word, leaves(old)); return old;
}

let pack = null, packPen = null; const CHANNELS = ["#f00", "#0f0", "#00f"];
function packZones(m, ox, oy) {
  if (pack === null) { pack = new OffscreenCanvas(Z, Z); packPen = pack.getContext("2d"); }
  const sw = m.width / 4, sy = m.height * 0.8, sh = m.height * 0.2;
  pen.fillStyle = "#000"; pen.fillRect(ox, oy + W, Z, Z); pen.globalCompositeOperation = "lighter";
  for (let k = 0; k < 3; k++) {
    packPen.globalCompositeOperation = "copy"; packPen.drawImage(m, k * sw, sy, sw, sh, 0, 0, Z, Z);
    packPen.globalCompositeOperation = "multiply"; packPen.fillStyle = CHANNELS[k]; packPen.fillRect(0, 0, Z, Z);
    pen.drawImage(pack, ox, oy + W);
  }
  pen.globalCompositeOperation = "source-over";
}
function lies(word, n) {const $r=$run.rule,$t=$run.thing;try{
  on[n] = word; $run.rule=2;lain.room(on.length); const fill = (tone, x, y, w, h) => { const [ox, oy] = lain.at(n); pen.fillStyle = tone; pen.fillRect(ox + x, oy + y, w, h); }, draws = (m) => pen.drawImage(m, ...lain.at(n), W, H);;$run.rule=$r;
  
  if (STUFF[word] !== undefined) { fill("#bcbcbc", 0, 0, W, H); stuffLies(word, n); stored(stuffAt(word)).then((b) => createImageBitmap(new Blob([b], { type: "image/webp" }))).then((m) => { if (on[n] === word) draws(m); m.close?.(); }, () => {}); return n; }
  const { mean, own } = wordAt(word); fill(mean, 0, 0, W, W); fill("#000", 0, W, W, H - W); if (own[0]) { fill("#f00", 0, W, Z, Z); fill(own[0], 3 * Z, W, Z, Math.ceil(Z / 3)); }
  $later("avatar/garments.js", () => import("./garments.js")).then(({ PAINTED_AS }) => stored(wordAt(word).picture ?? PAINTED_AS[word])).then((b) => createImageBitmap(new Blob([b], { type: "image/webp" }))).then((m) => { if (on[n] === word) { draws(m); packZones(m, ...lain.at(n)); own.forEach((tone, i) => fill(tone ?? mean, 3 * Z, W + Math.round((i * Z) / 3), Z, Math.ceil(Z / 3))); } m.close?.(); }, () => {}); return n;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("avatar/pieced.js",$m,{});
