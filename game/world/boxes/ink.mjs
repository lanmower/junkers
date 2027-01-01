import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ink.mjs";$run.rule=3;




import { DRAWN, GROUPED, PLAIN, MOVING, SQUARE, SLOPE, ONE, FILLED, TONED, FROST, HANDED, SHADOW_HEAD, WORD_SHADOW_WORDS, LAYER, C_SPOT, C_WIDE, C_LEAD, F_MIDDLE, F_SLICE, SHAPE, SHAPE_HEAD, HUES_HEAD, HUE_WORDS, PIECE_WORDS, PIECE_TO, TEX, HOW, TINT, ROUND, CUTS, MORE, HALF, CH, FAR, FARTHER } from "./form.mjs";


const R_TEX = TEX >> 2, R_HOW = HOW / 4, R_TINT = TINT / 4, R_ROUND = ROUND / 4, R_CUTS = CUTS / 4, R_MORE = MORE / 4, R_HALF = HALF / 4, R_CH = CH / 4, R_LAST = PIECE_TO / 4;













export const LAID = ["p: vec4f", "cut: vec4f", "eye: f32", "how: u32", "own: u32", "slot: u32", "seen: f32", "tone: vec4f", "half: vec4f"];
export const FLAT = LAID.slice(3).map((f) => f.split(":")[0]);

const HEAD = `
struct BoxLaid { q: vec2f, ${LAID.join(", ")} }
struct BoxPiece { w: array<vec4u, ${PIECE_WORDS / 4}> }
// a shape's four corners, top left, top right, bottom right, bottom left: how far each reaches along x and along y
struct BoxRound { x: vec4f, y: vec4f }
// a panel's edge, as its border reads it
struct BoxInk { p: vec2f, half: vec2f, wide: vec4f, round: BoxRound, tint: vec4u, lines: u32, dense: f32, slot: u32 }
var<storage, read> boxesPieces: array<BoxPiece>;
var<storage, read> boxesInks: array<u32>;
var<storage, read> boxesSlots: array<u32>;

fn boxes_iu(o: u32) -> u32 { return boxesInks[o]; }
fn boxes_if(o: u32) -> f32 { return bitcast<f32>(boxesInks[o]); }
fn boxes_i4(o: u32) -> vec4f { return bitcast<vec4f>(vec4u(boxesInks[o], boxesInks[o + 1u], boxesInks[o + 2u], boxesInks[o + 3u])); }
// a color's word as its four parts, alpha multiplied in
fn boxes_pre(c: u32) -> vec4f { let v = unpack4x8unorm(c); return vec4f(v.rgb * v.a, v.a); }
// a color of the glass, its alpha multiplied in, as the light the glass shows by those numbers
fn boxes_light(c: vec4f) -> vec4f { return vec4f(select(pow((c.rgb + 0.055) / 1.055, vec3f(2.4)), c.rgb / 12.92, c.rgb <= vec3f(0.04045)), c.a); }
// A BORDER'S MIDDLE: the line a dashed or dotted side is laid along about round corners: the border box drawn in by half of each
// side's width, a whole count of the picture's pixels (Chromium's CenterOutsets). boxes_mids: its corners' radii, x of each then
// y; a corner either of whose radii is gone is square
fn boxes_mids(rx: vec4f, ry: vec4f, wide: vec4f, dense: f32) -> BoxRound {
  let c = floor(wide * dense * 0.5 + 0.001); var r: BoxRound;
  r.x = max(rx * dense - vec4f(c.w, c.y, c.y, c.w), vec4f(0.0)); r.y = max(ry * dense - vec4f(c.x, c.x, c.z, c.z), vec4f(0.0));
  let sharp = (r.x <= vec4f(0.0)) | (r.y <= vec4f(0.0)); r.x = select(r.x, vec4f(0.0), sharp); r.y = select(r.y, vec4f(0.0), sharp);
  return r;
}
// a point of a corner's arc as Skia draws one, a conic: t from 0, where it leaves the upright side, to 1, where it meets the level one
fn boxes_bow(a: vec2f, t: f32) -> vec2f { let u = 1.0 - t; let k = 1.41421356 * t * u; return (vec2f(a.x, 0.0) * (u * u) + a * k + vec2f(0.0, a.y) * (t * t)) / (u * u + k + t * t); }
// radii of sixteen bits each, 32 to a css px, two to a word: lays.mjs packs them
fn boxes_rounds(w: vec4u) -> BoxRound { return BoxRound(vec4f(vec4u(w.x & 0xffffu, w.x >> 16u, w.y & 0xffffu, w.y >> 16u)) / 32.0, vec4f(vec4u(w.z & 0xffffu, w.z >> 16u, w.w & 0xffffu, w.w >> 16u)) / 32.0); }
// (one circle at every corner)
fn boxes_circle(r: f32) -> BoxRound { return BoxRound(vec4f(r), vec4f(r)); }
// ---- a piece's row (lays.mjs says each word's place): its four n as whole numbers, as they lie, and as far on toward the same four of its end
// row as a piece in motion is (MOVING: a vertex says so of one that has an end row)
fn boxes_word(o: u32) -> u32 { return boxesPieces[o >> 6u].w[(o >> 2u) & 15u][o & 3u]; }
fn boxes_g(slot: u32, n: u32) -> vec4f { return bitcast<vec4f>(boxesPieces[slot].w[n]); }
// (a layer's lie: a four of it)
fn boxes_lie(o: u32) -> vec4u { return boxesPieces[o >> 4u].w[o & 15u]; }
fn boxes_lief(o: u32) -> vec4f { return bitcast<vec4f>(boxes_lie(o)); }
// where a carrier has what it holds (lays.mjs): a point q of the root, as laid, shows at q * z + xy, w of it seen; nought names none
fn boxes_rides(at: u32) -> vec4f { return select(vec4f(0.0, 0.0, 1.0, 1.0), boxes_lief(at), at != 0u); }
fn boxes_moved(how: u32, slot: u32, n: u32) -> vec4f {
  let a = boxes_g(slot, n); if ((how & ${MOVING}u) == 0u) { return a; }
  let to = boxesPieces[slot].w[${R_LAST}]; return mix(a, boxes_g(to.x, n), bitcast<f32>(boxes_word(to.y)));
}
// a color between two, as css moves one: its alpha multiplied in
fn boxes_hue(a: u32, b: u32, e: f32) -> vec4f { return mix(boxes_pre(a), boxes_pre(b), e); }
fn boxes_tints(how: u32, slot: u32) -> vec4u {
  let c = boxesPieces[slot].w[${R_TINT}]; if ((how & ${MOVING}u) == 0u) { return c; }
  let to = boxesPieces[slot].w[${R_LAST}]; let far = boxesPieces[to.x].w[${R_TINT}]; let e = bitcast<f32>(boxes_word(to.y)); var t = c;
  for (var k = 0u; k < 4u; k++) { t = select(t, vec4u(boxes_post(boxes_hue(c[k], far[k], e))), vec4u(k) == vec4u(0u, 1u, 2u, 3u)); }
  return t;
}
fn boxes_post(c: vec4f) -> u32 { return pack4x8unorm(vec4f(c.rgb / max(c.a, 0.000001), c.a)); }
// ---- a vertex ----
// (boxes_laid: frost: FROST where frost.js lays, nought elsewhere, and a row is drawn by the one or the others, as it bears that bit. A ROW IS ASKED WHOLE AHEAD OF ITS FIRST USE, one wait; noughts, a slot that draws nothing, leave there as one point)
// (reach: how long a pixel is where the part lays its pieces, in what it lays them in; a part that cannot say one number says a far one. Of a piece its carrier scales it is as many times longer in the piece's own px as that is smaller)
fn boxes_lays(slot: u32, at: vec2f, reach: f32) -> BoxLaid { return boxes_laid(slot, at, 0u, reach); }
// THE BOX OF A PIECE'S OWN PX THAT A CUT LEAVES ANYTHING IN, its low corner and its high: by the cut's frame (x, y: what a px right and a px down move a point by in it; o: the piece's nought in it)
// and its half. A cut that is none, one a shape draws (a half below nought: its shape may reach past its box) and a frame laid flat leave all. (one return, by select: a PowerVR D refuses a program whose function returns early inside an if and is called from inside another)
fn boxes_left(x: vec2f, y: vec2f, o: vec2f, h: vec2f) -> vec4f {
  let det = x.x * y.y - y.x * x.y; let is = abs(det) > 0.000000000001 && h.x >= 0.0 && h.x < ${FARTHER / 2}.0; let k = select(1.0, det, is);
  let mid = vec2f(y.x * o.y - y.y * o.x, x.y * o.x - x.x * o.y) / k; let e = vec2f(abs(y.y) * h.x + abs(y.x) * h.y, abs(x.y) * h.x + abs(x.x) * h.y) / abs(k);
  return select(vec4f(-1e30, -1e30, 1e30, 1e30), vec4f(mid - e, mid + e), is);
}
// WHERE A PLACE tp OF A LAYER'S TILE LIES (l1, more: its lie's second and third fours): along a linear gradient's line (x); from a radial one's middle, its radius 1 in both; from a conic one's, turned to its start; a picture's texel within its own cell
fn boxes_aims(what: u32, tp: vec2f, tile: vec2f, l1: vec4f, more: vec4f) -> vec2f {
  if (what == ${LAYER.picture}u) { return tp / tile * more.xy; }
  if (what == ${LAYER.linear}u) { return vec2f(dot(tp - tile * 0.5, l1.zw) + more.x * 0.5, 0.0); }
  let d = tp - l1.zw; if (what == ${LAYER.radial}u) { return vec2f(d.x, d.y * more.x); }
  let k = cos(more.x); let h = sin(more.x); return vec2f(d.x * k + d.y * h, d.y * k - d.x * h);
}
fn boxes_laid(slot: u32, at: vec2f, frost: u32, reach: f32) -> BoxLaid {
  var c: BoxLaid; let how = boxesPieces[slot].w[${R_HOW}]; let last = boxesPieces[slot].w[${R_LAST}];
  var g0 = boxes_g(slot, 0u); var g1 = boxes_g(slot, 1u); var g2 = boxes_g(slot, 2u); var g3 = boxes_g(slot, 3u); var g4 = boxes_g(slot, 4u); c.half = boxes_g(slot, ${R_HALF}u); if (how.x == 0u) { return c; } c.tone = boxes_pre(how.w); var e = 0.0;
  // in motion: each number lies e of the way to its end row's
  if (last.x != 0u) {
    let to = last.x; e = bitcast<f32>(boxes_word(last.y)); g0 = mix(g0, boxes_g(to, 0u), e); g1 = mix(g1, boxes_g(to, 1u), e); g2 = mix(g2, boxes_g(to, 2u), e); g3 = mix(g3, boxes_g(to, 3u), e); g4.w = mix(g4.w, boxes_g(to, 4u).w, e);
    c.half = mix(c.half, boxes_g(to, ${R_HALF}u), e); c.tone = boxes_hue(how.w, boxesPieces[to].w[${R_HOW}].w, e);
  }
  c.how = (how.x & ${MOVING - 1}u) | select(0u, ${MOVING}u, last.x != 0u); c.own = how.y; c.slot = slot; let rides = boxes_rides(last.z); c.seen = g4.w * rides.w; c.tone *= c.seen; c.eye = reach / rides.z;
  // A PIECE THAT IS NOT SEEN ASKS NO PIXEL: a glide's is laid while it runs, and a film of a hundred stills of a glass's size, one seen at a time, was a hundred glasses a frame
  let mine = (how.x & ${FROST}u) == frost; let corner = select(vec2f(0.0), at, c.seen > 0.0 && mine); let whole = mix(g0.xy, g0.zw, corner); var pt = whole;
  // WHERE ITS CARRIER HAS IT BETWEEN WHOLE PIXELS, or of another size, the edges it was laid with on whole pixels are softened as a moving piece's are: it says no more that it is hard, or whole inside its edges, and it reaches half a pixel further out (a letter's cell has its own room; a strip of a shadow's ring goes out at the sides it shares with no other strip, which lays.mjs says in its how's bits 4 to 7)
  // During a turn the border and corner sizes stay fixed (z = -2 - border).
  // Bound the screen pixel in the current local frame, once per vertex.
  if ((how.x & 15u) == ${DRAWN.panel}u && c.half.z <= -2.0) {
    let det = abs(g2.z * g3.y - g2.w * g3.x);
    let pad = select(${FAR}.0, c.eye * (length(g2.zw) + length(g3.xy)) / max(det, 1e-12), det > 1e-12);
    c.half = vec4f(c.half.xy, vec2f(-2.0 - c.half.z, c.half.w) + vec2f(pad));
  }
  let far = rides.xy / reach;
  if (reach < ${FAR}.0 && (rides.z != 1.0 || any(abs(far - floor(far + 0.5)) > vec2f(0.02)))) {
    let panel = (how.x & 15u) == ${DRAWN.panel}u; c.half = vec4f(c.half.xy, select(c.half.zw + select(0.0, max(c.eye - reach, 0.0), panel), vec2f(c.eye), c.half.zw < vec2f(0.0)));
    c.how &= select(${~(1 << 27) >>> 0}u, ${0xffffffff}u, (how.x & ${HANDED | (1 << 28)}u) != 0u); let ring = (how.x & 15u) == ${DRAWN.shadow}u || (how.x & 15u) == ${DRAWN.inside}u; let lone = vec2<bool>(((how.x >> select(4u, 6u, corner.x > 0.5)) & 1u) != 0u, ((how.x >> select(5u, 7u, corner.y > 0.5)) & 1u) != 0u);
    pt += select(vec2f(0.0), (corner - 0.5) * c.eye, vec2<bool>((how.x & 47u) != ${DRAWN.letter}u) & (vec2<bool>(!ring) | lone));
  }
  if ((how.x & ${SQUARE | (1 << 26)}u) != ${1 << 26}u) {
    var a = boxes_g(slot, 5u); var b = boxes_g(slot, 6u); var d = boxes_g(slot, 7u); var ch = boxes_g(slot, ${R_CH}u);
    if (last.x != 0u) { a = mix(a, boxes_g(last.x, 5u), e); b = mix(b, boxes_g(last.x, 6u), e); d = mix(d, boxes_g(last.x, 7u), e); ch = mix(ch, boxes_g(last.x, ${R_CH}u), e); }
    // what cuts it moves by its own carrier (the words of its eye: none cuts a plane in perspective so): r.xy, r.z: how far a point of the piece moves by it, and how many times its place on the root more
    let by = boxesPieces[slot].w[4]; let same = last.z == 0u || (how.x & (1u << 28u)) != 0u; let k1 = boxes_rides(by.x); let k2 = boxes_rides(by.y);
    let r1 = select(vec3f((rides.xy - k1.xy) / k1.z, rides.z / k1.z - 1.0), vec3f(0.0), same); let r2 = select(vec3f((rides.xy - k2.xy) / k2.z, rides.z / k2.z - 1.0), vec3f(0.0), same);
    a += r1.z * vec4f(g2.zw, g3.xy); b += vec4f(r1.z * g3.zw + r1.xy, r2.z * g2.zw); d += vec4f(r2.z * g3.xy, r2.z * g3.zw + r2.xy);
    // A PIECE'S CORNERS ARE LAID NO FARTHER OUT THAN THE BOXES THAT CUT IT REACH, and two pixels more (a cut's soft edge is half of one): no pixel a cut leaves nothing of is asked. A game's rain,
    // pictures larger than the stage that clips them, was stages of pixels a frame worked the long way to nought. On a plane seen in perspective a pixel has no one length: its corners stand.
    // Where its cuts leave it a box of whole pixels (1 << 26: lays.mjs trims) its corners are laid at theirs, and no pixel of it asks for a cut
    let one = boxes_left(a.xy, a.zw, b.xy, ch.xy); let two = boxes_left(b.zw, d.xy, d.zw, ch.zw);
    let pad = select(select(2.0 * c.eye / max(vec2f(length(g2.zw), length(g3.xy)), vec2f(0.000001)), vec2f(0.0), (how.x & (1u << 26u)) != 0u), vec2f(1e30), (how.x & (1u << 28u)) != 0u);
    pt = min(max(pt, max(one.xy, two.xy) - pad), min(one.zw, two.zw) + pad);
    c.cut = vec4f(a.xy * pt.x + a.zw * pt.y + b.xy, b.zw * pt.x + d.xy * pt.y + d.zw);
  }
  let span = g0.zw - g0.xy; let cut = (pt != whole) & (span != vec2f(0.0)); let cc = select(corner, (pt - g0.xy) / select(vec2f(1.0), span, cut), cut);
  c.p = vec4f(pt - g1.xy, g1.zw + cc * g2.xy);
  // WHAT A PIXEL ASKS OF ITS ROW AHEAD OF THE LONG WAY IS HANDED TO IT, in the fours its piece has no use for: of a panel covered by its layer (1 << 21) where it lies in its layer (p.zw, a letter's place); of a piece that is HANDED all of it: a shadow's its place from the other shape's middle (p.zw), half of that and
  // the two radii (cut, the place of a piece that something cuts); a panel's its rim (cut: lays.mjs insides) and the line's color, which is a word and crosses as it is, where its slot would. A part that cannot say how long a pixel is (a plane's: reach) hands none
  if ((how.x & ${1 << 21}u) != 0u) { let l = boxes_lief(how.y); c.p = vec4f(c.p.xy, boxes_aims((how.x >> 8u) & 15u, c.p.xy - l.xy, l.zw, boxes_lief(how.y + 1u), boxes_lief(how.y + 2u))); }
  if (reach >= ${FAR}.0) { c.how &= ${~HANDED >>> 0}u; }
  else if ((how.x & ${HANDED}u) != 0u) {
    if ((how.x & 15u) == ${DRAWN.panel}u) { c.cut = boxes_g(slot, ${R_CUTS}u); c.slot = boxes_tints(c.how, slot).x; }
    else { let box = boxes_g(slot, ${R_TINT}u); c.p = vec4f(c.p.xy, c.p.xy - box.zw); c.cut = vec4f(box.xy, f32(boxesPieces[slot].w[${R_ROUND}].x & 0xffffu) / 32.0, f32(boxesPieces[slot].w[${R_MORE}].x & 0xffffu) / 32.0); }
  }
  c.q = g2.zw * pt.x + g3.xy * pt.y + g3.zw;
  // a plane seen in perspective: LAID's eye
  if ((how.x & (1u << 28u)) != 0u) { let iw = 1.0 / max(dot(g4.xy, pt) + g4.z, 0.0001); c.q *= iw; c.p *= iw; c.cut *= iw; c.eye = iw; }
  c.q = c.q * rides.z + rides.xy;
  return c;
}
`;
const PIXEL = `
// ---- a pixel ----
// boxes_r2: the radii of the corner of p's quarter, of a box's eight; boxes_in4: what two sides of p's quarter are, of four (top right bottom left)
fn boxes_r2(w: BoxRound, p: vec2f) -> vec2f { let s = p > vec2f(0.0); return vec2f(select(select(w.x.x, w.x.y, s.x), select(w.x.w, w.x.z, s.x), s.y), select(select(w.y.x, w.y.y, s.x), select(w.y.w, w.y.z, s.x), s.y)); }
fn boxes_in4(w: vec4f, p: vec2f) -> vec2f { return select(w.wx, w.yz, p > vec2f(0.0)); }
// how far p lies outside a box of half sizes whose corner there has radii r: css px; under 0 inside. An ellipse's corner by its slope; slope: as a
// round box Chromium fills whole (Skia's FillRRectOp) softens its edge wherever its four corners are not all one circle: by how fast the
// corner's own curve changes across the pixel, which is softer on a slope
fn boxes_edge(p: vec2f, half: vec2f, r: vec2f, slope: bool) -> f32 {
  let d = abs(p) - half; let c = d + r; let k = c / max(r, vec2f(0.000001)); let m = k / max(r, vec2f(0.000001));
  let curve = select((dot(k, k) - 1.0) / (2.0 * select(length(m), m.x + m.y, slope)), length(c) - r.x, r.x == r.y && !slope);
  return select(curve, max(d.x, d.y), min(min(r.x, r.y), min(c.x, c.y)) <= 0.0);
}
// a pixel through the filters of its box and of those that hold it (its piece's word: HUES, and over its first 24 bits the first function worked on it)
fn boxes_hued(c: vec4f, l: BoxLaid) -> vec4f {
  if ((l.how & ${TONED}u) == 0u || c.a <= 0.0) { return c; }
  let word = boxesPieces[l.slot].w[${R_LAST}].w; let o = word & 0xffffffu; let n = boxes_iu(o); var v = c.rgb / c.a; var a = c.a;
  for (var k = word >> 24u; k < n; k++) {
    let m = o + ${HUES_HEAD}u + k * ${HUE_WORDS}u; let w = vec4f(v, 1.0);
    v = clamp(vec3f(dot(boxes_i4(m), w), dot(boxes_i4(m + 4u), w), dot(boxes_i4(m + 8u), w)), vec3f(0.0), vec3f(1.0)); a *= boxes_if(m + 12u);
  }
  return vec4f(v * a, a);
}
// how much of a pixel aa wide at p a box of half sizes holds, its corners round by w
fn boxes_holds(p: vec2f, half: vec2f, w: BoxRound, slope: bool, aa: f32) -> f32 { return clamp(0.5 - boxes_edge(p, half, boxes_r2(w, p), slope) / aa, 0.0, 1.0); }
// OF A PANEL WITH A BORDER (how: its word; wide: its sides' widths), by the long way and ahead of it alike. boxes_lined: how much of a pixel its color keeps (x: all of it, or where its border hides its edge what lies within the half of that, under a double line a sixth), and how much lies inside its border (y).
// boxes_rim: how much its border's outer edge holds: all, where color and border are cut by the corners together (1 << 24). boxes_rimmed: the color, its border over it (bc: alpha and cover multiplied in), and both cut
fn boxes_lined(how: u32, p: vec2f, half: vec2f, wide: vec4f, round: BoxRound, aa: f32) -> vec2f {
  let off = vec2f(wide.w - wide.y, wide.x - wide.z); let less = vec2f(wide.w + wide.y, wide.x + wide.z); var is = vec2f(1.0, 0.0);
  for (var n = 0u; n < 2u; n++) {
    let a = n == 0u; if ((how & select(32u, 128u, a)) == 0u) { continue; }
    let f = select(1.0, select(0.5, 0.1666667, (how & (1u << 25u)) != 0u), a); let q = p - off * (f * 0.5); let ih = half - less * (f * 0.5);
    let v = clamp(0.5 - boxes_edge(q, ih, max(boxes_r2(round, q) - boxes_in4(wide, q) * f, vec2f(0.0)), false) / aa, 0.0, 1.0);
    if (a) { is.x = v; } else if (ih.x > 0.0 && ih.y > 0.0) { is.y = v; }
  }
  return is;
}
fn boxes_rim(how: u32, out: f32) -> f32 { return select(out, 1.0, (how & ${(1 << 24) | 32}u) == ${(1 << 24) | 32}u); }
fn boxes_rimmed(how: u32, color: vec4f, bc: vec4f, keeps: f32, out: f32, seen: f32) -> vec4f {
  let whole = (how & ${(1 << 24) | 32}u) == ${(1 << 24) | 32}u; let col = color * select(select(out, keeps, (how & 128u) != 0u), 1.0, whole);
  return (bc * seen + col * (1.0 - bc.a)) * select(1.0, out, whole);
}
// boxes_edge of no slope, and with it the way straight out of the edge: yz
fn boxes_far3(p: vec2f, half: vec2f, r: vec2f) -> vec3f {
  let s = select(vec2f(-1.0), vec2f(1.0), p > vec2f(0.0)); let d = abs(p) - half; let c = d + r;
  if (r.x <= 0.0 || r.y <= 0.0 || c.x <= 0.0 || c.y <= 0.0) { if (d.x > d.y) { return vec3f(d.x, s.x, 0.0); } return vec3f(d.y, 0.0, s.y); }
  if (r.x == r.y) { return vec3f(length(c) - r.x, normalize(c) * s); }
  let k = c / r; return vec3f((dot(k, k) - 1.0) / (2.0 * length(k / r)), normalize(k / r) * s);
}
// how much of a pixel, a square, lies inside an edge: f.x css px to the edge (under 0: inside), f.yz the way straight out of it;
// jx, jy what a pixel right and a pixel down move the point by: as css covers the pixels of a turned box, or of a plane
fn boxes_covers(f: vec3f, jx: vec2f, jy: vec2f) -> f32 {
  let g = vec2f(dot(f.yz, jx), dot(f.yz, jy)); let n = length(g); if (n <= 0.000000001) { return select(0.0, 1.0, f.x < 0.0); }
  let a = abs(g.x) / n; let b = abs(g.y) / n; let lo = min(a, b); let hi = max(a, b); let t = (a + b) * 0.5 - f.x / n;
  if (t <= 0.0) { return 0.0; } if (t >= a + b) { return 1.0; }
  if (t < lo) { return t * t / (2.0 * lo * hi); }
  if (t <= hi) { return (t - lo * 0.5) / hi; }
  let e = a + b - t; return 1.0 - e * e / (2.0 * lo * hi);
}
// css pixels a pixel of the picture: a pixel's reach in each of its two cuts, by what a pixel right (x) and a pixel down (y) move its place in them
fn boxes_reach(x: vec4f, y: vec4f) -> vec2f { return vec2f(max(length(x.xy), length(y.xy)), max(length(x.zw), length(y.zw))); }
fn boxes_erf(x: vec4f) -> vec4f { let s = sign(x); let a = abs(x); var r = 1.0 + (0.278393 + (0.230389 + (0.000972 + 0.078108 * a) * a) * a) * a; r = r * r; return s - s / (r * r); }
// HOW MUCH OF A GAUSSIAN OF SIGMA, LAID AT p, A ROUND BOX COVERS, in a few sums and no walk over its height. A square box is one product, exactly. What a round corner leaves out of it is taken off: of a corner
// up to 4.5 sigmas three small gaussians a corner, where what it leaves out has its weight (a whole corner's: its ellipse stretches them), all four corners at once; of a rounder one its edge is nearly straight as
// far as the blur sees, so the pixel goes by how far the edge of its quarter lies, moved in by half of what the edge bends there, which fades where the arc ends and goes on where the next begins.
// Against the sum worked out whole, boxes, pills, circles, ovals and tabs from a third of a sigma to 35: off by 1.5 of 255 at the most, an oval's blunt end by 4
fn boxes_blur(p: vec2f, half: vec2f, sigma: f32, round: BoxRound) -> f32 {
  let k = 0.70710678 / sigma; let e = boxes_erf(vec4f(p.x + half.x, p.x - half.x, p.y + half.y, p.y - half.y) * k); let whole = 0.25 * (e.x - e.y) * (e.z - e.w);
  let x = round.x / sigma; let y = round.y / sigma; let deep = (half - abs(p)) / sigma - 3.0;
  if (deep.x >= max(max(x.x, x.y), max(x.z, x.w)) || deep.y >= max(max(y.x, y.y), max(y.z, y.w)) || max(max(x.x, x.y), max(x.z, x.w)) <= 0.0) { return whole; }
  let r = boxes_r2(round, p) / sigma;
  if (min(r.x, r.y) > 4.5) {
    let q = (abs(p) - half) / sigma + r; let turn = all(q > vec2f(0.0)); let side = q.x - r.x > q.y - r.y; let c = q / r; let m = c / r; let n = max(length(m), 0.000001); let l = length(c);
    let on = smoothstep(vec2f(-1.7), vec2f(1.7), select(q, m / n * r, turn)); let straight = 2.0 * half / sigma - r - vec2f(boxes_r2(round, vec2f(-p.x, p.y)).x, boxes_r2(round, vec2f(p.x, -p.y)).y) / sigma;
    let bend = on + 1.0 - smoothstep(vec2f(-1.7), vec2f(1.7), select(q, m / n * r, turn) + straight); let s = r.x * r.y; let t = n / max(l, 0.000001);
    let far = select(max(q.x - r.x, q.y - r.y), (l - 1.0) / t, turn) + 0.5 * select(select(bend.x * r.y / (r.x * r.x), bend.y * r.x / (r.y * r.y), side), bend.x * bend.y / (s * s * t * t * t), turn);
    return 0.125 * (1.0 - boxes_erf(vec4f(far * 0.70710678)).x) * (1.0 + max(e.x, -e.y)) * (1.0 + max(e.z, -e.w));
  }
  let u = (half.x + vec4f(p.x, -p.x, -p.x, p.x)) / sigma; let v = (half.y + vec4f(p.y, p.y, -p.y, -p.y)) / sigma;
  let a = inverseSqrt(1.0 + 0.0114 * x * x); let b = inverseSqrt(1.0 + 0.0114 * y * y); let c = inverseSqrt(1.0 + 0.0282 * x * x); let d = inverseSqrt(1.0 + 0.0282 * y * y);
  let a0 = (u - 0.1906 * x) * a; let b0 = (v - 0.1906 * y) * b; let a1 = (u - 0.4729 * x) * c; let b1 = v - 0.0497 * y; let a2 = u - 0.0497 * x; let b2 = (v - 0.4729 * y) * d;
  return max(whole - dot(x * y, 0.017905 * a * b * exp(-0.5 * (a0 * a0 + b0 * b0)) + 0.0081328 * (c * exp(-0.5 * (a1 * a1 + b1 * b1)) + d * exp(-0.5 * (a2 * a2 + b2 * b2)))), 0.0);
}
// A shadow is the part of one shape outside another. out: coverage of the piece. q, box, corners: the other shape. Blur the piece for an outer shadow, the hole for an inset. A line has no hole.
fn boxes_shadow(kind: u32, p: vec2f, half: vec2f, sigma: f32, round: BoxRound, q: vec2f, box: vec2f, corners: BoxRound, out: f32, aa: f32) -> f32 {
  let inset = kind == ${DRAWN.inside}u; var ink = out; var hole = 0.0;
  if (kind == ${DRAWN.shadow}u || (inset && sigma <= 0.0)) { hole = boxes_holds(q, box, corners, false, aa); }
  if (hole < 1.0 && sigma > 0.0) {
    var r = round; if (inset) { r = corners; }
    let blur = boxes_blur(select(p, q, inset), select(half, box, inset), sigma, r);
    if (inset) { hole = blur; } else { ink = blur; }
  }
  return ink * (1.0 - hole);
}
// how much of a pixel at t, aa wide, a tile from 0 to its length inks; again: one more stands per on
fn boxes_tiled(t: f32, tile: f32, per: f32, aa: f32, again: bool) -> f32 {
  let one = clamp(0.5 + min(t, tile - t) / aa, 0.0, 1.0);
  return select(one, min(one + clamp(0.5 - (per - t) / aa, 0.0, 1.0), 1.0), again);
}
// A LAYER'S TILING is one form: a tile of its size at its place, and where it is laid again, one more each tile and gap on. Laid once, again, a
// whole count of times and with room between differ only in the tile's size, place and gap. HOW A LAYER LIES IN ITS PANEL is worked by the thread
// (lays.mjs lies), in fours at the four o of the pieces' rows: its first tile's corner from the panel's middle, a tile's size; the room
// between tiles, then a straight gradient's way, a round one's or a cone's middle, or a picture's cell's corner; how long a straight one's line is, a round one's
// radius across over its radius down, a cone's turn, or a cell's size; how many GROUPS its stops are and where the last lies; then a group's four stops, the first the last
// of the group before: their colors, and where each lies, css px along the line (a round one's along its radius across; a cone's in turns). (alone: one tile, the padding box,
// holds each pixel inside that). OF A PIECE IN MOTION each number lies as far on toward the same one of its end row's lie as the piece does: each moves straight.
fn boxes_places(g: u32, far: u32, e: f32) -> vec4f { let at = boxes_lief(g + 1u); if (far == 0u) { return at; } return mix(at, boxes_lief(g + far + 1u), e); }
// THE TURN OF A PLACE y right of and x above a middle. atan2 promises nothing where one of its numbers is 0 (WGSL's own table): an iPhone gives half a turn off at -0, a line one pixel high through
// every cone whose middle lies on a pixel's own. So a place within a thousandth of a pixel of straight above, beside or below is asked a thousandth on, the way the turn goes: a stop there has begun, as css has it
fn boxes_turn(y: f32, x: f32) -> f32 {
  let at = select(vec2f(y, x), select(vec2f(-0.001), vec2f(0.001), vec2f(x, -y) > vec2f(0.0)), abs(vec2f(y, x)) < vec2f(0.001)); return atan2(at.x, at.y);
}
// A GRADIENT IN THREE STEPS, each read by the layer in its tiling (boxes_layer) and by a pixel that answers ahead of the long way (boxes_inks): where a place of its tile lies (boxes_aims, beside the vertex: straight in the place,
// so a vertex hands its pixels that), how far along its line, its radius or its turn that is, and the color there between a group's four stops
fn boxes_grade(what: u32, at: vec2f) -> f32 {
  if (what == ${LAYER.linear}u) { return at.x; } if (what == ${LAYER.radial}u) { return length(at); }
  return fract(boxes_turn(at.x, -at.y) / 6.2831853 + 1.0);
}
fn boxes_stopped(t: f32, at: vec4f, tones: vec4u) -> vec4f {
  let two = t >= at.y; let three = t >= at.z;
  let from = select(select(at.x, at.y, two), at.z, three); let to = select(select(at.y, at.z, two), at.w, three);
  return mix(boxes_pre(select(select(tones.x, tones.y, two), tones.z, three)), boxes_pre(select(select(tones.y, tones.z, two), tones.w, three)), select(clamp((t - from) / max(to - from, 0.000001), 0.0, 1.0), 1.0, t >= to));
}
// a gradient's color over its panel's own, of a pixel its one tile holds: by where in it the pixel lies (at: boxes_aims). (Of five to seven stops, past the fourth: the second group's, which shares it. Of fewer no more is asked: none of their pixels but those at their last stop and past it lies there)
fn boxes_repeat(t: f32, first: f32, last: f32) -> f32 {
  let run = last - first;
  if (run > 0.0) { return t - floor((t - first) / run) * run; }
  return t;
}
fn boxes_graded(c: BoxLaid, lay: u32, at: vec2f) -> vec4f {
  var t = boxes_grade(lay, at); var g = c.own + 3u; var stops = boxes_lief(g + 1u);
  if ((c.how & ${16 << 8}u) != 0u) { t = boxes_repeat(t, stops.x, boxes_lief(c.own + 2u).w); }
  if (t >= stops.w) { if (boxes_lie(c.own + 2u).z == 2u) { g += 2u; stops = boxes_lief(g + 1u); } }
  let y = boxes_stopped(t, stops, boxes_lie(g)); return y * c.seen + c.tone * (1.0 - y.a);
}
// and a picture's, of one tile none of whose pixels reads past its side (lays.mjs insides), by where the vertex says it lies
// Across touching tiles the far edge is in the same atlas cell.
fn boxes_sample(from: vec2f, n: vec2f, t: vec2f, whole: bool, wrap: vec2<bool>) -> vec4f {
  let near = select(clamp(t, vec2f(0.5), n - 0.5), clamp(floor(t), vec2f(0.0), n - 1.0) + 0.5, whole); let over = select(vec2f(0.0), abs(t - near), wrap & vec2<bool>(!whole));
  let texels = vec2f(textureDimensions(boxesPictures)); var c = textureSampleLevel(boxesPictures, linearSampler, (from + near) / texels, 0.0);
  if (any(over > vec2f(0))) {
    let far = n - near;
    c = mix(mix(c, textureSampleLevel(boxesPictures, linearSampler, (from + vec2f(far.x, near.y)) / texels, 0.0), over.x), mix(textureSampleLevel(boxesPictures, linearSampler, (from + vec2f(near.x, far.y)) / texels, 0.0), textureSampleLevel(boxesPictures, linearSampler, (from + far) / texels, 0.0), over.x), over.y);
  }
  return c;
}
fn boxes_pictured(c: BoxLaid) -> vec4f {
  let from = boxes_lief(c.own + 1u).zw; let n = boxes_lief(c.own + 2u).xy; var t = c.p.zw;
  let whole = (c.how & ${128 << 8}u) != 0u;
  let again = vec2<bool>((c.how & ${32 << 8}u) != 0u, (c.how & ${64 << 8}u) != 0u);
  if (whole) { let l = boxes_lief(c.own); let q = c.p.xy - l.xy; t = select(q, q - floor(q / l.zw) * l.zw, again) / l.zw * n; }
  else if (any(again)) { t = select(t, fract(t / n) * n, again); }
  let y = boxes_sample(from, n, t, whole, again); return y * c.seen + c.tone * (1.0 - y.a);
}
fn boxes_layer(p: vec2f, flags: u32, slot: u32, o: u32, aa: f32, inside: bool) -> vec4f {
  let how = flags >> 8u; let what = how & 15u; let groups = boxes_lie(o + 2u).z; var l0 = boxes_lief(o); var l1 = boxes_lief(o + 1u); var more = boxes_lief(o + 2u); var far = 0u; var e = 0.0;
  if ((flags & ${MOVING}u) != 0u) {
    let to = boxesPieces[slot].w[${R_LAST}]; let end = boxesPieces[to.x].w[${R_HOW}].y; e = bitcast<f32>(boxes_word(to.y)); far = end - o;
    l0 = mix(l0, boxes_lief(end), e); l1 = mix(l1, boxes_lief(end + 1u), e); more = mix(more, boxes_lief(end + 2u), e);
  }
  var tp = p - l0.xy; let tile = l0.zw; let gap = l1.xy; let per = tile + gap; var seen = 1.0;
  let again = vec2<bool>((how & 32u) != 0u, (how & 64u) != 0u);
  let alone = inside && what != ${LAYER.picture}u && (how & 128u) != 0u;
  if (!alone) { tp = select(tp, tp - floor(tp / per) * per, again); }
  if (!alone && (!again.x || gap.x > 0.0)) { seen *= boxes_tiled(tp.x, tile.x, per.x, aa, again.x); }
  if (!alone && (!again.y || gap.y > 0.0)) { seen *= boxes_tiled(tp.y, tile.y, per.y, aa, again.y); }
  if (seen <= 0.0) { return vec4f(0.0); }
  if (what == ${LAYER.picture}u) {
    return boxes_sample(l1.zw, more.xy, tp / tile * more.xy, (how & 128u) != 0u, again & (gap <= vec2f(0))) * seen;
  }
  var t = boxes_grade(what, boxes_aims(what, tp, tile, l1, more));
  // between the last stop before t and the next
  var g = o + 3u; var at = boxes_places(g, far, e);
  if ((how & 16u) != 0u) { t = boxes_repeat(t, at.x, more.w); }
  for (var i = 1u; i < 256u && i < groups && t >= at.w; i++) { g += 2u; at = boxes_places(g, far, e); }
  return boxes_stopped(t, at, boxes_lie(g)) * seen;
}
// ---- a frame picture (border-image) ----
// A FRAME'S NINE PARTS ARE ONE FORM TAKEN ALONG EACH WAY ALONE: a pixel lies in the lead border, in the trail border or between
// them, and reads the picture's lead corner, its trail corner or its middle there. A middle laid again (Chromium's
// NinePieceImagePainter) is a row of tiles, each as long as its side's border makes it (grain): from the run's middle (how 1); a
// whole count of times (2); or as many as fit whole, the room left shared (3). Chromium keeps one such tile with its room as a
// picture a whole count of pixels long and lays that again by its nearest texels: two texels of that kept tile are read.
//   u   where those two lie in the frame's picture, texels   w   how much of the second
//   a   how much each is seen: none in the room between tiles, or where the part is not drawn
struct BoxNine { u: vec2f, a: vec2f, w: f32 }
fn boxes_nine(at: f32, size: f32, lead: f32, trail: f32, s0: f32, s1: f32, n: f32, how: u32, grain: f32, dense: f32) -> BoxNine {
  var o: BoxNine;
  if (at < lead) { o.u = vec2f(clamp(at / lead * s0, 0.5, max(s0 - 0.5, 0.5))); o.a = vec2f(select(0.0, 1.0, s0 > 0.0), 0.0); return o; }
  if (at > size - trail) { o.u = vec2f(clamp(n - (size - at) / trail * s1, min(n - s1 + 0.5, n - 0.5), n - 0.5)); o.a = vec2f(select(0.0, 1.0, s1 > 0.0), 0.0); return o; }
  let run = size - lead - trail; let mid = n - s0 - s1;
  if (run <= 0.0 || mid <= 0.0) { return o; }
  if (how == 0u) { o.u = vec2f(clamp(s0 + (at - lead) / run * mid, s0 + 0.5, n - s1 - 0.5)); o.a = vec2f(1.0, 0.0); return o; }
  // laid again: lengths in the picture's pixels. tile: one's length; start: where the first begins; gap: the room after each
  let all = run * dense; var tile = mid * grain * dense; var start = 0.0; var gap = 0.0;
  if (how == 2u) { tile = all / max(floor(all / tile + 0.5), 1.0); }
  else if (how == 1u) { start = (all - tile) * 0.5; }
  else { let count = floor(all / tile); if (count < 1.0) { return o; } gap = (all - tile * count) / (count + 1.0); start = gap; }
  // kept: the texels of the kept tile and its room; wraps: more than one of it shows
  let per = tile + gap; let kept = ceil(per - 0.001); let wraps = start > 0.0 || all > start + per; var x = (at - lead) * dense - start;
  if (wraps) { x = x - floor(x / per) * per; }
  let t = x * kept / per - 0.5; var i = vec2f(floor(t), floor(t) + 1.0); o.w = t - i.x;
  i = select(clamp(i, vec2f(0.0), vec2f(kept - 1.0)), i - floor(i / kept) * kept, wraps);
  // texel i of the kept tile holds the picture's middle as it lies at i + 0.5 of the kept texels; the tile's far edge is soft
  o.u = clamp(s0 + (i + 0.5) * (per / kept) / tile * mid, vec2f(s0 + 0.5), vec2f(n - s1 - 0.5)); o.a = clamp(tile * kept / per - i, vec2f(0.0), vec2f(1.0));
  return o;
}
// ---- a border ----
// A BORDER'S PIXEL, as Chromium paints one (BoxBorderPainter): FOUR SIDES, EACH A SHAPE IN ITS OWN COLOR, CUT WHERE IT MEETS THE
// SIDE BESIDE IT AND LAID OVER THOSE PAINTED BEFORE IT.
//   where  its band of the rim. A round box's side whose inner edge bends at either end, or whose line shows that edge
//          (double, groove, ridge), is BENT: the whole rim between its two cuts; any other is STRAIGHT: its band from end to end.
//   line   inset, outset: lit or dark by its side. Groove, ridge: the same twice, by halves. Double: its outer and inner thirds
//          (the border box drawn in by that part of each width). Dashed, dotted: along its middle: a straight side's
//          from end to end; a bent side's along the ring the whole border's middle makes.
//   cut    where two sides meet, the line from the box's corner through the padding box's. A bent side is always cut; a
//          straight one only where colors differ or the lines ask it, and not where the side beside it is painted over
//          it whole. A cut between two colors is soft, one between sides of one color hard.
//   order  the fainter side first; then dotted, dashed and double before inset, outset, groove and ridge before solid; then top,
//          bottom, right, left. A later side takes its part of a pixel from the one before.
// Lengths are the picture's pixels of the box's own space: Chromium's rules are in whole pixels.

// the gap between dashes that lays a whole count of them along a run, nearest the gap asked (Chromium's
// SelectBestDashGap); shut: the run is a ring
fn boxes_gap(run: f32, dash: f32, gap: f32, shut: bool) -> f32 {
  let few = floor(select(run + gap, run, shut) / (dash + gap)); let many = few + 1.0;
  let lo = (run - few * dash) / max(select(few - 1.0, few, shut), 0.0001); let hi = (run - many * dash) / max(select(many - 1.0, many, shut), 0.0001);
  return select(hi, lo, hi <= 0.0 || abs(lo - gap) < abs(hi - gap));
}
// a line's dashes: x one's length, y from one's start to the next's (Chromium's StyledStrokeData): 3 dashed: two widths long a
// width apart, three and two under three pixels wide, the gap fitted to the run; 4 dotted: a width long a width apart, not fitted;
// round dots (over three pixels wide): y from middle to middle, a width apart as near as lays a whole count, less a hundredth
fn boxes_dash(line: u32, w: f32, run: f32, shut: bool) -> vec2f {
  var dash = w; var gap = w; let round = line == 4u && w > 3.0;
  if (line == 3u) { dash = w * select(3.0, 2.0, w >= 3.0); gap = w * select(2.0, 1.0, w >= 3.0); }
  if (round) { if (run < w * 2.0) { return vec2f(w * 2.0); } }
  else {
    if (run <= dash * 2.0) { return vec2f(run + 2.0, run + 4.0); }
    let two = dash * 2.0 + gap * select(1.0, 2.0, shut);
    if (run <= two) { return vec2f(dash, dash + gap) * (run / two); }
  }
  if (round || line == 3u) { gap = boxes_gap(run, dash, gap, shut); }
  if (round) { return vec2f(gap + w - 0.01); }
  return vec2f(dash, dash + gap);
}
// how much of a pixel g long at s a stretch from a to b inks
fn boxes_span(s: f32, g: f32, a: f32, b: f32) -> f32 { return max(min(s + g * 0.5, b) - max(s - g * 0.5, a), 0.0) / g; }
// how much of a pixel g long at s a row of dashes inks: each d.x long, one each d.y, from 0 to run
fn boxes_dashes(s: f32, g: f32, d: vec2f, run: f32) -> f32 {
  let a = clamp(s - g * 0.5, 0.0, run); let b = clamp(s + g * 0.5, 0.0, run); let na = floor(a / d.y); let nb = floor(b / d.y);
  return ((nb - na) * d.x + min(b - nb * d.y, d.x) - min(a - na * d.y, d.x)) / g;
}
// how much of a pixel a STRAIGHT side's dashes or dots ink: w its width, run its length, s the pixel's place along
// it, e its depth under the outer edge, g its length, d the side's boxes_dash
fn boxes_line(line: u32, w: f32, run: f32, s: f32, e: f32, g: f32, d: vec2f) -> f32 {
  if (line == 4u && w > 3.0) {
    // round dots, the first and last a half width in from the ends
    let n = clamp(floor((s - w * 0.5) / d.y + 0.5), 0.0, floor(max(run - w, 0.0) / d.y));
    return clamp(0.5 - (length(vec2f(s - (w * 0.5 + n * d.y), e - w * 0.5)) - w * 0.5) / g, 0.0, 1.0);
  }
  if (line == 3u) { return boxes_dashes(s, g, d, run); }
  // Square dots a width apart, a whole dot at each end whatever the run (Chromium's EnforceDotsAtEndpoints): by what the run
  // leaves over, a dot of its own at the start (dot0 long) and the end (dot1), and the row between (row0 to row1).
  let r = run - floor(run / (w * 2.0)) * w * 2.0; var dot0 = 0.0; var row0 = 0.0; var dot1 = 0.0; var row1 = run;
  if (w < 1.5) { if (r < 0.5) { dot0 = 2.0; row0 = 3.0; } }
  else if (w < 2.5) { if (r < 1.5) { dot0 = 2.0; row0 = 3.0; } else if (r > 2.5) { dot0 = 2.0; row0 = 5.0; } if (r < 0.5) { dot1 = 2.0; row1 = run - 3.0; } }
  else if (r < 0.5) { dot0 = 4.0; row0 = 7.0; dot1 = 4.0; row1 = run - 5.0; }
  else if (r < 2.5) { dot0 = 3.0; row0 = 5.0; if (r < 1.5) { dot1 = 3.0; row1 = run - 4.0; } }
  else if (r > 3.5) { dot0 = 3.0; row0 = 7.0; if (r > 4.5) { dot1 = 3.0; row1 = run - 4.0; } }
  return min(boxes_span(s, g, 0.0, dot0) + boxes_span(s, g, run - dot1, run) + boxes_dashes(s - row0, g, d, max(row1 - row0, 0.0)), 1.0);
}
// ---- the ring a round box's border's middle makes (BoxRound of boxes_mids its corners' radii) ----
// It runs as Skia draws it, from the top side's start with the clock: top, the top right arc, right, on to the top left arc.
//   lo hi   its box, from the border box's corner   ax ay   its corners' radii
//   arcs    each corner's arc as Skia measures it (its row says it: lays.mjs arc)   lens   its straight stretches: top, right, bottom, left
//   run     its whole length
struct BoxRing { lo: vec2f, hi: vec2f, ax: vec4f, ay: vec4f, arcs: vec4f, lens: vec4f, run: f32 }
fn boxes_ring(l: BoxInk, rx: vec4f, ry: vec4f) -> BoxRing {
  var t: BoxRing; let dense = l.dense; let c = floor(l.wide * dense * 0.5 + 0.001); let r = boxes_mids(rx, ry, l.wide, dense);
  t.lo = vec2f(c.w, c.x); t.hi = l.half * 2.0 * dense - vec2f(c.y, c.z); t.ax = r.x; t.ay = r.y; t.arcs = vec4f(boxes_g(l.slot, ${R_TEX}u).zw, boxes_g(l.slot, ${R_TEX + 1}u).xy);
  t.lens = vec4f(t.hi.x - t.ax.y - t.lo.x - t.ax.x, t.hi.y - t.ay.z - t.lo.y - t.ay.y, t.hi.x - t.ax.z - t.lo.x - t.ax.w, t.hi.y - t.ay.w - t.lo.y - t.ay.x);
  t.run = t.lens.x + t.lens.y + t.lens.z + t.lens.w + t.arcs.x + t.arcs.y + t.arcs.z + t.arcs.w;
  return t;
}
// an arc of radii a: f the angle from where it meets the level side (u = a.x sin f, a.y cos f from its middle). boxes_arc: its
// length from there to f, by eight points of Gauss; boxes_foot: the f it lies nearest a point u at; boxes_angle: the f a length along it lies at
fn boxes_arc2(a: vec2f, f: f32, x: f32) -> f32 { let lo = f * 0.5 * (1.0 - x); let hi = f * 0.5 * (1.0 + x); return length(a * vec2f(cos(lo), sin(lo))) + length(a * vec2f(cos(hi), sin(hi))); }
fn boxes_arc(a: vec2f, f: f32) -> f32 {
  var x = array<f32, 4>(0.1834346425, 0.5255324099, 0.7966664774, 0.9602898565); var w = array<f32, 4>(0.3626837834, 0.3137066459, 0.2223810345, 0.1012285363);
  var s = 0.0; for (var i = 0; i < 4; i++) { s += w[i] * boxes_arc2(a, f, x[i]); }
  return s * f * 0.5;
}
fn boxes_foot(a: vec2f, u: vec2f) -> f32 {
  var f = boxes_turn(u.x * a.y, u.y * a.x); let k = a.x * a.x - a.y * a.y;
  for (var i = 0; i < 4; i++) { let s = sin(f); let c = cos(f); let d = k * (c * c - s * s) + u.x * a.x * s + u.y * a.y * c; if (abs(d) < 0.000001) { break; } f = clamp(f - (k * s * c - u.x * a.x * c + u.y * a.y * s) / d, 0.0, 1.5707963); }
  return f;
}
// how far along a corner's arc the point at angle f lies from its upright end, as a part of its length, as Skia measures
// and so as Chromium lays dashes: by the arc's chords (lays.mjs arc), and along a chord by the conic's own count t
fn boxes_part(a: vec2f, f: f32) -> f32 {
  let t = clamp(0.5 + 0.5 * tan((0.78539816 - f) * 0.5) / 0.41421356, 0.0, 1.0); var t0 = 0.0; var t1 = 1.0;
  for (var i = 0; i < 8; i++) {
    let p0 = boxes_bow(a, t0); let p1 = boxes_bow(a, t1); let mid = (t0 + t1) * 0.5; let d = abs(boxes_bow(a, mid) - (p0 + p1) * 0.5);
    if (max(d.x, d.y) <= 0.5) { break; }
    if (t < mid) { t1 = mid; } else { t0 = mid; }
  }
  var whole = 0.0; var d = vec2f(0.0);
  for (var n = 0u; n < 3u; n++) { let l = boxes_arc(a, select(0.78539816 - 2.0 * atan(0.41421356 * (2.0 * select(t1, t0, n == 1u) - 1.0)), 1.5707963, n == 0u)); if (n == 0u) { whole = l; } else if (n == 1u) { d.x = 1.0 - l / whole; } else { d.y = 1.0 - l / whole; } }
  return mix(d.x, d.y, (t - t0) / (t1 - t0));
}
fn boxes_angle(a: vec2f, along: f32, whole: f32) -> f32 {
  var f = 1.5707963 * along / max(whole, 0.000001);
  for (var i = 0; i < 3; i++) { f = clamp(f - (boxes_arc(a, f) - along) / max(length(a * vec2f(cos(f), sin(f))), 0.000001), 0.0, 1.5707963); }
  return f;
}
// boxes_along: where along the ring a pixel at P lies, by each stretch that passes its corner k (0 top left, with the clock):
// s.x by the corner's arc, s.y by the level side's line, s.z by the upright side's; w: how far off that stretch lies (a line
// reaches half its stroke's width); dx, dy: how far along the ring a pixel across and down takes each (outside an arc, less)
struct BoxAlong { s: vec3f, w: vec3f, dx: vec3f, dy: vec3f }
fn boxes_along(t: BoxRing, P: vec2f, k: u32) -> BoxAlong {
  var o: BoxAlong; o.w = vec3f(1e9); let a = vec2f(t.ax[k], t.ay[k]); let left = k == 0u || k == 3u; let top = k < 2u;
  // u: from the arc's middle toward the box's corner; flip: u's two ways in the box's own
  let flip = vec2f(select(1.0, -1.0, left), select(1.0, -1.0, top));
  let u = (P - vec2f(select(t.hi.x - a.x, t.lo.x + a.x, left), select(t.hi.y - a.y, t.lo.y + a.y, top))) * flip;
  // start: where the corner's arc begins; fore: it runs from the level side to the upright one, and the ring with it
  let s3 = t.lens.x + t.arcs.y + t.lens.y; let start = select(select(s3, s3 + t.arcs.z + t.lens.z, k == 3u), select(t.run - t.arcs.x, t.lens.x, k == 1u), top);
  let fore = (k & 1u) == 1u; let arc = t.arcs[k]; let way = select(-1.0, 1.0, fore);
  if (u.x > 0.0 && u.y > 0.0) {
    var part = 0.0;
    if (a.x > 0.0) {
      // bend: how far off the middle lies that the arc bends about there; off: how far outside the arc the pixel lies
      let f = boxes_foot(a, u); let on = a * vec2f(sin(f), cos(f)); let lie = a * vec2f(cos(f), -sin(f)); let speed = length(lie); let bend = speed * speed * speed / (a.x * a.y);
      let off = dot(u - on, normalize(vec2f(a.y * sin(f), a.x * cos(f)))); let stride = lie / speed * flip * (way * bend / max(bend + off, bend * 0.25));
      o.dx.x = stride.x; o.dy.x = stride.y; part = 1.0 - boxes_part(a, f);
    }
    o.s.x = start + arc * select(1.0 - part, part, fore); o.w.x = 0.0;
  }
  if (u.x <= 0.0) { o.s.y = select(start + arc - u.x, start + u.x, fore); o.w.y = abs(u.y - a.y); o.dx.y = way * flip.x; }
  if (u.y <= 0.0) { o.s.z = select(start + u.y, start + arc - u.y, fore); o.w.z = abs(u.x - a.x); o.dy.z = -way * flip.y; }
  o.s = o.s - floor(o.s / t.run) * t.run;
  return o;
}
fn boxes_spot(t: BoxRing, s: f32) -> vec2f {
  var d = s;
  if (d < t.lens.x) { return vec2f(t.lo.x + t.ax.x + d, t.lo.y); }
  d -= t.lens.x;
  // k: the corner the spot lies on; part: how far along its arc
  var k = 1u; var part = 0.0;
  if (d < t.arcs.y) { part = d / t.arcs.y; }
  else {
    d -= t.arcs.y;
    if (d < t.lens.y) { return vec2f(t.hi.x, t.lo.y + t.ay.y + d); }
    d -= t.lens.y;
    if (d < t.arcs.z) { k = 2u; part = 1.0 - d / t.arcs.z; }
    else {
      d -= t.arcs.z;
      if (d < t.lens.z) { return vec2f(t.hi.x - t.ax.z - d, t.hi.y); }
      d -= t.lens.z;
      if (d < t.arcs.w) { k = 3u; part = d / t.arcs.w; }
      else {
        d -= t.arcs.w;
        if (d < t.lens.w) { return vec2f(t.lo.x, t.hi.y - t.ay.w - d); }
        d -= t.lens.w; k = 0u; part = 1.0 - d / max(t.arcs.x, 0.000001);
      }
    }
  }
  let a = vec2f(t.ax[k], t.ay[k]); let whole = boxes_arc(a, 1.5707963); let f = boxes_angle(a, part * whole, whole);
  return vec2f(select(t.lo.x + a.x - a.x * sin(f), t.hi.x - a.x + a.x * sin(f), k == 1u || k == 2u), select(t.lo.y + a.y - a.y * cos(f), t.hi.y - a.y + a.y * cos(f), k >= 2u));
}
// how much of a pixel at P a BENT side's dashes or dots ink: laid along the ring from its start, for the whole count of pixels
// Chromium takes its length to be: d its boxes_dash of that
fn boxes_curve(line: u32, w: f32, t: BoxRing, P: vec2f, at: BoxAlong, reach: f32, g: f32, d: vec2f) -> f32 {
  var v = 0.0;
  if (line == 4u && w > 3.0) {
    // round dots: the nearest by each stretch, then the ring's first where one met its last, close by
    let last = floor((t.run - 0.0001) / d.y); var ends = false;
    for (var i = 0; i < 4; i++) {
      var n = 0.0;
      if (i < 3) { if (at.w[i] > reach) { continue; } n = clamp(floor(at.s[i] / d.y + 0.5), 0.0, last); ends = ends || n == last; }
      else if (!ends) { break; }
      v = max(v, clamp(0.5 - (distance(P, boxes_spot(t, n * d.y)) - w * 0.5) / g, 0.0, 1.0));
    }
    return v;
  }
  // dashes: one each d.y along the ring, the last cut short where the ring closes on its first: the turn before, its own, the next
  for (var i = 0; i < 3; i++) {
    if (at.w[i] > reach) { continue; }
    let gi = g * length(vec2f(at.dx[i], at.dy[i])); var on = 0.0;
    for (var turn = -1; turn < 2; turn++) { on += boxes_dashes(at.s[i] + f32(turn) * t.run, gi, d, t.run); }
    v = max(v, min(on, 1.0));
  }
  return v;
}
// Chromium's Color::Light, and the light and dark of a side of inset, outset, groove or ridge (CalculateInsetOutsetColor): a
// color too dark to darken is lightened once and twice; one nearly white is kept for the lit side. c: its alpha not multiplied in
fn boxes_lit(k: vec3f) -> vec3f { let v = max(k.r, max(k.g, k.b)); if (v <= 0.0) { return vec3f(0.32941177); } return floor(k * (min(1.0, v + 0.33) / v) * 255.99998) / 255.0; }
struct BoxTones { lit: vec4f, dark: vec4f }
fn boxes_tones(c: vec4f) -> BoxTones {
  let k = c.rgb; let v = max(k.r, max(k.g, k.b)); let glow = dot(select(pow((k + 0.055) / 1.055, vec3f(2.4)), k / 12.92, k <= vec3f(0.04045)), vec3f(0.2126, 0.7152, 0.0722));
  // the two bounds are the glows of rgb(32, 32, 32) and rgb(235, 235, 235), each taken with those two colors' own side
  let once = boxes_lit(k);
  if (glow <= 0.0148) { return BoxTones(vec4f(boxes_lit(once), c.a), vec4f(once, c.a)); }
  return BoxTones(vec4f(select(once, k, glow > 0.8348), c.a), vec4f(floor(k * (max(v - 0.33, 0.0) / v) * 255.99998) / 255.0, c.a));
}
// how far p lies outside the border box drawn in by ins on each side (top right bottom left), its corners' radii less by as much;
// filled: it is the outer edge of a shape Chromium fills whole
fn boxes_in(l: BoxInk, rx: vec4f, ry: vec4f, ins: vec4f, filled: bool) -> f32 {
  let h = l.half - vec2f(ins.w + ins.y, ins.x + ins.z) * 0.5; if (h.x <= 0.0 || h.y <= 0.0) { return 1000000.0; }
  let p = l.p - vec2f(ins.w - ins.y, ins.x - ins.z) * 0.5; let ix = max(rx - ins.wyyw, vec4f(0.0)); let iy = max(ry - ins.xxzz, vec4f(0.0));
  return boxes_edge(p, h, max(boxes_r2(l.round, p) - boxes_in4(ins, p), vec2f(0.0)), filled && !(all(ix == vec4f(ix.x)) && all(iy == vec4f(ix.x))));
}
// what is so of four sides, a bit a side. A vector of bools is never read by an index: a Qualcomm's compiler ends the GPU's process
fn boxes_sides(are: vec4<bool>) -> u32 { return dot(vec4u(are), vec4u(1u, 2u, 4u, 8u)); }
fn boxes_of(sides: u32, i: u32) -> bool { return ((sides >> i) & 1u) == 1u; }
// how side i is cut where it meets side o at corner k (Chromium's ComputeMiter): 0 not, 1 softly, 2 hard. A straight side
// is not cut by one of no width, nor by one of its color and its line that is no double, groove or ridge.
fn boxes_cut(l: BoxInk, lines: vec4u, ranks: vec4u, shown: u32, i: u32, o: u32, k: u32, curved: bool) -> u32 {
  let line = lines[i]; let same = boxes_of(shown, o) && l.tint[i] == l.tint[o] && !(line >= 6u && (k == 1u || k == 3u));
  if (curved) { return select(1u, 2u, same); }
  if (l.wide[o] <= 0.0 || (boxes_of(shown, o) && ranks[o] > ranks[i] && (lines[o] == 2u || lines[o] >= 6u))) { return 0u; }
  if (!same) { return 1u; }
  return select(2u, 0u, line == lines[o] && line != 5u && line != 6u && line != 7u);
}
`;





const ASKS = `var how = c.how; var jx0 = vec2f(0.0); var jy0 = vec2f(0.0); var reach0 = vec2f(c.eye);
  if ((how & ${PLAIN | (1 << 28)}u) == 0u) { jx0 = dpdx(c.p.xy); jy0 = dpdy(c.p.xy); reach0 = boxes_reach(dpdx(c.cut), dpdy(c.cut)); }
  if ((how & ${SQUARE | (1 << 28)}u) == ${SQUARE}u && all(abs(c.cut) + reach0.xxyy < bitcast<vec4f>(boxesPieces[c.slot].w[${R_CH}]))) { how |= ${1 << 26}u; }`;
const cutting = (cutsFn) => `
  let plain = (how & ${PLAIN}u) != 0u; let plane = (how & (1u << 28u)) != 0u; let eye = select(1.0, c.eye, plane); let p = c.p / eye;
  let jx = select(jx0, dpdx(p.xy), plane); let jy = select(jy0, dpdy(p.xy), plane); let aa = select(max(max(length(jx), length(jy)), 0.000001), c.eye, plain);
  let upright = plain || (!plane && abs(jx.y) + abs(jy.x) <= 0.00001 * (abs(jx.x) + abs(jy.y)));
  var seen = 1.0;
  if ((how & (1u << 26u)) == 0u) {
    let cut = c.cut / select(vec4f(1.0), vec4f(eye), (vec4u(how) & vec4u(${SQUARE}u, ${SQUARE}u, ${1 << 27}u, ${1 << 27}u)) == vec4u(0u)); let reach = select(max(select(reach0, boxes_reach(dpdx(cut), dpdy(cut)), plane), vec2f(0.000001)), vec2f(c.eye), plain);
    let r = boxesPieces[c.slot].w[${R_CUTS}]; let h = boxes_moved(how, c.slot, ${R_CH}u);
    for (var k = 0u; k < 2u; k++) { let a = k == 0u; seen *= ${cutsFn}(select(cut.zw, cut.xy, a), select(h.zw, h.xy, a), select(r.zw, r.xy, a), select(reach.y, reach.x, a)); }
  }`;

const coverage = `
fn boxes_shape(c: BoxLaid) -> f32 {
  let deep = c.half.xy - abs(c.p.xy);
  if ((c.how & ((1u << 26u) | (1u << 28u))) == (1u << 26u) && min(deep.x, deep.y) >= c.half.z && max(deep.x, deep.y) >= c.half.w) { return c.tone.a; }
  return boxes_shape_mid(c);
}
// Coverage from the panel and every ancestor that clips it.
fn boxes_shape_mid(c: BoxLaid) -> f32 {
  ${ASKS}
  ${cutting("boxes_cuts")}
  if (seen > 0.0 && (how & ${(1 << 27) | (1 << 28)}u) != ${1 << 27}u) {
    let round = boxes_rounds(boxesPieces[c.slot].w[${R_ROUND}]);
    if (upright) { seen *= boxes_holds(p.xy, c.half.xy, round, (how & ${SLOPE}u) != 0u, aa); } else { seen *= boxes_covers(boxes_far3(p.xy, c.half.xy, boxes_r2(round, p.xy)), jx, jy); }
  }
  return c.tone.a * seen;
}
`;

const border = (mid) => {
  const s = mid ? "_mid" : "";
  return `
${mid ? "" : `fn boxes_corner(o: u32, i: u32, half: vec2f) -> vec2f { let q = boxes_i4(o + ${SHAPE_HEAD}u + i * 4u); return q.xz + (q.yw * 2.0 - 1.0) * half; }`}
fn boxes_cuts${s}(p: vec2f, half: vec2f, r: vec2u, aa: f32) -> f32 {
  let o = r.x; if (half.x >= ${FARTHER / 2}.0) { return 1.0; }
  if (half.x >= 0.0) { if (o == 65537u) { return select(0.0, 1.0, all(abs(p) < half)); } return boxes_holds(p, half, boxes_rounds(r.xyxy), false, aa); }
  let h = vec2f(-half.x, half.y);
  let core = h * (vec2f(vec2u(r.y & 32767u, (r.y >> 16u) & 32767u)) / 32768.0);
  ${mid ? "return select(0.0, f32(r.y >> 31u), all(abs(p) < core));" : `
  if (all(abs(p) + aa < core)) { return f32(r.y >> 31u); }
  let n = boxes_iu(o);
  if (boxes_iu(o + 2u) == ${SHAPE.ellipse}u) { let e = boxes_corner(o, 0u, h) + h; let k = (p - boxes_corner(o, 1u, h)) / max(e, vec2f(0.000001)); return clamp(0.5 - (dot(k, k) - 1.0) / (2.0 * max(length(k / max(e, vec2f(0.000001))), 0.000001)) / aa, 0.0, 1.0); }
  var d = 1000000000.0; var turns = 0; var b = boxes_corner(o, n - 1u, h); let by = boxes_iu(o + ${SHAPE_HEAD}u + n * 4u);
  for (var j = 0u; j < n; j += by) {
    let m = min(j + by, n); let y = boxes_corner(o + 1u, n + j / by, h.yy);
    if (p.y < y.x - aa || p.y > y.y + aa) { b = boxes_corner(o, m - 1u, h); continue; }
    for (var i = j; i < m; i++) {
      let a = boxes_corner(o, i, h); let e = b - a; let v = p - a; let q = v - e * clamp(dot(v, e) / max(dot(e, e), 0.000001), 0.0, 1.0); let side = e.x * v.y - e.y * v.x;
      d = min(d, dot(q, q)); if (a.y <= p.y) { if (b.y > p.y && side > 0.0) { turns++; } } else if (b.y <= p.y && side < 0.0) { turns--; } b = a;
    }
  }
  let inside = select(turns != 0, (turns & 1) != 0, boxes_iu(o + 2u) == ${SHAPE.evenodd}u);
  return clamp(0.5 + select(-1.0, 1.0, inside) * sqrt(d) / aa, 0.0, 1.0);`}
}
fn boxes_border${s}(l: BoxInk, aa: f32, out: f32, inner: f32, one: bool, filled: bool) -> vec4f {
  let bw = l.wide; let dense = l.dense; let g = aa * dense; let rx = l.round.x; let ry = l.round.y;
  let ih = l.half - vec2f(bw.w + bw.y, bw.x + bw.z) * 0.5; let q = l.p - vec2f(bw.w - bw.y, bw.x - bw.z) * 0.5;
  let deep = vec4f((-ih.y - q.y) / max(bw.x, 0.000001), (q.x - ih.x) / max(bw.y, 0.000001), (q.y - ih.y) / max(bw.z, 0.000001), (-ih.x - q.x) / max(bw.w, 0.000001)) + select(vec4f(-1000000.0), vec4f(0.0), bw > vec4f(0.0));
  let pair = vec2u(select(0u, 2u, q.y > 0.0), select(3u, 1u, q.x > 0.0)); let k = select(select(0u, 1u, pair.y == 1u), select(3u, 2u, pair.y == 1u), pair.x == 2u);
  let lines = (vec4u(l.lines) >> vec4u(0u, 4u, 8u, 12u)) & vec4u(15u); let round = any(max(rx, ry) > vec4f(0.0));
  let bent = boxes_sides((rx - bw.wyyw > vec4f(0.0)) | (ry - bw.xxzz > vec4f(0.0)));
  let W = floor(bw * dense + 0.5); let P = (l.p + l.half) * dense; let size = l.half * 2.0 * dense;
  let glass = vec4f(unpack4x8unorm(l.tint.x).a, unpack4x8unorm(l.tint.y).a, unpack4x8unorm(l.tint.z).a, unpack4x8unorm(l.tint.w).a);
  let shows = (bw > vec4f(0.0)) & (glass > vec4f(0.0)) & (lines >= vec4u(2u)); let shown = boxes_sides(shows);
  var thirds = vec2f(0.0, 1.0); var half = 0.0;
  ${mid ? "" : `let third = floor((W + 1.0) / 3.0); let twice = any(lines == vec4u(5u)); let halved = any((lines == vec4u(6u)) | (lines == vec4u(7u)));
  for (var n = 0u; n < 3u; n++) {
    if ((n < 2u && twice) || (n == 2u && halved)) {
      let v = clamp(0.5 - boxes_in(l, rx, ry, select(select(third, W - third, n == 1u), select(floor(W * 0.5), ceil(W * 0.5), vec4<bool>(!round, false, false, !round)), n == 2u) / dense, n == 1u && filled) / aa, 0.0, 1.0);
      if (n == 0u) { thirds.x = v; } else if (n == 1u) { thirds.y = v; } else { half = v; }
    }
  }`}
  if (one) { let c = unpack4x8unorm(l.tint.x); return vec4f(c.rgb * c.a, c.a) * (out * (1.0 - inner) * select(1.0, 1.0 - thirds.x + thirds.y, lines.x == 5u)); }
  ${mid ? "" : `let wavy = boxes_sides(((lines == vec4u(3u)) | (lines == vec4u(4u))) & shows) & (bent | (bent >> 1u) | (bent << 3u));
  var ring: BoxRing; var at: BoxAlong; if (boxes_of(wavy, pair.x) || boxes_of(wavy, pair.y)) { ring = boxes_ring(l, rx, ry); at = boxes_along(ring, P, k); }`}
  let ranks = ((l.tint >> vec4u(24u)) << vec4u(8u)) | select(select(vec4u(16u), vec4u(32u), lines >= vec4u(6u)), vec4u(48u), lines == vec4u(2u)) | vec4u(0u, 2u, 1u, 3u);
  var tone: array<vec4f, 2>; var cover: array<f32, 2>; var cut: array<u32, 2>; var slack: array<f32, 2>; var over: array<vec4f, 2>; var again: array<f32, 2>;
${[0, 1].map((j) => `  {
    let i = pair[${j}]; let o = pair[${1 - j}]; let line = lines[i]; var c = unpack4x8unorm(l.tint[i]); var v = 0.0;
    let curved = round && (line == 5u || line == 6u || line == 7u || boxes_of(bent, i) || boxes_of(bent, (i + 1u) & 3u));
    if (boxes_of(shown, i)) {
      v = select(out * clamp(0.5 + deep[i] * bw[i] / aa, 0.0, 1.0) * select(1.0, 1.0 - inner, round), out * (1.0 - inner), curved);
    }
    cut[${j}] = boxes_cut(l, lines, ranks, shown, i, o, k, curved);
    ${mid ? `slack[${j}] = select(-0.02, 0.02, curved);
    if (line == 3u && !round) { v *= boxes_dashes(P.${"xy"[j]}, g, boxes_dash(3u, W[i], size.${"xy"[j]}, false), size.${"xy"[j]}); }` : `slack[${j}] = select(select(-0.02, 0.08, cut[${j}] != boxes_cut(l, lines, ranks, shown, i, o ^ 2u, select(3u - k, k ^ 1u, i == 0u || i == 2u), curved)), 0.02, curved);`}
    tone[${j}] = vec4f(c.rgb * c.a, c.a); cover[${j}] = v;
  }`).join("\n")}
  ${mid ? "" : `for (var j = 0u; j < 2u; j++) {
    let i = pair[j]; let line = lines[i]; if (!boxes_of(shown, i) || line < 3u) { continue; }
    let curved = round && (line == 5u || line == 6u || line == 7u || boxes_of(bent, i) || boxes_of(bent, (i + 1u) & 3u));
    if (line == 5u) { cover[j] *= 1.0 - thirds.x + thirds.y; }
    else if (line >= 6u) {
      let lead = select(line == 6u, line == 8u, line >= 8u) == (i == 0u || i == 3u); let t = boxes_tones(unpack4x8unorm(l.tint[i])); var c = select(t.lit, t.dark, lead);
      if (line < 8u) { let t1 = select(t.dark, t.lit, lead); if (curved) { over[j] = vec4f(t1.rgb * t1.a, t1.a); again[j] = half; } else { c = mix(c, t1, half); } }
      tone[j] = vec4f(c.rgb * c.a, c.a);
    }
    else {
      let level = i == 0u || i == 2u; let run = select(select(size.y, size.x, level), floor(ring.run), curved); let d = boxes_dash(line, W[i], run, curved);
      if (curved) { cover[j] *= boxes_curve(line, W[i], ring, P, at, 1.1 * max(W[i], max(W[(i + 1u) & 3u], W[(i + 3u) & 3u])), g, d); }
      else { cover[j] *= boxes_line(line, W[i], run, select(P.y, P.x, level), (1.0 - deep[i]) * W[i], g, d); }
    }
  }`}
  let edge = (deep[pair.x] - deep[pair.y]) / (length(vec2f(1.0 / max(bw[pair.x], 0.000001), 1.0 / max(bw[pair.y], 0.000001))) * aa);
  cover[0] *= select(select(clamp(0.5 + edge, 0.0, 1.0), select(0.0, 1.0, edge > -slack[0]), cut[0] == 2u), 1.0, cut[0] == 0u);
  cover[1] *= select(select(clamp(0.5 - edge, 0.0, 1.0), select(0.0, 1.0, edge < slack[1]), cut[1] == 2u), 1.0, cut[1] == 0u);
  let first = select(1u, 0u, ranks[pair.x] < ranks[pair.y]); let next = 1u - first;
  var ink = tone[first] * cover[first];
  ${mid ? "" : `ink = over[first] * (cover[first] * again[first]) + ink * (1.0 - cover[first] * again[first]);`}
  ink = tone[next] * cover[next] + ink * (1.0 - cover[next]);
  ${mid ? "return ink;" : `return over[next] * (cover[next] * again[next]) + ink * (1.0 - cover[next] * again[next]);`}
}
`;
};

const LETTER = (how) => `if ((${how} & ${15 | 32 | GROUPED | (1 << 26) | (1 << 28)}u) == ${DRAWN.letter | (1 << 26)}u) {
    if ((${how} & 16u) != 0u) { return textureSampleLevel(boxesPictures, linearSampler, c.p.zw / vec2f(textureDimensions(boxesPictures)), 0.0) * c.seen; }
    return c.tone * textureSampleLevel(boxesLetters, linearSampler, c.p.zw / vec2f(textureDimensions(boxesLetters)), 0.0).r;
  }`;
const ends = (name, mid, flat, borderFn) => `
fn ${name}(c: BoxLaid) -> vec4f {
  ${LETTER("c.how")}
  let deep = c.half.xy - abs(c.p.xy); var inside = min(deep.x, deep.y) >= c.half.z && max(deep.x, deep.y) >= c.half.w;
  if (inside && (c.how & ${64 | (1 << 26) | PLAIN}u) == ${(1 << 26) | PLAIN}u) { return c.tone; }
  if (inside && (c.how & ${((1 << 21) | (1 << 26) | MOVING | PLAIN) >>> 0}u) == ${(1 << 21) | (1 << 26) | PLAIN}u) {
    let lay = (c.how >> 8u) & 15u;
    if (lay != ${LAYER.picture}u) { return boxes_graded(c, lay, c.p.zw); }
    return boxes_pictured(c);
  }
  let kind = c.how & 15u; let handed = (c.how & ${HANDED}u) != 0u;
  if (handed && kind == ${DRAWN.panel}u) {
    let four = (c.how & ${GROUPED}u) != 0u; let sides = (c.how & ${(1 << 27) | 32}u) == ${(1 << 27) | 32}u; let s = c.p.xy > vec2f(0.0); let on = ((u32(c.cut.w + 0.5) >> select(select(0u, 1u, s.x), select(3u, 2u, s.x), s.y)) & 1u) != 0u;
    let r = select(select(vec2f(0.0), c.cut.xy, on), boxes_r2(BoxRound(c.cut, c.cut), c.p.xy), four) * select(1.0, 0.0, sides); let round = BoxRound(vec4f(r.x), vec4f(r.y));
    let out = boxes_holds(c.p.xy, c.half.xy, round, (c.how & ${SLOPE}u) != 0u, c.eye); if (out <= 0.0) { return vec4f(0.0); }
    let e = boxes_lined(c.how, c.p.xy, c.half.xy, select(vec4f(select(c.cut.z, c.p.z, four)), c.cut, sides), round, c.eye); let lay = (c.how >> 8u) & 15u; var col = c.tone;
    if (lay == ${LAYER.picture}u) { col = boxes_pictured(c); }
    else if (lay != 0u) {
      var at = c.p.zw; if (lay == ${LAYER.linear}u) { let l = boxes_lief(c.own); let h = c.half.xy - 0.01 * c.eye; at.x -= dot(floor((clamp(c.p.xy, -h, h) - l.xy) / l.zw) * l.zw, boxes_lief(c.own + 1u).zw); }
      col = boxes_graded(c, lay, at);
    }
    return boxes_rimmed(c.how, col, boxes_pre(c.slot) * (boxes_rim(c.how, out) * (1.0 - e.y)), e.x, out, c.seen);
  }
  ${flat ? `if (!handed) { if (kind == ${DRAWN.letter}u && (c.how & 32u) != 0u && c.half.z <= 0.0) { let d = abs(c.p.xy) - c.half.xy; return c.tone * clamp(0.5 - max(d.x, d.y) / c.eye, 0.0, 1.0); } return vec4f(0.0); }
  let round = boxes_circle(c.cut.z); var out = 1.0;
  if (kind != ${DRAWN.shadow}u || c.half.z <= 0.0) { out = boxes_holds(c.p.xy, c.half.xy, round, false, c.eye); }
  return c.tone * boxes_shadow(kind, c.p.xy, c.half.xy, c.half.z, round, c.p.zw, c.cut.xy, boxes_circle(c.cut.w), out, c.eye);` : `${ASKS}
  ${LETTER("how")}
  if (inside && (how & ${64 | (1 << 26)}u) == ${1 << 26}u) { return c.tone; }
  let flags = how >> 8u; let lay = flags & 15u;
  ${cutting(mid ? "boxes_cuts_mid" : "boxes_cuts")}
  if (seen <= 0.0) { return vec4f(0.0); }
  if (inside && (how & ${(64 | (1 << 28))}u) == 0u) { return c.tone * seen; }
  if (inside && (how & ${((1 << 28) | MOVING) >>> 0}u) == 0u) {
    let covers = (how & ${1 << 21}u) != 0u;
    if (covers && lay == ${LAYER.picture}u) { return boxes_pictured(c) * seen; }
    // On a turned box, interpolating the gradient instead of the local
    // coordinate can put a pixel on the wrong side of a hard stop.
    if (covers && plain) { return boxes_graded(c, lay, c.p.zw) * seen; }
    if (covers || (flags & ${128 | LAYER.picture}u) == 128u) {
      let l = boxes_lief(c.own); let m = boxes_lie(c.own + 2u);
      if (m.z <= 2u) { return boxes_graded(c, lay, boxes_aims(lay, p.xy - l.xy, l.zw, boxes_lief(c.own + 1u), bitcast<vec4f>(m))) * seen; }
    }
  }
  let soft = kind != ${DRAWN.panel}u && c.half.z > 0.0; let grouped = (how & ${GROUPED}u) != 0u;
  if (kind == ${DRAWN.letter}u && !soft) {
    if (grouped) {
      let box = boxes_moved(how, c.slot, ${R_TINT}u);
      let per = bitcast<f32>(boxesPieces[c.slot].w[${R_MORE}].x); let run = boxesPieces[c.slot].w[${R_HOW}].z; let head = c.own + ${SHADOW_HEAD}u + (run & 255u) * ${WORD_SHADOW_WORDS}u; let colored = (how & 16u) != 0u; let ink = c.tone / c.seen; var acc = vec4f(0.0);
      for (var k = run >> 8u; k > 0u; k--) {
        let o = head + (k - 1u) * ${WORD_SHADOW_WORDS}u; let t = p.zw - vec2f(boxes_if(o), boxes_if(o + 1u)) * per;
        if (t.x > box.x - 0.5 && t.x < box.x + box.z + 0.5 && t.y > box.y - 0.5 && t.y < box.y + box.w + 0.5) {
          if (colored) { let x = textureSampleLevel(boxesPictures, linearSampler, t / vec2f(textureDimensions(boxesPictures)), 0.0); acc = x + acc * (1.0 - x.a); }
          else { let x = ink * textureSampleLevel(boxesLetters, linearSampler, t / vec2f(textureDimensions(boxesLetters)), 0.0).r; acc = x + acc * (1.0 - x.a); }
        }
      }
      return acc * (c.seen * seen);
    }
    if ((how & 32u) != 0u) { let d = abs(p.xy) - c.half.xy; return c.tone * (seen * clamp(0.5 - max(d.x, d.y) / aa, 0.0, 1.0)); }
    if ((how & 16u) != 0u) { return textureSampleLevel(boxesPictures, linearSampler, p.zw / vec2f(textureDimensions(boxesPictures)), 0.0) * (c.seen * seen); }
    return c.tone * (seen * textureSampleLevel(boxesLetters, linearSampler, p.zw / vec2f(textureDimensions(boxesLetters)), 0.0).r);
  }
  var round = boxes_circle(c.cut.z);
  if (!handed) {
    if (kind == ${DRAWN.letter}u) { round = boxes_circle(0.0); }
    else { round = boxes_rounds(boxesPieces[c.slot].w[${R_ROUND}]); }
  }
  if (!inside && !plain && kind == ${DRAWN.panel}u) { let far = deep - aa; let r = max(round.x, round.y); inside = min(far.x, far.y) >= c.half.z && max(far.x, far.y) >= max(max(r.x, r.y), max(r.z, r.w)); }
  let hard = (how & ${(1 << 27) | (1 << 28)}u) == ${1 << 27}u || inside || (soft && (kind == ${DRAWN.shadow}u || kind == ${DRAWN.letter}u));
  var out = 1.0;
  if (!hard) {
    out = boxes_holds(p.xy, c.half.xy, round, (how & ${SLOPE}u) != 0u, aa);
    if (!upright) { out = boxes_covers(boxes_far3(p.xy, c.half.xy, boxes_r2(round, p.xy)), jx, jy); }
  }
  ${mid ? `if (kind == ${DRAWN.frame}u) { return vec4f(0.0); }` : `if (kind == ${DRAWN.frame}u) {
    let wide = boxes_moved(how, c.slot, ${R_TINT}u); let more = boxesPieces[c.slot].w[${R_MORE}]; let cell = more.w; let dense = bitcast<f32>(more.z);
    let sp = boxes_iu(cell + ${C_SPOT}u); let cw = boxes_iu(cell + ${C_WIDE}u); let nat = boxes_iu(cell + ${C_LEAD}u); let tex = vec2f(f32(cw & 0xffffu), f32(cw >> 16u)); let own = vec2f(f32(nat & 0xffffu), f32(nat >> 16u)); let run = boxes_iu(c.own + ${F_MIDDLE}u);
    let y0 = c.own + ${F_SLICE}u; let ends = min(vec4f(boxes_if(y0) + boxes_if(y0 + 1u) * own.y, boxes_if(y0 + 2u) + boxes_if(y0 + 3u) * own.x, boxes_if(y0 + 4u) + boxes_if(y0 + 5u) * own.y, boxes_if(y0 + 6u) + boxes_if(y0 + 7u) * own.x), own.yxyx) * (tex / own).yxyx;
    let at = p.xy + c.half.xy; let size = c.half.xy * 2.0; let lead = vec2f(wide.w, wide.x); let trail = vec2f(wide.y, wide.z); let first = at < lead; let last = at > size - trail;
    if ((run & 1u) == 0u && !first.x && !last.x && !first.y && !last.y) { return vec4f(0.0); }
    let side = wide / max(ends, vec4f(0.0001)); let has = (wide > vec4f(0.0)) & (ends > vec4f(0.0));
    let grain = vec2f(select(select(select(1.0, side.z, has.z), side.x, has.x), select(side.z, side.x, first.y), first.y || last.y), select(select(select(1.0, side.y, has.y), side.w, has.w), select(side.y, side.w, first.x), first.x || last.x));
    var x: BoxNine; var y: BoxNine;
    for (var n = 0u; n < 2u; n++) { let a = n == 0u; let o = boxes_nine(select(at.y, at.x, a), select(size.y, size.x, a), select(lead.y, lead.x, a), select(trail.y, trail.x, a), select(ends.x, ends.w, a), select(ends.z, ends.y, a), select(tex.y, tex.x, a), (run >> select(3u, 1u, a)) & 3u, select(grain.y, grain.x, a), dense); if (a) { x = o; } else { y = o; } }
    let wx = vec2f(1.0 - x.w, x.w) * x.a; let wy = vec2f(1.0 - y.w, y.w) * y.a; let texels = vec2f(textureDimensions(boxesPictures)); var ink = vec4f(0.0);
    for (var j = 0; j < 2; j++) { for (var i = 0; i < 2; i++) { let k = wx[i] * wy[j]; if (k > 0.0) { let at2 = vec2f(x.u[i], y.u[j]); ink += textureSampleLevel(boxesPictures, linearSampler, (vec2f(f32(sp & 0xffffu), f32(sp >> 16u)) + select(at2, floor(at2) + 0.5, (run & 32u) != 0u)) / texels, 0.0) * k; } } }
    return ink * (c.seen * seen * out);
  }`}
  if (kind != ${DRAWN.panel}u) {
    var q = p.zw; var size = c.cut.xy; var corners = boxes_circle(c.cut.w);
    if (!handed && kind != ${DRAWN.letter}u) {
      let box = boxes_moved(how, c.slot, ${R_TINT}u); q = p.xy - box.zw; size = box.xy; corners = boxes_rounds(boxesPieces[c.slot].w[${R_MORE}]);
    }
    return c.tone * (seen * boxes_shadow(kind, p.xy, c.half.xy, c.half.z, round, q, size, corners, out, aa));
  }
  let own = (how >> 4u) & 15u; var col = c.tone;
  if (lay == ${LAYER.picture}u && (how & ${((1 << 21) | MOVING) >>> 0}u) == ${1 << 21}u) { col = boxes_pictured(c); }
  else if ((own & 4u) != 0u && lay != 0u) { let h = c.half.xy - 0.01 * aa; let y = boxes_layer(clamp(p.xy, -h, h), how, c.slot, c.own, aa, inside); col = y * c.seen + col * (1.0 - y.a); }
  if (inside) { return col * seen; }
  if ((own & 10u) == 0u) { return col * (out * seen); }
  let edge = boxesPieces[c.slot].w[${R_MORE}]; let dense = bitcast<f32>(edge.z); let bw = vec4f(vec4u(edge.x & 0xffffu, edge.x >> 16u, edge.y & 0xffffu, edge.y >> 16u)) / dense; let e = boxes_lined(how, p.xy, c.half.xy, bw, round, aa); let cov = boxes_rim(how, out); var bc = vec4f(0.0);
  if ((own & 2u) != 0u && cov > 0.0 && e.y < 1.0) {
    let one = (how & ${ONE}u) != 0u; let tint = boxes_tints(how, c.slot); bc = boxes_pre(tint.x) * (cov * (1.0 - e.y));
    if (!one || (edge.w & 15u) != 2u) { bc = ${borderFn}(BoxInk(p.xy, c.half.xy, bw, round, tint, edge.w, dense, c.slot), aa, cov, e.y, one, (how & ${FILLED}u) != 0u); }
  }
  col = boxes_rimmed(how, col, bc, e.x, out, c.seen);
  return col * seen;`}
}
`;

export const INK = (HEAD + PIXEL).replace(/^[ \t]*\/\/.*\n/gm, "") + coverage + border(false) + ends("boxes_inks", false, false, "boxes_border") + ends("boxes_inks_flat", false, true, "") + border(true) + ends("boxes_inks_mid", true, false, "boxes_border_mid") + ends("boxes_inks_cut", false, false, "boxes_border_mid");

;$run.rule=2;$module("boxes/ink.mjs",$m,{});
