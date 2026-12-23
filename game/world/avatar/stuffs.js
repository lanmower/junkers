import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./stuffs.js";$run.rule=3;


import { COVERS, COVERSIZE, COVERSTUFF } from "./covers.js";

const ROWS = {
  flesh: [0.34, 4.2, 0.46, -0.16, 1.7, 3.2, 0.6, "cdn/lib.4c9efb39183ee5413de80daf9c7ce13fbd749133efd675d1ae644a59093ebd46.bin"],
  fur: [0.3, 1, 0.92, 0, 1, 2, 0.4, "cdn/lib.3712ef3ef084a8843c3069662513baa76badff0c5ba961576b359dcab57d7f35.bin"],
  bark: [0.45, 3, 0.94, 0, 0.75, 0.3, 0.7, "cdn/lib.8efb47a1098253767f5d3718fe5f88ed256167e65746592b149c75e4bef37f56.bin"],
  stone: [0.8, 1, 0.92, 0, 0.75, 0.35, 0.3, "cdn/lib.47e67e94eaa5fa8234b803c0e8bd1e8d8c322db44470d4de11cc5a7b2e140da9.bin"],
  hide: [0.036, 0.07, 1, 0, 4, 5, 0.3, "cdn/lib.1aa6735397c63376300465b7bfc32955a78e900b931527d3360ba3ea411cac28.bin"],
  bone: [0.22, 0.4, 0.7, 0, 4, 5, 0.15, "stone"],
  moss: [0.16, 3, 0.95, 0, 4, 5, 0.8, "fur"],
  
  wood: [0.3, 0.35, 0.62, 0.1, 4, 5, 0.35, "bark"],
};
const NAMES = Object.keys(ROWS), picture = (w) => "stuff-" + (ROWS[w][7] in ROWS ? ROWS[w][7] : w);

export const STUFF = Object.fromEntries(NAMES.map((w, i) => ["stuff-" + w, i])), stuffAt = (w) => ROWS[w.slice(6)][7];

const MADE = { fur: "fur", stone: "stone", wood: "wood", leather: "hide", bone: "bone", moss: "moss" };
export const stuffMatters = Object.entries(MADE).map(([m, w]) => [m, NAMES.indexOf(w)]);
export function stuffsOf(P) { return [...new Set([...P.skin.over.map((c) => COVERSTUFF[COVERS[c.kind]] && COVERS[c.kind]), ...[P.skin, ...P.wear.filter((x) => x.kind !== "shoes"), ...P.also, ...P.also.flatMap((a) => a.shapes ?? [])].map((x) => MADE[x.matter])].filter((w) => w).map(picture))]; }

export const avatarStuffs = Float32Array.from(NAMES.flatMap((w) => [...ROWS[w].slice(0, 6), COVERSIZE[COVERS.indexOf(w)] ?? 1, 255 + ROWS[w][6]])); export function stuffLies(word, cell) { NAMES.forEach((w, i) => { if (picture(w) === word) avatarStuffs[8 * i + 7] = cell + ROWS[w][6]; }); gpu.writeBuffer(avatarStuffs); }

export const buffers = { avatarStuffs };
export const listed = ["avatarStuff", "avatarStuffBy", "avatarBump"];


export const shader = `
struct AvatarStuff { light: f32, two: f32, rough: f32, dh: vec2f }
var<uniform> avatarStuffs: array<vec4f, ${2 * NAMES.length}>;
// at: where it is on the limb that has it, at rest, and way: how it faces there. size: how large a cover of it is said, meters; 0: its own. -> how light it is, how far it is of its second tone, how rough, and how high it stands by one pixel across and one down (meters)
fn avatarStuff(l: u32, at: vec3f, way: vec3f, size: f32) -> AvatarStuff { return avatarStuffBy(l, at, way, size, dpdx(at), dpdy(at)); }
fn avatarStuffBy(l: u32, at: vec3f, way: vec3f, size: f32, ax: vec3f, ay: vec3f) -> AvatarStuff {
  let a = avatarStuffs[2u * l]; let b = avatarStuffs[2u * l + 1u]; let k = a.x * select(size / b.z, 1.0, size == 0.0); let to = vec3f(1.0, -1.0, 1.0) / k; let q = at * to; let dx = ax * to; let dy = ay * to; var light = 1.0; var g = vec3f(0.0);
  if (b.w < f32(textureNumLayers(pieceSheet))) {
    // (each of the three ways it may be seen from has its picture as far as it faces that way: no seam, and down is down the limb)
    let w2 = way * way; let w4 = w2 * w2; let w = w4 * w4; var s = vec2f(0.0);
    // (its level, by how wide a pixel is of it, between its two sides)
    let level = 0.25 * log2(dot(dx, dx) * dot(dy, dy) + 1.0e-28) + log2(f32(textureDimensions(pieceSheet).x));
    for (var i = 0; i < 3; i++) { let f = w[i]; if (f > 0.03 * dot(w, vec3f(1.0))) { let t = textureSampleLevel(pieceSheet, repeatSampler, select(select(q.xy, q.xz, i == 1), q.zy, i == 0), u32(b.w), level).rgb; let h = t.gb - 0.5; s += f * vec2f(t.r, 1.0); g += f * select(select(vec3f(h, 0.0), vec3f(h.x, 0.0, h.y), i == 1), vec3f(0.0, h.yx), i == 0); } }
    s.x /= s.y; light = 4.0 * s.x * s.x; g /= s.y;
  }
  return AvatarStuff(mix(1.0, light, fract(b.w)), 0.8 * clamp((light - b.x) / (b.y - b.x), 0.0, 1.0), clamp(a.z + a.w * (light - 1.0), 0.15, 1.0), vec2f(dot(g, dx), dot(g, dy)) * a.y * k);
}
// (a surface that stands out by so much a pixel)
fn avatarBump(n: vec3f, at: vec3f, dh: vec2f) -> vec3f { let x = dpdx(at); let r = cross(dpdy(at), n); let d = dot(x, r); return normalize(n - (dh.x * r + dh.y * cross(n, x)) * d / max(d * d, 1.0e-20)); }
`;

;$run.rule=2;$module("avatar/stuffs.js",$m,{});
