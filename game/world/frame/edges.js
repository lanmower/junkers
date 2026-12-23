import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./edges.js";$run.rule=3;


















import "./words.js";
export const listed = ["edged_", "sceneSampled_"];
const REACH = 13, LONE = 1 / 6, STEP = Math.sqrt(33 / 32) - 1;
export const shader = `
fn taken_(c: vec3f, open: f32) -> vec3f { let e = clamp(c, vec3f(0.0), vec3f(60000.0)) * open; return e / (1.0 + max(e.r, max(e.g, e.b))); }
// (nears_, nearAt_, seenAt_: the scene's light as the eye steps it, its root: in its channel e (1 at it, of red, green and blue) at the four pixels of a gather and at one, and a pixel's three.
// No arm and no index chooses the channel: a driver has read nothing in an arm beside one that samples, and lost its device to a vector read by an index in a loop. Two lie apart past bar, half the gap of the edge that is walked)
fn nears_(p: vec2i, n: vec2f, e: vec3f) -> vec4f { let at = vec2f(p) / n; return sqrt(textureGather(0, scene, nearestSampler, at) * e.r + textureGather(1, scene, nearestSampler, at) * e.g + textureGather(2, scene, nearestSampler, at) * e.b); }
fn seenAt_(k: vec2i, n: vec2i) -> vec3f { return sqrt(textureLoad(scene, clamp(k, vec2i(0), n - 1), 0).rgb); }
fn nearAt_(k: vec2i, n: vec2i, e: vec3f) -> f32 { return dot(seenAt_(k, n), e); }
fn apart4_(a: vec4f, b: vec4f, bar: f32) -> vec4<bool> { return abs(a - b) > vec4f(bar); }
fn apart_(a: f32, b: f32, bar: f32) -> bool { return abs(a - b) > bar; }
// (edgeRuns_: pixels from k each way along w, -w first, to where its row or the one across a ends, from the second on, two a read; under nought where it ends in no step. ms: the last of each row read, by way.
// THE SHORTER WAY ALONE MOVES THE PIXEL, so where one has ended in no step the longer moves it by nothing, and is walked no further)
fn edgeRuns_(k: vec2i, a: vec2i, w: vec2i, ms: vec4f, wants: vec2<bool>, none: vec2f, n: vec2i, bar: f32, e: vec3f) -> vec2f {
  let tall = a.x != 0; let under = a.x + a.y < 0; let at = k + max(a, vec2i(0)); let nf = vec2f(n); var live = wants; var r = select(none, vec2f(-${REACH}.0), wants); var mo = ms;
  for (var j = 2; j < ${REACH}; j += 2) {
    let c0 = nears_(clamp(at - w * j, vec2i(1), n - 1), nf, e); let d0 = nears_(clamp(at + w * (j + 1), vec2i(1), n - 1), nf, e);
    let c1 = select(c0.xywz, c0.zywx, tall); let d1 = select(d0.xywz, d0.zywx, tall);
    let c = select(vec4f(c1.zw, c1.xy), c1, under); let d = select(vec4f(d1.zw, d1.xy), d1, under);
    let co = apart4_(c.yxwz, vec4f(mo.x, c.y, mo.y, c.w), bar); let eo = apart4_(d, vec4f(mo.z, d.x, mo.w, d.z), bar);
    let hit = live & vec2<bool>(any(co), any(eo));
    if (hit.x) { let first = co.x || co.z; let x = j + select(1, 0, first); let ends = select(co.yw, co.xz, first); let l = select(c.xz, c.yw, first); r.x = select(-f32(x), f32(x), ends.x && !ends.y && !apart_(l.x, l.y, bar) && !apart_(nearAt_(k - a - w * x, n, e), select(c.y, mo.x, first), bar)); }
    if (hit.y) { let first = eo.x || eo.z; let x = j + select(1, 0, first); let ends = select(eo.yw, eo.xz, first); let l = select(d.yw, d.xz, first); r.y = select(-f32(x), f32(x), ends.x && !ends.y && !apart_(l.x, l.y, bar) && !apart_(nearAt_(k - a + w * x, n, e), select(d.x, mo.z, first), bar)); }
    live = live & !hit; if (!any(live) || any(hit & (r < vec2f(0.0)))) { break; }
    mo = vec4f(c.xz, d.yw);
  }
  return r;
}
// A post that divides by scene(uv) to adjust the light must see the same coverage as its input.
// Each bilinear read includes the change to this pixel in proportion to the weight of its texel.
var<private> edgeCenter_: vec2f;
var<private> edgeDelta_: vec4f;
fn sceneSampled_(at: vec2f, c: vec4f) -> vec4f {
  let w = saturate(1.0 - abs(at * vec2f(textureDimensions(scene)) - edgeCenter_));
  // (a sampler weighs a texel by steps of 1/256 and this by its number: beside a lamp's light the difference of the two is more than what is left, and light under nought is none)
  let d = c + edgeDelta_ * (w.x * w.y); return vec4f(max(d.rgb, vec3f(0.0)), d.a);
}
fn edged_(k: vec2i, open: f32) -> vec4f {
  // (its own and the four round it: above, under, left, right. e: the channel they lie furthest from it in; far: how far)
  let n = vec2i(textureDimensions(scene)); let s = sceneOn_(k); let c = sqrt(s.rgb);
  let up = seenAt_(k - vec2i(0, 1), n); let down = seenAt_(k + vec2i(0, 1), n); let left = seenAt_(k - vec2i(1, 0), n); let right = seenAt_(k + vec2i(1, 0), n);
  let apart = max(max(abs(up - c), abs(down - c)), max(abs(left - c), abs(right - c))); let far = max(apart.r, max(apart.g, apart.b)); let e = vec3f(f32(apart.r == far), f32(apart.r != far && apart.g == far), f32(apart.r != far && apart.g != far));
  let m = dot(c, e); let near = vec4f(dot(up, e), dot(down, e), dot(left, e), dot(right, e)); let d = near - m;
  // (own: how far its own surface's light falls in a pixel toward each side, by the pixel behind; its: the one across, by the pixel past it)
  let own = select(vec4f(0.0), abs(d.yxwz), d * d.yxwz < vec4f(0.0)); var off = abs(d) > max(2.0 * own, vec4f(max(0.5 * far, ${STEP} * m)));
  if (!any(off)) { return s; }
  let past = vec4f(nearAt_(k + vec2i(0, -2), n, e), nearAt_(k + vec2i(0, 2), n, e), nearAt_(k + vec2i(-2, 0), n, e), nearAt_(k + vec2i(2, 0), n, e)); let fall = near - past; let its = select(vec4f(0.0), abs(fall), d * fall < vec4f(0.0)); off = off & (abs(d) > 2.0 * its);
  if (!any(off)) { return s; }
  // (the first pixel of the eight runs, the four sides' one way and the other, by the nine that are read: among leaves every run ends on it. ONE SIDE IS WALKED, the
  // one whose runs go on the most. What a stair of single steps asks is answered ahead of the walk, so little is held through it)
  let nw = nearAt_(k - 1, n, e); let se = nearAt_(k + 1, n, e); let ne = nearAt_(k + vec2i(1, -1), n, e); let sw = nearAt_(k + vec2i(-1, 1), n, e);
  let gap = 0.5 * abs(d); let side = abs(near.zzxx - m) > gap; let side2 = abs(near.wwyy - m) > gap;
  // One-pixel diagonals have TWO stair edges. Either pair of opposite corners can continue the line.
  // Count the steps independently, including both sides of a thin line. An isolated dot has neither pair.
  let corners = vec4f(nw, ne, sw, se);
  let steps = off.xxyy & off.zwzw & (abs(corners.yxwz - m) <= gap.xxyy) & (abs(corners.zwxy - m) <= gap.zwzw);
  let q = vec4f(nw, sw, nw, ne); let q2 = vec4f(ne, se, sw, se); let along = abs(q - near) <= gap; let along2 = abs(q2 - near) <= gap; let goes = along & !side; let goes2 = along2 & !side2;
  let on = select(vec4f(0.0), vec4f(goes) + vec4f(goes2), off); let most = max(max(on.x, on.y), max(on.z, on.w)); var by = 0.0; var to = vec2i(0);
  if (most > 0.0) {
    let is = vec4f(on == vec4f(most)); let free = (1.0 - is.x) * (1.0 - is.y); let one = is * vec4f(1.0, 1.0 - is.x, free, free * (1.0 - is.z)); to = vec2i(i32(one.w - one.z), i32(one.y - one.x)); let w = abs(to.yx); let bar = dot(one, gap);
    let ms = vec4f(dot(one, near.zzxx), dot(one, q), dot(one, near.wwyy), dot(one, q2)); let g2 = vec2<bool>(dot(one, vec4f(goes)) > 0.0, dot(one, vec4f(goes2)) > 0.0);
    let t1 = dot(one, vec4f(along & side)) > 0.0 && !apart_(ms.x, ms.y, bar) && !apart_(dot(one, vec4f(sw, nw, ne, nw)), m, bar); let t2 = dot(one, vec4f(along2 & side2)) > 0.0 && !apart_(ms.z, ms.w, bar) && !apart_(dot(one, vec4f(se, ne, se, sw)), m, bar);
    var r = select(vec2f(-1.0), vec2f(1.0), vec2<bool>(t1, t2));
    if (any(g2) && !any(!g2 & (r < vec2f(0.0)))) { r = edgeRuns_(k, to, w, ms, g2, r, n, bar, e); }
    let b = abs(r); let share = select(vec2f(0.0), 0.5 - (b - 0.5) / (b.x + b.y - 1.0), r > vec2f(0.0)); by = max(max(share.x, share.y), 0.0);
  }
  if (by == 0.0 && any(steps)) {
    let both = any(steps & steps.wzyx);
    by = ${LONE.toFixed(4)} * select(1.0, 2.0, both); to = vec2i(0, select(1, -1, any(steps.xy)));
  }
  if (by == 0.0 || s.a < 0.0) { return s; }
  let o = sceneOn_(clamp(k + to, vec2i(0), n - 1)); if (o.a < 0.0) { return s; }
  let l = mix(taken_(s.rgb, open), taken_(o.rgb, open), by); let out = vec4f(l / max(open * (1.0 - max(l.r, max(l.g, l.b))), 0.000001), mix(s.a, o.a, by));
  edgeCenter_ = vec2f(k) + 0.5; edgeDelta_ = out - s; return out;
}
`;

;$run.rule=2;$module("frame/edges.js",$m,{});
