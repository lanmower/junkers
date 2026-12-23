import{havingAt as $havingAt,module as $module}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./overlay.js";$run.rule=3;const $s0=$site("motion/overlay.js",12,0);


import { counts, motionDies, listed as said } from "./motion.js";
import "./palm.js";
import "./words.js";
import { passes as onto } from "./onto.js";
import { handElbow } from "../hands/arm.js";
import { bodies } from "../lib/bodies.mjs";

import { schema as bodySays } from "./body.js";
export const motionSaid = $havingAt($s0, "motion/said");

let workCap = 16;
export const buffers = { motionWork: () => { while (workCap < counts.said) workCap *= 2; return workCap * 11 * 16; } };

const run = (p) => (counts.posed?.[2] > 0 && bodies.posed?.() === false ? 0 : counts.said || +!p.ran);
export const passes = [
  ["body pose overlays walk", "motionWalk"],
  ["body pose overlays", "motionSays"],
].map(([label, shader], idx) => ({ label, shader, count: () => run(passes[idx]), awake: "motionAwake", ahead: true }));
export const listed = ["motionWalkTouchingBody", "motionSaysTouchingBody"];

const TIP = 0.116;
const WORK = "11u";
const PLACE = "motionPlaceAt(at, select((track >> 9u) & 511u, pi, c == 1u) - 1u)", END = "motionData[lo + 2u]", BONES = "first + motionHead";
const seat = (v, key, d) => `var ${v} = motionHere(motionS * ${key}); if (has(onto)) { ${v} = motionInto(${d}); }`;

const walkOver = (name, touches, p = (s) => (touches ? "" : s), t = (s) => (touches ? s : "")) => `
fn ${name}(i: u32) {
  if (i >= motionSaid_count()) { return; }
  let W = i * ${WORK}; if (W + 10u >= arrayLength(&motionWork)) { return; }
  let e = motionSaid_k(i); let k = motion_said_body(e); if (!has(k)) { motionWork[W + 10u] = vec4f(0.0); return; }
  let first = u32(motion_body_first(k)); let kept = u32(motion_said_rows(e)); let seat = motion_body_seat(k); let F = skeletons[first]; let O = skeletons[first + 1u];
  if (kept == 0u) { motionWork[W + 10u] = vec4f(0.0); return; }
  let tag = f32(motion_said_seat(e)); var K = skeletons[kept];
  let now = camera.time - motion_said_since(e); let fresh = K.y != tag || K.x > now;
  if (fresh) { K = vec4f(now, tag, f32(first != 0u && F.z == seat), 0.0); }
  motionLaid = select(1.0e9, now - K.x, K.z > 0.5);
  if (first == 0u || F.x != seat || O.w == 0.0) { motionWork[W + 10u] = vec4f(0.0); return; }
  let R = motionRig(k); if (R == 0u) { motionWork[W + 10u] = vec4f(0.0); return; }
  let n = motionData[R]; ${touches ? "let" : "var"} limbs = motionData[R + 2u]; let limbsAt = motionData[R + 6u];
  motionR = R; motionKeyed = u32(motion_said_rest(e)); motionRows = first; motionKept = kept;
  motionHasLaid = vec4u(0u); motionHasDone = vec4u(0u); motionArmMid = vec4u(0u);
  var S = size(k); if (motionData[R + 4u] & 0x10000u) != 0u { S = vec3f(S.y); }
  let ways = skeletons[first + 4u]; motionS = S; motionO = O.xyz; motionX = ways.xyz; motionY = skeletons[first + 5u].xyz; motionZ = cross(motionX, motionY);
  { let came = motionCame${said.includes("motionCameBy") ? "By(k, R" : "(k"}, motionO, motionX, motionZ); motionRootQ = came.turn; motionRootAt = came.off; }
  let stands = motionUpright(k, motionY); let onAt = (motionData[R + 4u] & 0x40000u) != 0u; let foot = select(-0.5 * S.y, 0.0, onAt); let floor = motionRootAt.y + foot;
  for (var b = 128u; b < n; b++) { for (var c = 3u; c < 9u; c++) { skeletons[kept + b * 8u + c] = vec4f(0.0); } }
  let apartOf = ${bodySays.apart ? "u32(motion_body_apart(k))" : "0u"}; motionApart = vec4u(0u); motionEye = vec4f(0.0, 0.0, 0.0, 1.0); if (apartOf != 0u) { motionEye = motionFromTo(vec3f(0.0, 0.0, -1.0), motionInto(mainCamera.forward)); motionEye = motionMul(motionFromTo(motionTurns(motionEye, vec3f(0.0, 1.0, 0.0)), motionInto(mainCamera.up)), motionEye); }
  // (record limb bitmasks in registers only; untouched limb rows are never zero-filled in global VRAM)
  for (var j = 0u; j < limbs * 8u; j += 8u) {
    let lo = limbsAt + j; let u = motionData[lo]; let mb = motionData[lo + 1u]; let eb = ${END}; let kind = motionData[lo + 3u];
    motionHasDone |= motionBit(u) | motionBit(mb) | motionBit(eb);
    if (eb < 32u && ((apartOf >> eb) & 1u) != 0u) { motionApart |= motionBit(u); }
    if (kind == 0u) { if (fresh) { skeletons[kept + 8u + mb * 8u] = vec4f(0.0); } else { motionArmMid |= motionBit(mb); } }
  }
  var own = vec4u(0u); var lies = own; var nth = 0u; var poled = false; var spoke = 0x80000000u; var tips = false;
  var trunkZ = skeletons[first + 6u].z; var trunkHit = false; var wholeHit = false;
  var l = motion_said_over(e); var p = motion_said_posed(e); let rides = u32(motion_said_own(e));
  while (has(l) || has(p)) {
    let posing = !has(l); var at: MotionAt; var w = 0.0; var b = 0u; var till = 0u; var track = 0u; var lays = true; var whole = false; var placed = false; var t0 = 0u; var over = false; var turn: vec4f; var whose = vec2u(0u); var then = p; var ofs = 0u;
    if (posing) {
      let g = p; b = u32(motion_posed_bone(g)); w = clamp(motion_posed_weight(g), 0.0, 1.0); over = motion_posed_over(g) != 0.0; turn = motion_posed_turn(g); then = motion_posed_next(g);
      if (b < n) { till = b + 1u; let o = R + 8u + b * 16u; whose = motionLimbOf(motionData[o + 14u], motionData[o + 15u]);
        let lo = limbsAt + (whose.x - 1u) * 8u; if (whose.y == 3u && (motionData[lo + 3u] & 1u) != 0u) { let mb = motionData[lo + 1u]; let mbit = motionBit(mb); _ = motionLays(mb, mbit, motionLaidOn(mb, mbit)); let Q = motionV4(o + 4u); let high = S.y * motionF(o + 1u) - foot; tips = true; skeletons[kept + 8u + mb * 8u].y = w * max(-high - motionTurns(motionMul(motionMul(Q, turn), motionBack(Q)), vec3f(0.0, -high, -${TIP} * S.y)).y, 0.0); }
        if (!over) { turn = motionMul(motionV4(o + 8u), turn); } }
    } else {
      at = motionOver(l, n, motionLaid); w = at.w;
      if (w > 0.0) { if (at.poled != 0u) { poled = true; ofs = 0xffffffffu; } let named = motionData[at.m + 3u]; lays = (named & 2u) == 0u; whole = (named & 0x1000000u) != 0u; placed = ((named & 0x2000000u) != 0u) & ((motionData[R + 4u] & 0x20000u) == 0u); t0 = at.m + 8u; b = (named & 0xf8u) >> 1u; till = select(0u, (named >> 8u) & 0xffffu, ${touches ? "lays || at.na != 0u" : "lays"}); }
    }
    for (; b < till; b += 1u + (track >> 21u)) {
      var more = 0u; var ti = 1u; var leads = whose.y == 1u && !over;
      if (!posing) {
        track = motionData[t0 + b]; if (at.ns + at.na != 0u) { more = motionData[t0 + n + b] & ${touches ? "0x3ffffu" : "511u"}; }
        if (${touches ? "select(more & 0x3fe00u, track | more, lays)" : "(track | more)"} == 0u) { continue; }
      }
      let bit = motionBit(b);
      if !posing {
        if (b >= 128u) | any((motionHasDone & bit) != vec4u(0u)) { let is = motionLimbOf(motionData[R + 22u + b * 16u], motionData[R + 23u + b * 16u]); ofs |= 1u << min(is.x - 1u, 31u); leads = is.y == 1u; }
        ti = track & 511u; if (lays && ti != 0u) { turn = motionTurnAt(at, ti - 1u); }
      }
      let pi = (track >> 9u) & 511u; let si = more & 511u;
      let turns = lays && ti != 0u; let lain = motionLaidOn(b, bit); if turns { turn = motionTurnsTo(b, turn, w, over, whose.y < 2u, lain); }
      let s = motionLays(b, bit, lain); let stays = any((bit & motionApart) != vec4u(0u));
      let joins = turns && leads && !whole && !stays; let moves = lays && pi != 0u && (track & 0x40000u) == 0u; var posed = vec3f(0.0); if (joins || (moves && (whole | placed))) { posed = motionPosed(b); }
      if (turns) {
        if (b == 2u && !onAt && !motionLaidOn(1u, motionBit(1u))) { trunkZ = camera.time + max(w, select(0.0, trunkZ - camera.time, lain)); trunkHit = true; }
        skeletons[s + 4u] = turn; skeletons[s + 6u].w = 1.0;
        if (joins) { let had = skeletons[s + 5u]; skeletons[s + 5u] = vec4f(mix(had.xyz, -posed, w), had.w); }
        if (whose.x != 0u || (posing && !over)) {
          var said = s;
          if (whose.x != 0u) { spoke |= 1u << min(whose.x - 1u, 31u); let eb = motionData[limbsAt + (whose.x - 1u) * 8u + 2u]; let ebit = motionBit(eb); said = motionLays(eb, ebit, motionLaidOn(eb, ebit)); }
          skeletons[said + 6u].z = 1.0 - (1.0 - skeletons[said + 6u].z) * (1.0 - w);
        }
        if (posing || (pi == 0u && more == 0u)) { continue; }
      }
      var moved = skeletons[s + 5u]; var grown = skeletons[s + 6u];
      if (moves) { let far = motionStrides(at.m, R) * (motionPlaceAt(at, pi - 1u) - motionRests(motionKeyed, b)); moved = vec4f(select(moved.xyz + w * far, mix(moved.xyz, far - posed, select(w, 0.0, stays)), whole | placed), moved.w); if (whole) { wholeHit = true; } }
      if (lays && si != 0u) { grown = vec4f((grown.xy + 1.0) * mix(vec2f(1.0), motionSizeAt(at, si - 1u), w) - 1.0, grown.zw); }
${t("      if ((more & 0x3fe00u) != 0u) { moved.w += 1.0; }\n")}      skeletons[s + 5u] = moved; skeletons[s + 6u] = vec4f(grown.xyz, 1.0);
    }
    if (posing) { p = then; continue; }
    ${t("let onto = Thing(select(0u, motion_over_to(l).at, w > 0.0)); ")}spoke |= ofs;
    for (var j = 0u; w > 0.0 && ${touches ? "(lays || at.na != 0u || has(onto))" : "lays"} && j < limbs; j++) {
      if (${t("lays && ")}((ofs >> min(j, 31u)) & 1u) == 0u) { continue; }
      let lo = limbsAt + j * 8u; let u = motionData[lo]; let mb = motionData[lo + 1u]; let eb = ${END};
      let track = motionData[t0 + eb]; let turns = (motionData[t0 + u] & 511u) != 0u; var pi = 0u; if (at.poled != 0u) { pi = (motionData[t0 + n + mb] >> 18u) & 511u; }
      if (((track & 0x401ffu) | u32(turns) | pi) == 0u) { continue; }${t(" let bare = !lays && (track & 0x100000u) == 0u; if (bare && ((track & 0x40000u) == 0u || !has(onto))) { continue; }")}
      let ebit = motionBit(eb); let s = motionLays(eb, ebit, motionLaidOn(eb, ebit));
      let ubit = motionBit(u); if (poled) { _ = motionLays(u, ubit, motionLaidOn(u, ubit)); }
      let ks = kept + 8u + u * 8u; let tip = skeletons[s + 7u]; let knee = select(vec4f(0.0), skeletons[ks], poled);
      let asked = (track & 0x40000u) != 0u; var free = 1.0 - skeletons[s + 6u].z;
      ${t("if (!bare) { ")}if ((track & 511u) != 0u) { free *= 1.0 - w; }
      if (asked) { ${t("let jb = motionBit(j); ")}if (nth < 24u && ((rides >> nth) & 1u) != 0u) { own |= ${touches ? "jb" : "motionBit(j)"}; }${t(` if (has(onto)) { lies |= jb; } if ((track & 0x100000u) != 0u) { let mbit = motionBit(mb); _ = motionLays(mb, mbit, motionLaidOn(mb, mbit)); skeletons[kept + 8u + mb * 8u].z = 1.0; skeletons[s + 6u].w = 1.0; spoke |= 1u << min(j, 31u); }`)} } else if (turns) { free *= 1.0 - w; }
      skeletons[s + 6u].z = 1.0 - free;${t(" }")}
      for (var c = 0u; c < select(1u, 2u, poled${t(" && !bare")}); c++) {
        let row = select(s + 7u, ks, c == 1u); var asks = select(tip, knee, c == 1u);
        if (select(asked, pi != 0u, c == 1u)) { ${touches ? `let ask = ${PLACE}; if (c == 0u) { if (has(onto) && all(abs(ask) <= vec3f(0.5001))) { let mbit = motionBit(mb); _ = motionLays(mb, mbit, motionLaidOn(mb, mbit)); skeletons[s + 1u] = vec4f(ask, w); skeletons[kept + 7u + mb * 8u].z = f32(l.at); } else { skeletons[s + 1u].w *= 1.0 - w; } } let far = motionSpot(ask, onto) - motionO; ${seat("to", "ask", "far")}` : `let to = motionAsked(l, ${PLACE}, motionO, motionX, motionY, motionZ, motionS);`} asks = vec4f(select(mix(asks.xyz, to, w), to, asks.w == 0.0), asks.w + w * (1.0 - asks.w)); }
        else if (turns && !asked) { asks.w *= 1.0 - w; }
        ${t("if (!bare) { ")}skeletons[row] = asks;${t(" }")}
      }
    }
    l = motion_over_next(l); nth += 1u;
  }
  ${p("if (spoke << 1u) == 0u && limbs < 32u && !has(motion_said_knock(e)) { limbs = 0u; } ")}let su = motionGiveStep(e, first, kept, R, n, limbs, limbsAt, floor, spoke, tips, fresh, own, ${touches ? "lies" : "vec4u(0u)"});
  let flags = 1u | ${touches ? "4u" : "0u"} | select(0u, 16u, poled) | select(0u, 32u, stands) | select(0u, 64u, wholeHit) | select(0u, 128u, trunkHit) | select(0u, 256u, fresh);
  motionWork[W] = bitcast<vec4f>(motionHasLaid);
  motionWork[W + 1u] = bitcast<vec4f>(motionApart);
  motionWork[W + 2u] = motionRootQ;
  motionWork[W + 3u] = vec4f(motionRootAt, floor);
  motionWork[W + 4u] = motionEye;
  motionWork[W + 5u] = su;
  motionWork[W + 6u] = K;
  motionWork[W + 7u] = vec4f(S, trunkZ);
  motionWork[W + 8u] = bitcast<vec4f>(motionArmMid);
${t("  motionWork[W + 9u] = bitcast<vec4f>(motionHasWent);\n")}  motionWork[W + 10u] = vec4f(bitcast<f32>(flags), now, 0.0, 0.0);
}
`;

const applyOver = (name, touches, p = (s) => (touches ? "" : s), t = (s) => (touches ? s : "")) => `
fn ${name}(i: u32) {
  if (i >= motionSaid_count()) { return; }
  let W = i * ${WORK}; if (W + 10u >= arrayLength(&motionWork)) { return; }
  let meta = motionWork[W + 10u]; let flags = bitcast<u32>(meta.x);
  if ((flags & 5u) != ${touches ? "5u" : "1u"}) { return; }
  motionWork[W + 10u] = vec4f(0.0);
  let poled = (flags & 16u) != 0u; let stands = (flags & 32u) != 0u;
  let e = motionSaid_k(i); let k = motion_said_body(e);
  let first = u32(motion_body_first(k)); let kept = u32(motion_said_rows(e)); let R = motionRig(k);
  let n = motionData[R]; let limbsAt = motionData[R + 6u]; let G = motionData[R + 5u];
  motionR = R; motionRows = first; motionKept = kept;
  let S4 = motionWork[W + 7u]; let S = S4.xyz; motionS = S;
  let ways = skeletons[first + 4u]; let laid = ways.w != 0.0; motionO = skeletons[first + 1u].xyz; motionX = ways.xyz; motionY = skeletons[first + 5u].xyz; motionZ = cross(motionX, motionY);
  motionRootQ = motionWork[W + 2u]; let rootAtF = motionWork[W + 3u]; motionRootAt = rootAtF.xyz; let floor = rootAtF.w;
  motionApart = bitcast<vec4u>(motionWork[W + 1u]); motionEye = motionWork[W + 4u];
  motionHasLaid = bitcast<vec4u>(motionWork[W]); motionArmMid = bitcast<vec4u>(motionWork[W + 8u]);
  let K = motionWork[W + 6u];${t(" let now = meta.y; motionLaid = select(1.0e9, now - K.x, K.z > 0.5); let dryWent = bitcast<vec4u>(motionWork[W + 9u]);")}
  if ((flags & 256u) != 0u) { skeletons[kept] = K; }
  if ((flags & 64u) != 0u) { skeletons[first + 3u].x = 1.0; }
  if ((flags & 128u) != 0u) { skeletons[first + 6u].z = S4.w; }
  skeletons[first + 1u].w = 0.0;
  let onAt = (motionData[R + 4u] & 0x40000u) != 0u; let foot = select(-0.5 * S.y, 0.0, onAt);
  let su = motionWork[W + 5u]; let shift = su.xyz; let up = su.w;
  let none = MotionBone(vec3f(0.0), vec4f(0.0, 0.0, 0.0, 1.0), 1.0, 1.0);
  motionHasDone = vec4u(0u); motionHasWent = vec4u(0u); motionAt = 0u; var gone = dot(shift, shift) > 0.0; var last = n; var L0 = none; var L1 = none;${t(" var folded = vec4u(0u);")}
  for (var b = 0u; b < n; b++) {
    let done = motionWord(motionHasDone | select(~motionHasLaid, vec4u(0u), gone), b); if ((b < 128u) & ((done & 1u) != 0u)) { b += countTrailingZeros(~done) - 1u; continue; }
    let bit = motionBit(b); let on = motionLaidOn(b, bit);
    let o = R + 8u + b * 16u; let parent = motionData[o + 3u];
    let s = kept + 1u + b * 8u; let row = ${BONES} + b * 2u;
    if (laid && (motionData[o + 14u] & 0x20000u) != 0u) { break; }
    // (a bone past the 128 the words hold is its own word: motionAt is set AHEAD of the ask whether its parent went, so one whose parent is the bone before it goes with it)
    if (b >= 128u) { motionAt = b; skeletons[s] = skeletons[row]; skeletons[s + 1u] = skeletons[row + 1u]; }
    let bides = any((bit & motionApart) != vec4u(0u));
    let carried = !bides && select(select((motionWord(motionHasWent, parent) & 1u) != 0u, (parent < motionAt), parent >= 128u), dot(shift, shift) > 0.0, parent == 0xffffffffu);
    if (!on && !carried) { continue; }
    let role = motionData[o + 14u]; let mark = motionData[o + 15u]; let kid = (mark & 4095u) - 1u; var under = 0u;
    if kid < 128u && (motionWord(motionHasLaid, kid) & 1u) == 0u { let t = motionData[G + b * 8u + 3u]; if (t >> 24u) == 0xa5u { under = R + (t & 0xffffffu); } }
    let is = motionLimbOf(role, mark); let limb = is.x; let part = is.y; let lo = limbsAt + (max(limb, 1u) - 1u) * 8u; let leads = limb != 0u && part == 1u;
    var paw = 0u; if limb != 0u${p(" && !leads")} { paw = motionHand(R, lo); } let rolls = part == 2u && paw != 0u;
    if under == 0u && part == 3u && paw != 0u { under = paw + 2u; }
    var bits = vec4u(0u); if under != 0u { bits = motionBelow(under); }
    var give = vec4f(0.0); var turned = give; var moved = give; var grown = give; if (on) { give = skeletons[s + 2u]; grown = skeletons[s + 6u]; if (grown.w > 0.5) { turned = skeletons[s + 4u]; moved = skeletons[s + 5u]; } }${t(" let aimed = moved.w > 0.0;")}
    let gave = length(give.xyz); var mb = 0u; var eb = 0u; var kind = 0u; var M6 = vec4f(0.0); var M7 = M6; var E6 = M6; var asks = M6;
    var ms = kept; var es = kept; var mbOn = false; var ebOn = false;
    if (leads || rolls) {
      mb = motionData[lo + 1u]; eb = ${END}; kind = motionData[lo + 3u]; ms += mb * 8u; es += eb * 8u;
      mbOn = motionLaidOn(mb, motionBit(mb)); ebOn = motionLaidOn(eb, motionBit(eb));
      if (leads) { if (mbOn) { M6 = skeletons[ms + 7u]; M7 = skeletons[ms + 8u]; } else { M7 = vec4f(f32(kind == 1u), 0.0, 0.0, 0.0); } if (ebOn) { asks = skeletons[es + 8u]; } }
      if (ebOn) { E6 = skeletons[es + 7u]; }
    }
    var stirs = carried || grown.w > 0.5 || gave > 1.0e-6 || give.w > 0.5 || (rolls && E6.w > 0.5);
    ${t("var reach = false; ")}if (leads) { ${t("reach = paw != 0u && M6.z > 0.0; ")}stirs = ${t("reach || ")}stirs || M6.w > 0.5 || E6.w > 0.5; }
${t("    var hand = 0u; if part == 3u && paw != 0u && any(bits != vec4u(0u)) { hand = paw; }\n")}    if (!stirs) { motionHasDone |= bits; continue; }
    let P = motionV3(o); var keeps = 0.0; var bends = 0.0; var legs = false; var points = vec4f(0.0);
    // THE PARENT IS READ AHEAD OF THE LOOP: begun at its two reads by a select, an Adreno 642L and a 660 lay no limb a motion asks, and say nothing. (Its last test stands in the last else: three in a row the linker asks ahead for one number, and by that number's arms both phones lose the parent again)
    var was = none; var stood = none; var T = skeletons[row]; var A = skeletons[row + 1u]; skeletons[s] = T; skeletons[s + 1u] = A; var rest = P;
    var B = none; var M = none; var E = none; var c0 = none; var c1 = none; var next = b;
    if (bides) { c0.q = motionEye; c1 = c0; } else if (parent == last) { c0 = L0; c1 = L1; } else { if (parent != 0xffffffffu) { let rows = ${BONES} + parent * 2u; c1 = motionLain(rows); c0 = c1; if (carried) { c0 = motionLain(kept + 1u + parent * 8u); } } } let p1 = c1;
    if (leads) { keeps = M7.x * motionOnIt(p1.q, c0.q); bends = max(asks.w, keeps); legs = stands && bends < 1.0 && (kind & 1u) != 0u; }
    let eyed = bides && leads && E6.z > 0.0; let limbed = leads && (eyed || bends > 0.0 || ${t("reach || ")}legs);
    for (var c = 2u; c <= select(select(2u, 3u, rolls), 4u, limbed); c++) {
      if (c != 2u) { let at = kept + 5u + next * 8u; let nOn = select(ebOn, mbOn, c == 3u && leads); if (nOn) { turned = skeletons[at]; moved = skeletons[at + 1u]; grown = skeletons[at + 2u]; } else { turned = vec4f(0.0); moved = vec4f(0.0); grown = vec4f(0.0); } let r = ${BONES} + next * 2u; T = skeletons[r]; A = skeletons[r + 1u]; rest = motionV3(R + 8u + next * 16u); }
      let lay = motionBone(T, A, S * rest); if (c == 2u) { was = lay; }
      var X = motionUnder(next, lay, c0, c1, turned, moved, grown);
      if (c == 2u) {
        if (parent == 0xffffffffu) { X.at += shift; }
        if (gave > 1.0e-6) { X.q = normalize(motionMul(motionAbout(give.xyz / gave, min(gave, motionF(G + b * 8u + 1u))), X.q)); }
        if (give.w > 0.5) { X.q = skeletons[s + 3u]; }
        B = X; next = select(eb, mb, leads);
      } else if (c == 3u) { M = X; next = eb; } else { E = X; stood = lay; }
      c0 = lay; c1 = X;
    }
    if (limbed) {
        var sunk = 0.0; var stays = 0.0; if (legs) { let high = S.y * motionF(R + 9u + eb * 16u) - foot; sunk = (1.0 - bends) * max(motionLifts(E.at.y - floor, min(stood.at.y - floor, high), high, E6.z), M7.y - up); stays = (1.0 - E6.z) * smoothstep(0.0, high, sunk) * motionOnIt(E.q, stood.q); if (sunk > 0.0) { bends = 1.0; } }
${t(`        var touch: MotionTouch; var held = 0.0;
        let dryEnd = select(any((dryWent & motionBit(eb)) != vec4u(0u)), skeletons[es + 4u].w != 0.0, eb >= 128u);
        if (reach && !dryEnd) {
          let u = Thing(u32(M6.z)); let key = skeletons[es + 2u]; let lay = skeletons[ms + 8u];
          touch = motionTouchLay(motion_over_to(u), key.xyz, R, lo, S, E.size, B.at, motionO, motionX, motionY, motionZ, lay, now, motion_over_fade(u), motionSaid[u32(motion_body_said(k))].z);
          if (touch.on > 0.0) { held = key.w; if (touch.face != lay.y) { skeletons[ms + 8u] = vec4f(lay.x, touch.face, now, lay.y); } }
        }
        let share = held / max(max(asks.w, held), 1.0e-6); let loose = select(1.0, 1.0 - E6.z, dot(turned, turned) > 0.0); let lain = held * loose; let onT = lain > 0.0;`)}
        var palm = 0.0; if asks.w > 0.0 { palm = skeletons[es + 1u].w; } var ask = asks.xyz; var much = ${touches ? "max(asks.w, held)" : "asks.w"}; if (eyed) { ask = motionWithin(mix(E.at, ask, much), stood.at); much = 1.0; bends = 1.0; }
${t(`        var toes = vec3f(0.0); if (kind == 1u && M7.z > 0.0) { toes = E.size * motionTurns(E.q, S * (motionV3(R - 8u + (motionData[lo + 7u] >> 16u) * 16u) - motionV3(R + 8u + eb * 16u))); }
        if (held > 0.0) { palm *= 1.0 - share; ask = mix(ask, touch.at - touch.half * motionTurns(motionToward(E.q, touch.q, loose), touch.f0), share); }
        let away = ask - B.at; let long = length(away); let reached = distance(M.at, B.at) + distance(E.at, M.at);
        if (onT && long > reached) {
          let way = motionWay(touch.at - B.at - away * (reached / long), touch.f); touch.q = motionMul(motionFromTo(touch.f, way), touch.q); let by = smoothstep(0.0, touch.half, long - reached); touch.f = way; touch.far += by; touch.side += by;
        }`)}
        let to = mix(mix(vec3f(mix(E.at.x, stood.at.x, stays), E.at.y + sunk, mix(E.at.z, stood.at.z, stays))${t(" + toes")}, ask, much), stood.at${t(" + toes")}, keeps);
        if (much > 0.0 || distance(to, E.at) > 1.0e-5) {
          if (poled) { points = skeletons[s + 7u]; }
          let ${touches ? "led" : "bent"} = motionBends(B.at, M.at, E.at + palm * motionWay(E.at - M.at, vec3f(0.0, -1.0, 0.0))${t(" + toes")}, to, B.q, M.q, motionTurns(B.q, motionV3(lo + 4u)), ${touches ? "max(bends, held)" : "bends"}, points);
${t(`          var lifts = vec4f(0.0, 0.0, 0.0, 1.0);
          if (onT) {
            let way = motionWay(to - B.at, vec3f(0.0, -1.0, 0.0)); let knee = motionTurns(motionMul(led[0], motionBack(B.q)), M.at - B.at); let aa = dot(knee, way); let off = knee - way * aa; let side = select(1.0, -1.0, motionSide(lo) > 0.0); let m = vec3f(side, 1.0, 1.0);
            let a = way * m; let h = motionWay(off, vec3f(0.0, 0.0, -1.0)) * m; let face = motionTurns(touch.q, touch.m0) * m; lifts = motionAbout(way, side * lain * (1.0 - points.w) * handElbow(a.x, a.y, a.z, h.x, h.y, h.z, aa, length(off), min(distance(to, B.at), reached) - aa, face.x, face.y, face.z));
          }
          let bent = array<vec4f, 2>(normalize(motionMul(lifts, led[0])), normalize(motionMul(lifts, led[1])));
`)}          var carried = motionMul(motionMul(bent[1], motionBack(M.q)), E.q); if (sunk > 0.0) { carried = motionToward(E.q, stood.q, stays); }${t(" if (onT) { carried = motionToward(carried, touch.q, lain); }")}
          B.q = bent[0];
          let ebit = motionBit(eb); _ = motionLays(mb, motionBit(mb), mbOn); _ = motionLays(eb, ebit, ebOn);
          skeletons[ms + 4u] = bent[1]; skeletons[ms + 3u].w = 1.0;
          skeletons[es + 4u] = motionToward(carried, stood.q, keeps); skeletons[es + 3u].w = 1.0;
          ${t("if (onT) { folded |= ebit; skeletons[s + 4u] = vec4f(touch.f0, touch.half); skeletons[s + 5u] = vec4f(touch.t0, touch.far); skeletons[s + 6u] = vec4f(touch.m0, touch.side); skeletons[s + 7u] = vec4f(touch.deep, lain, 0.0, 2.0); }")}
        }
    }
    else if (rolls) {
      var hand = M.q; if (ebOn && skeletons[es + 3u].w > 0.5) { hand = skeletons[es + 4u]; }
      B.q = motionRolls(p1.q, B.q, hand, motionWay(motionS * (motionV3(R + 8u + eb * 16u) - P), vec3f(0.0, -1.0, 0.0)));
      _ = motionLays(eb, motionBit(eb), ebOn); skeletons[es + 4u] = hand; skeletons[es + 3u].w = 1.0;
    }
${t("    if (aimed) { B.q = motionAims(e, R, G, n, b, B.at, B.q); }\n")}    motionHasWent |= bit; gone = true;
    motionPuts(row, B.at, B.q, B.size, B.long, S * P); last = b; L0 = was; L1 = B;
    ${t(`let fold = kept + 5u + motionData[lo] * 8u; if (hand != 0u && ((b >= 128u) | any((folded & bit) != vec4u(0u))) && skeletons[fold + 3u].w == 2.0 && motionData[hand + 8u + 2u * motionData[hand + 6u]] != 0u) { motionHasDone |= bits; motionFolds(hand, R, ${BONES}, B, motionMul(B.q, motionBack(was.q)), S, S * P, fold); }\n    else `)}if (any(bits != vec4u(0u)) && !any((bits & motionApart) != vec4u(0u)) && abs(B.size - was.size) < 1.0e-4 * was.size && abs(B.long - was.long) < 1.0e-4) {
      let D = motionMul(B.q, motionBack(was.q)); let T = B.at - motionTurns(D, was.at); let runs = motionData[under + 4u]; motionHasDone |= bits;
      for (var r = 0u; r < runs; r++) { motionCarry(${BONES}, motionData[under + 5u + r * 2u], motionData[under + 6u + r * 2u], D, T); }
    }
  }
  // (motion.js, IT IS SHOWN)
  skeletons[first].z = motion_body_seat(k);
}
`;
export const shader = `
${handElbow.wgsl}
${motionDies.wgsl}
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> motionWork: array<vec4f>;
// THE BODY BEING LAID OVER. motionKept: the rows this pass keeps, eight a bone, read where motionHasLaid and motionHasWent say: 2 to 7 once something is laid on it (nought till then); 0, 1, as the going left it, from its turn (till then its dry turn's; a limb's end's 0.w: palm, 1: its hand's place on a thing, w: its share). 2: the turn the body's give asks, w: a limb's bend has said its turn; 3: that turn (a dry turn's: its joint, w 1). 4: its turn from its parent as laid, in a key's measure (nought: as the going left it; twice as long: a turn over how it lies, kept till the bone is laid, its parent unread; of no limb's second bone or end, which its first lays). 5: its move, w: how many motions aim it. 6: how much wider and taller, less 1; its limb's share the motions took from the going (a second bone's z: which motion asks its end to a thing); w: 1 a motion laid on it (4, 5 read there). 7: where its limb's end is asked, w: how much. An arm's second bone: y the face its hand lies on, z since when (now), w the last; a leg's: y its tipped foot's toes under the floor, z 1: its end is asked by the bone its foot stands on (motion.js PAW; the touching text alone).
var<private> motionLaid: f32;
var<private> motionO: vec3f;
var<private> motionX: vec3f;
var<private> motionY: vec3f;
var<private> motionZ: vec3f;
var<private> motionS: vec3f;
var<private> motionR: u32;
var<private> motionKeyed: u32;
var<private> motionRows: u32;
var<private> motionKept: u32;
var<private> motionHasLaid: vec4u; var<private> motionHasWent: vec4u; var<private> motionArmMid: vec4u;
var<private> motionApart: vec4u; var<private> motionEye: vec4f;
fn motionInto(v: vec3f) -> vec3f { return vec3f(dot(v, motionX), dot(v, motionY), dot(v, motionZ)); }
fn motionWithin(p: vec3f, was: vec3f) -> vec3f {
  let eye = motionInto(mainCamera.at - motionO); let back = motionBack(motionEye); let d = motionTurns(back, p - eye); let c = motionTurns(back, was - eye); let far = max(-d.z, max(-c.z, 0.01)); let high = 0.8 * far * tan(0.5 * select(mainCamera.fov, 1.0, mainCamera.fov < 0.05)); let wide = high * mainCamera.resolution.x / max(mainCamera.resolution.y, 1.0);
  return eye + motionTurns(motionEye, vec3f(clamp(d.x, -wide, wide), clamp(d.y, min(-0.5 * high, c.y * far / max(-c.z, 0.01)), high), -far));
}
var<private> motionAt: u32; var<private> motionHasDone: vec4u;
struct MotionBone { at: vec3f, q: vec4f, size: f32, long: f32 }
fn motionBone(T: vec4f, A: vec4f, at: vec3f) -> MotionBone { let long = dot(A, A); let q = A * inverseSqrt(long); return MotionBone(T.xyz + T.w * motionTurns(q, vec3f(at.x, at.y * long, at.z)), q, T.w, long); }
fn motionLain(s: u32) -> MotionBone { let T = skeletons[s]; let A = skeletons[s + 1u]; let long = dot(A, A); return MotionBone(T.xyz, A * inverseSqrt(long), T.w, long); }
fn motionBoneOf(b: u32) -> MotionBone { let s = motionRows + motionHead + b * 2u; return motionBone(skeletons[s], skeletons[s + 1u], motionS * motionV3(motionR + 8u + b * 16u)); }
fn motionToward(a: vec4f, b: vec4f, w: f32) -> vec4f { return normalize(mix(a, motionNear(a, b), w)); }
fn motionBit(b: u32) -> vec4u { return vec4u(vec4u(b >> 5u) == vec4u(0u, 1u, 2u, 3u)) << vec4u(b & 31u); }
fn motionWord(v: vec4u, b: u32) -> u32 { let h = select(v.xy, v.zw, b > 63u); return select(h.x, h.y, (b & 32u) != 0u) >> (b & 31u); }
fn motionLaidOn(b: u32, bit: vec4u) -> bool { return (b >= 128u) | any((motionHasLaid & bit) != vec4u(0u)); }
fn motionBelow(at: u32) -> vec4u { let bits = vec4u(motionData[at], motionData[at + 1u], motionData[at + 2u], motionData[at + 3u]); return select(bits, vec4u(0u), any((motionHasLaid & bits) != vec4u(0u))); }
fn motionLays(b: u32, bit: vec4u, lain: bool) -> u32 { let s = motionKept + 1u + b * 8u; if !lain { motionHasLaid |= bit; for (var c = 2u; c < 7u; c++) { skeletons[s + c] = vec4f(0.0); } if (!any((bit & motionArmMid) != vec4u(0u))) { skeletons[s + 7u] = vec4f(0.0); } } return s; }
// AN AIM: its front turns the least way toward the place asked, by the motion's share, no further than its rig swings it, by nothing as the place passes behind: no bone snaps across.
fn motionAims(e: Thing, R: u32, G: u32, n: u32, b: u32, at: vec3f, q0: vec4f) -> vec4f {
  var q = q0;
  for (var a = motion_said_over(e); has(a); a = motion_over_next(a)) {
    let m = u32(motion_over_keys(a)); if (m <= 1u) { continue; }
    let ai = (motionData[m + 8u + n + b] >> 9u) & 511u; if (ai == 0u) { continue; }
    let ov = motionOver(a, n, motionLaid); if (ov.w <= 0.0) { continue; }
    let key = motionAimAt(ov, ai - 1u); let onto = motion_over_to(a);
    var d = motionHere(motionS * key.xyz); if (has(onto)) { d = motionInto(motionSpot(key.xyz, onto) - motionO); }
    d -= at; let far = length(d); let front = motionTurns(select(motionMul(q, motionV4(R + 12u + b * 16u)), q, key.w < 0.0), vec3f(0.0, 0.0, -1.0));
    let axis = cross(front, d); let off = length(axis);
    if (far > 1.0e-5 && off > 1.0e-6 * far) {
      let angle = atan2(off, dot(front, d)); let most = motionF(G + b * 8u + 1u);
      let turn = select(most * (3.14159265 - angle) / max(3.14159265 - most, 1.0e-6), angle, angle <= most);
      q = normalize(motionMul(motionAbout(axis / off, turn * ov.w * min(abs(key.w), 1.0)), q));
    }
  }
  return q;
}
fn motionLimbOf(role: u32, mark: u32) -> vec2u { return select(vec2u(mark >> 14u, (mark >> 12u) & 3u), vec2u(role >> 21u, (role >> 4u) & 3u), (role >> 21u) != 0u); }
fn motionAimAt(w: MotionAt, track: u32) -> vec4f {
  let a = w.aims + (w.k0 * w.na + track) * 4u; let b = w.aims + (w.k1 * w.na + track) * 4u;
  let one = mix(motionV4(a), motionV4(b), w.kf); if (w.uf <= 0.0) { return one; }
  let up = w.row * w.na * 4u; return mix(one, mix(motionV4(a + up), motionV4(b + up), w.kf), w.uf);
}
fn motionHeld(b: u32, bare: bool, lain: bool) -> vec4f {
  let q = select(vec4f(0.0), skeletons[motionKept + 5u + b * 8u], lain); let long = dot(q, q); if bare || (long > 0.0 && long < 2.0) { return q; }
  let parent = motionData[motionR + 11u + b * 16u]; var up = motionRootQ; var lay = up;
  for (var c = u32(parent == 0xffffffffu); c < 2u; c++) { let x = select(parent, b, c == 1u); let A = skeletons[motionRows + motionHead + x * 2u + 1u]; let Q = motionV4(motionR + 12u + x * 16u); lay = motionMul(A * inverseSqrt(dot(A, A)), Q); if c == 0u { up = lay; if any((motionBit(b) & motionApart) != vec4u(0u)) { up = motionMul(motionEye, Q); } } }
  lay = motionMul(motionBack(up), lay); return select(lay, 0.5 * motionMul(lay, q), long > 0.0);
}
// (A FIRST BONE'S WAY AND ANY OTHER'S ARE BOTH WORKED OUT AND ONE TAKEN, AND IT IS ASKED FROM ONE PLACE: with a way that returned ahead of the other, asked from two, the Metal of 1 in 100 Mac pages refused onto.js's whole program, and no hand there was laid on a thing)
fn motionPosed(b: u32) -> vec3f {
  let o = motionR + 8u + b * 16u; let parent = motionData[o + 3u]; let none = parent == 0xffffffffu; let up = select(parent, b, none); let po = motionR + 8u + up * 16u; let P = motionBoneOf(up);
  let d = motionTurns(motionBack(select(P.q, motionRootQ, none)), motionBoneOf(b).at - select(P.at, motionRootAt, none)) / (select(P.size, 1.0, none) * motionS) - motionV3(o) + select(motionV3(po), vec3f(0.0), none);
  return motionTurns(motionBack(select(motionV4(po + 4u), vec4f(0.0, 0.0, 0.0, 1.0), none)), d) / (select(motionF(po + 12u), 1.0, none) * motionF(motionR + 1u));
}
fn motionTurnsTo(b: u32, q: vec4f, w: f32, over: bool, rides: bool, lain: bool) -> vec4f {
  var to = q;
  if (over || w < 1.0) {
    let was = motionHeld(b, over && rides, lain); let base = select(was, vec4f(0.0, 0.0, 0.0, 1.0), over);
    if (w < 1.0) { to = motionToward(base, q, w); }
    if (over) { to = select(2.0 * to, motionMul(was, to), dot(was, was) > 0.0); }
  }
  return to;
}
fn motionUnder(b: u32, was: MotionBone, p0: MotionBone, p1: MotionBone, turn: vec4f, moved: vec4f, grown: vec4f) -> MotionBone {
  let o = motionR + 8u + b * 16u;
  let wider = p1.size / p0.size; let longer = p1.long / p0.long; let back = motionBack(p0.q); let moves = dot(moved.xyz, moved.xyz) > 0.0; let d = motionTurns(back, was.at - p0.at) / p0.size;
  var at = p1.at + p1.size * motionTurns(p1.q, vec3f(d.x, d.y * longer, d.z));
  let long = dot(turn, turn); let turns = long > 0.0 && long < 2.0; var pq = p1.q; var q = vec4f(0.0, 0.0, 0.0, 1.0);
  if (turns || moves) {
    let parent = motionData[o + 3u]; var ws = p1.size;
    if (parent == 0xffffffffu) { pq = motionRootQ; } else { let po = motionR + 8u + parent * 16u; q = motionQ; if (parent + 1u != motionQOf) { q = motionV4(po + 4u); } if (moves) { ws *= motionF(po + 12u); } }
    if (moves) { at += ws * motionTurns(pq, motionS * motionTurns(q, moved.xyz * motionF(motionR + 1u))); }
  }
  if (!turns) { pq = p1.q; q = motionMul(back, was.q); }
  q = motionMul(pq, q);
  if (long > 0.0) { let Q = motionV4(o + 4u); motionQ = Q; motionQOf = b + 1u; if (!turns) { q = motionMul(q, Q); } q = motionMul(motionMul(q, turn), motionBack(Q)); }
  return MotionBone(at, normalize(q), was.size * wider * (grown.x + 1.0), was.long * longer * (grown.y + 1.0) / (grown.x + 1.0));
}
var<private> motionQ: vec4f; var<private> motionQOf: u32;
fn motionGives(b0: u32, P: vec3f, d: vec3f, far: f32, stood: f32) -> vec3f {
  let G = motionData[motionR + 5u]; let s2 = dot(motionS, motionS) / 3.0; let by = length(d); let n = d / max(by, 1.0e-9); let rope = far > 0.0; let last = select(1u, 6u, rope); let tail = G + motionData[motionR] * 8u;
  var m0 = vec3f(1.0, 0.0, 0.0); var m1 = vec3f(0.0, 1.0, 0.0); var m2 = vec3f(0.0, 0.0, 1.0); var e = vec3f(0.0); var L = e; var mu = e; var L1 = e; var mu1 = e; var M = 0.0; var p = P; var much = 1.0; var free = 1.0; var look = vec4f(0.0, by, 0.0, by);
  for (var turn = 0u; turn <= last; turn++) {
    var up = b0; p = P;
    for (var a = b0; a != 0xffffffffu; a = up) {
      up = motionData[motionR + 8u + a * 16u + 3u]; var gi = G + a * 8u; if (!rope) { if (a == 0u) { gi = tail - 4u; } else if (gi + 8u != tail) { gi += 7u; } } let g = motionF(gi); let B = motionBoneOf(a); let r = P - B.at; let k = 1.0 / max(g * s2, 1.0e-9); let rr = dot(r, r); let s = motionTurns(B.q, motionS * motionV3(G + a * 8u + 4u));
      if (turn == 0u) {
        if (rope) { let u = cross(r, n); let i = vec3f(0.0, s.z, -s.y); let j = vec3f(s.y, -s.x, 0.0); m0 += k * vec3f(dot(u, u), dot(i, u), dot(j, u)); e += k * vec3f(dot(i, i), dot(i, j), dot(j, j)); M = motionF(G + 7u); }
        else { m0 += k * (vec3f(rr, 0.0, 0.0) - r.x * r); m1 += k * (vec3f(0.0, rr, 0.0) - r.y * r); m2 += k * (vec3f(0.0, 0.0, rr) - r.z * r); }
        continue;
      }
      let x = k * (cross(r, L) + cross(s, mu));
      if (turn < last) { let t = length(x); if (t > 1.0e-9) { p = B.at + motionTurns(motionAbout(x / t, min(t, motionF(G + a * 8u + 1u))), p - B.at); } continue; }
      let bit = motionBit(a); let at = motionLays(a, bit, motionLaidOn(a, bit)) + 2u; free = 1.0 - select(0.0, skeletons[at + 4u].z, far < 0.0); skeletons[at] += vec4f(free * x, 0.0);
    }
    if (turn == 0u) {
      if (rope) {
        let A01 = m0.y + M * n.x; let A02 = m0.z + M * n.z; let A11 = e.x + M * M; let A12 = e.y; let A22 = e.z + M * M;
        let C0 = A11 * A22 - A12 * A12; let C1 = A02 * A12 - A01 * A22; let C2 = A01 * A12 - A02 * A11;
        mu1 = vec3f(C1, 0.0, C2) * (clamp(stood, 0.0, 1.0) * by / max(m0.x * C0 + A01 * C1 + A02 * C2, 1.0e-12)); L1 = n * ((by - A01 * mu1.x - A02 * mu1.z) / m0.x); L = L1; mu = mu1;
      }
      else { let c0 = cross(m1, m2); L = vec3f(dot(c0, d), dot(cross(m2, m0), d), dot(cross(m0, m1), d)) / dot(m0, c0); }
    } else if (turn < last) {
      let short = distance(P + n * far, p + L + M * mu) - (far - by); var next = look.z;
      if (abs(short) < abs(look.w)) { look.z = much; look.w = short; next = clamp(much - short * (much - look.x) / (short - look.y), 0.0, 2.0 * much); } else { next = 0.5 * (look.z + much); }
      if (turn + 1u == last) { next = look.z; }
      look.x = much; look.y = short; much = next; L = L1 * much; mu = mu1 * much;
    }
  }
  return free * (L + M * mu);
}
fn motionGiven(first: Thing, limbs: u32, limbsAt: u32, own: vec4u, lies: vec4u, R: u32, kept: u32, n: u32, spoke: u32) -> vec4f {
  var shift = vec3f(0.0); var gave = 0.0; var top = 0u; var sum = 0.0; var most = 0.0; var h = first; let pull = length(motionPulls()); var nj = 0u; var summed = false;
  var stood = 0.0; for (var j = 0u; j < limbs; j++) { let lo = limbsAt + j * 8u; if (motionData[lo + 3u] == 1u) { let mb = motionData[lo + 1u]; stood = max(stood, select(1.0, skeletons[kept + 8u + mb * 8u].x, motionLaidOn(mb, motionBit(mb)))); } }
  loop {
    let legs = nj >= limbs; let limbed = !legs || !has(h); if (limbed && legs && !(nj < 2u * limbs && dot(shift, shift) > 0.0)) { break; }
    var bone = 0u; var P = vec3f(0.0); var d = P; var along = 0.0; var lo = 0u; var reads = false; var asks = vec4f(0.0); var then = h;
    if (limbed) { if (legs || ((spoke >> min(nj, 31u)) & 1u) != 0u) {
      lo = limbsAt + (nj - select(0u, limbs, legs)) * 8u; let mb = motionData[lo + 1u]; let eb = ${END}; let mine = kept + 8u + mb * 8u; let se = kept + 1u + eb * 8u;
      if (legs) { asks.w = select(1.0, skeletons[mine].x, motionLaidOn(mb, motionBit(mb))); } else if (motionLaidOn(eb, motionBit(eb))) { asks = skeletons[se + 7u]; }
      reads = asks.w > 0.0; }
    } else {
      let g = h; then = motion_knock_next(g); bone = u32(motion_knock_bone(g)); let t = camera.time - motion_knock_since(g); let long = motionF(motionData[R + 5u] + bone * 8u + 2u) * motionS.y;
      reads = bone < n && t > 0.0 && long > 0.0 && pull > 0.0; if (reads) { d = motion_knock_v(h) * (t * exp(-motionDies(pull, long) * t)); }
    }
    var w0: MotionBone; var w1: vec3f; var w2: vec3f; var gives = reads && !limbed;
    if reads { for (var c = 0u; c < select(1u, 3u, limbed); c++) { let b = select(bone, motionData[lo + c], limbed); let was = motionBoneOf(b); if c == 0u { w0 = was; } else if c == 1u { w1 = was.at; } else { w2 = was.at; } } }
    if (gives) { P = w0.at + w0.size * motionTurns(w0.q, motionS * motion_knock_at(h)); }
    else if (reads) {
      let upper = distance(w1, w0.at); let lower = distance(w2, w1);
      if (legs) { let off = w0.at + shift - w2; let far = length(off); let reach = upper + lower; if (far > reach) { shift -= off * (asks.w * (far - reach) / far); } }
      else {
        let u = motionData[lo]; var came = vec4f(0.0); if ((u >= 128u) | any((motionHasWent & motionBit(u)) != vec4u(0u))) { came = skeletons[kept + 4u + u * 8u]; }
        P = select(w0.at, came.xyz, came.w != 0.0); let to = asks.xyz - P; let far = length(to); var short = far - upper - lower; let bit = motionBit(nj); let palm = motionPalm(R, lo, motionS, asks.w); skeletons[kept + 1u + ${END} * 8u].w = palm; let lain = any((lies & bit) != vec4u(0u)); short -= palm * (1.0 - select(0.0, min(skeletons[kept + 2u + ${END} * 8u].w / max(asks.w, 1.0e-6), 1.0), lain));
        if short > 0.0 && !any((own & bit) != vec4u(0u)) { let by = asks.w * short; sum += by; most = max(most, by); d = to * (by / far); along = select(-f32(motionData[lo + 3u] != 1u), far, lain); bone = motionData[R + 8u + u * 16u + 3u]; top = max(top, bone + 1u); gives = true; }
      }
    }
    if (limbed) { nj++; } else { h = then; }
    if (gives) { shift += motionGives(bone, P, d, along, stood); gave = 1.0; }
    if nj == limbs && !summed { summed = true; if sum > most { let part = most / sum; shift *= part; for (var b = 0u; b < top; b++) { let s = kept + 3u + b * 8u; skeletons[s] *= vec4f(vec3f(part), 1.0); } } }
  }
  if (gave != 0.0) { for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; let kind = motionData[lo + 3u]; if (kind > 1u) { continue; }
    let mb = motionData[lo + 1u]; let eb = ${END};
    var free = 1.0; if (((spoke >> min(j, 31u)) & 1u) != 0u && motionLaidOn(eb, motionBit(eb))) { free = 1.0 - skeletons[kept + 8u + eb * 8u].w; } if (kind == 1u) { free *= 1.0 - select(1.0, skeletons[kept + 8u + mb * 8u].x, motionLaidOn(mb, motionBit(mb))); }
    var back = vec3f(0.0); if (free > 0.0) { for (var a = motionData[R + 8u + motionData[lo] * 16u + 3u]; a != 0xffffffffu; a = motionData[R + 8u + a * 16u + 3u]) { if (motionLaidOn(a, motionBit(a))) { back += skeletons[kept + 3u + a * 8u].xyz; } } }
    if (dot(back, back) > 0.0) { let u = motionData[lo]; let bit = motionBit(u); let s = motionLays(u, bit, motionLaidOn(u, bit)) + 2u; skeletons[s] -= vec4f(free * back, 0.0); }
  } }
  return vec4f(shift, gave);
}
// WHAT A TRUNK GIVES, behind the walk. Runs lazy limb marking, dry turn for IK ancestors (skipped when no IK ancestor was laid), motionGiven (skipped when top == 0 && !has(knock)), and tipped-foot lift.
fn motionGiveStep(e: Thing, first: u32, kept: u32, R: u32, n: u32, limbs: u32, limbsAt: u32, floor: f32, spoke0: u32, tips: bool, fresh: bool, own: vec4u, lies: vec4u) -> vec4f {
  let knock = motion_said_knock(e);
  if (limbs == 0u && !has(knock)) { motionHasWent = vec4u(0u); return vec4f(0.0); }
  var spoke = spoke0; var top = 0u; var up = select(0.0, 1.0e9, tips); motionHasDone = vec4u(0xffffffffu);
  for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; let u = motionData[lo]; let mb = motionData[lo + 1u]; let eb = ${END}; let kind = motionData[lo + 3u];
    var mbOn = motionLaidOn(mb, motionBit(mb)); let ebOn = motionLaidOn(eb, motionBit(eb));
    if (mbOn || ebOn) { let ubit = motionBit(u); _ = motionLays(u, ubit, motionLaidOn(u, ubit)); }
    if (ebOn && kind == 0u && !mbOn) { let mbit = motionBit(mb); _ = motionLays(mb, mbit, false); mbOn = true; }
    let asksW = select(0.0, skeletons[kept + 8u + eb * 8u].w, ebOn);
    if (tips && (kind & 1u) != 0u) { up = min(up, select(0.0, skeletons[kept + 8u + mb * 8u].y, mbOn)); }
    if (kind == 1u) {
      let keepX = (1.0 - asksW) * (1.0 - select(0.0, skeletons[kept + 7u + eb * 8u].z, ebOn));
      if (mbOn || keepX != 1.0) { let mbit = motionBit(mb); _ = motionLays(mb, mbit, mbOn); skeletons[kept + 8u + mb * 8u].x = keepX; }
    } else if (!fresh && kind == 0u && (!mbOn || skeletons[kept + 7u + mb * 8u].z == 0.0)) {
      let lay = kept + 8u + mb * 8u; if (skeletons[lay].y > 0.0) { skeletons[lay] = vec4f(0.0); }
    }
    if (asksW > 0.0) { var a = motionData[lo]; top = max(top, a + 1u); for (; a != 0xffffffffu; a = motionData[R + 11u + a * 16u]) { motionHasDone &= ~motionBit(a); } }
  }
  let none = MotionBone(vec3f(0.0), vec4f(0.0, 0.0, 0.0, 1.0), 1.0, 1.0); var shift = vec3f(0.0); var gone = false; motionHasWent = vec4u(0u);
  if (top > 0u && (top > 128u || any((motionHasLaid & ~motionHasDone) != vec4u(0u)))) {
    motionAt = 0u; var dLast = n; var dL0 = none; var dL1 = none;
    for (var b = 0u; b < top; b++) {
      let done = motionWord(motionHasDone, b); if ((b < 128u) & ((done & 1u) != 0u)) { b += countTrailingZeros(~done) - 1u; continue; }
      let bit = motionBit(b); let on = motionLaidOn(b, bit); if (!on && !gone) { continue; }
      let o = R + 8u + b * 16u; let parent = motionData[o + 3u]; let s = kept + 1u + b * 8u; let row = ${BONES} + b * 2u;
      if (b >= 128u) { motionAt = b; skeletons[s] = skeletons[row]; skeletons[s + 1u] = skeletons[row + 1u]; }
      let bides = any((bit & motionApart) != vec4u(0u));
      let carried = !bides && parent != 0xffffffffu && select((motionWord(motionHasWent, parent) & 1u) != 0u, (parent < motionAt), parent >= 128u);
      if (!on && !carried) { continue; }
      var turned = vec4f(0.0); var moved = turned; var grown = turned;
      if (on) { grown = skeletons[s + 6u]; if (grown.w > 0.5) { turned = skeletons[s + 4u]; moved = skeletons[s + 5u]; } }
      if (!carried && grown.w <= 0.5) { continue; }
      let P = motionV3(o); let lay = motionBone(skeletons[row], skeletons[row + 1u], motionS * P);
      var c0 = none; var c1 = none;
      if (bides) { c0.q = motionEye; c1 = c0; } else if (parent == dLast) { c0 = dL0; c1 = dL1; } else { if (parent != 0xffffffffu) { let pr = ${BONES} + parent * 2u; c0 = motionLain(pr); c1 = c0; if (carried) { c1 = motionLain(kept + 1u + parent * 8u); } } }
      let B = motionUnder(b, lay, c0, c1, turned, moved, grown);
      motionHasWent |= bit; gone = true; motionPuts(s, B.at, B.q, B.size, B.long, motionS * P);
      skeletons[s + 3u] = vec4f(B.at, 1.0); dLast = b; dL0 = lay; dL1 = B;
    }
  }
  if (top > 0u || has(knock)) {
    let given = motionGiven(knock, limbs, limbsAt, own, lies, R, kept, n, spoke); shift = given.xyz;
  }
  if (tips) { let onAt = (motionData[R + 4u] & 0x40000u) != 0u; let foot = select(-0.5 * motionS.y, 0.0, onAt); shift.y += max(up - max(motionPut(skeletons[${BONES}], skeletons[${BONES} + 1u], motionS * motionV3(R + 8u)).y - floor - motionS.y * motionF(R + 9u) + foot, 0.0), 0.0); }
  return vec4f(shift, up);
}
// (a run of bones carried whole, two read before stored to avoid store-to-load stalls with minimal register pressure)
fn motionCarry(rows: u32, start: u32, count: u32, D: vec4f, T: vec3f) {
  for (var i = 0u; i < count; i += 2u) {
    let at = rows + (start + i) * 2u;
    let T0 = skeletons[at]; let A0 = skeletons[at + 1u];
    let has1 = i + 1u < count;
    var T1 = vec4f(0.0); var A1 = vec4f(0.0); if (has1) { T1 = skeletons[at + 2u]; A1 = skeletons[at + 3u]; }
    skeletons[at] = vec4f(T + motionTurns(D, T0.xyz), T0.w); skeletons[at + 1u] = motionMul(D, A0);
    if (has1) { skeletons[at + 2u] = vec4f(T + motionTurns(D, T1.xyz), T1.w); skeletons[at + 3u] = motionMul(D, A1); }
  }
}
fn motionFolds(hand: u32, R: u32, rows: u32, B: MotionBone, D: vec4f, S: vec3f, wr: vec3f, fold: u32) {
  let L3 = skeletons[fold + 3u];
  let at = hand + 8u + 2u * motionData[hand + 6u]; let count = motionData[at]; let thumb = motionData[hand + 1u]; let L0 = skeletons[fold]; let L1 = skeletons[fold + 1u]; let L2 = skeletons[fold + 2u];
  for (var f = 0u; f < count; f++) {
    let o = at + 1u + 3u * f; let j0 = motionData[o]; let j1 = motionData[o + 1u]; let j2 = motionData[o + 2u]; let two = j1 != 0xffffffffu; let three = j2 != 0xffffffffu; let is = j0 == thumb;
    var p0: vec3f; var p1: vec3f; var p2: vec3f; for (var c = 0u; c < 3u; c++) { let p = S * motionV3(R + 8u + select(select(j0, j1, two && c == 1u), j2, three && c == 2u) * 16u); if (c == 0u) { p0 = p; } else if (c == 1u) { p1 = p; } else { p2 = p; } }
    let a0 = skeletons[rows + j0 * 2u + 1u]; let a1 = skeletons[rows + select(j0, j1, two) * 2u + 1u]; let a2 = skeletons[rows + select(j0, j2, three) * 2u + 1u];
    let r = B.size * (p0 - wr); let line = select(L0.xyz, L1.xyz, is); let hinge = motionTurns(B.q, cross(line, L2.xyz)); let l0 = select(select(L0.w, B.size * distance(p1, p0), two), length(r), is); let l1 = select(l0, B.size * distance(p2, p1), three);
    var past = select(dot(r, L0.xyz) - L0.w - L1.w, dot(r, L1.xyz) - L2.w, is) + l0; var edge = clamp(past / l0, 0.0, 1.0); var under = 0.0;
    var q = B.q; var lay = B.at + motionTurns(q, r); var from = p0;
    for (var c = 0u; c < select(1u, select(2u, 3u, three), two); c++) {
      let p = select(select(p0, p1, c == 1u), p2, c == 2u); lay += B.size * motionTurns(q, p - from); from = p;
      if (c != 0u && !is) { past += l1; let was = edge; edge += (1.0 - edge) * clamp(past / l1, 0.0, 1.0); under += was * (1.0 - under) * clamp((past - L3.x) / l1, 0.0, 1.0); }
      q = motionFolded(D, select(select(a0, a1, c == 1u), a2, c == 2u), hinge, edge + under, B.q, L3.y); motionRowed(rows + select(select(j0, j1, c == 1u), j2, c == 2u) * 2u, lay, q, B.size, p);
    }
  }
}
fn motionFolded(D: vec4f, A: vec4f, hinge: vec3f, by: f32, hand: vec4f, held: f32) -> vec4f { let lay = motionMul(D, normalize(A)); return motionToward(lay, motionMul(motionAbout(hinge, 1.5707963 * by), hand), held); }
fn motionRowed(row: u32, at: vec3f, q: vec4f, size: f32, rest: vec3f) { skeletons[row] = vec4f(at - size * motionTurns(q, rest), size); skeletons[row + 1u] = q; }
// A BODY IS A GROUP: a group's threads run what any of them runs, and groups run side by side.
@compute @workgroup_size(1) fn motionWalk(@builtin(workgroup_id) w: vec3u, @builtin(num_workgroups) ws: vec3u) { motionWalkBody(w.x + w.y * ws.x); }
@compute @workgroup_size(1) fn motionSays(@builtin(workgroup_id) w: vec3u, @builtin(num_workgroups) ws: vec3u) { motionSaysBody(w.x + w.y * ws.x); }
${walkOver("motionWalkBody", false)}${walkOver("motionWalkTouchingBody", true)}${applyOver("motionSaysBody", false)}${applyOver("motionSaysTouchingBody", true)}`;

;$run.rule=2;$module("motion/overlay.js",$m,{});
