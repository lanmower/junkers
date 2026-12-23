import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./facepaint.js";$run.rule=3;



import { BLUSH, FI as F } from "./person.js";
import { toneOf } from "./faces.js";
import { avatarStrange, STRANGE } from "./strange.js";
import { headSpot } from "./blood.js";
import { headBrowAt, headBrowBy, hersIn } from "./hers.js";







export const LIPS = [[0.96, 0.42, 0.37], [0.62, 0.46, 0.54], [0.84, 0.56, 0.56], [0.7, 0.37, 0.33], [0.92, 0.71, 0.69], [0.94, 0.7, 0.78], [0.92, 0.6, 0.66]];
const HERS = hersIn(F.hers);
export const FACEPAINT = `
fn headLipTint(whose: vec3f) -> vec3f {
  const from_ = array<vec3f, ${LIPS.length}>(${LIPS.map((_, f) => `vec3f(${[0, 1, 2].map((k) => (toneOf(f, k) / 255).toFixed(4)).join(", ")})`).join(", ")});
  const to_ = array<vec3f, ${LIPS.length}>(${LIPS.map((c) => `vec3f(${c.join(", ")})`).join(", ")});
  var tint = vec3f(0.8); var near = 9.0;
  for (var i = 0u; i < ${LIPS.length}u; i++) { let d = distance(whose, from_[i]); if (d < near) { near = d; tint = to_[i]; } }
  return tint;
}
// (a whole head's lips to their corners, as its sculpt has them (hers.js HEADS): where the upper one's edge lies, and the lower one's. The two of a row are taken one by one: .yz of a table's row Safari 18 writes as Metal has not, and nobody had a head there)
fn headLipEdge(x: f32) -> vec2f {
  const L = array<vec3f, 12>(vec3f(0.0, 204.9, 232.6), vec3f(3.3, 204.8, 232.5), vec3f(7.8, 203.3, 232.1), vec3f(12.2, 202.9, 231.3), vec3f(17.1, 202.6, 230.0), vec3f(23.5, 202.3, 227.2), vec3f(27.8, 203.1, 224.6), vec3f(31.8, 204.8, 221.7), vec3f(34.9, 207.3, 218.2), vec3f(37.8, 209.6, 215.4), vec3f(39.6, 211.8, 211.8), vec3f(44.0, 214.0, 209.0));
  var i = 1u; for (; i < 11u; i++) { if (x < L[i].x) { break; } } return mix(vec2f(L[i - 1u].y, L[i - 1u].z), vec2f(L[i].y, L[i].z), clamp((x - L[i - 1u].x) / (L[i].x - L[i - 1u].x), 0.0, 1.0));
}
struct HeadFace { tone: vec3f, lip: f32, smooth_: f32 }
// (a face of no person's colour has its form painted in its own tone (strange.js): what the light meets first, the forehead, the nose's ridge, the cheekbones and the chin, is paler, and what lies behind, the temples, the sockets, the nose's sides, under the cheekbones and
// the lip, is the same tone deeper. It ends over the jaw, so the neck is the same skin)
${avatarStrange.wgsl}
${headSpot.wgsl}
fn headFace(own: vec3f, k: Thing, uv: vec2f, roll: f32, cheek: f32, flesh: f32, free: bool, ay: f32, aa: f32, far: f32) -> HeadFace {
  let x = abs(uv.y - 0.4484) * 532.0; let y = uv.x * 347.0; var f = HeadFace(own, 0.0, 0.0);
  // (the blood its text says it has in its cheeks. What everybody has is a corner's to say: herskin.js herBlood)
  var bowl = 0.0; if (x > 124.0) { bowl = headSpot((x - 136.5) / 7.0, (y - 139.0) / 14.0); }
  let said = 0.3 + 0.8 * (avatar_face(k, ${F.blush}) - ${BLUSH}); let blood = flesh * cheek * max(0.0, said - 0.8 * ${HERS} * max(0.0, said - 0.1)); /* (the women's own heads are drawn with a breath of it: past that a word of hers goes on a fifth as far) */
  let strange = flesh * ${STRANGE("own")}; f.tone *= mix(vec3f(1.0), vec3f(1.04, 0.74, 0.7), blood * (1.0 - strange));
  if (strange > 0.0) {
    let fore = headSpot(x / 84.0, (y - 60.0) / 38.0) + 0.8 * headSpot(x / 14.0, (y - 142.0) / 44.0) + 0.6 * headSpot((x - 64.0) / 48.0, (y - 150.0) / 30.0) + 0.6 * headSpot(x / 36.0, (y - 254.0) / 22.0);
    let behind = avatarBand(x, 72.0, 108.0, 118.0, 126.0) + headSpot((x - 44.0) / 36.0, (y - 108.0) / 20.0) + 0.8 * headSpot((x - 24.0) / 12.0, (y - 146.0) / 34.0) + 0.9 * headSpot((x - 84.0) / 38.0, (y - 206.0) / 42.0) + 0.8 * headSpot(x / 32.0, (y - 241.0) / 8.0);
    let on = strange * avatarBand(y, 20.0, 40.0, 262.0, 290.0);
    f.tone = f.tone * mix(vec3f(1.0), vec3f(0.5) * mix(vec3f(1.0), own / max(max(own.r, own.g), max(own.b, 1.0e-3)), 0.3), clamp(behind, 0.0, 1.0) * on) + vec3f(0.03) * min(fore, 1.0) * on;
  }
  let freckles = avatar_face(k, ${F.freckles});
  if (freckles > 0.0) {
    let cell = uv * vec2f(150.0, 206.0); let off = fract(cell) - 0.5 - (vec2f(avatarHash(floor(cell) + 7.3), avatarHash(floor(cell) + 3.1)) - 0.5) * 0.5;
    f.tone *= 1.0 - 0.3 * smoothstep(0.1, 0.4, cheek) * step(avatarHash(floor(cell)), freckles * 0.7) * (1.0 - smoothstep(0.12, 0.24, length(off)));
  }
  // (what no light reaches: a nostril, the ear's bowl)
  let part = select(1.0, min(1.0, 2.2 / ay), avatar_face(k, ${F.own}) > 0.5); /* (of a whole head, as much of a pixel as it fills: one pixel of it was a black point beside the nose) */ f.tone *= 1.0 - part * vec3f(0.6, 0.76, 0.78) * headSpot((x - 26.0) / 10.0, (y - 178.0) / 5.0) - vec3f(0.26, 0.4, 0.42) * bowl; f.tone *= 1.0 - part * 0.6 * ${HERS} * headSpot((x - 22.0) / 10.0, (y - 177.0) / 5.5);
  return f;
}
fn headLips(face: HeadFace, own: vec3f, k: Thing, uv: vec2f, roll: f32, tint: vec3f, flesh: f32, free: bool, ay: f32, aa: f32, far: f32) -> HeadFace {
  let x = abs(uv.y - 0.4484) * 532.0; let y = uv.x * 347.0; var f = face;
  let own9 = avatar_face(k, ${F.own}) > 0.5; let rolled = step(160.0, x) * max(smoothstep(0.5, 0.6, roll), select(0.0, smoothstep(0.8, 1.6, ay), own9)); /* (a far net shows what rolls in to the mouth between the lips: of a whole head it is lip there, and the line where they meet is as dark as it fills a pixel) */
  if (rolled > 0.0 || (x < 46.0 && y > 198.0 && y < 238.0)) {
    // (the lips: the upper one's edge with its dip in the middle, the lower one's, and dark where they meet. They are their face's own colour up to a plain mouth's share of it (0.25) and go from there to the text's tone, wholly its from 0.6 on.
    // bare: how far under a plain mouth's the colour is that a text says the lips have: at none they are their skin's own tone a shade deeper, redder on fair skin and browner on dark, where red stood out as orange, and as far as they are bare they are narrower and shine less (dull): a man's, person.js. kept: of one a guard holds they are their skin's own tone, as wide and as smooth as any)
    let hers = select(${HERS}, 1.0, own9); let said = avatar_face(k, ${F.lips}); let bare = select(0.0, clamp(1.0 - 4.0 * said, 0.0, 1.0), free); let kept = avatar_face(k, ${F.inside}) < -1.5; let dull = select(bare, 0.0, kept); let side = max(x - 27.0, 0.0); let edge9 = headLipEdge(x); let up = select(202.7 + 1.2 * dull + 2.2 * exp(-x * x / 36.0) + 0.08 * side * side, edge9.x, own9); let low = select(233.0 - 0.0113 * x * x - 3.0 * dull, edge9.y, own9); let soft = select(0.35, 0.7, own9) + mix(ay, aa, smoothstep(26.0, 36.0, x));
    f.lip = smoothstep(-soft, soft, min(y - up, low - y)) * (1.0 - smoothstep(select(26.0, 42.0, own9), select(40.0, 45.0, own9), x)); f.lip = max(f.lip, rolled); let rows = mix(vec4f(207.5, 213.0, 219.5, 225.0), select(vec4f(206.3, 210.8, 224.6, 228.4) + vec4f(-0.004, -0.001, -0.0072, -0.0072) * x * x, vec4f(208.4, 211.4, 222.4, 225.0) - vec4f(0.004, 0.001, 0.005, 0.005) * x * x, own9), hers); let meet = avatarBand(y, rows.x, rows.y, rows.z, rows.w);
    let lips = mix(mix(own * mix(vec3f(0.8), tint, flesh), avatarTone(avatar_face(k, ${F.mouthTone})), clamp((said - 0.25) / 0.35, 0.0, 1.0)) * mix(0.75 + 0.29 * hers, 1.0 + 0.08 * hers, smoothstep(212.0, 224.0, y)) * (1.0 - 0.4 * flesh * ${STRANGE("own")}), face.tone * select(mix(vec3f(0.52, 0.68, 0.84), vec3f(0.78, 0.62, 0.58), smoothstep(0.2, 0.65, own.r)), vec3f(0.88), kept), bare);
    f.tone = mix(f.tone, lips * (1.0 - (0.5 + 0.1 * hers) * (1.0 - 0.75 * smoothstep(20.0 + 2.0 * hers, 36.0 + 2.0 * hers, x)) * meet * (1.0 - 0.5 * far) * select(1.0, min(1.0, 2.4 / aa), own9)) * (1.0 - 0.15 * hers * (1.0 - smoothstep(0.0, 4.0, min(y - up, low - y))) * (1.0 - 0.9 * smoothstep(16.0, 32.0, x)) * (1.0 - rolled)), f.lip); /* (one soft light lies on her lower lip, hardly lighter than the lip and with no edge, and nothing else of her mouth shines: a strong one read as an open mouth from a few steps off, at the corners each small pleat was a white stroke, and where a pixel is wider than the light it was one white pixel) */ f.smooth_ = max(f.smooth_, f.lip * (1.0 - 0.7 * hers - 1.2 * dull)) - hers * f.lip * (0.55 * (1.0 - smoothstep(222.0, 229.0, y) * (1.0 - smoothstep(6.0, 24.0, x))) + 0.9 * smoothstep(16.0, 26.0, x) + 0.6 * smoothstep(1.0, 3.0, ay)); f.tone += f.lip * hers * (0.45 * headSpot(x / 24.0, (y - 228.5) / 5.5) + 0.05 * headSpot((x - 7.0) / 8.0, (y - 208.0) / 3.0)) * (f.tone + 0.02);
  }
  return f;
}
${headBrowBy.wgsl}
${headBrowAt.wgsl}
fn headBrows(skin: vec3f, own: vec3f, k: Thing, uv: vec2f, ay: f32, aa: f32, far: f32, lid: f32, grown: bool) -> vec3f {
  let fx = abs(uv.y - 0.4484) * 532.0 - 51.0; let fy = 106.2 - uv.x * 347.0; let hers = ${HERS}; let whole = step(0.5, avatar_face(k, ${F.own})); if (abs(fx - 1.0) > 30.0 + 5.0 * whole + 2.0 * aa || fy > 34.0 || fy < -12.0 - 9.0 * whole - 2.0 * aa) { return skin; }
  var tone = skin; let luma_ = vec3f(0.3, 0.59, 0.11); let q = clamp(fx - 2.0, 0.0, 11.0); let rim = 0.4 - 0.042 * q * q - 0.45 * max(fx - 13.0, 0.0);
  let high = avatar_face(k, ${F.browHigh}); let tilt = avatar_face(k, ${F.browTilt}); let arch = avatar_face(k, ${F.browArch}); let thick = (avatar_face(k, ${F.browThick}) - 0.0032) / 0.0034;
  // (everybody's brow, or a plainly grown woman's: each its own line, and where it begins and ends, how round its ends are, how its tone goes from its lower side to its upper, how much of the skin it covers and how softly it begins; one of the two is worked out. soft9: everybody's begins thin and soft by the nose, where it was cut off as by scissors; a child's, whose eye has no line, as it did)
  var wide = 0.0; var mid = 0.0; var from_ = -24.0; var to_ = 27.5; var turn = 1.8; var ink = vec3f(0.85, 1.1, 0.985); var browned = vec3f(0.0); var cover = 1.0; var tailed = 0.0;
  if (whole == 0.0) {
    let along = clamp((fx + 24.0) * 0.0194, 0.0, 1.0); let full = smoothstep(0.0, 0.36, along); let soft9 = min(17.0 * avatar_face(k, ${F.liner}), 1.0); ink.z -= 0.45 * soft9 * (1.0 - smoothstep(-25.5, -16.0, fx)); wide = (1.2 + 2.1 * thick - 1.1 * max(thick - 0.5, 0.0)) * (1.0 - 0.3 * avatar_face(k, ${F.lined})) * mix(0.62 - 0.17 * soft9, 1.0, full) * (1.0 - 0.95 * smoothstep(0.5, 1.0, along));
    mid = 9.25 - fx * (select(0.21, 0.27, grown) + 0.002 * max(fx, 0.0)) + arch * 4.2 * exp(-(fx - 6.0) * (fx - 6.0) / 150.0) + tilt * (0.17 + 0.6 * abs(tilt)) * (fx + 4.0) + select(0.0, (high - avatar_face(k, ${F.eyeSize}) - 0.0095) * 500.0, high >= 0.0);
  } else {
    // (as it was drawn: what it covers was measured as the eye sees it, and is said here as light; at its outer end it grows thin instead of pale)
    let by = headBrowBy(fx); let is = headBrowAt(fx, by, vec4f(avatar_face(k, ${F.brow0}u + u32(by.x)), avatar_face(k, ${F.brow0}u + u32(by.y)), avatar_face(k, ${F.brow0}u + u32(by.z)), avatar_face(k, ${F.brow0}u + u32(by.w)))); let tails = smoothstep(4.0, 12.0, fx); tailed = tails; cover = saturate(is.z); mid = is.x; wide = is.y * mix(1.0, smoothstep(0.0, 0.8, cover), tails) * (1.0 - smoothstep(18.0, 24.0, fx)); cover = max(1.0 - pow(1.0 - cover, 2.2), 0.9 * tails); from_ = -31.0; to_ = 24.5; turn = 0.5;
    // (a brow as pale as her skin stands deeper in its own tone and a little thicker, or none is seen)
    let says = avatarTone(avatar_face(k, ${F.browTone})); let fair = dot(says, luma_) / max(dot(own, luma_), 0.01); let pale = smoothstep(0.45, 0.9, fair); ink = vec3f(0.8 - 0.22 * pale, 0.95 - 0.3 * pale, 0.94); wide *= 1.0 + 0.15 * pale;
    // (a fair brow, yellow as her hair, is a warm brown on her, halfway to a deep shade of her own skin: yellow on skin was mustard. White, gray, red and dyed ones keep their tone, and gold on skin darker than it is: there a shade of her skin is no brow)
    browned = mix(says, own * vec3f(0.78, 0.56, 0.53), 0.55 * pale * (1.0 - smoothstep(1.3, 1.9, fair)) * smoothstep(0.2, 0.4, (says.r - says.b) / max(says.r, 0.01)) * smoothstep(0.4, 0.6, says.g / max(says.r, 0.01)) * step(says.g, says.r));
  }
  let lip = mid - wide;
  if (fy > max(mid + wide, 8.0) + 2.0 + 2.0 * aa) { return skin; }   // (the forehead over the brow: nothing lies there)
  // (the shadow, the crease)
  let shades = avatarTone(avatar_face(k, ${F.shadeTone}));
  // (a lid of a colour of its own, no shade of her skin, is painted as far as her brow and as far out as the line's wing)
  let dyes = shades / max(own, vec3f(0.01)); let dyed = hers * smoothstep(2.5, 5.0, max(dyes.x, max(dyes.y, dyes.z)) / max(min(dyes.x, min(dyes.y, dyes.z)), 0.02));
  let sides = smoothstep(-19.0, -7.0, fx) * (1.0 - smoothstep(15.0 - 5.0 * hers, 27.0 - 5.0 * hers, fx - 4.0 * dyed)) * mix(1.0, smoothstep(-9.0, -1.0, fy), hers); let lidded = smoothstep(rim - 0.5, rim + 1.0, fy);
  let dusk = avatar_face(k, ${F.shade}) * sides * lidded * (1.0 - smoothstep(lip - 5.0 + 3.6 * dyed, lip - 0.3 + 1.2 * dyed, fy)) * (0.55 + 0.45 * max(smoothstep(-6.0, 14.0, fx), 0.8 * dyed));
  // (a shade that is no colour lies on her whole head's as a glaze: her own skin's warm brown, as deep as it is much and dark. Laid over as paint a dark one was gray on fair skin)
  let glaze = tone * exp(-1.6 * dusk * dusk * (1.0 - min(dot(dyes, luma_), 1.0)) * vec3f(0.7, 1.1, 1.05));
  tone = mix(mix(tone, shades * 0.5 + 0.5 * tone * shades / max(own, vec3f(0.03)), clamp(dusk * (1.0 - 0.15 * hers * (1.0 - dyed)), 0.0, 0.92)), glaze, whole * (1.0 - dyed));
  // (A PLAINLY GROWN WOMAN'S LID IS A WARM ROSE BROWN OF HER OWN SKIN, deepest in its fold and at its outer end, and thins up to the brow, under which it is warm and no darker: light that went through skin. By its warmth it is told from a shadow)
  let nosed = min(fx + 4.0, 0.0); let fold = fy - mix(rim + 6.2 - 0.004 * fx * fx, 5.0 - 0.03 * pow(clamp(fx, 0.0, 14.0), 2.0) - 0.03 * nosed * nosed, whole); let across = avatarBand(fx, -17.0, -8.0, 11.0 - 3.0 * whole, 19.0 - 3.0 * whole); let flat = whole * smoothstep(0.45, 0.85, lid); let crease = exp(-fold * fold / mix(1.6, 0.6 + ay * ay, whole)) * across * (1.0 - 0.8 * flat);
  if (hers > 0.0) { let pit = whole * avatarBand(fx, -34.0, -21.0, -8.0, 6.0) * avatarBand(fy, -9.0, 0.0, 7.0, 15.0); /* (beside the nose under the brow her skin lies in its own shade and lights itself: warm and rosy, where the sky alone left it gray) */ let lid9 = lidded * avatarBand(fx, -14.0, -8.0, 10.0, 14.0) * (1.0 - smoothstep(-0.8, 0.3, fold)); let high9 = lidded * avatarBand(fx, -16.0, -6.0, 14.0, 24.0) * smoothstep(0.2, 1.8, fold) * (1.0 - smoothstep(0.0, 2.5, fy - lip)); let over = lidded * avatarBand(fx, -20.0, -3.0, 13.0, 22.0) * mix(select(0.55, 1.0 - 0.9 * smoothstep(0.0, 6.5, fold), fold > 0.0), 0.5, flat) * (0.65 + 0.35 * smoothstep(-4.0, 11.0, fx)); tone *= exp(-hers * (over * vec3f(0.1, 0.27, 0.25) + 0.7 * crease * vec3f(0.7, 1.0, 0.95) + (1.0 - whole) * lidded * across * (1.0 - smoothstep(0.0, 1.5, fy - lip)) * vec3f(0.0, 0.03, 0.14) + whole * (lid9 * vec3f(0.12, 0.12, 0.07) - high9 * vec3f(0.22, 0.28, 0.35)) + pit * vec3f(0.0, 0.24, 0.32) + whole * exp(-0.2 * (fx + 11.6) * (fx + 11.6) - 0.4 * (fy + 0.6) * (fy + 0.6)) * vec3f(0.25, 0.5, 0.5))); }
  else { tone *= 1.0 - 0.22 * crease; }
  // (THE RIMS: the lid's own edge, wet flesh, under the upper lid's line and over the lower one's: a thin warm one, no skin and no dark)
  let low9 = max(-9.9, -6.7 - 0.42 * fx); let edge = avatarBand(fx, -13.0 + whole, -10.0, 11.5, 13.5) * avatarBand(fy, low9 - 0.4, low9 + 0.3, rim - 0.4, rim + 0.1); tone = mix(tone, own * vec3f(1.02, 0.72, 0.66), 0.7 * edge);
  // (an opening runs out to a fine point by the nose, past where the eyeball ends: the white goes on as far, and its point is flesh)
  let shut = smoothstep(0.4, 0.8, lid); if (whole > 0.0 && fx < -6.0 && fx > -13.0 && fy < 0.0 && fy > -4.0) { let ball = avatar_face(k, ${F.ball}); tone = mix(tone, mix(select(vec3f(0.85, 0.825, 0.805), avatarTone(max(ball, 0.0)), ball >= 0.0) * mix(vec3f(1.0, 0.95, 0.93), vec3f(0.85, 0.74, 0.7), (1.0 - smoothstep(-10.0, -7.0, fx))), own * vec3f(1.0, 0.6, 0.55), max((1.0 - smoothstep(-10.3, -9.3, fx)), shut)), avatarBand(fx, -11.7, -11.1, -5.8, -5.0) * avatarBand(fy, -2.7, -2.4, -1.5, -1.2)); }
  // (the line along the lid and the lashes: eyes.js)
  if (fy < 9.0 + 3.0 * ay) { tone = mix(tone, vec3f(0.014, 0.008, 0.008), headLine(k, fx, fy, aa, ay, lid, grown) * mix(0.96, 1.0, whole)); }
  // (the brow: half as thick as it is at fx; its middle; how far outside it a place is; the shade it throws under it, by which a brow of the skin's own tone is seen; its upper side lit; a whole head's, hers.js HEADS, in the shade of its tone, or a fair one is not seen on her)
  if (high >= 0.0 && fy > lip - 5.0 - 2.0 * ay) {
    // (a whole head's is dense and soft, in her hair's tone warmed by her skin, of two sets of fine hairs that cross a little, stand up where it begins and lie down along it farther out, each as dark, as long and beginning where it likes)
    var ends = max(from_ - fx, fx - to_); var rag = 0.0; if (whole > 0.0) { let start = min(fx + 2.0, 0.0); let near_ = (1.0 - smoothstep(0.08, 0.22, ay)) * (1.0 - tailed) * mix(1.0, 0.3, smoothstep(-20.0, -4.0, fx)); let turns = vec2f(0.35, 0.22) * fx - vec2f(0.0155, 0.012) * start * start - vec2f(1.25, 0.9) * (fy - mid); let i = floor(turns); let hues = vec2f(avatarHash(vec2f(i.x, 2.0)), avatarHash(vec2f(i.y, 5.0))); let hairs = (1.0 - smoothstep(vec2f(0.1), vec2f(0.42), abs(turns - i - 0.625 + 0.25 * hues.yx))) * (0.6 + 0.4 * hues); let jag = hues.x + hues.y - 1.0;
      rag = near_ * 0.3 * jag * smoothstep(0.0, 0.5 * wide, abs(fy - mid)); ink.z = cover * mix(1.0, 0.72 + 0.3 * min(hairs.x + hairs.y, 1.1), near_ * (1.0 - 0.45 * smoothstep(0.6, 1.0, cover))) * smoothstep(-32.0, -27.0, fx + 3.2 * near_ * jag + 0.35 * (fy - mid)); }
    let edge_ = vec2f(abs(fy - mid) - wide + rag, ends) + turn; let off = length(max(edge_, vec2f(0.0))) + min(max(edge_.x, edge_.y), 0.0) - turn; let soft = ay + select(0.35, 0.28 * whole, grown); if (whole > 0.0) { ink.z *= smoothstep(0.0, 0.4, wide); }
    tone *= 1.0 - vec3f(0.22, 0.3, 0.32) * avatarBand(fy - lip, -4.0 - ay, 0.0, 0.0, wide) * (1.0 - smoothstep(-8.0, 0.0, ends));
    tone = mix(tone, select(mix(browned, own * vec3f(0.5, 0.3, 0.3), 0.2) * vec3f(0.84, 0.77, 0.79), avatarTone(avatar_face(k, ${F.browTone})), whole == 0.0) * mix(ink.x, ink.y, smoothstep(-0.3, 1.0, (fy - mid) / max(wide, 0.3)) * (1.0 - far)), ink.z * smoothstep(-soft, soft, -off));
  }
  return tone;
}
`;

;$run.rule=2;$module("avatar/facepaint.js",$m,{});
