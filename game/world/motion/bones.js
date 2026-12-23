import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bones.js";$run.rule=3;


import "./footed.js";
export const GROUP = 96, LANED = 160, CAME = 3;
export const listed = ["motionLanes", "motionLaneOver"];
const P = "motionLaneH.body";
export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
// A BODY IS ITS LEVELS. A GPU's one call is slow, its many abreast: so a body is a group of ${GROUP} lanes, a bone a lane's own, level by level in its rig's order (leveled): a bone behind the one it hangs from, a held leg's other two behind its first, which says how they bend. So its time
// is its longest chain's. The first lane tells the group's memory, nought till told, how it stands (P), read by all, the first too: a thread's own word of it is a nought a device lays at each way out of motionMakes. THE LAST LANE, another band, READS ITS LAST TWO LOOPS abreast (listed: motionMakes reads none). A bone's slot by them is worked out ahead (motionSlot); a level lays alone where a joint lies; its first row each lane makes behind the last (motionRow).
// A BONE'S SLOT LIES IN ITS OWN TWO ROWS till its level lays them, its place from its parent's rest joint: a group's own rows a device clears each frame
struct MotionLane { body: MotionBody, deep: u32, own: u32, keeps: u32, rootAt: vec3f, rootQ: vec4f }
var<workgroup> motionLaneGo: vec4u; var<workgroup> motionLaneH: MotionLane; var<workgroup> motionLaneN: array<u32, ${GROUP}>; var<workgroup> motionLaneFrom: u32; var<workgroup> motionLaneOver: array<MotionAt, 2>;
fn motionLaneRow(b: u32) -> u32 { return ${P}.first + motionHead + b * 2u; }
// (bone b's joint at rest, m)
fn motionLaneAt(b: u32) -> vec3f { return ${P}.S * motionV3(${P}.R + 8u + b * 16u); }
// (the rest joint of b's parent, m: a first bone's nought)
fn motionLaneOn(b: u32) -> vec3f { let p = motionData[${P}.R + 11u + b * 16u]; var at = vec3f(0.0); if (p != 0xffffffffu) { at = motionLaneAt(p); } return at; }
// (a bone by its slot, on its parent's)
fn motionLaneLies(rows: array<vec4f, 2>, turn: vec4f, at: vec4f) -> array<vec4f, 2> { return array<vec4f, 2>(vec4f(motionPut(rows[0], rows[1], at.xyz), rows[0].w * at.w), motionMul(rows[1], turn)); }
// (a bone's turn on one it hangs from, to, by those between)
fn motionLaneUp(b: u32, to: u32) -> vec4f { var q = vec4f(0.0, 0.0, 0.0, 1.0); for (var c = motionData[${P}.R + 11u + b * 16u]; c != to && c != 0xffffffffu; c = motionData[${P}.R + 11u + c * 16u]) { q = motionMul(normalize(skeletons[motionLaneRow(c)]), q); } return q; }
// A LEG GONE DOWN THROUGH, by its thigh (b, its rows by its clip): turned as its foot is, its knee with it, and bent to where its foot is held. Its shin's turn on the thigh and its foot's on the shin are theirs from here
fn motionLegs(b: u32, rows: array<vec4f, 2>) -> array<vec4f, 2> {
  let R = ${P}.R; let j = motionData[R + 23u + b * 16u] >> 14u; let at = motionCameAt(${P}.first, R) + ${CAME}u; var to = skeletons[at + j * 3u]; let legs = motionHeldAt(R); let many = motionData[legs]; var out = rows;
  // (its clip's till its feet's pass has laid it for this seat, motionSpins: its program is made at its first body, behind this)
  if (to.w != 9.0 && floor(skeletons[at].w) == motion_body_seat(${P}.k)) {
    let t = rows[0].xyz; let mid = motionData[legs + j * 3u - 1u]; let end = motionData[legs + j * 3u];
    // (asked from one place: a device makes what two ask twice)
    var low = rows; var tip = rows; var turn = vec4f(0.0); var foot = turn; var shinOn = turn; var footOn = turn;
    for (var d = 0; d < 2; d++) { let x = select(mid, end, d == 1); let on = select(b, mid, d == 1); let row = motionLaneRow(x); low = tip; turn = foot; foot = skeletons[row]; tip = motionLaneLies(tip, foot, skeletons[row + 1u] + vec4f(motionLaneOn(x) - motionLaneAt(on), 0.0)); shinOn = footOn; footOn = motionLaneUp(x, on); }
    let lies = skeletons[at + many * 3u + j]; var on = skeletons[at + j * 3u - 1u].w;
    if (to.w > 9.0) { let y = tip[0].y - motionRootAt.y; let G = motionFooted(R, ${P}.S.y, y, motionLaneAt(end).y, skeletons[at + many * 4u + 1u].w, lies); on = G.x; to = vec4f(tip[0].x, y + G.y, tip[0].z, 0.0); skeletons[at + j * 3u] = vec4f(to.xyz, 10.0); }
    let yaw = vec4f(0.0, sin(0.5 * to.w), 0.0, cos(0.5 * to.w));
    let bent = motionBends(t, t + motionTurns(yaw, low[0].xyz - t), t + motionTurns(yaw, tip[0].xyz - t), to.xyz, yaw, yaw, motionTurns(motionMul(yaw, motionRootQ), vec3f(0.0, 0.0, -1.0)), 1.0, skeletons[at + many * 5u + 1u + j]);
    let A = motionMul(bent[0], rows[1]); let shin = motionMul(bent[1], motionBack(bent[0])); let onShin = motionMul(normalize(A), shinOn);
    skeletons[motionLaneRow(mid)] = motionMul(motionMul(motionBack(onShin), motionMul(shin, onShin)), turn);
    let onFoot = motionMul(motionMul(motionMul(shin, onShin), normalize(turn)), footOn);
    let tilt = motionFromTo(vec3f(0.0, 1.0, 0.0), normalize(mix(vec3f(0.0, 1.0, 0.0), lies.xyz, on)));
    let turned = motionMul(tilt, yaw); let goes = motionMul(motionMul(turned, motionBack(bent[1])), motionMul(onFoot, normalize(foot)));
    skeletons[motionLaneRow(end)] = length(foot) * motionMul(motionBack(onFoot), normalize(mix(goes, motionNear(goes, motionMul(turned, motionRootQ)), skeletons[at + many * 4u + 1u + j].x)));
    out = array<vec4f, 2>(rows[0], A);
  }
  return out;
}
fn motionLaneBone(word: u32) {
  let b = word & 0xfffu; let at = motionLaneRow(b);
  var rows = motionFirst(); if ((word & 0x1000000u) == 0u) { let p = motionLaneRow((word >> 12u) & 0xfffu); rows = array<vec4f, 2>(skeletons[p], skeletons[p + 1u]); }
  let wide = rows[0].w; rows = motionLaneLies(rows, skeletons[at], skeletons[at + 1u]);
  // (far from the eye a small bone rides its parent: no swing or bend)
  // (WHETHER IT SWINGS, AND WHETHER IT IS A HELD LEG'S FIRST: each a bool made of its parts by & and |, the limp asked of the float itself, with no && and no || behind a load. A Pixel 11's GPU, img-tec, ran motionLegs for a bone that is no leg, a spine's first bone abreast of two thighs, where a short circuit joined the leg's bit to a whole number made of the limp's float, under a short circuit of plain: the bone's turn was no number, with every bone over it, and the leg's own writes went to the bone whose number is the count of legs. The kernel's page, "a short circuit behind")
  let near9 = (${P}.plain == 0u) | ((word & 0x2000000u) == 0u); let swings9 = near9 & ((word & 0x4000000u) != 0u); let legs9 = near9 & ((word & 0x8000000u) != 0u) & (motion_limp_first(${P}.k) < 1.0);
  if (swings9) {
    let hangs = ((motionData[${P}.R + 22u + b * 16u] >> 8u) & 255u) - 1u;
    rows = array<vec4f, 2>(rows[0], motionMul(motionSwings(motionData[${P}.R + 7u] + hangs * 8u, ${P}.first + motionHead + ${P}.n * 2u + hangs * 2u, rows[0].xyz, normalize(rows[1]), wide, ${P}.S, ${P}.bx, ${P}.by, ${P}.bz, ${P}.moved, ${P}.leapt != 0u, ${P}.dt), rows[1]));
  }
  if (legs9) { rows = motionLegs(b, rows); }
  skeletons[at] = rows[0]; skeletons[at + 1u] = rows[1];
}
// (A BONE NOTHING MOVES RIDES ITS PARENT, its slot its rest's, as a held leg reads (motionLaneUp): a small one far from the eye, or one its body's loops, 2 at most, leave at rest, no leg's. & and |: no load behind a test)
fn motionLaneRides(b: u32) -> bool { let o = ${P}.R + 8u + b * 16u; let rig = u32(motion_body_rig(${P}.k)); return ((${P}.plain != 0u) & ((motionData[o + 14u] & 0x100000u) != 0u)) | ((motionDeep < 3u) & (motionData[o + 15u] < 0x4000u) & motionStays(motionTop, b, rig) & motionStays(motionBelow, b, rig)); }
// (i: which of this device's bodies that stir; lane: the group's thread)
fn motionLanes(i: u32, lane: u32) {
  if (lane == 0u && motionMakes(i, true) == 2u) { let order = motionData[motionData[motionP.R + 5u] + 3u]; motionLaneGo = vec4u(motionP.n, order + 2u, motionData[order], motionData[order + 1u]); motionLaneH = MotionLane(motionP, motionDeep, u32(motionOwn), motionKeeps, motionRootAt, motionRootQ); }
  if (lane == ${GROUP - 1}u && i < motionStirs_count()) { let s = motionStirs_k(i); let n = motionData[motionRig(motion_stirs_body(s))]; for (var l = motion_stirs_over(s); has(l); l = motion_over_above(l)) { motionBelow = motionTop; motionTop = motionOver(l, n, 1.0e9); } motionLaneOver = array<MotionAt, 2>(motionTop, motionBelow); }
  let go = workgroupUniformLoad(&motionLaneGo); if (go.x == 0u) { return; }
  var laid = false;
  if (lane < go.x) {
    // (the root, a thread's own: an Adreno 830 poses none by a field of it)
    let H = motionLaneH; motionRootAt = H.rootAt; motionRootQ = H.rootQ; motionDeep = H.deep; motionOwn = H.own != 0u; motionKeeps = H.keeps; motionTop = motionLaneOver[0]; motionBelow = motionLaneOver[1];
    for (var b = lane; b < go.x; b += ${GROUP}u) {
      // (where each joint was the frame before, ahead of any laid)
      let row = motionLaneRow(b); if (${P}.limp != 0u && ${P}.leapt == 0u) { skeletons[${P}.limp + 2u + b * 2u] = vec4f(motionPut(skeletons[row], skeletons[row + 1u], motionLaneAt(b)), 0.0); }
      let on = motionLaneOn(b); var is = MotionSlot(vec4f(0.0, 0.0, 0.0, 1.0), vec4f(motionLaneAt(b), 1.0), vec4f(0.0)); let rides = motionLaneRides(b); if (!rides) { is = motionSlot(${P}.R, b, ${P}.S, ${P}.scale, ${P}.over); }
      skeletons[row] = is.turn; skeletons[row + 1u] = is.at - vec4f(on, 0.0);
      // (THE FIRST LEVELS OF ONE BONE THAT RIDES, NOT LOOSE, ARE NONE: lane l tells of level l, the lowest told ends them (from), each such bone where the body stands (motionLaneN: 1, told; 2, and laid. No atomic: ragdoll.js, limpTops); a lone first bone that moves, no leg's, lies here by its slot)
      if (b == lane) {
        var one = false; if (rides || lane == 0u) { one = lane + 1u < go.z && (go.w == 1u || motionData[go.y + 1u + lane * go.w] == 0xffffffffu) && (motionData[go.y + lane * go.w] & 0x4000000u) == 0u; }
        if (!(rides && one)) { laid = one && (motionData[go.y] & 0x8000000u) == 0u; motionLaneN[lane] = 1u + u32(laid); if (laid) { let rows = motionLaneLies(motionFirst(), is.turn, is.at); skeletons[row] = rows[0]; skeletons[row + 1u] = rows[1]; } }
      }
    }
  }
  workgroupBarrier();
  if (lane == 0u) { let last = min(${GROUP}u, go.z) - 1u; var from = 0u; while (from < last && motionLaneN[from] == 0u) { from++; } motionLaneFrom = min(from + (motionLaneN[from] >> 1u), go.z - 1u); }
  let from = workgroupUniformLoad(&motionLaneFrom);
  if (lane < from && !laid) { let row = motionLaneRow(lane); skeletons[row] = vec4f(motionHere(motionLaneAt(lane)), 1.0); skeletons[row + 1u] = motionRootQ; }
  storageBarrier();
  // (a lane asks its next bone as it does this one)
  let most = go.z - from; let first = go.y + from * go.w; var word = 0xffffffffu; if (lane < go.w) { word = motionData[first + lane]; }
  for (var l = 1u; l < 4097u; l++) {
    var next = 0xffffffffu; if (lane < go.w && l < most) { next = motionData[first + l * go.w + lane]; }
    if (word != 0xffffffffu) { motionLaneBone(word); }
    if (l >= most) { break; }
    storageBarrier(); word = next;
  }
  storageBarrier();
  // (gone limp as it leapt: each joint as it lies)
  for (var b = lane; b < go.x; b += ${GROUP}u) { let row = motionLaneRow(b); let t = skeletons[row]; let A = skeletons[row + 1u]; if (${P}.limp != 0u && ${P}.leapt != 0u) { skeletons[${P}.limp + 2u + b * 2u] = vec4f(t.xyz, 0.0); } skeletons[row] = motionRow(t.xyz, normalize(A), t.w, dot(A, A), motionLaneAt(b))[0]; }
}
`;

;$run.rule=2;$module("motion/bones.js",$m,{});
