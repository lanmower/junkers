import{havingAt as $havingAt,module as $module}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./ragdoll.js";$run.rule=3;const $s0=$site("motion/ragdoll.js",8,0);

import { counts } from "./motion.js";
import { LANES, PARTS } from "./limp.js";
import { partsOf } from "./limps.js";
import "./floor.js";
export { partsOf };
export const motionLimps = $havingAt($s0, "motion/limp", "motion/body");
export const listed = [];
export const passes = [{ label: "ragdolls", shader: "motionLimp", count: () => counts.limp * LANES, awake: "motionAwake", falls: true }];




const HZ = 240, TURNS = 3, FLESH = 12, SLOWLY = 18, SLOW = 0.5, GRIP = 0.9, NEAR = 0.06, CLOSE = 0.03, HOLDS = 6, CALM = 0.12, QUIET = 25, STILL = 0.65, OUT = 0.8;

const FRAME = 0.07, STEP = 1 / 60, ROUND = 17 * STEP, FALLS = 7;

const most = (is, n = "go.w") => `limpTops[lane] = 0.0; if (lane < ${n}) { limpTops[lane] = ${is}; } workgroupBarrier(); top = 0.0; for (var b = 0u; b < ${LANES}u; b++) { top = max(top, limpTops[b]); }`;

const row = (k) => (k < 8 ? `limpR[i * 8u + ${k}u]` : `limpR[${8 * PARTS}u + i * 14u + ${k - 8}u]`);
export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> motionAwake: array<u32>;
// A BODY GONE LIMP IS ITS PARTS (limps.js): each a solid of a bone's length and thickness with its weight, held to its parent at its joint, which turns as far as
// that joint does (a knee and an elbow as a hinge, any other in a cone and about itself), and stopped by the ground and by its own other parts. It is worked out in
// steps of a ${HZ}th of a second (a late frame's: longer) in the thing's own frame: each moves every part by its pace, rights the joints and what it lies in, and takes the
// pace anew from how far each part went (so nothing it puts right throws it). A joint is drawn where its parent's turn puts it: no bone is ever longer than it is.
// A BODY IS A GROUP OF ${LANES} LANES: each part and bone is a lane's own, and what must go one after another (a joint and the next, two places on one part) goes level by level,
// in limps.js's order, which is one lane's: a body takes its longest chain's time, and ten no longer than one. limpR: its rows here, 8 a part that skeletons keeps and 14 this frame's.
// By part: where its middle is, its turn, its pace and how it turns; its joint and its far end from its middle; where its joint is on its parent, from that one's middle;
// one over its weight and over how hard it turns; how thick; its parent, and one; its axis, the middle of its cone on its parent, and its limits
${[["vec3f", { X: 0, U: 2, W: 3, X0: 8, O: 10, E: 11, A: 12, Axis: 13, Mid: 14, Lim: 15, J0: 16, At: 18 }, (n, at) => `return ${at}.xyz; } fn limp${n}s(i: u32, v: vec3f) { ${at} = vec4f(v, 0.0); }`], ["vec4f", { Q: 1, Q0: 9, A0: 17, D: 19 }, (n, at) => `return ${at}; } fn limp${n}s(i: u32, v: vec4f) { ${at} = v; }`]]
  .map(([is, rows, does]) => Object.entries(rows).map(([n, k]) => `fn limp${n}_(i: u32) -> ${is} { ${does(n, row(k))}`).join("\n")).join("\n")}
${[["f32", 20, "", { R: "z", Long: "w" }], ["u32", 21, "u32", { P: "x", Is: "y", On: "z", Close: "w" }]]
  .map(([is, k, of, at]) => Object.entries(at).map(([n, c]) => `fn limp${n}_(i: u32) -> ${is} { return ${of}(${row(k)}.${c}); } fn limp${n}s(i: u32, v: ${is}) { ${row(k)}.${c} = f32(v); }`).join("\n")).join("\n")}
fn limpM_(i: u32) -> vec2f { return ${row(20)}.xy; } fn limpMs(i: u32, v: vec2f) { ${row(20)}.x = v.x; ${row(20)}.y = v.y; }
fn limpG_(i: u32) -> vec4f { return limpR[(i / 3u) * 8u + 5u + i % 3u]; } fn limpGs(i: u32, v: vec4f) { limpR[(i / 3u) * 8u + 5u + i % 3u] = v; }
fn limpSpun(q: vec4f, r: vec3f) -> vec4f { return normalize(q + 0.5 * vec4f(r * q.w + cross(r, q.xyz), -dot(r, q.xyz))); }
fn limpHard(m: vec2f, r: vec3f, d: vec3f) -> f32 { let c = cross(r, d); return m.x + dot(c, c) * m.y; }
// where a part may touch: its joint (a side joint is its parent's: a trunk is as wide as its shoulders), its middle, the far end of one no other hangs from. -> whose it is, where from its middle; w: how thick
fn limpPoint(i: u32, k: u32, w: u32) -> vec4f { let r = limpR_(i); return select(select(vec4f(limpE_(i), 0.7 * r), vec4f(0.0, 0.0, 0.0, r), k == 1u), select(vec4f(limpO_(i), r), vec4f(limpA_(i), 0.8 * limpR_(w)), w != i), k == 0u); }
fn limpWhose(i: u32, k: u32) -> u32 { return select(i, limpP_(i) - 1u, k == 0u && (limpIs_(i) & 4u) != 0u); }
// (how far such a place is over a ground: under nought in it)
fn limpOver(place: u32, g: vec4f) -> f32 { let b = place / 3u; let w = limpWhose(b, place % 3u); let pt = limpPoint(b, place % 3u, w); return select(1.0e9, dot(limpX_(w) + motionTurns(limpQ_(w), pt.xyz), g.xyz) - g.w - pt.w, g.w > -1.0e8); }
// (two lines' nearest places)
fn limpNear(p: vec3f, d1: vec3f, q: vec3f, d2: vec3f) -> vec2f {
  let r = p - q; let a = max(dot(d1, d1), 1.0e-9); let e = max(dot(d2, d2), 1.0e-9); let f = dot(d2, r); let c = dot(d1, r); let b = dot(d1, d2); let den = a * e - b * b;
  let s = select(0.0, clamp((b * f - c * e) / den, 0.0, 1.0), den > 1.0e-9); let t = (b * s + f) / e;
  return select(select(vec2f(s, t), vec2f(clamp((b - c) / a, 0.0, 1.0), 1.0), t > 1.0), vec2f(clamp(-c / a, 0.0, 1.0), 0.0), t < 0.0);
}
fn limpBlow(i: u32, v: vec3f) { let l = length(v); if (l < 1.0e-3 || i >= limpGates.w) { return; } let way = v / l; limpUs(i, limpU_(i) + way * max(0.0, l - dot(limpU_(i), way))); }
// (v, no longer than most)
fn limpMost(v: vec3f, most: f32) -> vec3f { return v * min(1.0, most / max(length(v), 1.0e-6)); }
// (part i goes by what is done to it at r from its middle)
fn limpMoves(i: u32, q: vec4f, r: vec3f, by: vec3f) { let m = limpM_(i); limpXs(i, limpX_(i) + by * m.x); limpQs(i, limpSpun(q, cross(r, by) * m.y)); }
fn limpJoint(op: u32) {
  let i = op & 255u; let a = (op >> 8u) & 255u; let hinge = (op & 0x10000u) != 0u; let lim = limpLim_(i); let axis = limpAxis_(i); let ma = limpM_(a); let mb = limpM_(i); let wa = ma.y / (ma.y + mb.y); let wb = 1.0 - wa;
  // (two parts are turned against each other, each by its share, by what their joint is past its cone or its hinge's way, then about itself. One path, a turn of nought where it is within: a group pays every branch a lane takes)
  var qa = limpQ_(a); var qb = limpQ_(i); let da = motionTurns(qa, select(limpMid_(i), axis, hinge)); let db = motionTurns(qb, axis); var by = cross(da, db);
  by = select(motionWay(by, motionWay(cross(da, vec3f(0.0, 1.0, 0.0)), vec3f(1.0, 0.0, 0.0))) * max(0.0, acos(clamp(dot(da, db), -1.0, 1.0)) - lim.x), by, hinge); qa = limpSpun(qa, by * wa); qb = limpSpun(qb, -by * wb);
  let rel = motionMul(motionBack(qa), qb); var tw = 2.0 * atan2(dot(rel.xyz, axis), rel.w); tw -= 6.2831853 * round(tw / 6.2831853); by = motionTurns(qa, axis);
  by = select(motionWay(by + motionTurns(qb, axis), da), by, hinge) * (tw - clamp(tw, select(-lim.y, lim.x, hinge), lim.y)); qa = limpSpun(qa, by * wa); qb = limpSpun(qb, -by * wb);
  let ra = motionTurns(qa, limpA_(i)); let rb = motionTurns(qb, limpO_(i)); let d = limpX_(a) + ra - limpX_(i) - rb; let u = motionWay(d, vec3f(0.0));
  by = d / (limpHard(ma, ra, u) + limpHard(mb, rb, u)); limpMoves(a, qa, ra, -by); limpMoves(i, qb, rb, by);
}
// WHAT A BODY'S LANES ALL KNOW, told by the first; what they go on or stop by is loaded as one
struct LimpHead { bones: u32, starts: u32, kicked: u32, first: u32, limp: u32, R: u32, F: u32, rides: u32, word: u32, bone: u32, bone2: u32, O: vec4f, bx: vec4f, by: vec4f, bz: vec4f, S: vec4f, down: vec4f, time: vec4f, eases: f32, calm: f32, lies: f32, began: f32, solved: f32, owes: f32, at: vec4f, kick: vec4f, kick2: vec4f, goes: vec4f, draws: vec3f, flies: f32, home: f32, air: f32, met: vec4f }
// (gates: its steps, 0 to rest on or begin; whether it gets up; its order, 0: none; how many parts)
var<workgroup> limpH: LimpHead; var<workgroup> limpGates: vec4u; var<workgroup> limpR: array<vec4f, ${22 * PARTS}>; var<workgroup> limpTops: array<f32, ${LANES}>;

fn limpTell(body: u32, again: bool) -> vec4u {
  let none = vec4u(0u); if (body >= motionLimps_count()) { return none; }
  let k = motionLimps_k(body);
  let first = u32(motion_body_first(k)); let limpFirst = u32(motion_limp_first(k)); if (first == 0u || limpFirst == 0u) { return none; }
  let limpSeat = motion_limp_seat(k); let had = skeletons[limpFirst]; let limpStarts = had.x != limpSeat;
  // (one a moment's clock has yet to reach falls at its second: the seconds ahead of its first picture are drawn with its things as they stand in that)
  if (motionSince(motion_limp_since(k)) < 0.0) { return none; }
  // (it falls from the pose motion.js made as it went limp, and waits for it. That w: its seat, then the pace, s, the first limp body's for all: no frame under half a step sets it)
  let own = skeletons[limpFirst + 1u].w; let lead = skeletons[u32(motion_limp_first(motionLimps_k(0u))) + 1u].w; let kept = select(own, lead, lead > 0.0 && lead < 1.0);
  // (of a clock that stands it lies as it fell, awake: no step, and no rest)
  let up = motion_limp_up(k) > 0.5; let began = select(skeletons[limpFirst + 4u].w, select(camera.time - min(motion_limp_late(k), ${FALLS}.0), motion_limp_since(k), motion_limp_late(k) < 0.0), limpStarts);
  // (solved: the second of the clock it is worked out to, its second part's; one of a single part makes nothing up)
  var dt = select(clamp(camera.dt, 0.001, ${FRAME}), 0.0, camera.dt <= 0.0 && !limpStarts);
  if (again) { dt = min(limpH.owes, ${ROUND}); if (dt == 0.0 || had.z < 0.0) { return none; } limpH.owes -= dt; }
  else if (limpStarts) { limpH.owes = 0.0; limpH.solved = began; }
  else { let behind = select(motionSince(skeletons[limpFirst + 11u].w) - dt, 0.0, up || had.z < 0.0 || motionData[u32(motion_limp_parts(k))] < 2u); limpH.owes = select(0.0, min(behind, ${FALLS}.0), behind > ${STEP}); limpH.solved = camera.time - select(0.0, behind, behind > 0.0 && behind <= ${STEP}); }
  let pace = select(min(dt, kept + dt / ${HZ}.0), kept, again || dt * ${HZ}.0 < 0.5);
  if (own != limpSeat) { skeletons[limpFirst + 1u].w = select(pace, 0.0, limpStarts); if (limpStarts) { return none; } }
  // (its word: the frames it is awake for yet)
  let word = u32(motion_limp_word(k)); let left = motionAwake[word]; if (left == 0u) { return none; }
  let R = motionRig(k); if (R == 0u || skeletons[first].x != motion_body_seat(k)) { return none; }
  let n = motionData[R]; var S = vec3f(size_x(k), size_y(k), size_z(k)); if ((motionData[R + 4u] & 0x10000u) != 0u) { S = vec3f(S.y); }
  let came = motionFade(camera.time - motion_limp_since(k), motion_limp_till(k) - motion_limp_since(k)); let fades = select(came, 1.0 - came, up);
  if (up && fades <= 0.0) { return none; }
  // (a blow: taken once, in the frame its moment is new to these rows or it fell with: the struck bones go at v)
  let struck = motion_limp_struck(k); let kicked = select(struck != had.y, struck >= motion_limp_since(k) && motionSince(struck) < 0.5, limpStarts);
  // (where the body stands and its ways, as its pose left them)
  let O = skeletons[first + 1u].xyz; let bx = skeletons[first + 4u].xyz; let by = skeletons[first + 5u].xyz; let bz = cross(bx, by);
  // (WHAT ITS THING STANDS ON IS A GROUND TOO, WHERE THE WORLD'S SHAPE DOES NOT HOLD IT (face: motion/floor, the face one ray down from its thing met, floors.js): a solid's top, a mesh's floor, a platform. Where the shape's ground under its thing is that face, within what a part would have ground at (NEAR), the shape has the face's whole form and is the ground alone)
  // (IT IS WHERE ITS THING IS. A thing that goes with air under it flies (nought to 1): so far its body has no weight in its thing's frame, and goes where that goes. goes: how its ground came and went under it since the frame before; w: how far it came up)
  let floor1 = O.y + select(-0.5 * S.y, 0.0, (motionData[R + 4u] & 0x40000u) != 0u); let face = motion_floor(k); let shaped = motionGround(O, O.y - floor1 + S.y).w; let own1 = (face.y != 0.0) & (O.y + face.w > shaped + ${NEAR} * S.y); let met = select(vec4f(0.0), face, own1); let under = select(shaped, O.y + met.w, own1); let air = select(floor1 - under, select(S.y, 0.0, under < -1.5e30), under < -1.0e29);
  // (its thing stands where a part would have ground there (NEAR), and lies where it goes as a body that lies may (CALM): with twice as much of both it flies)
  let tall = sqrt(max(S.y, 0.01) / 1.7); let slow = max(tall, 1.0); let flies = clamp(air / (${NEAR} * S.y) - 1.0, 0.0, 1.0) * clamp(length(skeletons[first + 2u].xyz) / (${CALM} * tall) - 1.0, 0.0, 1.0); let fall = motionPulls() * (1.0 - flies); let down = vec3f(dot(fall, bx), dot(fall, by), dot(fall, bz));
  let F = u32(motion_limp_parts(k)); if (F == 0u) { return none; } let N = motionData[F]; let rides = F + 2u + N * 9u;
  var rose = air - skeletons[limpFirst + 9u].w; if (limpStarts || N < 2u || motionLeapt(abs(rose), dt)) { rose = 0.0; }
  limpH.goes = vec4f(vec3f(bx.y, by.y, bz.y) * rose, max(-rose, 0.0)); limpH.flies = flies; limpH.home = 0.5 * S.y + floor1 - O.y; limpH.air = air; limpH.met = met;
  // (one that gets up before its fall began lies as it was posed)
  if (up && limpStarts) { return none; }
  limpH.bones = n; limpH.starts = u32(limpStarts); limpH.first = first; limpH.limp = limpFirst; limpH.R = R; limpH.F = F; limpH.rides = rides; limpH.word = word;
  let steps = u32(select(clamp(round(min(pace, dt) * ${HZ}.0 / slow), min(1.0, dt * 1.0e4), 17.0), clamp(round(dt / (${STEP} * slow)), 1.0, 17.0), again)); limpH.O = vec4f(O, pace); limpH.bx = vec4f(bx, 0.0); limpH.by = vec4f(by, 0.0); limpH.bz = vec4f(bz, 0.0); limpH.S = vec4f(S, tall); limpH.down = vec4f(down, length(down)); limpH.lies = dot(S + 3.0 * down, vec3f(1.0, 2.0, 4.0)); let same = !limpStarts && left == 0xffffu && skeletons[limpFirst + 3u].w == limpH.lies; limpH.kicked = select(u32(same) * select(2u, 4u, had.z < 0.0), 1u, kicked);
  limpH.time = vec4f(dt, dt / f32(max(steps, 1u)), fades, limpSeat); limpH.eases = limpH.time.y / slow; limpH.began = began;
  // (the longer it has fallen the sooner it is let lie, from when this fall began here (began, its first part's): one begun seconds behind its word, its program in the making or its page come later, has not lain so long, and let lie from its first step stands for good, a hand lower)
  limpH.calm = ${CALM} + 0.12 * clamp(min(motionSince(max(motion_limp_since(k), struck)), motionSince(began) - limpH.owes) / slow - 1.0, 0.0, 6.0);
  limpH.at = vec4f(select(max(had.z, 0.0), 0.0, limpStarts || kicked || (left == 0xffffu && !same)), select(select(had.w, 0.0, limpStarts), 0.025, kicked), struck, floor1);
  limpH.kick = vec4f(motion_limp_kick(k), 0.0); limpH.kick2 = vec4f(motion_limp_kick2(k), 0.0); limpH.bone = motionData[rides + u32(motion_limp_bone(k))]; limpH.bone2 = motionData[rides + u32(motion_limp_bone2(k))];
  return vec4u(steps * u32(!limpStarts), u32(up), F + motionData[F + 1u], N);
}
// (its order, list by list: a list's first level, how many and how wide; what a lane does of a level, 0xffffffff for none)
fn limpList(order: u32, list: u32) -> vec3u { let at = order + motionData[order + list]; return vec3u(at + 2u, motionData[at], motionData[at + 1u]); }
fn limpDoes(L: vec3u, lv: u32, lane: u32) -> u32 { if (lane >= L.z) { return 0xffffffffu; } return motionData[L.x + lv * L.z + lane]; }
fn limpFalls(b: u32) -> f32 { return max(length(limpU_(b)), length(limpW_(b)) * length(limpE_(b))); }
// ITS PARTS, as they are laid at the body's size, where they were, kept in the group's memory to the frame's end
fn limpLoad(lane: u32) { for (var i = 0u; i < ${Math.ceil((8 * PARTS) / LANES)}u; i++) { let r = lane + i * ${LANES}u; if (r < limpGates.w * 8u) { limpR[r] = skeletons[limpH.limp + 1u + r]; } } }
fn limpBegin(b: u32) {
  let o = limpH.F + 2u + b * 9u; let w0 = motionData[o]; let bone = w0 & 255u; let row = limpH.first + motionHead + bone * 2u;
  limpIss(b, w0 >> 16u); limpPs(b, (w0 >> 8u) & 255u); limpRs(b, motionF(o + 5u) * limpH.S.y); limpLims(b, vec3f(motionF(o + 6u), motionF(o + 7u), motionF(o + 8u)));
  limpJ0s(b, motionPut(skeletons[row], skeletons[row + 1u], limpH.S.xyz * motionV3(limpH.R + 8u + bone * 16u))); limpA0s(b, normalize(skeletons[row + 1u]));
}
fn limpHang(b: u32) {
  let o = limpH.F + 2u + b * 9u; let s = b * 8u + 4u; var anchor = vec3f(0.0);
  // (its joint is on its parent as it was drawn in the frame it went limp, and stays so)
  if (limpP_(b) != 0u) { let p = limpP_(b) - 1u; anchor = select(limpR[s].xyz, motionTurns(motionBack(limpA0_(p)), limpJ0_(b) - limpJ0_(p)), limpH.starts != 0u); }
  limpAs(b, anchor); if (motionData[o + 1u] == 0u) { limpEs(b, limpH.S.xyz * motionV3(o + 2u)); } if ((limpIs_(b) & 1u) != 0u) { limpAxiss(b, motionV3(o + 2u)); }
}
fn limpReach(b: u32) { let end = motionData[limpH.F + 2u + b * 9u + 1u]; if (end != 0u) { limpEs(b, limpA_(end - 1u)); } }
// (a part's middle is half way to its far end, and what is on it is told from there)
fn limpMiddle(b: u32) {
  let way = limpE_(b); let l = length(way); let r = limpR_(b); limpOs(b, -0.5 * way); limpEs(b, 0.5 * way);
  let m = max(3141.6 * r * r * (l + r), 0.122 * limpH.S.y * limpH.S.y * limpH.S.y); limpMs(b, vec2f(1.0 / m, 1.0 / (m * (0.4 * r * r + (l + r) * (l + r) / 12.0))));
  if ((limpIs_(b) & 1u) == 0u) { let d = motionWay(way, vec3f(0.0, 1.0, 0.0)); limpAxiss(b, d); let ahead = motionWay(vec3f(0.0, 0.0, -1.0) + d * d.z, d); limpMids(b, d * cos(limpLim_(b).z) + ahead * sin(limpLim_(b).z)); }
}
fn limpJoins(b: u32) { if (limpP_(b) != 0u) { limpAs(b, limpA_(b) + limpO_(limpP_(b) - 1u)); } }
// (it falls on as it moved: each joint where it was the frame before, as the pose left it, from its first part's: the whole of it goes as its thing)
fn limpFresh(b: u32) {
  if (limpH.starts == 0u) { return; } let bone = motionData[limpH.F + 2u + b * 9u] & 255u; let bone0 = motionData[limpH.F + 2u] & 255u;
  limpQs(b, limpA0_(b)); limpXs(b, limpJ0_(b) - motionTurns(limpA0_(b), limpO_(b)));
  limpUs(b, limpMost((limpJ0_(b) - limpJ0_(0u) - skeletons[limpH.limp + 2u + bone * 2u].xyz + skeletons[limpH.limp + 2u + bone0 * 2u].xyz) / limpH.time.x, 6.0 * limpH.S.w)); limpWs(b, vec3f(0.0));
}
// (and one end from the other's pace turns it)
fn limpTurns(b: u32) { if (limpH.starts == 0u) { return; } let end = motionData[limpH.F + 2u + b * 9u + 1u]; if (end != 0u) { let d = motionTurns(limpQ_(b), limpE_(b) - limpO_(b)); limpWs(b, limpMost(cross(d, limpU_(end - 1u) - limpU_(b)) / max(dot(d, d), 1.0e-6), 10.0)); } }
// THE GROUND UNDER EACH PLACE A PART MAY TOUCH, looked for from as far over it as a sunk joint is lifted from
fn limpLook(place: u32) {
  let b = place / 3u; let c = place % 3u; var old = limpG_(place); old.w -= dot(limpH.goes.xyz, old.xyz); limpGs(place, vec4f(0.0, 1.0, 0.0, -1.0e9)); if (c == 2u && (limpIs_(b) & 2u) == 0u) { return; }
  let stands = limpH.starts == 0u && old.w > -1.0e8;
  // (one that has its ground looks every third frame, one in the air, struck or woken at each, as far as it goes by then)
  if (stands && limpH.kicked == 0u && (b + c + u32(limpR[4u].w)) % 3u != 0u) { limpGs(place, old); return; }
  let w = limpWhose(b, c); let pt = limpPoint(b, c, w); let p = limpX_(w) + motionTurns(limpQ_(w), pt.xyz); let at = limpH.O.xyz + limpH.bx.xyz * p.x + limpH.by.xyz * p.y + limpH.bz.xyz * p.z; let sunk = motionSunk(); let look = pt.w + sunk + limpH.goes.w; let goes = 1.5 * limpH.time.x * length(limpU_(w));
  let g = motionGround(vec3f(at.x, at.y + look, at.z), look + pt.w + ${NEAR} * limpH.S.y + 3.0 * goes); var up1 = g.xyz; var h = g.w;
  // (the face its thing stands on, as a plane, wherever the shape's ground lies under it)
  let met = limpH.met; let on1 = limpH.O.y + met.w - (met.x * (at.x - limpH.O.x) + met.z * (at.z - limpH.O.z)) / select(1.0, met.y, met.y != 0.0); let lies = (met.y != 0.0) & (on1 > h);
  h = select(h, on1, lies); up1 = select(up1, met.xyz, lies);
  // (where the shape knows nothing, the body's own floor is the ground)
  if (h < -1.5e30) { h = limpH.at.w; up1 = vec3f(0.0, 1.0, 0.0); }
  if (h < -1.0e29) { return; }
  // (what it lies on goes no steeper than it holds: the shape rounds a step's edge)
  let m = vec3f(dot(up1, limpH.bx.xyz), dot(up1, limpH.by.xyz), dot(up1, limpH.bz.xyz)); let on = p + vec3f(limpH.bx.y, limpH.by.y, limpH.bz.y) * (h - at.y);
  var plane = vec4f(m, dot(on, m));
  // (the shape is told to some mm: what was found here a frame ago stands while it says the same to a cm)
  let more = dot(p, old.xyz) - old.w - dot(p, m) + plane.w;
  // (nor is it lifted onto what stands beside it: a step it lies against)
  if (stands && ((dot(old.xyz, m) > 0.97 && abs(more) < 0.007 * limpH.S.y) || (more > 0.05 * limpH.S.y && more < 0.4 * limpH.S.y))) { plane = old; }
  limpGs(place, plane);
}
// WHAT ITS THING BROUGHT IT INTO THE GROUND BY SINCE THE FRAME BEFORE IT IS PUT OUT OF WHOLE, ahead of its steps, by the place that came in deepest: it went in as one. (place by place it was drawn in the ground: a straight leg under a hip that comes down takes more turns than a frame has, and a joint is drawn from the hip)
fn limpSunk(b: u32) -> f32 {
  let up = vec3f(limpH.bx.y, limpH.by.y, limpH.bz.y); var deep = 0.0;
  for (var c = 0u; c < 3u && limpH.goes.w > 0.0; c++) { let g = limpG_(b * 3u + c); let over = limpOver(b * 3u + c, g); if (over < 0.0) { deep = max(deep, -over / dot(g.xyz, up)); } }
  return min(deep, limpH.goes.w);
}
// (the longer it has lain, the more of a stir is taken for none)
fn limpNearby(b: u32) {
  let dt = limpH.time.x;
  limpLongs(b, length(limpE_(b))); var close = 0u; for (var c = 0u; c < 3u; c++) { let w = limpWhose(b, c); let pt = limpPoint(b, c, w); if (limpOver(b * 3u + c, limpG_(b * 3u + c)) < ${CLOSE} * limpH.S.y + 1.5 * dt * (length(limpU_(w)) + length(limpW_(w)) * length(pt.xyz) + 4.0 * dt)) { close |= 1u << c; } } limpCloses(b, close);
}
// LEVEL BY LEVEL, a list of the order: the joints up the bones and down by turns, what may touch the ground, what parts may meet. (a lane asks its next while it does this one; a level's end is the group's)
${[["Joints", "list", PARTS, "limpJoint"], ["Touches", "2u", 3 * PARTS, "limpTouch"], ["Leaves", "2u", 3 * PARTS, "limpLeave"], ["Meet", "3u", (PARTS * (PARTS - 1)) / 2, "limpPair"], ["Fleshes", "0u", PARTS, "limpFlesh"], ["Places", "0u", PARTS, "limpPlace"], ["Loose", "4u", 256, "limpHangs"]]
  .map(([name, list, most, does]) => `fn limp${name}(lane: u32, order: u32${list === "list" ? ", list: u32" : ""}) { let L = limpList(order, ${list}); var op = limpDoes(L, 0u, lane); for (var lv = 0u; lv < ${most}u; lv++) { if (lv >= L.y) { break; } let next = limpDoes(L, lv + 1u, lane); if (op != 0xffffffffu) { ${does}(op); } ${list === "4u" ? "storageBarrier(); " : ""}workgroupBarrier(); op = next; } }`).join("\n")}
// TWO PARTS THAT LIE IN ONE ANOTHER, moved off each other by half of how deep they are
fn limpPair(pw: u32) {
  let a = pw & 255u; let b = (pw >> 8u) & 255u; let most = f32(pw >> 16u) / 65535.0 * limpH.S.y; let xa = limpX_(a); let xb = limpX_(b); let by0 = xa - xb; let within = limpLong_(a) + limpLong_(b) + most; if (dot(by0, by0) > within * within) { return; }
  let qa = limpQ_(a); let qb = limpQ_(b); let oa = motionTurns(qa, limpO_(a)); let ob = motionTurns(qb, limpO_(b)); let da = -2.0 * oa; let db = -2.0 * ob;
  let st = limpNear(xa + oa, da, xb + ob, db); let ra = oa + da * st.x; let rb = ob + db * st.y; let d = xa + ra - xb - rb; let l = length(d);
  if ((l >= most) | (l < 1.0e-6)) { return; }
  let ma = limpM_(a); let mb = limpM_(b); let u = d / l; let by1 = u * (0.5 * (most - l) / (limpHard(ma, ra, u) + limpHard(mb, rb, u)));
  limpMoves(a, qa, ra, by1); limpMoves(b, qb, rb, -by1);
}
// WHAT IT CAME IN BY IN THIS STEP IT GOES OUT BY; what it lay in deeper, slowly (OUT, slower the longer it lay); and it is held from slipping by its weight
fn limpTouch(op: u32) {
  let b = op & 255u; let e = (op >> 8u) & 255u; let w = op >> 16u; let h = limpH.time.y; let c = b * 3u + e; let g = limpG_(c);
  let pt = limpPoint(b, e, w); var q = limpQ_(w); let r = motionTurns(q, pt.xyz); let p = limpX_(w) + r; let deep = g.w + pt.w - dot(p, g.xyz);
  if (((limpClose_(b) & (1u << e)) == 0u) | (deep <= 0.0)) { return; }
  let m = limpM_(w); let p0 = limpX0_(w) + motionTurns(limpQ0_(w), pt.xyz); let out = min(deep, max(dot(p0 - p, g.xyz), 0.0) + ${(OUT * CALM).toFixed(4)} / limpH.calm * h); let load = out / limpHard(m, r, g.xyz);
  limpMoves(w, q, r, g.xyz * load); q = limpQ_(w); limpOns(b, limpOn_(b) | (1u << e)); limpOns(w, limpOn_(w) | 8u);
  let r2 = motionTurns(q, pt.xyz); var slip = p0 - limpX_(w) - r2; slip -= g.xyz * dot(slip, g.xyz); let u = motionWay(slip, vec3f(0.0)); let by = u * min(length(slip) / limpHard(m, r2, u), ${GRIP} * load); limpMoves(w, q, r2, by);
}
fn limpFlesh(op: u32) { let b = op & 255u; let a = (op >> 8u) & 255u; let va = limpW_(a); let vb = limpW_(b); let ma = limpM_(a).y; let mb = limpM_(b).y; let dw = va - vb; let by1 = (1.0 - exp(-select(${FLESH}.0, ${SLOWLY}.0, length(dw) < ${SLOW}) * limpH.eases)) / (ma + mb); limpWs(a, va - dw * by1 * ma); limpWs(b, vb + dw * by1 * mb); }
// (what was put out of the ground goes no faster for it)
fn limpLeave(op: u32) {
  let b = op & 255u; let e = (op >> 8u) & 255u; let w = op >> 16u; if ((limpClose_(b) & limpOn_(b) & (1u << e)) == 0u) { return; } let c = b * 3u + e;
  let pt = limpPoint(b, e, w); let r = motionTurns(limpQ_(w), pt.xyz); let m = limpG_(c).xyz; let u = limpU_(w); let v = limpW_(w); let vn = dot(u + cross(v, r), m);
  if (vn > 0.0) { let k = limpM_(w); let by1 = m * (-vn / limpHard(k, r, m)); limpUs(w, u + by1 * k.x); limpWs(w, v + cross(r, by1) * k.y); }
}
// (EACH JOINT GOES FROM HOW IT WAS POSED TO HOW IT FELL, behind its parent's: two parts that each went to their own turn by the shorter way passed each other the wrong way round)
fn limpPlace(op: u32) {
  let b = op & 255u; let p = (op >> 8u) & 255u; let was = motionBack(limpA0_(p)); let drawn = motionTurns(was, limpJ0_(b) - limpJ0_(p)); let posed = motionMul(was, limpA0_(b));
  limpDs(b, normalize(motionMul(limpD_(p), mix(posed, motionNear(posed, motionMul(motionBack(limpQ_(p)), limpQ_(b))), limpH.time.z))));
  limpAts(b, limpAt_(p) + motionTurns(limpD_(p), mix(drawn, limpA_(b) - limpO_(p), limpH.time.z)));
}
// what is no part rides the one it hangs from, as its pose lays it on that
// (A BONE ITS TOOL'S OWN PASS LAYS RIDES TOO: what hangs, slack.js, is laid by that pass in the frames their own pass poses them alone, and a fall goes on where nobody looks. Left to that pass, their cloth and their hair's locks stood where they had stood while the body went down, and stood so when the eye came round: the locks ran from the head on the ground up to where it had been. That pass runs behind this one, and where it runs it lays them anew)
fn limpRides(b: u32) {
  let o = limpH.R + 8u + b * 16u; let part = motionData[limpH.rides + b]; if (part >= limpGates.w) { return; } if (((motionData[o + 14u] >> 8u) & 255u) != 0u && motionData[o + 3u] != 0xffffffffu) { return; }
  let row = limpH.first + motionHead + b * 2u; let T = skeletons[row]; let P = limpH.S.xyz * motionV3(o); let pose = skeletons[row + 1u]; let turned = motionMul(limpD_(part), motionBack(limpA0_(part)));
  motionPuts(row, limpAt_(part) + motionTurns(turned, motionPut(T, pose, P) - limpJ0_(part)), normalize(motionMul(turned, normalize(pose))), T.w, 1.0, P);
}
// (a loose bone lies from its parent as that lies, and hangs from there as far as it swings)
fn limpHangs(b: u32) {
  let o = limpH.R + 8u + b * 16u; if (motionData[limpH.rides + b] >= limpGates.w) { return; } let parent = motionData[o + 3u]; let hangs = (motionData[o + 14u] >> 8u) & 255u; let under = vec3f(limpH.bx.y, limpH.by.y, limpH.bz.y); let S = limpH.S.xyz; let fades = limpH.time.z;
  let row = limpH.first + motionHead + b * 2u; let T = skeletons[row]; let P = S * motionV3(o); let at0 = motionPut(T, skeletons[row + 1u], P); let A0 = normalize(skeletons[row + 1u]);
  let pr = limpH.first + motionHead + parent * 2u; let Pp = S * motionV3(limpH.R + 8u + parent * 16u); let Ap = normalize(skeletons[pr + 1u]); let at = motionPut(skeletons[pr], skeletons[pr + 1u], Pp) + motionTurns(Ap, P - Pp);
  let ho = motionData[limpH.R + 7u] + (hangs - 1u) * 8u; let way = motionWay(motionTurns(Ap, S * motionV3(ho)), -under); let off = acos(clamp(dot(way, -under), -1.0, 1.0)); let goes = min(off, 0.8 * motionF(ho + 6u));
  let side = cross(way, -under); var A = Ap; if (dot(side, side) > 1.0e-8 && goes > 0.0) { A = normalize(motionMul(motionAbout(normalize(side), goes), Ap)); }
  motionPuts(row, mix(at0, at, fades), normalize(mix(A0, motionNear(A0, A), fades)), T.w, 1.0, P);
}
// A BODY'S LANES. Each does its own of a phase (its part's rows, its bone) and, where limps.js says an order, what its level gives it, and waits for the rest. No two of a level touch what one does.
@compute @workgroup_size(${LANES}) fn motionLimp(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) lane: u32) {
  for (var makes = 0u; makes <= ${Math.ceil(FALLS / ROUND)}u; makes++) {
    if (lane == 0u) { limpGates = limpTell(wg.x, makes > 0u); }
    let go = workgroupUniformLoad(&limpGates); if (go.z == 0u) { return; }
    limpLoad(lane); workgroupBarrier(); ${["Begin", "Hang", "Reach", "Middle", "Joins", "Fresh", "Turns"].map((f) => `if (lane < go.w) { limp${f}(lane); } workgroupBarrier();`).join(" ")}
    var lay = limpH.at.x; var drives = limpH.at.y; var dead = false; var top = 0.0;
    if (go.y == 0u) {
      // (a frame's third of the places is the first turn's; the lanes with no part take the next third's: of 21 parts a group looks twice where all look)
      var looks = 0.0; for (var j = 0u; j < 3u; j++) { var b = lane; var k = 2u * j; if (lane >= go.w) { b = lane - go.w + j * (${LANES}u - go.w); k = 1u; } if (b < go.w && k < 3u) { let p = b * 3u + (6u - (b + u32(limpR[4u].w)) % 3u + k) % 3u; let was = limpG_(p); limpLook(p); if (limpH.kicked > 1u && any(limpG_(p) != was) && min(limpOver(p, was), limpOver(p, limpG_(p))) < ${CLOSE} * limpH.S.y) { looks = 1.0; } } } ${most("looks", LANES + "u")}
      // (woken with size and weight's way as they were (lies, its first part's: kicked 2, or 4 if it lay still), it looks at every place: its 0.3 s begin again where a ground it is close to is other (CLOSE: one at the end of its look comes and goes with its own pace, which the look goes as far as), else one that lay still rests on)
      if (lane == 0u && limpH.kicked > 1u) { if (top > 0.0) { limpH.at.x = 0.0; } else if (limpH.kicked == 4u) { limpGates.x = 0u; } }
      workgroupBarrier(); ${most("limpSunk(lane)")} if (lane < go.w) { limpXs(lane, limpX_(lane) + vec3f(limpH.bx.y, limpH.by.y, limpH.bz.y) * top); } workgroupBarrier(); if (lane < go.w) { limpNearby(lane); }
      let steps = workgroupUniformLoad(&limpGates).x; lay = limpH.at.x; dead = steps == 0u && limpH.starts == 0u && limpH.time.x > 0.0; let h = limpH.time.y;
      for (var step = 0u; step < 17u; step++) {
        if (step >= steps) { break; }
        // (what is struck goes at the blow's pace, whatever hangs from it, till that reaches the next parts: the shin would take up a blow on the foot alone)
        if (drives > 0.0) { drives -= h; if (lane == 0u) { limpBlow(limpH.bone, limpH.kick.xyz); limpBlow(limpH.bone2, limpH.kick2.xyz); } }
        workgroupBarrier();
        // (as far as its thing flies, its first part is drawn to its thing's middle, and the rest with it)
        if (lane == 0u) { limpH.draws = (vec3f(0.0, limpH.home, 0.0) - limpX_(0u) - 2.0 / ${HOLDS}.0 * limpU_(0u)) * (limpH.flies * ${HOLDS * HOLDS}.0 * h); }
        // (no part goes faster after a step than the fastest of them went and the fall gives: nothing put right throws it)
        ${most("limpFalls(lane)")}
        let fastest = limpH.down.w * h + length(limpH.draws) + top; workgroupBarrier();
        if (lane < go.w) {
          let b = lane; limpX0s(b, limpX_(b)); limpQ0s(b, limpQ_(b)); limpOns(b, 0u);
          limpUs(b, (limpU_(b) + limpH.down.xyz * h + limpH.draws) * exp(-0.25 * limpH.eases)); limpWs(b, limpW_(b) * exp(-limpH.eases)); limpXs(b, limpX_(b) + limpU_(b) * h); limpQs(b, limpSpun(limpQ_(b), limpW_(b) * h));
        }
        workgroupBarrier();
        for (var turn = 0u; turn < ${TURNS}u; turn++) {
          limpJoints(lane, go.z, turn & 1u);
          if (turn == 0u && (step & 1u) == 0u) { limpMeet(lane, go.z); }
          limpTouches(lane, go.z);
        }
        // ITS PACE is how far it went
        if (lane < go.w) {
          let b = lane; limpUs(b, limpMost((limpX_(b) - limpX0_(b)) / h, fastest)); var dq = motionMul(limpQ_(b), motionBack(limpQ0_(b))); if (dq.w < 0.0) { dq = -dq; } limpWs(b, limpMost(dq.xyz * (2.0 / h), min(fastest / max(length(limpE_(b)), 0.01 * limpH.S.y), 40.0)));
          if ((limpOn_(b) & 8u) != 0u) { limpWs(b, limpW_(b) * exp(-10.0 * limpH.eases)); }
        }
        workgroupBarrier();
        limpFleshes(lane, go.z);
        limpLeaves(lane, go.z);
        ${most("limpFalls(lane)")}
        let calm = limpH.calm;
        if (top < calm * limpH.S.w && limpH.flies == 0.0) {
          lay += limpH.eases; let keeps = exp(-limpH.eases * ${QUIET}.0 * min(1.0, lay * 3.0)); if (lane < go.w) { limpUs(lane, limpU_(lane) * keeps); limpWs(lane, limpW_(lane) * keeps); }
          dead = top < ${STILL} * calm * limpH.S.w && lay > 0.3;
        } else { lay = 0.0; dead = false; }
        workgroupBarrier();
      }
      let third = f32((u32(limpR[4u].w) + 1u) % 3u); let starts = limpH.starts != 0u; workgroupBarrier();
      if (lane < go.w) {
        let b = lane; if (dead) { limpUs(b, vec3f(0.0)); limpWs(b, vec3f(0.0)); }
        var anchor = limpA_(b); if (limpP_(b) != 0u) { anchor -= limpO_(limpP_(b) - 1u); } limpR[b * 8u + 4u] = vec4f(anchor, select(1.0, third, b == 0u && !starts)); if (b == 0u) { limpR[0u].w = limpH.O.w; limpR[2u].w = limpH.lies; limpR[3u].w = limpH.began; } if (b == 1u) { limpR[8u].w = limpH.air; limpR[10u].w = limpH.solved; }
      }
      workgroupBarrier();
      for (var i = 0u; i < ${Math.ceil((8 * PARTS) / LANES)}u; i++) { let r = lane + i * ${LANES}u; if (r < go.w * 8u) { skeletons[limpH.limp + 1u + r] = limpR[r]; } }
    }
    // ITS BONES: each part's joint where it is drawn, what rides it, then what hangs loose, each behind what it hangs from
    if (lane < go.w && limpP_(lane) == 0u) { limpDs(lane, normalize(mix(limpA0_(lane), motionNear(limpA0_(lane), limpQ_(lane)), limpH.time.z))); limpAts(lane, mix(limpJ0_(lane), limpX_(lane) + motionTurns(limpD_(lane), limpO_(lane)), limpH.time.z)); } workgroupBarrier();
    limpPlaces(lane, go.z);
    for (var b = lane; b < limpH.bones; b += ${LANES}u) { limpRides(b); } storageBarrier(); workgroupBarrier(); limpLoose(lane, go.z);
    if (lane == 0u) { skeletons[limpH.limp] = vec4f(limpH.time.w, limpH.at.z, select(lay, -1.0, dead), drives); motionAwake[limpH.word] = select(60u, 0u, dead && go.y == 0u); }
    storageBarrier(); workgroupBarrier();
  }
}
`;

;$run.rule=2;$module("motion/ragdoll.js",$m,{});
