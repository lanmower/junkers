import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./tone.js";$run.rule=3;




import "../frame/words.js";
import { DARK } from "./eyed.js";



const SQUARES = 512, LANES = 64, LOOKS = LANES * 3;
export const listed = ["tonemap", "exposure", "eyeSeconds", "bloom", "pixelArt", "displayColor", "eyeOpen_", "SquaresLaid_", "squaresLaid_", "squareOf_", "squaresHigh_", "surface", "tonedSeen_", "tonedShown_"];
export const textures = {
  
  bloom8: { format: "rgba16float", size: 0.125, onRead: () => $later("tone/bloom.js", () => import("./bloom.js")) },
  squared: { format: "rgba16float", size: [SQUARES, SQUARES], onRead: () => $later("tone/grid.js", () => Promise.all([import("./grid.js"), import("./squares.js")]).then((m) => m[0])) },
  
  surface: { size: "asked" },
};

export const asked = new Uint32Array(1);

export const held = new Int32Array(2);
export const buffers = { asked, held };
export const passes = [
  { label: "exposure", shader: "eyeOpens", target: "eyed", given: true, settles: true },
  { label: "pixel art check", shader: "asks", target: "asked", given: true, anew: true },
  { label: "pixel art squares", shader: "squares", target: "squared", awake: "asked" },
  { label: "final picture", shader: "toned", target: "surface", encoded: true },
  { label: "final picture, smooth edges", shader: "toned", target: "surface", encoded: true, antialias: true },
];
export const shader = `
fn tonemap(color: vec3f) -> vec3f { return color; }
fn exposure(luminance: f32) -> f32 { return -1.0; }
fn eyeSeconds(brighter: bool) -> f32 { return 0.0; }
fn bloom(color: vec3f) -> vec3f { return vec3f(-1.0); }
fn pixelArt() -> f32 { return 0.0; }

var<uniform> eyed: vec2f;
var<storage, read> asked: array<u32>;
// The target is one row. That dispatches one workgroup to meter the whole picture.
var<storage, read_write> eyed_next_: array<vec2f>;
var<workgroup> sights: array<vec2f, ${LANES}>;
var<uniform> held: vec2i;
const WHITE = 0.9956;

// (squaresHigh_, blooming_: what the look says: constants where a game says neither, and what hangs on them is in no program)
fn squaresHigh_() -> f32 { return floor(max(pixelArt(), 0.0)); }
fn blooming_() -> bool { return any(bloom(vec3f(1.0)) != vec3f(-1.0)); }
fn asks(r: u32, i: u32) -> u32 { return u32(squaresHigh_()); }
// THE EYE: the mean light of what is drawn is its log's mean. AN EYE IS NEVER SET, IT MOVES, but for its first sight; there it settles.
fn eyeTap_(uv: vec2f) -> vec4f {
  let at = there_(uv); var c = textureSampleLevel(scene, linearSampler, at, 0.0);
  if (mainCamera.bare_ > 0.0) { c.a = 1.0 - sceneBare_(at); }
  return c;
}
fn eyeLook_(j: u32) -> vec2f {
  let mid = (vec2f(vec2u(j, (j * 105u) & 255u)) + 0.5) / vec2f(${LOOKS}.0, 256.0);
  let n = vec2f(textureDimensions(scene)).xyxy; let texel = scene_uv_(vec2f(0.5)).xyxy * 2.0 / n;
  let b = floor(mid.xyxy * n / 8.0) * 8.0;
  let p = min(b + vec4f(1,5,3,1), n - 1.0) * texel; let q = min(b + vec4f(5,7,7,3), n - 1.0) * texel;
  let c0 = eyeTap_(p.xy); let c1 = eyeTap_(p.zw); let c2 = eyeTap_(q.xy); let c3 = eyeTap_(q.zw);
  let sum = (c0 + c1 + c2 + c3) * 0.25; let seen = scenePicture_(mid, sum);
  if (any(bitcast<vec3u>(seen.rgb) != bitcast<vec3u>(sum.rgb))) { return 4.0 * eyeLight_(seen); }
  return eyeLight_(c0) + eyeLight_(c1) + eyeLight_(c2) + eyeLight_(c3);
}
fn eyeLight_(c: vec4f) -> vec2f { return clamp(c.a, 0.0, 1.0) * vec2f(log2(max(dot(max(c.rgb, vec3f(0.0)), vec3f(0.2126, 0.7152, 0.0722)), ${DARK})), 1.0); }
// THE PICTURE SHOWN OPENS THE EYE THAT SHOWS IT. (nothing drawn, or all within a hundredth of a stop of DARK: the eye stands; within one of what is asked it is there. ON ITS WAY ITS SECOND WORD TURNS SIGN: a frame of no time leaves the first as it was, and no set rests there)
@compute @workgroup_size(${LANES}) fn eyeOpens(@builtin(local_invocation_index) i: u32) {
  if (exposure(1.0) != -1.0) {
    var s: vec2f;
    for (var j = i; j < ${LOOKS}u; j += ${LANES}u) { s += eyeLook_(j); }
    sights[i] = s;
  }
  for (var stride = ${LANES / 2}u; stride > 0u; stride >>= 1u) {
    workgroupBarrier();
    if (i < stride) { sights[i] += sights[i + stride]; }
  }
  if (i == 0u) { eyed_next_[0] = eyeAdapt_(sights[0]); }
}
fn eyeAdapt_(s: vec2f) -> vec2f {
  let mean = s.x / max(s.y, 0.0001); if (s.y <= 0.0 || mean < ${Math.log2(DARK)}.0 + 0.01) { return eyed; }
  let want = max(exposure(exp2(mean)), 0.000001);
  if (eyed.y == 0.0) { return vec2f(want, 1.0); }
  if (abs(log2(want / eyed.x)) < 0.01) { return eyed; }
  let seconds = eyeSeconds(want < eyed.x);
  if (seconds <= 0.0) { return vec2f(want, -eyed.y); }
  return vec2f(eyed.x * pow(want / eyed.x, 1.0 - exp(-mainCamera.dt / seconds)), -eyed.y);
}
// how far the eye is open: 1, and no read, in a game of no exposure; else a uniform's word: a storage's is a read a pixel.
fn eyeOpen_() -> f32 { if (exposure(1.0) == -1.0) { return 1.0; } return eyed[0]; }

// PIXEL ART OF A VIEW WITH DEPTH: one texel a square, the mean of the scene under it by sixteen smoothed reads, so a
// square over a finer scene does not flicker as the picture moves under it. (count: squares across and down the
// glass, with the part of one at each edge; side: the glass's pixels a square; grid: the held grid's rest over a square)
struct SquaresLaid_ { count: vec2f, side: f32, grid: vec2f }
fn squaresLaid_(glass: vec2f, count: f32) -> SquaresLaid_ { let side = max(1.0, round(glass.y / count)); let n = i32(side); return SquaresLaid_(ceil(glass / side) + 1.0, side, vec2f(vec2i(held.x % n, held.y % n))); }
// (the square a place of the glass lies in: its number across and down from the glass's middle, and its own middle: the pixel's there. A side of an even count's lies between two pixels, where a divide and
// a multiply land on either)
fn squareOf_(uv: vec2f, glass: vec2f, l: SquaresLaid_) -> vec4f { let k = floor((uv * glass - glass * 0.5 + l.grid) / l.side); return vec4f(k, (floor((k + 0.5) * l.side - l.grid + glass * 0.5) + 0.5) / glass); }
// (the count as the last look has it, whose picture is of another size: a game's may go by that)
fn squares(p: Pixel) -> vec4f {
  let count = f32(asked[0]);
  if (count <= 0.0 || mainCamera.fov <= 0.0) { return vec4f(0.0); }
  let glass = mainCamera.display; let l = squaresLaid_(glass, count); let at = vec2f(p.px.xy);
  if (any(at >= l.count) || any(l.count > vec2f(${SQUARES}.0))) { return vec4f(0.0); }
  let corner = (at + floor((l.grid - glass * 0.5) / l.side)) * l.side - l.grid + glass * 0.5; let bent = sceneBent_((corner + 0.5 * l.side) / glass); var sum = vec4f(0.0);
  for (var j = 0; j < 4; j++) { for (var i = 0; i < 4; i++) { sum += scene((corner + (vec2f(f32(i), f32(j)) + 0.5) * l.side * 0.25) / glass + bent); } }
  return sum / 16.0 + vec4f(0.0, 0.0, 0.0, 2.0);
}

// (a grain a pixel, -1 to 1, mostly near 0: under the glass's 256 steps it leaves no band in a slow fade)
fn grain(px: vec2f) -> f32 { let u = fract(52.9829189 * fract(dot(px, vec2f(0.06711056, 0.00583715)))) * 2.0 - 1.0; let v = 1.0 - sqrt(1.0 - abs(u)); return select(v, -v, u < 0.0); }

// looked: a light the eye has taken, on the glass by the game's tonemap; over the glass's peak, in its own hue (lib/frame). EACH CHANNEL IS HELD TO WHITE: a tonemap ending in a clamp leaves no arm.
fn curve_(light: vec3f) -> vec3f { return max(tonemap(light), vec3f(0.0)); }
fn looked(light: vec3f) -> vec3f { let c = tonemap(light); if (any(c > vec3f(1.0))) { return peaked_(max(c, vec3f(0.0))); } return saturate(c); }
fn brightest(c: vec3f) -> f32 { return max(c.r, max(c.g, c.b)); }
// own_: the whites a color of this screen stands at, 1 at the least: less them it is what a screen of bytes shows, which post is handed on every screen.
fn toneOwn_(c: vec3f) -> f32 { return select(1.0, max(brightest(c), 1.0), mainCamera.peak > 1.0); }
// over_: HOW MANY TIMES WHITE A LIGHT STANDS AT ON THIS SCREEN (c: what it looks): 1 where the screen shows no light over white. A tonemap that answers
// over white is taken at its word, to the screen's peak. One that ends at white is carried on by the light itself: as many times white as
// the light is times the light of its hue that first reaches white, in stops and softly: level at white, where the curve ended level, never at the peak.
// So a light under white is as it was, no light a flat disc, and a game writes no line.
// WHITE: from where a byte of the glass is 255 (254.5, as light). What a curve answers the dark is no light's: a fade to white lies over white by no more than is left of the light.
fn over_(light: vec3f, c: vec3f) -> f32 {
  let peak = mainCamera.peak; let b = brightest(c); if (peak <= 1.0 || b < WHITE) { return 1.0; }
  // (the share of this light that reaches white, between 1 and ten stops under it, past which none is left to show: by halves, to a hundredth of a stop. THE CURVE IS ASKED AT ONE PLACE, of this light far over white, of none, then of the shares: a
  // driver lays a game's curve again at each place that asks)
  var none = 1.0 / 1024.0; var some = 1.0; var dark = 0.0; var share = 1000.0 / max(brightest(light), 0.000001);
  for (var k = 0; k < 13; k++) {
    let y = brightest(curve_(light * share));
    if (k == 0) { if (y * y > peak) { return max(b, 1.0); } share = 0.0; continue; }
    if (k == 1) { dark = y; share = none; continue; }
    if (y >= WHITE) { some = share; if (k == 2) { break; } } else { none = share; }
    share = sqrt(none * some);
  }
  let n = log2(some); let room = log2(peak);
  return 1.0 + (exp2(room * n * n / (n * n + room * room)) - 1.0) * saturate(1.0 - dark);
}
// for a part on the screen that shows a picture of the world, which no pass tones.
fn displayColor(light: vec3f) -> vec3f { let l = max(light, vec3f(0.0)) * eyeOpen_(); let c = looked(l); return c / toneOwn_(c) * over_(l, c); }
// Both passes use one picture. The GPU specializes the edge and HDR paths
// to the pass and its target before it compiles the program.
// Scene color and its final coordinates. Distortion and pixel art move both the scene and its glow.
// ITS TEXEL IS THE LOW BITS OF ITS MIDDLE WITH 2^23 LESS A HALF: a float made whole is clamped first, twelve instructions for four.
// (An Adreno 6xx reads nothing by a load in the else of an if that samples: pixel art's arm samples none; none behind has an else.)
struct TonedAt_ { c: vec4f, at: vec2f }
// (toneFine_: the pass's pixel crosses under a scene's texel; tonedAside_: the scene between two)
fn toneFine_(res: vec2f) -> bool { return res.x * camera.viewport.z <= 0.99 * camera.resolution.x; }
fn tonedAside_(uv: vec2f, res: vec2f) -> vec4f { var at = uv; if (mainCamera.dense <= 0.0) { at = sharp(at, res); } return scene(at); }
fn tonedAt_(from: vec2f, bent: vec2f) -> TonedAt_ {
  let res = vec2f(textureDimensions(scene)); let fine = toneFine_(res); let aside = any(bent != vec2f(0.0));
  let count = squaresHigh_(); let art = count > 0.0 && camera.dense >= 0.0; var uv = from; var s = vec4f(0.0, 0.0, 0.0, -2.0); var part = vec2f(0.0);
  if (art) {
    // PIXEL ART OF A LARGER PICTURE: a square shows the scene under itself: in a flat view the texel at its middle, so drawn pixel art is its own
    // colour, a figure that walks between two squares too; in a view with depth its own gathered texel.
    let display = mainCamera.display;
    let l = squaresLaid_(display, count); let square = squareOf_(from, display, l); let first = floor((l.grid - display * 0.5) / l.side);
    uv = clamp(square.zw + bent, vec2f(0.0), vec2f(1.0));
    // (a gathered texel carries 2 over the scene's alpha: under that, none is)
    if (mainCamera.fov > 0.0) { if (all(l.count <= vec2f(${SQUARES}.0))) { s = textureLoad(squared, vec2i(square.xy - first), 0) - vec4f(0.0, 0.0, 0.0, 2.0); } else { part = 0.25 * l.side / display; uv = ((square.xy + 0.5) * l.side - l.grid) / display + 0.5 + bent; } }
    if (s.a < -1.0) { s = textureLoad(scene, vec2i(clamp(uv, vec2f(0.0), vec2f(0.99999)) * res), 0); }
  } else {
    s = sceneOn_(vec2i(bitcast<vec2u>(from * res + 8388607.5) & vec2u(8388607u)));
    if (fine || aside) { uv += bent; s = tonedAside_(uv, res); }
  }
  // (more squares than \`squared\` holds, a few pixels each: the same mean by four smoothed reads, behind the arms)
  if (art && part.x > 0.0) { let q = vec4f(-part, part); s = 0.25 * (scene(uv + q.xy) + scene(uv + q.zy) + scene(uv + q.xw) + scene(uv + q.zw)); }
  return TonedAt_(s, uv);
}
// t's light as the eye takes it, with the glow; w: the scene's alpha there. With no glow the sum and its read are no program's line.
fn tonedLight_(t: TonedAt_) -> vec4f {
  let s = scenePicture_(t.at, t.c); var light = max(s.rgb, vec3f(0.0)) * eyeOpen_();
  if (blooming_()) { light += bloom8(t.at).rgb; }
  return vec4f(light, s.a);
}
// Lay the glass's colour under alpha below one, except under a sky (bare_ is the same in every camera). All pixels share the grain and screen steps.
fn tonedUnder_(c: vec3f, a: f32) -> vec4f {
  if (a >= 1.0) { return vec4f(c, 1.0); }
  if (mainCamera.bare_ < 0.0) { return vec4f(c, 1.0); }
  let k = saturate(1.0 + a); return vec4f((c + clearColor * saturate(1.0 - a)) * k, k);
}
// tonedSeen_, tonedShown_: the picture ahead of post, and from it to the glass's bytes: a game whose post is several programs (a place's, a mode's) has a look each of the same two halves.
fn tonedSeen_(uv: vec2f) -> vec4f { let l = tonedLight_(tonedAt_(uv, sceneBent_(uv))); return vec4f(looked(l.rgb), l.a); }
fn tonedShown_(c: vec3f, a: f32, px: vec2f) -> vec4f {
  let o = tonedUnder_(c, a);
  let v = select(saturate(o.rgb), o.rgb, (screenOutput_ & 2u) != 0u);
  return vec4f(max(shows_(vec4f(v, o.a)).rgb + grain(px) * o.a / 255.0, vec3f(0.0)), o.a);
}
fn toned(p: Pixel, @builtin(position) px: vec4f) -> vec4f {
  let res = vec2f(textureDimensions(scene)); let bent = sceneBent_(p.uv); var t = TonedAt_(vec4f(0.0), p.uv);
  if ((screenOutput_ & 1u) != 0u && !(squaresHigh_() > 0.0 || mainCamera.dense <= 0.0 || toneFine_(res) || any(bent != vec2f(0.0)))) {
    t.c = edged_(vec2i(bitcast<vec2u>(p.uv * res + 8388607.5) & vec2u(8388607u)), eyeOpen_());
  } else { t = tonedAt_(p.uv, bent); }
  let l = tonedLight_(t);
  var c = looked(l.rgb); var energy = 1.0;
  if ((screenOutput_ & 2u) != 0u) { energy = over_(l.rgb, c); c /= toneOwn_(c); }
  return tonedShown_(post(c, p.uv) * energy, l.a, px.xy);
}
`;

;$run.rule=2;$module("tone/tone.js",$m,{});
