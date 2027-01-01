import{changedAt as $changedAt,havingAt as $havingAt,later as $later,module as $module,on,time}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./pass.js";$run.rule=3;const $s0=$site("avatar/pass.js",206,0),$s1=$site("avatar/pass.js",206,1),$s2=$site("avatar/pass.js",206,2);
import { counts, hanging } from "../motion/motion.js";
import * as motion from "../motion/motion.js";
import { bodies } from "../lib/bodies.mjs";
import { listed as soles } from "../motion/goes.js";
import { TALL, STD, LEVELS, HANDS, KNUCKLE, HAND } from "./person.js";
import { BACKS, CHAINS, RIGGED, RINGS, ROUND, SLEEVES, WIDES } from "./soft.js";
import { TOES, avatarBall } from "./toes.js";
import { shader as grips } from "./hand.js";
import { handElbow, handHang } from "../hands/arm.js";
import "../motion/palm.js";
import "../motion/words.js";
import "../motion/climb.js";
import "../motion/swim.js";
import "../motion/travel.js";
import { avatarDown, avatarEase, avatarEaseHand, avatarOut, avatarRests, avatarRound, avatarStands } from "./ease.js";
import { avatarFoot, avatarLists, avatarOwnHand } from "./leans.js";
import { avatarHerHeel, avatarHerWalk } from "./herleans.js";
import { CROSSES, HERO, HIS, OVER, PUTS, herstand } from "./stances.js";
import { BLADED } from "./bladed.js";
import { EACH, HUNG, fallen } from "./hung.js";
import { avatarLolls } from "./lolls.js";
import { avatarLifts } from "./lifts.js";
import { avatarLevel } from "./leveled.js";
import { AT, GIVES, LIVES, PASS, PERSON } from "./motion.js";
const SHOULDER = (LEVELS.shoulder / TALL).toFixed(4);   

const THICK = ((HAND.r.palm[0] + HAND.r.palm[1]) / 2 / Math.hypot(...KNUCKLE.Middle)).toFixed(4);

const GOES = `gHers = step(1.5, avatar_move(k, 0)); gWay = gHers + ${HIS} * step(1.5, -avatar_move(k, 0)); gHero = step(5.0, avatar_move(k, 0));`;

export const listed = ["motionLip", "motionWalled", "motionSkewed", "motionSteps"];



const POSE = "hips: vec3f, weight: f32, stretch: f32, lean: vec3f, chest: vec3f, head: vec3f, footL: vec3f, footR: vec3f, toes: vec2f, carried: vec2f, swung: vec4f, handL: vec3f, handR: vec3f, gripL: vec3f, gripR: vec3f, bends: vec4f, turns: vec4f";
const own = (words) => words.split(", ").map((word) => "var<private> " + word + ";").join(" "), side = (law, s) => law.replace(/[@~#?]|\{([^{}|]*)\|([^{}|]*)\}/g, (mark, ...or) => or[s] ?? "LRRLxy+-"["@~#?".indexOf(mark) * 2 + s]), sides = (law) => side(law, 0) + " " + side(law, 1), only = (law) => `if (e == 0u) { ${side(law, 0)} } else { ${side(law, 1)} }`, pair = (one) => "vec2f(" + side(one, 0) + ", " + side(one, 1) + ")", BOTH = "for (var e = 0u; e < 2u; e++)", its = (one) => "select(" + side(one, 1) + ", " + side(one, 0) + ", e == 0u)";
const row = (i, from) => "motionSaid[" + from + (i ? " + " + i + (i > 0 ? "u" : "") : "") + "]", keptAt = (i) => row(i, "kept"), hold = (i) => row(i, "kept + HOLD_AT"), body = (i) => row(i, "gBones + BODY_AT"), ASKED = row("ASKED_AT", "gBones"), PRESS = keptAt("CARRY_AT - 1u"), LASTS = row(`SOFT_AT + ${(AT.hung ?? 12) - 1}u`, "gBones"), lay = (rows, first = 0, from = "o") => rows.map((said, i) => row(first + i, from) + " = " + (said.includes(",") ? "vec4f(" + said + ")" : said) + ";").join(" "), got = (names, first = 0, from = "o") => names.split(" ").map((name, i) => "let " + name + " = " + row(first + i, from) + ";").join(" ");
const thrice = (law) => [["0", "p", "wt", "N"], ["1", "pl", "w1", "L"], ["2", "pe", "w2", "E"]].map((one) => law.replace(/[#%^@]/g, (mark) => one["#%^@".indexOf(mark)])).join(" "), asked3 = (to, by) => "for (var j = 0u; j < 3u; j++) { let h = select(select(hgN, hgL, j == 1u), hgE, j == 2u); let to = mix(h, " + to + ", " + by + "); if (j == 0u) { hgN = to; } else if (j == 1u) { hgL = to; } else { hgE = to; } }";
const f32s = (names) => names.replace(/\w+/g, "$&: f32"), each = (words, law) => words.split(" ").map((word) => law.replace(/%/g, word)).join(" "), fill = (speed) => "for (var r = 0u; r < 8u; r++) { motionSaid[ring + r] = vec4f(" + speed + "); }", hot = (k) => "vec4u(0u, 1u, 2u, 3u) == vec4u(" + k + ")", stir = (n) => "if (i >= " + (n ? n + " * " : "") + "motionStirs_count()) { return; }\n  let s = motionStirs_k(i" + (n ? " / " + n : "") + ");", OURS = " if (u32(motion_stirs_live(s)) != avatarPass) { return; }\n  let k = motion_stirs_body(s);", BODY = "if (!has(k)) { return; }\n  let first = u32(motion_body_first(k)); let said = u32(motion_body_said(k)); let R = motionRig(k); if (first == 0u || said == 0u || R == 0u) { return; }", NEAR = "gNear = select(0u, u32(motion_stirs_near(s)), !has(at_parent(k)));";
const TURN = " -> mat3x3f { let c = cos(a); let s = sin(a); return mat3x3f(", TRUNK = "R1 * (J2 - J1) + R2 * (J3 - J2) + R3 * (J4 - J3) + R4 * (J5 - J4)", EASED = "let t = saturate((x - a) / (b - a)); return t * t * t * (t * (6.0 * t - 15.0) + 10.0)", LATE = "let x = clamp(n, 0.0, 2.0); return a + (b - a) * x + (a - 2.0 * b + c) * (0.5 * x * (x - 1.0))";
const [BX, BY, BZ] = ["1.0, 0.0, 0.0", "0.0, 1.0, 0.0", "0.0, 0.0, 1.0"].map((way) => "rotate(vec3f(" + way + "), k)"), LAID = "let ly9 = avatar_move(k, 63u); let hi9 = floor(ly9 / 256.0);", THUMB = Math.hypot(...KNUCKLE.Thumb).toFixed(5);
const LAYS = ["p.hips, p.weight", "p.lean, p.stretch", "p.chest, p.toes.x", "p.head, p.toes.y", "p.footL, p.carried.x", "p.footR, p.carried.y", "p.swung", "p.handL, p.bends.x", "p.handR, p.bends.y", "p.gripL, p.bends.z", "p.gripR, p.bends.w", "p.turns"], KEPT = "let kept = said + SAID_AT;", RIG = "gBones = kept + OWN_ROWS; gRig = R; gTall = S;", AHEAD = "WALK_LANDS * WALK_STANDS", HIP = "hipsP + " + its("hip@"), STILL = "push = 0.0; pushed = 0.0; turn = 0.0;", LIMBS = "if (laid || said0 == seat) { for (var r = 0u; r < 4u; r++) { motionSaid[said + LIMB_AT + r] = select(vec4f(0.0), " + keptAt("16u + r") + ", valid); motionSaid[said + LIMB_AT + 4u + r] = vec4f(0.0); } }", THIGH = "l.hip.y + r9, l.knee.y + gThigh.y", ROOT = got("came off", 64, "gBones") + " motionRootQ = came; motionRootAt = off.xyz; let rise = off.w;";
const borne = (to, arms, all, then = " ", by = "") => `let held = vec2f(1.0) - step(vec2f(1.0), ${pair("gCarry@.w")}) * 0.6; ${sides("let h{l|r} = mix(p.hand@, " + to + ".hand@, " + arms + " * held.#);")}${then}${by}{ p = blend(p, ${to}, ${all}); } p.handL = hl; p.handR = hr;`;
const STOOD = `let keep = B; let w = p; var before: Pose;
  for (var j = select(1u, 0u, starts); j < select(2u, 1u, goes); j++) {
    let was = j == 0u; B.rest = select(keep.rest, stoodFor(), was); B.gone = select(keep.gone, 0.0, was); B.t = select(keep.t, keep.t - keep.gone * keep.beat, was);
    var s0 = gStand; p = idle(s0); B.t = keep.t;
    if (B.rest < 1.5) { p = halt(p); }
    if (was) { before = p; }
  }
  B.rest = keep.rest; B.gone = keep.gone;
  if (gBorne.y != 0.0) { var h = p; if (gAloft * gBorne.y > 0.0) { h = hover(p); } lays(n, h); }`, OFF = `
  // The arms swing from the shoulder. The elbow opens as the hand passes the hip.
  // From a run: its knee driven and the other leg long behind; the leg behind drawn up under them; the legs opened into the stride that lands; the arm across from the leg that leads up ahead, the other back, and they change as the legs do. Legs and trunk come and go by gAloft, arms by gArms.
  if (gAloft + gArms > 0.0) {
    var a = gStand; let up = smoothstep(0.0, 1.5, gLeap.x); let top = (1.0 - up - smoothstep(0.0, 1.5, -gLeap.x)) * smoothstep(0.02, 0.2, gLeap.y); let down = 1.0 - up - top; let runs = smoothstep(0.25, 1.0, legPace());
    let own = B.dice * 2.0 - 1.0; let left = gLead;
    // Drive the opposite knee on a running leap. A hop or lateral bound
    // carries both arms out for balance and lands with both shins under it.
    let drive = runs * max(gTo.y, 0.0); let across9 = runs * abs(gTo.x);
    // (a fall longer than a leap: limbs beat)
    let beats = 0.1 * down * smoothstep(0.7, 1.3, gLeap.z) * ${pair("{sin|cos}(9.0 * gLeap.z / B.beat)")};
    let swing9 = smoothstep(-1.5, 1.5, gLeap.x) * smoothstep(0.0, 0.22, gLeap.z);
    let drive9 = mix(vec2f(0.74) + vec2f(-0.14, 0.14) * own, vec2f(1.0 - left, left), drive);
    let along9 = mix(vec2f(-0.37 - 0.55 * swing9), vec2f(-0.18 + 0.87 * swing9), drive9);
    let bend9 = mix(vec2f(0.88), vec2f(1.1 + 0.38 * swing9), drive9);
    let upper9 = boneLong(6u) / B.arm;
    let high9 = -mix(cos(along9 + bend9), cos(along9), upper9);
    let fore9 = mix(sin(along9 + bend9), sin(along9), upper9);
    let wide9 = max(B.hang, 0.16) + 0.08 * (1.0 - swing9) + 0.21 * across9;

    ${sides("a.hand@ = vec3f(wide9 ? 0.025 * own, high9.# + beats.#, fore9.#);")}
    if (gAloft > 0.0) {
    // Drive the thigh and fold the shin in the pelvis frame. Rotating
    // an ankle offset by the travel direction crossed the legs on a
    // sideways leap. Neither foot has a plant to turn against in flight.
    let heading = hipsTo(B.way) * drive;
    a.hips = vec3f(0.0); a.bends = p.bends * (1.0 - gAloft);
    a.turns = vec4f(vec2f(heading), p.turns.zw); a.lean.y = heading;
    a.chest.y = p.chest.y; a.head.y = p.head.y; a.carried = vec2f(1.0);
    // Angles from vertical in radians, first the lift, then the tuck,
    // then the reach for the ground. The trailing heel follows the knee.
    let front = mix(vec2f(0.42, -0.35), vec2f(1.02, -0.38), drive) * up + mix(vec2f(0.68, -0.58), vec2f(1.24, -0.60), drive) * top + mix(vec2f(0.32, -0.21), vec2f(0.58, -0.18), drive) * down;
    let back = mix(vec2f(0.19, -0.46), vec2f(-0.12, -1.04), drive) * up + mix(vec2f(0.44, -0.68), vec2f(0.65, -1.03), drive) * top + mix(vec2f(0.18, -0.32), vec2f(0.42, -1.02), drive) * down;
    ${BOTH} {
      let s = sideOf(e); let leading = select(left, 1.0 - left, e == 1u);
      let angles = mix(back, front, leading) + s * beats.x;
      let ul = 12u + 3u * e; let lengths = vec2f(boneLong(ul), boneLong(ul + 1u));
      let hip = joint(ul); let foot = joint(ul + 2u);
      let toe = -angles.y + 0.1 * B.she - 0.06 * B.he;
      let tip = tipped(toe, B.leg); let high = hip.y - foot.y - dot(lengths, cos(angles)) - tip.x;
      let line = swungBy(vec2f(hip.x + s * B.leg * (0.04 + 0.015 * B.he - 0.01 * B.she), hip.z + dot(lengths, sin(angles)) - tip.y), heading) - foot.xz;
      let ankle = vec3f(s * line.x, high, line.y);
      ${only("a.foot@ = ankle; a.toes.# = toe;")}
    }
    a.lean.x += -0.07 * up + (0.07 + 0.17 * drive) * top + 0.1 * down; a.chest.x += -0.12 * up + 0.14 * top + 0.05 * down; a.head.x += -0.06 * up - 0.12 * top + 0.12 * down; a.stretch += 0.05 * up - 0.02 * top;
    // Keep the fingers loose in a standing jump. Carry the running curl through takeoff.
    a.gripL = mix(vec3f(${HUNG}), runGrip(), drive); a.gripR = a.gripL;
    }
    // one borne, or carried, hangs
    if (gBorne.y != 0.0) { a = blend(a, laid(n), gBorne.y); }
    let reach9 = vec2f(length(p.handL), length(p.handR));
    ${borne("a", "gArms", "gAloft", "\n    ", "if (gAloft > 0.0) ")}
    // (an arm swings about its shoulder: as it comes to the air's its hand keeps its reach and goes round ahead of them, not through the chest)
    ${sides("p.hand@ *= mix(reach9.#, length(a.hand@), gArms * held.#) / max(length(p.hand@), 1.0e-3);")}
    // (toes leave the ground last: on the spot they go down as it goes up, as far as they reach what it left)
    { let th = up * (1.0 - runs) * min(gLeap.y / 0.129, 1.0) * step(1.0e-5, gLeap.z); p.toes = max(p.toes, vec2f(th)); let lo = tipped(th, 0.0).x * (1.0 - gAloft); ${sides("p.foot@.y -= lo;")} }
    // Absorb the rise already travelled during takeoff. A fixed crouch
    // depth in the first few frames snaps the shoulders and wrists back.
    // (how far over where it left the ground it is says so only while it is off it: one who came down on higher ground and went on up sank by all of that)
    let load9 = smoothstep(0.2, 0.7, gLeap.x) * (1.0 - gBorne.y) * step(1.0e-5, gLeap.z);
    let bend8 = hill(0.0, 0.075, 0.20, gLeap.z) * load9 * (1.0 - 0.75 * runs);
    let low8 = B.leg * (0.12 * bend8 + max(0.0, gLeap.y) * (1.0 - smoothstep(0.0, 0.20, gLeap.z)) * load9 * (1.0 - runs));
    p.hips.y -= low8; p.hips.z -= 0.16 * low8;
    let keeps = min(max(0.0, gLeap.y) * B.leg, low8) * (1.0 - runs);
    p.footL.y -= keeps; p.footR.y -= keeps;
    p.lean.x += 0.34 * bend8; p.chest.x += 0.16 * bend8; p.head.x -= 0.36 * bend8;
  }
  // IT COMES DOWN ON ONE FOOT AND THEN THE OTHER: the leg that hung takes the ground, toes first, and the raised one comes down wide and ahead of it 0.06 s behind, and bears the more; knees and hips give (gives). The feet stay where they came down till the body is up, and step home in turn, the first that landed first
  if (gLands > 0.0) {
    let t9 = gSince / B.beat; let left = gLead; let is9 = 1.0 - smoothstep(0.15, 0.6, t9); let to9 = 1.0 - smoothstep(vec2f(0.34, 0.54), vec2f(0.56, 0.78), vec2f(t9)); let arcs9 = 0.06 * sin(PI * to9);
    var r = p; let trail = vec3f(0.04, 0.0, -0.07) * B.leg; let lead = vec3f(0.14, 0.2 * (1.0 - smoothstep(-0.03, 0.06, t9)), 0.13) * B.leg; let t2 = mix(to9, to9.yx, left); let arc2 = mix(arcs9, arcs9.yx, left) * B.leg;
    r.footL = mix(p.footL, mix(trail, lead, left), t2.x) + vec3f(0.0, arc2.x, 0.0); r.footR = mix(p.footR, mix(lead, trail, left), t2.y) + vec3f(0.0, arc2.y, 0.0);
    r.toes = mix(p.toes, vec2f(0.4 * step(1.0e-5, gLeap.z)), is9); r.lean.x += 0.1 * is9; r.hips.y -= 0.045 * B.leg * is9; let low9 = vec3f(max(B.hang, 0.2), -0.67, 0.38); r.handL = mix(p.handL, low9, is9); r.handR = mix(p.handR, low9, is9);
    ${borne("r", "gLands", "gLands")}
  }`;
const GAITS = "go > 0.0 && gBorne.x < 1.0", PACE = row("PACE_AT + n", "gBones"), WHO = (pick, pace) => `${pick} ${NTH ? "let k = Thing(u32(" + NTH + "a].w)); if (!has(k)) { return; }" : "let s = motionStirs_k(a);" + OURS} let said = askedOf(k); let asked = ${ASKED}; if (said == 0u || f32(n) >= asked.y) { return; }
  ${KEPT} kept_(); ${GOES} let own2 = 2.0 * avatar_move(k, 2); gOwn = fract(own2); gStands = avatarHerStood(abs(avatar_move(k, 0)), gOwn); gSeen = ${keptAt(31)}.w; let body = B; let flown = ${keptAt(15)}; let k5 = ${keptAt(5)}; let k30 = ${keptAt(30)}; gLags = ${keptAt(31)}.xy; let as2 = ${keptAt(14)};
  gSpot = ${keptAt(4)}; gTo = k5.xy; gBack = k30.y; gFeet = k30.zw; gAs = as2.xy; let k1 = ${keptAt(1)}; gStood = k1.x; let k7 = ${keptAt(28)}; let free = legFree(); let borne = max(as2.w, smoothstep(0.3, 0.7, flown.w) * (1.0 - smoothstep(0.2, 1.2, -k7.w / free))); gBorne = vec2f(select(0.0, borne, flown.y > 0.999), borne);
  let ago = 0.075 * body.beat * f32(n); let ab = ago / body.beat;
  B.t = body.t - ago; B.ago = ago; B.step = body.step - ago * body.speed / body.stride; B.rest = max(body.rest - ab, 0.0); B.gone = max(body.gone - ab, 0.0);
  // (before it came to rest it went; before it set off it stood)
  if (body.rest > 0.0 && ab > body.rest) { B.gone = 999.0; } if (body.gone > 0.0 && ab > body.gone) { B.rest = max(gStood / body.beat - (ab - body.gone), 1e-4); }
  // (coming to rest, its going leaves it in 0.2 s: the foot in the air comes down there. Past HALTS no pace is read)
  ${pace} let go = pace.x * select(1.0, 1.0 - smoothstep(0.0, 0.25, B.rest), B.rest > 0.0 || briefly());
  gFast = pace.y; gIdle = 1.0 - go;`;
const ASKS = (pick, pace) => `${WHO(pick, pace)}
  gSet = k1.y; gLead = ${keptAt("RIDE_AT")}.w; gAloft = flown.y; gArms = k7.z; let fall = ${keptAt(26)};
  let sat = ${keptAt("SIT_AT")}; gLands = sat.w; gLeap = vec3f(k7.w / free, ${keptAt(24)}.z / body.leg, flown.x);
  let k6 = ${keptAt(27)}; gSwims = k6.x; gClimbs = k6.y; gRise = k6.z; gAside = gTo.x * body.speed; gSits = smoothstep(0.0, 1.0, sat.x); gSeat = sat.yz; gSat = sat.x; if (gSat > 0.0) { gLegs = avatar_legs(k); gAft = max(avatar_aft(k), 0.0) - gLegs.y; gStride = max(-avatar_aft(k), 0.0); gDown = step(0.5, avatar_sit(k).x); } let S = size_y(k);
  let land = 1.0 - max(max(gSwims, gClimbs), gSits); gAloft *= land; gArms *= land;
  gSide = select(-1.0, 1.0, own2 < 1.0); { let s5 = ${hold(5)}.zw; gHops = min(abs(s5.y - s5.x), 1.0); }
  // (a person's own number of it, and nought where a game's older person.js says none: a grown one's arms hang so as before)
  gEase = max(step(0.5, avatar_move(k, 1)), avatar_move(k, 3)); gCarryL = heldIn(k, 8u); gCarryR = heldIn(k, 12u);
  // (how far a motion that turns their spine and says nothing of their hips is laid over them: by the clock, lib/motion's overlay.js)
  { let over = skeletons[u32(motion_body_first(k)) + 6u].z - camera.time; gStraight = select(0.0, saturate(over), over <= 1.0); }`;
const SAYS = (n) => (n ? `let a = i / ${n + 1}u; if (a >= motionStirs_count()) { return; } let e9 = i - ${n + 1}u * a; let s = motionStirs_k(a);` : "let e9 = 0u; if (i >= motionStirs_count()) { return; } let s = motionStirs_k(i);") + OURS + ` let said = askedOf(k); let asked = ${ASKED}; if (said == 0u || asked.z != asked.w) { return; } let lies = motion_stirs_lies(s);`, SAID = `let S = gTall; ${KEPT}
  let more = kept_(); let fine = more.x; let seen = more.y; let bears = more.z; let legT = B.leg; let ground = ${keptAt(20)};
  let LAG = 0.075 * B.beat; gStood = ${keptAt(1)}.x;
  let wet6 = ${keptAt(27)}; let solid = solidOf(k);
  let size = S / ${TALL};
  let soft0 = ${LASTS};
  ${got("hungL_ hungR_ lapL lapR", 8, "gBones + BODY_AT")} let sits = smoothstep(0.0, 1.0, ${keptAt("SIT_AT")}.x);
  let p = laid(0u); var pl = p; var pe = p; if (fine > 0.0) { pl = laid(1u); pe = laid(2u); }

  // WEIGHT: the hips go over the foot that bears; a body whose hips stand far apart, and a heavy one, rocks its trunk over it.
  let wt = clamp(p.weight, -1.0, 1.0); let wad = wads();
  let runs9 = ahead2(B.way); var over = max(wt, 0.0) * vec2f(jointX(14u) + p.footL.x, p.footL.z) + max(-wt, 0.0) * vec2f(jointX(17u) - p.footR.x, p.footR.z); over -= runs9 * dot(over, runs9);
  let tips = tipping();
  // THE CHAIN: a body is a chain of masses from the ground up. A motion says what leads; each link after comes late by its mass,
  // left behind as a move begins, past as it ends. A loose body is late and goes far, a tight one hardly.
  let lz = fine * mix(0.3, 1.25, B.loose); // A hand driving a jump keeps the forearm and wrist in the same swing.
  let loose9 = 1.0 - ${keptAt(28)}.z * (1.0 - max(sits, max(wet6.x, wet6.y)));
  gLoose = lz * loose9 * (1.0 + 0.5 * B.thin); gLimber = smoothstep(0.0, 0.5, B.loose);
  let thrust = clamp(B.push, -12.0, 12.0) * gTo;
  let acc = ((p.hips - 2.0 * pl.hips + pe.hips) / (LAG * LAG) + vec3f(B.turn * B.speed + thrust.x, 0.0, thrust.y)) * fine;
  let gs = clamp(acc / 9.8, vec3f(-1.0), vec3f(1.6));
  let w1 = clamp(pl.weight, -1.0, 1.0); let w2 = clamp(pe.weight, -1.0, 1.0);
  ~${thrice("let C# = %.lean + %.chest + vec3f(0.0, 0.0, ^ * tips.y);")}
  let hk = tips.y * mix(0.9, 0.5, wad);
  ${thrice("let D# = C# + %.head - vec3f(0.0, 0.0, ^ * hk);")}
  let nC = 0.5 * lz; let nD = min(0.95 * lz * clamp(B.top, 0.8, 1.5), 2.0);
  ~let life = lives();
  let gp2 = clamp((p.hips - 2.0 * pl.hips + pe.hips) / (LAG * LAG * 9.8), vec3f(-1.0), vec3f(1.0)) * fine;
  let curl = vec3f(0.045 * tanh(0.3 * lz * gs.y) - 0.05 * lz * gp2.z, 0.0, 0.035 * lz * gp2.x);
  // The pitch of a swimmer carries the entire body, including a rigid trunk.
  let H0 = (p.lean + vec3f(-0.35 * curl.x, 0.0, wt * tips.x - 0.35 * curl.z)) * (1.0 - 0.4 * solid * (1.0 - wet6.x));
  ~let chestW = late(C0, C1, C2, nC, 0.15 * lz) + curl; let spineG = (late(C0, C1, C2, 0.5 * nC, 0.08 * lz) + 0.5 * curl - H0) * 0.45; let chestG = chestW - H0;
  let headG = late(D0, D1, D2, nD, 0.2 * lz) + lz * clamp(B.top, 0.7, 1.6) * vec3f(0.002 * gs.y - 0.018 * gs.z, 0.0, 0.025 * gs.x); let hd = headG - chestW;~
  // SQUASH AND STRETCH: the trunk and head grow longer and thinner, or shorter and wider, as the pose says and a soft body gives
  let own = -0.012 * B.soft * B.soft * B.soft * gs.y;
  let sq = 1.0 + clamp(p.stretch + own, -0.4, 0.5);
  ~let sqc = 1.0 + clamp(late1(p.stretch, pl.stretch, pe.stretch, nC, 0.3 * lz) + own, -0.4, 0.5);
  let sqh = 1.0 + 0.6 * clamp(late1(p.stretch, pl.stretch, pe.stretch, nD, 0.5 * lz) + own, -0.4, 0.5);
  ~let J1 = joint(1u); ~let J2 = joint(2u); let J3 = joint(3u); let J4 = joint(4u); let J5 = joint(5u); ~var hipsP = J1 + vec3f(p.hips.x + over.x * (1.0 - 0.4 * wad), p.hips.y - legT * 0.004, p.hips.z + over.y * (1.0 - 0.4 * wad));
  let Rh = ryzx(H0);
  // (the trunk up to the head, which hangs on the hips where they are)
  ~let bends = 1.0 - solid; ~let R1 = longer(Rh, sq); ~var R2 = longer(Rh * twisted(spineG * bends), sq); var Rc = Rh * twisted(chestG * bends); gRc = Rc; if (solid > 0.0) { gRc = Rh * twisted(chestG); } var R3 = longer(Rc, sqc); var R4 = longer(Rc * ryzx(hd * 0.4), sqh);~
  // HOW ONE STANDS AT REST: on the ground, still. (the laws under this are held by it: a step, a jump and a swim keep their own. One come to rest and not posed again is no other: lies)
  let still = (1.0 - smoothstep(0.02, 0.15, legPace())) * bears;
  // THE SHOULDERS STAND BACK OVER THE HIPS: the trunk leans aside by eight degrees at most, so a pelvis over a foot carries it upright; what is past comes off at the spine's foot, the
  // shoulders' line with it, softly over its last (as the two laws under it)
  ~if (still > 0.0) { let trunk = ${TRUNK}; let rolls = atan2(trunk.x, trunk.y);
    let Rb = rz(beyond(rolls, 0.14, 0.05) * still); ${each("R2 Rc gRc R3 R4", "% = Rb * %;")} }~
  ${sides("var feet@: vec3f; let hip@ = R1 * (joint({12|15}u) - J1);")}`.split("~"), [LOW, UP] = [0, 1].map((n) => SAID.filter((_, i) => i % 2 == n).join(""));
const HALTS = 3, SEEN_IN = motion.listed.includes("motionSeenIn"),  SIDES = AT.laid ? 1 : 0,  TAKES = 0.4, FOLLOWED = motion.listed.includes("motionFollowed"),  WAIST = 1, WAISTED = motion.listed.includes("motionWaist") ? `motionWaist = ${WAIST}.0;` : "", NTH = motion.listed.includes("motionCameBy") && "motionSaid[arrayLength(&motionSaid) - 1u - ", CAME = NTH ? "motionCameBy(k, R, " : "motionCame(k, "; let went = Infinity, trod = Infinity, eyed = 0, ran9 = false;
let posed = counts.posed; if (!posed) $later("motion/going.js", () => import("../motion/going.js")).then((m) => { posed = m.posed; });
motion.owns?.(PASS);
const stands = (eye = 0, by = counts.moved ?? counts.stirred) => time.now - Math.max(went, eye, by?.[PASS] ?? Infinity) > HALTS;

export const passes = [["people walls", "avatarWalls", 1], ["people footing", "avatarGround", 1], ["people going", "avatarGoes", 0], ["people moves", "avatarMovesBy", 4, 0], ["people hands", "avatarHands", 3], ["people feet", "avatarMovesBy", 1, 1], ["people poses", "avatarPose", SIDES + 1], ["people bones", "avatarBones", 64]].map(([label, shader, n, turn], k) => ({ label, shader, ...(turn === undefined ? null : { turn }), count: k > 3 ? () => (posed?.[PASS] > 0 ? n * counts.stirs : 0) : () => ((!(posed?.[PASS] > 0) && (k !== 2 || hanging.size === 0)) || (k < 2 && stands(eyed, counts.stirred)) || (k === 3 && time.now - trod > 2) ? 0 : n ? n * counts.stirs : (counts.stirs + 31 >> 5) * 64), awake: "motionAwake", ahead: true }));
const avatarCalm = new Float32Array([1e9, 1, 1e9, 0]); export const buffers = { avatarCalm };

const replays = { takes() { avatarCalm[3] = 1; gpu.writeBuffer(avatarCalm); } }; export { replays as kept };
on("tick", () => {const $r=$run.rule,$t=$run.thing;try{ const ran = !!(passes[1].ran && passes[6].ran && passes[7].ran); if (!ran) went = trod = time.now; else if (!ran9) bodies.footed?.(PASS); ran9 = ran; for (const t of $changedAt($s0, 0, "at", "avatar.wet")) {let $g0=$run.rule=$runs($run.thing=t);if (trod !== time.now && (bodies.rig?.(t) ?? PERSON.id) === PERSON.id) { const far = bodies.far?.(t) ?? 3; if (far & 3 || t.at.parent != null) { went = time.now; if (far & 1 || t.avatar.led) trod = time.now; } };};$run.rule=$r;$run.thing=$t; for (const t of $changedAt($s1, 0, "at", "rotation", "camera")) eyed = time.now; if (eyed === time.now) {for (const t of $havingAt($s2, "camera/inside", "avatar")) {let $g1=$run.rule=$runs($run.thing=t);if (t["camera/inside"] === true && t.motion?.body !== undefined && (t.avatar.move[11] >= 1 || t.avatar.move[15] >= 1)) motion.stirs?.(t);;};$run.rule=$r;$run.thing=$t;} const no = stands() ? 0 : 1e9, y = no || +!stands(0, counts.stirred), z = eyed === time.now || gpu.cameras?.length ? no : 0; if (avatarCalm[1] !== y || avatarCalm[2] !== z) { avatarCalm.set([no, y, z]); gpu.writeBuffer(avatarCalm); } }finally{$run.rule=$r;$run.thing=$t}});


const grounds = (gone) => `  ${stir()} if (motion_stirs_live(s) != f32(avatarPass) || motion_stirs_lies(s) != 0.0) { return; }
  let k = motion_stirs_body(s); let said = u32(motion_body_said(k)); if (!has(k) || said == 0u) { return; }
  // (ONE TEST, the going's clock: one in view pays no read. One in another space than the camera's has no shape to ask: the shape here is the camera's)
  ${KEPT} let dt = camera.dt; let was = ${keptAt(0)}; let k20 = ${keptAt(20)}; if ((motionSince(was.w) > 1.25 * motionEvery(0u, 0.0) + dt) | motionElsewhere(at_space(k))) { ${gone} }
  // (ROWS ASKED IN A RUN WAIT ONCE, unworked between. handed it faces as its thing: lag and rig are the shape's or a climb's)
  let k15 = ${keptAt(15)}; let k6 = ${keptAt(27)}; let S = size_y(k); let hand = ${motion.cameLag ? "motion_stirs_hand(s) > 0.5" : "false"}; var W = motionSpot(vec3f(0.0), k); var bx = ${BX}; var bz = ${BZ}; let legT = k15.z; let climbs = k6.y > 0.01;
  // (leans: its thing's own up is not the world's: what is under its feet is not straight down)
  let by = ${BY}; let leans = !climbs & (by.y < 0.9);
  // (people under 0.07 of the viewport height — the same threshold pass.js uses for foot slope — or behind the eye skip wall/ground SDF queries and stand on their mover's floor; near people, climbers, swimmers and leaners stay full)
  if (mainCamera.fov > 0.0 && motion_stirs_near(s) < 0.5 && !climbs && !leans && k6.x < 0.01 && motionSaid[kept + OWN_ROWS + BODY_AT + 7u].y < 0.07) { ${gone} }
  // (BY THE EYE ALONE, avatarCalm.y 0: for no ground known, or a tread asked within HALTS)
  if (k20.z > avatarCalm.y) { let r = u32(motion_stirs_near(s)); let a = motionAsks[r].w; if (r == 0u || (a > 0.0 && motionSince(a) > HALTS)) { return; } }
  var R = 0u; if (!hand || climbs) { R = motionRig(k); if (R == 0u) { return; } }
  if (!hand) { let came = ${CAME}W, bx, bz); W = came.O; bx = came.bx; bz = came.bz; } let floorY = W.y - 0.5 * S;
`;
export const shader = `${handHang.wgsl}
${fallen.wgsl}
${avatarLolls.wgsl}
${avatarLifts.wgsl}
${avatarLevel.wgsl}
${handElbow.wgsl}
${avatarEase.wgsl}
${avatarFoot.wgsl}
${avatarBall.wgsl}
${avatarLists.wgsl}
${avatarHerHeel.wgsl}
${avatarHerWalk.wgsl}
${avatarEaseHand.wgsl}
${avatarOwnHand.wgsl}
${avatarStands.wgsl}
${herstand}
${avatarOut.wgsl}
${avatarDown.wgsl}
${avatarRound.wgsl}
${avatarRests.wgsl}
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> motionAsks: array<vec4f>;
var<uniform> avatarCalm: vec4f;
const avatarPass = ${PASS}u; const LIVES = ${LIVES}.0;
const PI = 3.14159265; const TAU = 6.2831853; const A45 = 0.70710678;
// WAKE_S: seconds between the moments a body's past speed is read at. STAND_AT: the place in a stride where a body stands, one foot
// under its hip. FOOT_GIVES: how far a foot gives under the body, as a share of the leg (motion.js).
const WAKE_S = 0.08; const STAND_AT = 0.273; const FOOT_GIVES = ${GIVES};
// A BODY, as a motion reads it. Meters, seconds, radians; x is to the body's left, y up, z ahead.
//   t the clock; ago: seconds before now this asking is of; dice: 0..1, the body's own; speed along its way; turn: radians a second
//   its way bends; push: m/s2 it speeds up by; step: strides gone (0 as the left foot lands, 0.5 the right);
//   stride: meters; way: the way their legs run, radians to the left of the way they look (gTo); beat: seconds a second of its motion takes (a child 0.8, a
//   giant 1.5): rest and gone, the seconds since it came to rest and since it set off, count in it.
//   leg: hip to ankle; ankle: its height in legs; arm: shoulder to wrist; heft 0 light..1 heavy; wide: the hips apart, in legs;
//   hang: how far out a hand clears its side, in arms; soft, loose: what it is made of; top: the head for the trunk; thin: its limbs; machine: 1 where its text says so;
//   she, he: how much it goes as the feminine set has it, or the masculine: 0 and 0 is the neutral, and all a child, or one who may be one, ever has (person.js styleOf); grown: 1 of one who is plainly grown, nought of every other.
struct Body { ${f32s("t, ago, dice, speed, turn, push, step, stride, way, beat, rest, gone,\n  leg, ankle, arm, heft, wide, hang, soft, top, thin, loose, machine, she, he, grown")} }
// A POSE: where a body's parts go, from where they stand. hips (left, up, ahead); weight: 1 the left foot bears, -1 the right;
// stretch: how much longer the trunk is; lean, chest, head: turns (bow ahead, turn left, tip right), the chest's on the hips and
// the head's on the chest; a foot: its ankle (outward, up, ahead); toes: how far down; carried: 1 a foot its gait swings; a hand:
// from its shoulder in the chest's frame (outward, up, ahead), in arms; a grip: (thumb, first finger, the rest), 0 flat..1 a fist;
// swung: of the left foot (xy) and the right (zw), meters ahead of it that it will land and its share of its swing gone; bends: how each
// elbow is swung about its arm's line from how an arm falls, and each wrist bent in; turns: each foot turned (left over nought), each palm down.
struct Pose { ${POSE} }
// (the body being posed; and of how it went: where each foot's spot of the ground is, left and ahead of its middle (the left's, the right's), and which way each points; the run in each landing; the stride the last was laid for; how long it had stood)
${own("B: Body, gStand: Pose, gIdle: f32")}
${own("gSpot: vec4f, gFeet: vec2f, gAs: vec2f, gStood: f32")}
// THE WAY THEY GO IS NOT THE WAY THEY LOOK. gTo: where they go, left and ahead of themselves, 1 long (shorter while it turns about). Their legs run that way, B.way to the left of their look, or, where they go back (gBack: how much), the other way about and backward:
// legs that go back do what they do ahead, last to first. The hips come round to their legs' way as far as a trunk twists under a chest that keeps to the look, the feet half of what is left.
${own("gTo: vec2f, gBack: f32, gLags: vec2f")}
fn ahead2(a: f32) -> vec2f { return vec2f(sin(a), cos(a)); }
// (a place, left and ahead, turned to the left)
fn swungBy(v: vec2f, a: f32) -> vec2f { let c = cos(a); let s = sin(a); return vec2f(v.x * c + v.y * s, v.y * c - v.x * s); }
// Side steps open across the stance. Keep the knee, toes and hips facing
// together so a planted boot can stay under the body.
// A reversal runs through zero speed. Its line is still sideways.
fn hipsTo(way: f32) -> f32 { return 1.13 * tanh(way / 1.13) * (1.0 - 0.79 * motionAcross(ahead2(way))); }
fn feetTo(way: f32) -> f32 { return mix(0.5 * (way + hipsTo(way)), hipsTo(way), motionAcross(ahead2(way))); }
// (its bones in motionSaid, three rows each, at LAID_AT: no thread of the pose stores what another reads. A game's older motion.js has none, nought: one thread.
// ITS ROWS hand one program's answer to the next: three poses of twelve (the moves', toes in swung's y, w: a gait's feet's rows by a thread, the rest 32 lanes off: a band pays all its ways), the body (BODY_AT), its pace, w when moved (PACE_AT). ASKED_AT: y the poses its going asks (nought: none, its last bones stand; under nought: posed, bones to lay; x: laid), w when, z that again where its poses are laid. gRig, gTall: the rig's words, the thing's height)
${own("gBones: u32, gRig: u32, gTall: f32")} const BODY_AT = 36u; const LAID_AT = ${AT.laid ?? 0}u; const PACE_AT = 48u; const ASKED_AT = ${3 * HANDS + 3}u; const SAID_AT = ${AT.said}u; const LIMB_AT = ${2 + 2 * RIGGED}u; const SOFT_AT = ${AT.soft}u; const OWN_ROWS = ${AT.own}u; const HOLD_AT = OWN_ROWS - 6u; const RIDE_AT = OWN_ROWS - 7u; const SIT_AT = OWN_ROWS - 8u; const CARRY_AT = OWN_ROWS - 20u;
// (how each arm is carried, by what its hand holds and by what is worn beside it (hold.js): outward, up and ahead in arms, how much; whether it holds, and whether level. gLaid: whether one who sits lays what it holds; gPitch: how its plumb hand is turned to lay it: the sine and cosine of how far it is pitched, and of how far their leg goes out beside it. gLean: how far what stands upright in the hand of one who sits leans back to stand on the floor: its sine and cosine)
${own("gCarryL: vec4f, gCarryR: vec4f, gHolds: f32, gLevel: f32, gPlumb: f32, gOwn: f32, gPoint: f32, gLaid: f32, gPitch: vec4f, gLean: vec2f")}
${own("gRc: mat3x3f, gLoose: f32, gLimber: f32, gFast: f32")}
// (ONE THIS DEVICE LOOKS OUT OF: gEyed: the hand now laid holds and is asked by that eye: 1 where what it holds does not hang, -1 where it hangs; gEye: the eye's ways as the pose's own left, up and ahead)
${own("gEyed: f32, gEye: mat3x3f")}
// (A HAND ON WHAT THE OTHER HAS, avatarPose: gDry: the arm is laid for the other to read and stored nowhere; gHandO, gWristO: how it lies, where its wrist is; gFore: how much this hand is on that thing; gForeR: how it lies there, or, gWaist: how much, on her own body as she stands, stances.js)
${own("gDry: bool, gHandO: mat3x3f, gWristO: vec3f, gFore: f32, gForeR: mat3x3f, gWaist: f32")}
// (how much the body posed is in the air; gArms: its arms, which come down behind its legs; gBorne: how much it is borne, now, and as when last off its feet; gLeap: how fast it rises, in its legs' free
// speeds (sqrt(9.8 leg)), how far over where it left the ground it is, in legs, and how long it has been off it: avatarWent)
${own("gSet: f32, gLead: f32, gAloft: f32, gArms: f32, gBorne: vec2f, gLeap: vec3f, gLands: f32")}
// (how much it swims and climbs, as they came on, and how fast it rises: its kept row, avatarWent's; its strokes gone and how
// many a second; how fast it goes to its left; the way up the face it climbs, up and ahead, and how much a hand lies on it; half its thing; and how far its thing itself is leant ahead)
${own("gSwims: f32, gClimbs: f32, gRise: f32, gStroke: vec2f, gAside: f32, gFace: vec3f, gRoll: f32, gThumb: f32, gIn: f32, gWall: f32, gBow: f32, gSunk: f32, gLies: f32")}
// (1: their left foot is the one a feminine stand is on; -1: their right)
${own("gSide: f32, gOwn: f32")}
// (1: she stands in her own way, stances.js; nought of everybody else. gHero: and goes further in it)
// (gWay: how much of a way they go in, stances.js wayOf: hers the whole. gStands: which of her ways it is, how far she goes in it and what of her arms: stances.js avatarHerStood)
${own("gHers: f32, gWay: f32, gHero: f32, gStands: vec3f, gSeen: f32")}
// herSeen -> how far round to their left one who says how they stand comes to who looks at them, radians (gSeen goes after it; nought of everybody else): her chest a third of it and her head the rest, so her eyes lie nearly straight in her face, up to some 50 degrees; on from there less, and from 97 on none: she looks where she faces, and not back over her shoulder. Near ones alone, as eyes do (head.js headGaze)
fn herSeen(k: Thing) -> f32 {
  if (abs(avatar_move(k, 0)) < 7.5) { return 0.0; } let d = mainCamera.at - toWorld(vec3f(0.0, 0.4, 0.0), k); let a = atan2(-dot(d, rotate(vec3f(1.0, 0.0, 0.0), k)), -dot(d, rotate(vec3f(0.0, 0.0, 1.0), k)));
  return 0.76 * a * (1.0 - smoothstep(0.85, 1.7, abs(a))) * (1.0 - smoothstep(8.0, 13.0, length(d)));
}
// (how fast they go over from one set to another as they stand, 0 at none: their feet leave the floor for it)
${own("gHops: f32")}
// (1: one an art draws as a card, in squares or cut from paper. Who stands is as still as that: lives() is nought; its row says it as a machine under nought)
${own("gCard: f32")}
// (how much it sits; how high what it sits on and its feet's floor are over its own; how thick its thigh is at the hip and at the knee, as it is dressed, how high its bone is over what it sits on, and the first with no lap of its own; 1: what hangs from its waist hangs; 1: it sits with its knees together, one in a skirt and a woman in swimwear, rests.js)
${own("gSits: f32, gSeat: vec2f, gThigh: vec4f, gShin: f32, gBelly: f32, gBacks: f32, gThick: f32, gWalled: f32, gSkirt: f32, gTogether: f32, gSat: f32, gAft: f32, gStride: f32, gLegs: vec2f, gDown: f32")}
// (how far the hips have sunk since it landed, meters: now, and a moment before, for what comes after them; the seconds since, under nought in the air)
${own("gGave: vec2f, gSince: f32")}

// (the body's rows; behind its own words: how fine it is posed, how large it is on the glass, how much its feet bear, and, the moves', how far its feet came in)
fn keeps(fine: f32, seen: f32, bears: f32) {
  let o = gBones + BODY_AT; ${lay(["B.t, B.dice, B.speed, B.turn", "B.push, B.step, B.grown, B.stride", "B.way, B.beat, B.rest, B.gone"])} motionSaid[o + 5u] = vec4f(B.thin, B.loose, B.machine - gCard, B.she - B.he); motionSaid[o + 7u] = vec4f(fine, seen, bears, 0.0);
}
fn kept_() -> vec4f {
  let o = gBones + BODY_AT; ${got("a b c d e f")}
  B = Body(a.x, 0.0, a.y, a.z, a.w, b.x, b.y, b.w, c.x, c.y, c.z, c.w, d.x, d.y, d.z, d.w, e.x, e.y, e.z, e.w, f.x, f.y, max(f.z, 0.0), max(f.w, 0.0), max(-f.w, 0.0), b.z); return motionSaid[o + 7u];
}
fn lays(n: u32, p: Pose) {
  let o = gBones + 12u * n; ${lay(LAYS)}
}
fn laid(n: u32) -> Pose {
  let o = gBones + 12u * n; ${got("a b c d e f")} ${got("g h i j", 7)}
  return Pose(a.xyz, a.w, b.w, b.xyz, c.xyz, d.xyz, e.xyz, f.xyz, vec2f(c.w, d.w), vec2f(e.w, f.w), motionSaid[o + 6u], g.xyz, h.xyz, i.xyz, j.xyz, vec4f(g.w, h.w, i.w, j.w), motionSaid[o + 11u]);
}
// (a bone's joint at rest, in the body's own frame: the rig's words by the thing's height; no call, for it is laid at each place that asks)
fn joint(b: u32) -> vec3f { let o = gRig + 8u + b * 16u; return vec3f(-bitcast<f32>(motionData[o]), bitcast<f32>(motionData[o + 1u]) + 0.5, -bitcast<f32>(motionData[o + 2u])) * gTall; }
fn jointX(b: u32) -> f32 { return -bitcast<f32>(motionData[gRig + 8u + b * 16u]) * gTall; }
fn jointY(b: u32) -> f32 { return (bitcast<f32>(motionData[gRig + 9u + b * 16u]) + 0.5) * gTall; }
// (a limb's bone's length: from its joint to the limb's next. One of a thing of no size is a tenth of a millimeter, for a limb's bend divides by it)
fn boneLong(b: u32) -> f32 { return max(length(joint(b + 1u) - joint(b)), 1.0e-4); }
// (one of a few, by its number: an array or a vector read by a number that moves is memory of every thread a phone's GPU has)
fn nth(v: vec4f, k: u32) -> f32 { return dot(v, vec4f(${hot("k")})); }
// (1 the left, -1 the right)
fn sideOf(e: u32) -> f32 { return select(-1.0, 1.0, e == 0u); }
fn side2(v: vec2f, e: u32) -> f32 { return select(v.y, v.x, e == 0u); }
fn sided(v: vec2f, e: u32, x: f32) -> vec2f { return select(v, vec2f(x), vec2u(0u, 1u) == vec2u(e)); }
fn rx(a: f32)${TURN}1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
fn ry(a: f32)${TURN}c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
fn rz(a: f32)${TURN}c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
// (a bone drawn so many times as wide, and as long)
fn sized(wide: f32, long: f32) -> mat3x3f { return mat3x3f(wide, 0.0, 0.0, 0.0, long, 0.0, 0.0, 0.0, wide); }
fn longer(M: mat3x3f, by: f32) -> mat3x3f { let wide = inverseSqrt(by); return mat3x3f(M[0] * wide, M[1] * by, M[2] * wide); }
fn ryzx(a: vec3f)${TURN}vec3f(c.y * c.z, s.z, -s.y * c.z), vec3f(s.y * s.x - c.y * s.z * c.x, c.z * c.x, c.y * s.x + s.y * s.z * c.x), vec3f(s.y * c.x + c.y * s.z * s.x, -c.z * s.x, c.y * c.x - s.y * s.z * s.x)); }
// (the spine's and the chest's turn is about the trunk's own length: turned about the upright, a chest that leans carries its lean round)
fn twisted(a: vec3f) -> mat3x3f { return transpose(ryzx(-a)); }
fn about(n: vec3f, a: f32) -> mat3x3f { let c = cos(a); let s = sin(a); let k = 1.0 - c;
  return mat3x3f(c + n.x * n.x * k, n.y * n.x * k + n.z * s, n.z * n.x * k - n.y * s, n.x * n.y * k - n.z * s, c + n.y * n.y * k, n.z * n.y * k + n.x * s, n.x * n.z * k + n.y * s, n.y * n.z * k - n.x * s, c + n.z * n.z * k); }
fn across(v: vec3f, n: vec3f) -> vec3f { return v - n * dot(v, n); }
// (v across the unit n, turned about it)
fn spun(v: vec3f, n: vec3f, a: f32) -> vec3f { return v * cos(a) + cross(n, v) * sin(a); }
// (a hanging limb turned to run along d, its front kept toward f)
fn aimed(d: vec3f, f: vec3f) -> mat3x3f { let y = -d; let z = normalize(across(f, d)); return mat3x3f(cross(y, z), y, z); }
fn quatOf(m: mat3x3f) -> vec4f {
  let x = normalize(m[0]); let y = normalize(m[1]); let z = normalize(m[2]); let t = x.x + y.y + z.z;
  if (t > 0.0) { let s = sqrt(t + 1.0) * 2.0; return vec4f((y.z - z.y) / s, (z.x - x.z) / s, (x.y - y.x) / s, 0.25 * s); }
  if (x.x > y.y && x.x > z.z) { let s = sqrt(1.0 + x.x - y.y - z.z) * 2.0; return vec4f(0.25 * s, (y.x + x.y) / s, (z.x + x.z) / s, (y.z - z.y) / s); }
  if (y.y > z.z) { let s = sqrt(1.0 + y.y - x.x - z.z) * 2.0; return vec4f((y.x + x.y) / s, 0.25 * s, (z.y + y.z) / s, (z.x - x.z) / s); }
  let s = sqrt(1.0 + z.z - x.x - y.y) * 2.0; return vec4f((z.x + x.z) / s, (z.y + y.z) / s, 0.25 * s, (x.y - y.x) / s);
}
// (how far x is past most, either way: it comes on softly, over soft)
fn beyond(x: f32, most: f32, soft: f32) -> f32 { let past = max(abs(x) - most, 0.0); return sign(x) * past * past / (past + soft); }
// hill: 0 at a, 1 at top, 0 again at b. eased: 0 at a to 1 at b with no corner in its speed or its bending at either end.
fn hill(${f32s("a, top, b, x")}) -> f32 { return smoothstep(a, top, x) * (1.0 - smoothstep(top, b, x)); }
fn eased(a: f32, b: f32, x: f32) -> f32 { ${EASED}; }
// (as a thing with mass goes from a to b: it draws back a little, goes fast, passes its mark and comes back to it)
fn snap(a: f32, b: f32, x: f32) -> f32 { ${EASED} - 0.972 * sin(TAU * t) * t * (1.0 - t); }
// (a leg's free speed, meters a second, sqrt(9.8 leg); the body's pace in them)
fn legFree() -> f32 { return sqrt(9.8 * B.leg); }
fn legPace() -> f32 { return B.speed / legFree(); }
fn stoodFor() -> f32 { return gStood / B.beat; }
// (it goes, and its rest was under the span its pace is told over: it set off long ago)
fn briefly() -> bool { return B.rest <= 0.0 && gStood >= 0.0 && gStood < 4.0 * WAKE_S; }
// HOW FAR A BODY'S PACE IS FROM lo TO hi OVER THE LAST THIRD OF A SECOND: 33 moments 0.01 s apart, the middle ones weighing most: a gait comes
// and goes with no rate at either end, however fast its speed changes. Whole at all 33 it is 1 itself: a device's 97/97 is less.
// (ends: the least and most pace of their four kept rows, ranged's: one there is it; else by pieces, each the line from a kept speed, a, to the next or the last pose's, b, its moments four lanes at most)
fn ranged() -> vec2f {
  let ring = gBones - OWN_ROWS + 6u; let j = i32(floor(B.t / RING_S) + 1.0) >> 2u; var least = vec4f(B.speed); var most = least;
  for (var r = 0; r < 4; r++) { let row = motionSaid[ring + u32((j - r) & 7)]; least = min(least, row); most = max(most, row); }
  let a = min(least.xy, least.zw); let b = max(most.xy, most.zw); return vec2f(min(a.x, a.y), max(b.x, b.y)) / legFree();
}
fn paced(lo: f32, hi: f32, ends: vec2f) -> f32 {
  let e = smoothstep(vec2f(lo), vec2f(hi), ends); var s = 97.0 * e.x;
  if (e.x != e.y) {
    let g = legFree(); let k = 1.0 / (g * (hi - lo)); let ring = gBones - OWN_ROWS + 6u; let grid = floor((B.t + B.ago) / RING_S); var j = floor(B.t / RING_S); var b = select(ringAt(ring, j + 1.0), B.speed, j >= grid); var n = 0.0; s = 0.0;
    for (var p = 0; p < 10; p++) {
      let since = max(B.t - j * RING_S, 0.0); let a = ringAt(ring, max(j, grid - 31.0)); let to = min(floor(since / 0.01) + 1.0, 33.0); let i = n + vec4f(0.0, 1.0, 2.0, 3.0);
      let end = select(RING_S - since, B.ago, j >= grid); let d = (a - b) * k / max(end + since, 1e-5); let t = saturate((b - lo * g) * k + end * d + 0.01 * d * i);
      s += dot(select(vec4f(0.0), 5.0 - 0.25 * abs(i - 16.0), i < vec4f(to)), t * t * (3.0 - 2.0 * t)); n = to; b = a; j -= 1.0;
    }
  }
  return select(s / 97.0, 1.0, s >= 97.0);
}
// HOW FAR OVER ITS SAID PLACE, AND AHEAD OF IT, THE ANKLE OF A PITCHED FOOT IS (up, ahead). A foot whose toes are down rolls over
// its ball, which stays where it stood; one that lands on its heel stands on it. Each comes on softly from a flat foot,
// more softly for a foot in the air (up: its height), which stands on nothing.
fn tipped(toes: f32, up: f32) -> vec2f {
  let legT = B.leg; let ankH = jointY(14u);
  let tip = clamp(toes, 0.0, 1.4); let ball = avatarBall(legT, ankH);
  let hup = clamp(-toes, 0.0, 0.9); let heelB = 0.07 * legT; let soften = mix(0.15, 0.6, smoothstep(0.0, 0.035 * legT, up));
  return vec2f((ball * sin(tip) - ankH * (1.0 - cos(tip))) * smoothstep(0.0, soften, tip) + (heelB * sin(hup) - ankH * (1.0 - cos(hup))) * smoothstep(0.0, soften, hup),
               ball * (1.0 - cos(tip)) + ankH * sin(tip) + heelB * (cos(hup) - 1.0) - ankH * sin(hup));
}
// WHO THIS IS, STANDING: straight, both feet under them and their arms loose, by the set they go by: one drawing, and every motion begins from it. Their heft, their head and what they are made of
// say the rest of it.
fn stand() -> Pose {
  var p: Pose;
  let machine = B.machine; let bone = bony();
  let small = smoothstep(1.15, 1.5, B.top) * (1.0 - B.heft); let live = 1.0 - machine;
  p.hips = vec3f(0.0, 0.004 * live - 0.008 * B.heft - 0.03 * bone - FOOT_GIVES, 0.03 * bone - 0.02 * small) * B.leg;
  p.stretch = 0.03 * machine;
  let tips9 = avatarStands(live, B.heft, small, bone, B.she, B.he); p.lean = vec3f(tips9.x, 0.0, 0.0); p.chest = vec3f(tips9.y, 0.0, 0.0);
  p.head = vec3f(0.01 * live - 0.2 * B.heft + 0.05 * (B.top - 1.0) - 0.12 * bone, 0.0, 0.0);
  // (a hand falls from its shoulder, and is out of there no more than what is beside it asks, \`carriedTo\`; its elbow straight behind it)
  let out = mix(0.05 + 0.04 * B.heft + 0.1 * small, B.hang + 0.02 + 0.06 * B.heft + 0.16 * small, machine); let low = -0.94 * live - 0.99 * machine + 0.07 * small; let fore = (0.05 + 0.1 * B.heft + 0.06 * bone - 0.02 * small) * live;
  p.handL = vec3f(out, low, fore); p.bends = vec4f(vec2f(-0.45 * live), 0.0, 0.0);
  // (the feminine stand has a hollow back (ease.js avatarStands), its elbows in and its hands soft, turned out at the wrist; the masculine its chest up, its arms off its sides, the backs of its hands ahead)
  p.head.x += 0.004 * B.she + 0.006 * B.he;
  p.handL += vec3f(0.006 * B.he, 0.004 * B.he, 0.004 * B.he - 0.005 * B.she); p.handR = p.handL;
  p.bends += vec4f(vec2f(0.03 * B.he - 0.1 * B.she), vec2f(0.02 * B.he + 0.06 * B.she)); p.turns = vec4f(0.0, 0.0, vec2f(0.1 * B.he + 0.06 * B.she));
  p.gripL = mix(mix(vec3f(0.3, 0.25, 0.45), vec3f(0.26, 0.18, 0.34), B.she), vec3f(0.31, 0.28, 0.4), B.he); p.gripR = p.gripL;
  return p;
}
// (a whole pose goes to a function by pointer and comes back by value: an Apple M4 Max under macOS 26.5 compiles wrongly a
// compute function handed so large a struct by value that stays a real call)
fn blend(a: Pose, b: Pose, t: f32) -> Pose {
  var p: Pose;
  ${POSE.replace(/(\w+): \w+(, )?/g, "p.$1 = mix(a.$1, b.$1, t); ")}
  return p;
}
// A CYCLE IS SAID AS DRAWINGS: four of one half of it, a quarter of that half apart; the other half is the same four mirrored. Each
// begins from the stand, the same on both sides and turned neither way, so a half mirrored begins from it too. The
// answer is the one curve through all eight with no wave quicker than four to the cycle: nothing it draws has a corner.
// Each number's four lanes: 0 the contact, the landing; 1 the down, the low; 2 the passing, the off; 3 the up, the flight. What goes one way with the left foot and the other with the
// right is summed by the shares' difference. how much of each drawing as it is, and mirrored, at a place in it.
fn shares(x: f32) -> mat2x4f { let c = cos(PI * (x - vec4f(0.0, 0.125, 0.25, 0.375))); let y = c * c; let z = 1.0 - y; return mat2x4f(y * (((16.0 * y - 24.0) * y + 10.0) * y - 1.0), z * (((16.0 * z - 24.0) * z + 10.0) * z - 1.0)); }
// (a hand's four drawings with the other's mirrored. The arms' shares are of their own time as the body's lingers and hurries: they hang from the shoulders)
fn both(u: vec4f, a: mat3x4f, v: vec4f, b: mat3x4f) -> vec3f { return vec3f(dot(u, a[0]) + dot(v, b[0]), dot(u, a[1]) + dot(v, b[1]), dot(u, a[2]) + dot(v, b[2])); }

// STANDING. A body at rest is alive in its own time (a machine ticks) for LIVES seconds, then still: lib/motion lets it
// lie, and it costs nothing. lives(): 1 to 0; one that sets off is alive again as its start ends, and one that stood so and
// is moved or turned a little, over the second from then. Its life is counted again from there, on the foot it stood on:
// aliveFor(), the seconds it has been alive at rest (gStood under nought: those since it was so moved); wakes(), where that count begins.
// (how much it rocks its trunk over the foot that bears; and how its hips, and its chest on them, tip over that foot, the more as it stands)
// (how far apart its hips stand, 0 at 0.24 of a leg to 1 at 0.42; and how much it is bones alone, loose and with nothing soft on them)
fn broad() -> f32 { return smoothstep(0.24, 0.42, B.wide); }
fn bony() -> f32 { return smoothstep(0.7, 1.0, B.loose) * (1.0 - smoothstep(0.1, 0.5, B.soft)); }
fn wads() -> f32 { return max(broad(), 0.6 * B.heft); }
fn plumbed(h: vec3f, hangs: f32) -> f32 { return hangs + (1.0 - hangs) * smoothstep(-0.25, -0.1, h.x) * (1.0 - smoothstep(-0.45, -0.3, h.y)) * -1.4 * h.y; }
fn tipping() -> vec2f { let w = wads(); return vec2f(mix(0.2, -0.16, w), mix(-0.13, -0.24, w)) * (1.0 + 0.4 * (1.0 - w) * (1.0 - smoothstep(0.015, 0.4, legPace()))); }
fn wakes() -> f32 { return 0.25 * LIVES / (2.25 + floor(fract(B.dice * 5.3) * 3.0)); }
fn aliveFor() -> f32 { return select(B.rest * B.beat, wakes() - gStood - B.ago, gStood < 0.0); }
fn lives() -> f32 {
  if (motionSaid[gBones + BODY_AT + 5u].z < 0.0) { return 0.0; }
  if (B.rest > 0.0) { let a = aliveFor(); return (1.0 - smoothstep(0.75 * LIVES, LIVES, a)) * select(1.0, smoothstep(0.0, 1.0, a - wakes()), gStood < 0.0); }
  return mix(1.0 - smoothstep(0.75 * LIVES, LIVES, gStood), 1.0, smoothstep(0.0, 0.45, B.gone));
}
// camera.time counts within an hour. wave(rate): how far round a wave of about so many radians a second is at B.t: it turns a
// whole number of times in the hour, so the hour's end moves nothing. idlePick(x, n): one of a row of n dice, the same on every device.
fn wave(rate: f32) -> f32 { return B.t * round(rate * 572.958) / 572.958; }
fn idlePick(x: f32, n: f32) -> f32 { return hash(u32(x - n * floor(x / n)), u32(B.dice * 65536.0)).x; }
fn idle(p_: Pose) -> Pose {
  var q = p_;
  let r = 1.0 / B.beat; let life = lives();
  let machine = B.machine;
  q.hips.y -= 0.002 * B.soft * B.leg;
  // (both feet stand under them, a little apart)
  let stance = 0.03 * B.leg * (0.9 - 0.54 * machine); ${sides("q.foot@.x += stance;")}
  let hop = 0.07 * gHops * B.leg; ${sides("q.foot@.y += hop;")} q.hips.y += 0.7 * hop;
  let eases = 1.0 - machine;
  let hangs = vec3f(0.0, 0.01 + 0.025 * eases + 0.0075 * B.soft, 0.02 * eases); ${sides("q.hand@ += hangs;")}
  // (1.9 ticks a beat: a whole number of fours of them to the hour, for the one in four)
  let on = life * machine * smoothstep(1.0, 1.8, B.rest); if (on > 0.0) {
  let ticks = 4.0 * round(1.9 * r * 900.0); let tk = B.t * ticks / 3600.0 + B.dice * 23.0; let ti = floor(tk); let hit = snap(0.0, 0.16, fract(tk));
  let notchWas = floor(idlePick(ti - 1.0, ticks) * 5.0) - 2.0; let notch = floor(idlePick(ti, ticks) * 5.0) - 2.0; let n = mix(notchWas, notch, hit) * on;
  q.lean.y += 0.12 * n; q.chest.y += 0.1 * n; q.head.z += 0.07 * n; q.hips.y -= 0.02 * B.leg * hill(0.0, 0.08, 0.3, fract(tk)) * on * min(abs(notch - notchWas), 2.0) * 0.5;
  let m4 = ti - 4.0 * floor(ti / 4.0); let dial = step(1.5, m4) * step(m4, 2.5); let dialWas = step(2.5, m4); let d = mix(dialWas, dial, hit) * on;
  q.handR = mix(q.handR, vec3f(B.hang - 0.05, -0.5, 0.42), d); q.head.x += 0.22 * d; }
  q.gripL = mix(mix(vec3f(0.25, 0.19, 0.33), vec3f(0.26, 0.21, 0.32), B.she), vec3f(0.33, 0.32, 0.44), B.he);
  // ONE WHO STANDS AT EASE (ease.js; gEase: everyone but whom the guard holds and a machine) HAS THEIR WEIGHT ON ONE LEG, their own (gSide), its foot behind and turned out and the other ahead and loose at the knee, further apart than their shoulders; that hip is up and the shoulders tip the other way, the pelvis turned to that side and the face ahead;
  // the hips a little ahead of the feet and the upper back round; the arms clear of the thighs, bent at the elbow, the two not each other's mirror; the hands loosely shut (hung.js), the palms turned in, the thumb ahead. The feminine stand is narrower and lists further, the masculine wider. gOwn: what of it is this person's own.
  // (while they are alive at rest the weight goes over that leg and off it, never over the other, whose foot is placed for none; they sway over their ankles, and they look about)
  // (A TRUNK THAT IS SAID STRAIGHT ON THEIR HIPS IS STRAIGHT: under a motion that turns the spine and leaves the hips the pelvis comes level, gStraight, and all that answered it: else a game's pose leaned as far as they stand at ease)
  let tilts9 = 1.0 - gStraight; let e9 = gEase * (1.0 - 0.5 * B.heft); let ease9 = (avatarEase(gEase, B.heft) + gWay * gEase * vec4f(${HERO.ease}) + step(7.5, gStands.x) * gWay * gEase * vec4f(${OVER.ease})) * vec4f(1.0, vec3f(tilts9)); let w9 = wave(0.42 * r) + B.dice * 17.0; let back9 = gWay * gEase * tilts9 * avatarHerBack(gStands.x); let on9 = ${pair("max({|-}gSide, 0.0)")}; let rights = mix(0.9, 0.5, wads()); let tip9 = tipping();
  let way9 = gStands; let turns9 = avatarHerTurns(way9.x); let feet9 = avatarHerFeet(way9.x); let leans9 = avatarHerBears(way9.x) * vec4f(gEase, 1.0, 1.0, gEase); let hers9 = turns9.x + turns9.y * way9.y;
  let lists9 = mix(avatarLists(gEase, B.heft, B.she, B.he), avatarHerLists(gEase, B.heft, hers9) + step(6.5, way9.x) * gEase * vec4f(${HERO.lists}) + vec4f(leans9.xyz, 0.0), gWay) * vec4f(1.0, vec3f(tilts9)); let head9 = gEase * gWay * tilts9 * turns9.wz; let over9 = gSide * (lists9.x + 0.14 * e9 * life * tanh(2.0 * sin(w9)));
  // (how far each tips is said here, whatever the weight alone tips a narrow body or a wide one by)
  q.weight += over9; q.hips += vec3f(0.0, (0.02 * gHers - 0.014) * e9, ease9.x + 0.005 * e9 * life * sin(wave(1.1 * r) + B.dice * 31.0)) * B.leg;
  let look9 = e9 * life * tanh(1.6 * sin(wave(0.55 * r) + B.dice * 23.0) + 0.8 * sin(wave(0.23 * r) + B.dice * 11.0)); let turn9 = gSide * lists9.w;
  q.lean += vec3f(ease9.y - back9, turn9, (lists9.y - tip9.x) * over9); let seen9 = gEase * tilts9 * clamp(gSeen, turn9 - 1.1, turn9 + 1.1); /* (no further off her own hips than a neck and a waist go) */ q.chest += vec3f(ease9.z + back9, 0.03 * look9 - 0.45 * turn9 + 0.33 * seen9, (lists9.z - lists9.y + tip9.x - tip9.y) * over9);
  q.head += vec3f(ease9.w + head9.x + 0.02 * e9 * life * sin(wave(0.37 * r) + B.dice * 7.0), (0.12 - 0.08 * step(7.5, gStands.x)) * look9 - 0.55 * turn9 + 0.67 * seen9, (0.04 * tilts9 - lists9.z + tip9.y * rights) * over9 + gSide * head9.y + 0.06 * (gOwn - 0.5) * e9 * (1.0 - gHers));
  ${sides("let at@9 = mix(avatarFoot(gEase, on9.#, B.she, B.he, gOwn), avatarHerFoot(gEase, on9.#, hers9, mix(feet9.y + feet9.z * way9.y, feet9.x, on9.#), feet9.w) + vec3f(0.0, 0.0, (1.0 - on9.#) * leans9.w), gWay); q.foot@ += vec3f(at@9.x, 0.0, at@9.y) * B.leg;")}
  ${sides("q.hand@ += avatarEaseHand(gEase, B.heft) + avatarOwnHand(gEase, B.heft, on9.#, gOwn) + avatarHerHangs(gEase, on9.#, hers9) * gWay + gWay * gEase * vec3f(" + HERO.hangs + ") + step(7.5, gStands.x) * gWay * gEase * mix(vec3f(" + OVER.hangs[1] + "), vec3f(" + OVER.hangs[0] + "), on9.#);")}
  // (and they go a little as they breathe and shift)
  { let sway9 = 0.014 * life * sin(wave(0.31 * r) + B.dice * 5.0); ${sides("q.hand@.z += sway9 * e9;")}
    // (and a grown one's hand that holds nothing goes toward their front only as far as clears a hip that would hold it out: ease.js avatarRests, by hold.js's numbers; carriedTo)
    let free9 = B.grown * (1.0 - gHers) * ${pair("step(gCarry@.w, 0.99)")}; let bow9 = q.lean.x + q.chest.x; let wide9 = jointX(6u) / B.arm;
    ${sides("let rest@9 = avatarRests(wide9, gCarry@.x, gCarry@.z, q.hand@.y, q.hand@.z, bow9); q.hand@ = mix(q.hand@, vec3f(q.hand@.x, rest@9.yz), free9.#);")} }
  q.toes = (vec2f(1.0) - on9) * avatarHerHeel(gWay * leans9.w);
  q.bends += vec4f(vec2f((0.35 - /* (a heroine's loose arm hangs with its elbow by her side: their elbow stands out) */ 0.28 * gHero) * e9), vec2f(-0.04 * e9)); q.turns += vec4f(atL9.z, -atR9.z, vec2f(-0.2 * e9));
  q.gripL = mix(q.gripL, vec3f(${HUNG}), e9); q.gripR = q.gripL;
  return q;
}

// THE WALK: FOUR DRAWINGS of a step (the contact, the down, the passing, the up), each the whole body, begun from the stand; the
// cycle draws the curve through them. The feet are the ground's. Every number is a measured walk's.
// WALK_STANDS: the share of a stride a foot is on the ground. WALK_LANDS: how far ahead of its hip it lands, as a share of its stand.
const WALK_STANDS = 0.5482; const WALK_LANDS = 0.5;
// THE TWO SETS BESIDE THE NEUTRAL (B.she, B.he), by what is measured of women's and men's walks (Murray 1970; Smith, Lelas and Kerrigan 2002; Cho 2004; Bruening 2015) and by what tells one from the other of points of
// light alone (Cutting 1978; Mather and Murdoch 1994; Troje 2002). She: the hips list (list) and turn more and go over the foot that bears (sway), under shoulders that stay level and turn less (against); the feet come down near
// one line, on shorter steps, softly, and leave by the ball; the hands swing further behind than ahead, the elbows in. He: the feet stand wider, toes out; the hips are quiet and the shoulders lead, turn and go over the foot that
// bears (rock); the step is deeper and lands harder; the arms hang off the sides, their elbows out
struct WalkWho { ${f32s("spring, toddles, small, machine, bone, turn, pitch, over, far, deep, list, sway, against, rock, out, fold")} }
${own("gW: WalkWho")}
// The shoulders and arms swing together. Both travel less fore and aft while sidestepping.
fn armDrive() -> f32 { return motionDrive(gTo); }
fn walkWho() {
  var w: WalkWho; let pace = legPace();
  w.spring = 1.0 - 0.7 * B.heft; w.toddles = smoothstep(1.15, 1.5, B.top); w.small = w.toddles * (1.0 - B.heft);
  w.machine = B.machine * (1.0 - max(broad(), B.heft));
  w.bone = bony();
  w.turn = armDrive() * 0.18 * (1.0 - 0.5 * broad()) * (1.0 - 0.6 * w.machine) * (1.0 + 0.4 * w.bone);
  w.pitch = (-0.02 + 0.05 * pace + 0.08 * B.heft - 0.1 * w.small - 0.12 * w.bone) * (1.0 - 0.7 * w.machine);
  let dwell = B.stride / max(B.speed, 0.3) * sqrt(9.8 / B.leg);
  w.over = 0.16 * clamp(0.24 * dwell, 0.35, 1.0) * (1.0 + 0.5 * B.heft + 0.8 * w.small + 0.3 * w.bone) * (1.0 - 0.5 * w.machine);
  w.far = clamp(1.5 * (1.0 - 0.35 * B.heft) * (1.0 + 0.5 * w.bone) * (1.0 - 0.3 * w.small) * clamp(B.stride / (1.5 * B.leg), 0.5, 1.2), 0.1, 1.6);
  // (two legs that stand a step apart hold the hips lower than one under them: by the square of the step for the leg; 1 at 1.95 legs)
  w.deep = 0.95 * clamp(pow(B.stride / (1.95 * B.leg), 2.0), 0.25, 1.5);
  w.turn *= 1.0 + 0.12 * B.she - 0.1 * B.he; w.pitch += 0.015 * B.he - 0.012 * B.she; w.over *= 1.0 + 0.06 * B.he; w.deep *= 1.0 - 0.06 * B.she;
  let on = 1.0 - w.machine; let hers = gHers * avatarHerWalk(gOwn); w.list = 0.055 * B.she * (1.0 + hers.x) * on; w.sway = 0.014 * B.she * (1.0 + hers.x) * on; w.far *= 1.0 + hers.y; w.out = hers.z; w.fold = hers.w; w.against = 1.75 + 0.08 * B.he; w.rock = 0.003 * B.he * on;
  gW = w;
}
// AN ARM OF A WALK: a weight that hangs from a loose shoulder. x: 1 as far ahead as it goes, -1 as far back; plumb: how far the
// chest is pitched ahead; fold: how far the forearm is folded up. (a machine's is a lever with a square elbow)
fn walkArm(x: vec4f, plumb: vec4f, fold: vec4f) -> mat3x4f {
  let w = gW; let g = B.grown;
  let a = x * w.far * armDrive(); let f = 0.5 * (a + sqrt(a * a + 0.0144)); let k = f - a; let th = (0.33 - 0.06 * g - 0.04 * B.she - 0.01 * B.he) * f - (0.17 + 0.07 * g + 0.02 * B.she - 0.01 * B.he) * k + 0.85 * plumb; let len = 0.966 + 0.019 * g - 0.004 * (B.she + B.he) - 0.045 * fold * (1.0 + w.fold) * (1.0 + 0.2 * B.she + 0.2 * B.he);
  // (a hand swings forward of the thigh and beside it, never across the belt. A grown arm is near straight behind, and bent by 45 degrees ahead, its hand no higher than its elbow's bend takes it)
  return mat3x4f(mix(0.10 + w.out + 0.04 * f - 0.01 * k + 0.1 * w.small + 0.06 * B.heft + 0.08 * w.bone - (0.01 * B.she + 0.008 * B.he) * f, vec4f(B.hang + 0.02), w.machine), mix(-cos(th) * len + (0.05 - 0.025 * g) * f + 0.1 * w.small, -0.66 + 0.14 * x, w.machine), mix(sin(th) * len + 0.04 - 0.025 * g + 0.08 * B.heft - 0.008 * B.she, 0.26 + 0.31 * x, w.machine));
}
// (as it hangs, hung.js, and a little more shut as it comes to the end of its way back)
fn walkGrip(x: vec4f) -> mat3x4f { let c = max(-x, vec4f(0.0)); let hung = vec3f(${HUNG}) + B.he * vec3f(0.02, 0.03, 0.04); return mat3x4f(vec4f(hung.x), hung.y + 0.1 * c + 0.2 * gW.fold, hung.z + 0.12 * c + 0.2 * gW.fold); }
// (how far out from under its hip a foot lands: a heavy body's stand wider, and hips far apart keep their feet apart)
fn walkOut() -> f32 { let out = (-0.026 + 0.05 * B.heft + 0.25 * max(B.wide - 0.26, 0.0)) * B.leg; return out + min(0.05 * B.leg - jointX(14u) - out, 0.0) * (0.66 * B.she + 0.2 * gHers + 0.15 * B.he) * (1.0 - smoothstep(0.36, 0.5, B.wide)) * (1.0 - B.heft); }
// (a foot of a run stands while its body goes a leg and a twentieth on, at any speed: a sprint's for a fifth of its stride, and never over 0.36 of one, so there is always a leap in it)
fn runHolds(stride: f32, leg: f32) -> f32 { return min(0.36 * stride, 1.06 * leg); }
fn runOut() -> f32 { return (-0.03 - 0.012 * B.she + 0.006 * B.he) * B.leg; }
const RUN_LANDS = 0.35;
// The same lateral reach applies throughout the step. Changing from
// a walk to a run must not move the next support past the hip.
fn standsFor(run: f32) -> f32 {
  let along = mix(WALK_STANDS, runHolds(B.stride, B.leg) / B.stride + 0.05 * B.heft, run);
  return motionStance(along, motionAcross(gTo), B.leg, B.stride);
}
// (A RUN'S SWING is drawn over so much ground gone by: a jog's two legs of it at 4 m/s, a sprint's 3.9 at 10. A longer stride has the same swing: its foot leaves the ground and comes to it as fast, and hangs so much longer between, runPast)
fn runDrawn() -> f32 { return min(mix(2.0, 3.9, smoothstep(1.2, 3.2, legPace())) * B.leg, (1.0 - standsFor(1.0)) * B.stride); }
fn runPast(k: f32) -> f32 { let u = 2.0 * k - 1.0; let ends = (1.0 - standsFor(1.0)) * B.stride / runDrawn(); return 0.5 + 0.5 * sign(u) * (0.6 * abs(u) + 0.4 * pow(abs(u), (ends - 0.6) / 0.4)); }
// WHERE A FOOT COMES DOWN, left and ahead of the body's middle: under its own hip as the hips are turned (hipOver), and on along the way they go (leads: as far ahead as it will stand behind, of one that goes back). Both gaits stand a foot from this one place.
// (a walk's stride is 2.4 legs at most: a body that has sped up to a run still walks while its run comes on)
fn hipOver(e: u32, run: f32) -> vec2f { let j = joint(14u + 3u * e); return vec2f(0.0, j.z) + swungBy(vec2f(j.x + sideOf(e) * mix(walkOut(), runOut(), run), 0.0), hipsTo(B.way)); }
fn leads(run: f32) -> f32 { let l = mix(${AHEAD} * min(B.stride, 2.4 * B.leg), RUN_LANDS * standsFor(1.0) * B.stride, run); return mix(l, standsFor(run) * B.stride - l, gBack); }
fn comesTo(e: u32, run: f32) -> vec2f {
  let hip = hipOver(e, run); let to = hip + gTo * leads(run);
  // The leading foot opens, the trailing foot gathers. Each travels the
  // same ground distance during stance, on its own side of the body.
  let span = standsFor(run) * B.stride;
  let side = hip.x + 0.5 * span * (gTo.x + sideOf(e));
  return vec2f(mix(to.x, side, motionAcross(gTo)), to.y);
}
fn spotOf(e: u32) -> vec2f { return select(gSpot.zw, gSpot.xy, e == 0u); }
// (a foot's place in its stride: whether it stands, and how far through its stand or its swing it is)
struct Trod { on: bool, k: f32, f: f32, st: f32 }
fn trodAt(e: u32) -> Trod { let f = fract(B.step + 0.5 * f32(e)); let st = standsFor(side2(gAs, e)); let on = f < st; return Trod(on, saturate(select((f - st) / (1.0 - st), f / st, on)), f, st); }
// (which way it points: as it was set down while it stands, and round to its next while it swings)
fn footPoints() -> vec2f { var q = gFeet; ${BOTH} { let t = trodAt(e); if (!t.on) { q = sided(q, e, mix(side2(gFeet, e), feetTo(B.way), smoothstep(0.0, 1.0, t.k))); } } return q; }
// THE FEET OF ONE WHO GOES, both gaits'. One that stands is on its spot of the ground, wherever the body has gone and turned since (avatarWent); one that swings goes from where it left it to where it comes down, and leaves the ground and comes to it at the ground's own speed (a run's comes to it at the measured run's, whatever the stride: it goes past its place by what that does, in legs, and a leg grows with none).
// carried: 1 a foot its gait swings. swung: how far on along their way it comes down, less how far they go till then, and its toes. (a body's moments before now ask for none)
struct Strides { L: vec3f, R: vec3f, carried: vec2f, swung: vec4f }
fn strides() -> Strides {
  var q: Strides; let way = ahead2(B.way);
  ${BOTH} {
    let t = trodAt(e); let s = sideOf(e); let k = t.k; var at = spotOf(e); var far = 0.0; var is = vec4f(0.0);
    // (as they go ahead, and as they go back: that, last to first)
    for (var j = 0u; j < 2u; j++) { let part = select(1.0 - gBack, gBack, j == 1u); if (part > 0.0) { let x = select(k, 1.0 - k, j == 1u); if (gFast < 1.0) { is += part * (1.0 - gFast) * walkFoot(x, t.on, t.st); } if (gFast > 0.0) { is += part * gFast * runFoot(select(runPast(x), x, t.on), t.on); } } }
    if (!t.on) {
      let to = comesTo(e, gFast); let off = gTo * ((t.st - 1.0) * B.stride); let x3 = k * k * (3.0 - 2.0 * k);
      // The foot leaves the actual contact at ground speed. Release the old plant's offset
      // over the recovery to mid-swing, so a pivot does not carry it out past the hip.
      let from = to - gTo * (t.st * B.stride);
      let lateral = motionAcross(gTo);
      // The foot leaves its last planted spot and gathers in a shallow
      // arc, without following the forward runner's heel kick.
      let lead9 = s * gTo.x;
      let across9 = k - lead9 * 0.22 * k * (1.0 - k);
      let gathered = mix(at, to, across9 * across9 * (3.0 - 2.0 * across9));
      let lift9 = motionGather(k, lead9, gFast);
      at = mix(at, from, smoothstep(0.0, 0.5, k));
      let walks = at + (to - at) * x3 + off * (k - x3); let r = runPast(k); let r3 = r * r * r; let go = -gTo * runDrawn(); let runs = at + go * (r - (1.0 - 1.0 / runGrown()) * r3 * (r - 1.0)) + (to - at - go) * r3 * (r * (6.0 * r - 15.0) + 10.0);
      at = mix(walks, runs, gFast) + way * is.z + vec2f(way.y, -way.x) * (s * is.w); at = mix(at, gathered + vec2f(0.0, (0.22 + 0.24 * lead9) * lift9 * B.leg), lateral);
      is.x = mix(is.x, lift9 * B.leg, lateral) + runAir(t.f).x * gFast;
      far = dot(to - at, gTo);
    }
    is.y *= 1.0 - 0.66 * motionAcross(gTo);
    let j9 = joint(14u + 3u * e); let foot = vec3f(s * (at.x - j9.x), is.x, at.y - j9.z); let car = select(walkCarried(k), 0.0, t.on) * (1.0 - gFast);
    if (e == 0u) { q.L = foot; q.carried.x = car; q.swung = vec4f(far, is.y, 0.0, 0.0); } else { q.R = foot; q.carried.y = car; q.swung = vec4f(q.swung.xy, far, is.y); }
  }
  return q;
}
// ONE FOOT OF A WALK k of the way through its stand (on) or its swing: how far up it is, how far its toes are down, how far ahead of its curve along the way its leg runs, and how far out.
// (how much it is carried: from the tenth of its swing after it leaves the ground to the tenth before it lands)
fn walkCarried(k: f32) -> f32 { return eased(0.0, 0.1, k) * (1.0 - eased(0.9, 1.0, k)); }
fn walkFoot(k: f32, on: bool, st: f32) -> vec4f {
  // (a high ankle's foot turns less far, by the root of its height: these turns are a foot's whose ankle is 0.115 of a leg up)
  let hi = sqrt(max(B.ankle / 0.115, 1.0));
  let heel = (0.42 - 0.16 * B.heft * B.heft) * (1.0 - 0.1 * B.she) / hi;
  let push = 0.55 * (1.0 + 0.04 * B.she + 0.12 * gHers) / hi;
  if (on) { return vec4f(0.0, push * pow(saturate((k - 0.4682) / 0.5318), 3.4297) - heel * pow(1.0 - min(k / 0.35, 1.0), 3.5770), 0.0, 0.0); }
  // (the last 0.3 of the swing gives way by the heel's roll to come: the ankle's speed is one across the landing)
  let ends = (1.0 - st) / st; let lands = heel * 3.5770 / 0.35 * ends;
  let over = (tipped(0.01 - heel, 0.0).y - tipped(-heel, 0.0).y) / 0.01;
  let v = saturate((k - 0.7) / 0.3); let gave = lands * over * 0.3 * v * v * v * (1.0 - v);
  let high = B.leg * (0.09 - 0.015 * B.heft * B.heft + 0.015 * B.thin) * (1.0 - 0.3 * broad());
  // Recover the heel under the thigh. The knee takes up the shortening of the lower leg's
  // vertical projection as the heel rolls off. At both contacts its extra lift and speed are zero.
  let recover = boneLong(13u) * (1.0 - cos(push)) * hill(0.0, 0.2921, 0.7153, k);
  let up = recover + high * 0.6758 * (1.0 - pow(1.0 - min(k / 0.2921, 1.0), 2.0)) * (1.0 - smoothstep(0.2921, 0.7153, k)) + high * 0.2794 * smoothstep(0.0164, 0.4000, k) * (1.0 - pow(saturate((k - 0.8185) / 0.1815), 1.5568));
  let turns = 3.4297 * push / 0.5318 * ends;
  // (said: the toes this path was found with. hung: the toes it shows. The place is moved by what the one does to the ankle less
  // what the other does, so the ankle keeps its path, and the toes hang no further than leaves the place at the ground or over it.)
  let said = mix(push, -heel, smoothstep(0.1000, 0.8984, k)) + turns * k * pow(1.0 - min(k / 0.35, 1.0), 4.0);
  let g = saturate((k - 0.3237) / 0.5681); let hung = push + turns * k * pow(1.0 - min(k / 0.2013, 1.0), 4.0) + (-heel - push) * g * g * g * (g * (6.0 * g - 15.0) + 10.0);
  let h = max(up, 0.035 * B.leg * walkCarried(k)); let a = tipped(said, up); let d0 = a.x - tipped(hung, h).x; let gives = FOOT_GIVES * B.leg; let low = up + d0;
  let toes = mix(said, hung, saturate(1.0 - 0.5 * (sqrt(low * low + 0.25 * gives * gives) - low) / max(-d0, gives)));
  let d = a - tipped(toes, h);
  return vec4f(up + d.x, toes, d.y - gave, (0.04 + 0.008 * B.she) * B.leg * hill(0.05, 0.6, 1.0, k));
}
// (a half of a cycle's drawings as they go ahead and as they go back, by how much they do)
fn goneBack(a: mat2x4f, b: mat2x4f) -> mat2x4f { return a * (1.0 - gBack) + b * gBack; }
fn walk() -> Pose {
  let f = vec2f(fract(B.step), fract(WALK_STANDS - B.step)); var q: Pose;
  walkWho(); let w = gW; let live = 1.0 - w.machine;
  let at = f - 0.0070 - (0.035 * B.heft + 0.0044 * w.spring * (1.0 - B.heft)) * sin(2.0 * TAU * f - 0.6); let sh = goneBack(shares(at.x), shares(at.y)); let arms = goneBack(shares(f.x - 0.0300), shares(f.y - 0.0300)); let U = sh[0] + sh[1]; let D = sh[0] - sh[1];
  // THE FOUR DRAWINGS of the step in which the left foot has landed ahead (a height or a pitch: its mean and a wave of two, nothing quicker): bow (the whole pitch, hips to shoulders),
  // turn (how far the left hip is ahead: the chest turns against it), the hips' height (legs), which foot bears, and each arm with its fold
  let bow = w.pitch + vec4f(-0.008, -0.016, 0.006, 0.016) + vec4f(0.0225, 0.0275, 0.0225, 0.0175) * B.heft; let turn = vec4f(1.0, 0.7, 0.0, -0.65); let bears = vec4f(-0.415, 0.302, 0.842, 0.889); let armL = vec4f(-0.91, -0.47, 0.19, 0.65); let armR = vec4f(0.95, 0.8, 0.08, -0.67);
  let high = vec4f(-0.079, -0.0672, -0.052, -0.0584) * w.deep + vec4f(-0.0175, -0.0325, -0.0175, -0.0025) * B.heft + vec4f(0.0, -0.004, 0.003, 0.003) * w.spring + vec4f(0.0, 0.0, 0.006, 0.006) * B.she;
  let roll = 0.065 * (1.0 + 0.8 * B.heft * (1.0 - w.toddles)) * (turn + 0.2 * bears) * (1.0 - 0.5 * w.machine) * (1.0 - 0.25 * B.she); let list = w.list * vec4f(0.1, 0.8, 1.0, 0.55); let rock = w.rock * bears; let yaw = dot(D, turn) * w.turn;
  q.hips = vec3f(dot(D, vec4f(-0.05, 0.75, 1.0, 0.65)) * w.sway * B.leg, dot(U, gStand.hips.y + (high + FOOT_GIVES) * B.leg), dot(U, vec4f(gStand.hips.z))); q.weight = dot(D, bears) * w.over; q.stretch = dot(U, gStand.stretch + vec4f(-0.01, -0.03, -0.01, 0.01) * B.heft);
  q.lean = vec3f(dot(U, gStand.lean.x + 0.45 * bow + vec4f(0.02, -0.015, 0.0, 0.012) * live), -yaw, dot(D, list - 0.4 * rock - vec4f(0.0495, 0.1054, 0.0995, 0.0354) * w.small));
  q.chest = vec3f(dot(U, gStand.chest.x + 0.55 * bow + vec4f(-0.02, 0.015, 0.0, -0.02) * live), w.against * yaw, dot(D, vec4f(0.046, 0.111, 0.111, 0.046) * B.heft * w.toddles - vec4f(0.0424, 0.0812, 0.0724, 0.0212) * w.small - roll - 1.15 * list - 0.6 * rock));
  // (the head gives back most of what the chest turns, and goes a little with it)
  q.head = vec3f(dot(U, gStand.head.x - 0.8 * bow + vec4f(0.0, 0.015, 0.0, -0.015) * live + vec4f(0.0125, 0.0375, 0.0125, -0.0125) * B.heft), 0.8 * (1.0 - w.against) * yaw, dot(D, 0.8 * roll + 0.1 * list + 0.8 * rock + vec4f(0.0778, 0.06, 0.0071, -0.05) * w.small + vec4f(0.1061, 0.0623, -0.0179, -0.0877) * w.bone));
  let plumb = gStand.lean.x + gStand.chest.x + bow; let L = walkArm(armL, plumb, vec4f(0.03, 0.07, 0.33, 0.75)); let R = walkArm(armR, plumb, vec4f(0.75, 0.33, 0.0, 0.0)); let gl = walkGrip(armL); let gr = walkGrip(armR);
  ${sides("q.hand@ = both(arms[0], @, arms[1], ~); q.grip@ = both(arms[0], g{l|r}, arms[1], g{r|l});")}
  // (a walk's elbow falls straight behind it: no hand comes over the belt)
  q.bends = vec4f(vec2f(-0.6 * (1.0 - gW.machine) - 0.04 * B.she), vec2f(0.02 * B.he + 0.06 * B.she));
  let toe = -0.02 * B.she; q.turns = vec4f(toe, -toe, vec2f(0.2 * B.grown + 0.04 * B.she - 0.5 * w.fold));
  q.hips.y -= 0.02 * B.leg * hill(0.0, 0.14, 0.5, B.gone);
  return q;
}

// THE RUN: a row of leaps, said as FOUR DRAWINGS of one (the landing, the low, the off, the flight). The whole body lies into its
// speed in all four.
// The unsupported part of a step lasts the stride period times (half a stride less stance).
// The pelvis rises g t² / 8 between push and catch. Each sole eases off and on at ground speed.
fn runAir(f: f32) -> vec2f {
  let st = standsFor(1.0); let flight = 0.5 - st; let phase = fract(2.0 * f) * 0.5;
  let duration = flight * B.stride / max(B.speed, legFree());
  let rise = (9.8 / 8.0) * duration * duration * (1.0 - 0.85 * B.heft);
  let x = saturate((phase - st) / flight); let arc = 4.0 * x * (1.0 - x);
  // The stance parabola meets the flight at the same height and speed on both ends.
  let y = min(phase / st, 1.0);
  return rise * vec2f(arc * arc, arc - 4.0 * y * (1.0 - y) * st / flight);
}
// (one foot of a run, as walkFoot says a walk's: pushed off by its toes, its heel folded up behind, its knee brought through ahead, the higher the faster they go, and its shin swung out and back down)
fn runFoot(k: f32, on: bool) -> vec4f {
  // (a higher ankle's heel comes off over more of its stand, by its height, and its toes go down less far, by the root of it)
  let hi = max(B.ankle / 0.115, 1.0); let peel = min(0.55 * hi, 0.75);
  let roll = 1.0 - 0.7 * motionAcross(gTo);
  let heel = 0.2 * (1.0 - B.heft) * roll; let push = 0.95 * roll / sqrt(hi);
  if (on) { let p = saturate((k - (1.0 - peel)) / peel); let l = 1.0 - min(k / 0.2, 1.0); return vec4f(0.0, push * p * p - heel * l * l, 0.0, 0.0); }
  // (the swing is one curve of each kind, the least squares of a jog's thigh, knee and foot at 4 m/s and of a sprint's at 10, and between the two between them)
  let k3 = k * k * k; let x5 = k3 * (k * (6.0 * k - 15.0) + 10.0); let s = 2.0 * k - 1.0; let kk = k * (1.0 - k); let w2 = 16.0 * kk * kk; let k1 = 1.0 - k; let k6 = k1 * k1 * k1;
  let jog = mat3x4f(-0.0504, -0.4446, 0.0370, -0.0432, 0.2391, -0.3982, 0.1127, 0.3617, 0.8441, -0.5321, -0.9255, -0.6730); let q = jog + smoothstep(1.2, 3.2, legPace()) * (mat3x4f(0.0192, -0.3685, 0.3256, 0.3071, 0.3948, -0.5455, 0.7910, 1.0161, 0.8979, -1.1721, -2.1146, -0.5516) - jog);
  let by = vec4f(1.0, s, s * s, s * s * s) * q; let much = (1.0 - 0.45 * max(gBack, abs(sin(B.way)))) * (1.0 - 0.65 * B.heft * B.heft * B.heft);
  let turns = 2.0 * push / peel * runDrawn() / (standsFor(1.0) * B.stride) * k * k6 * k6; let toes = mix(push, -heel, x5) + turns + w2 * by.z; let up = max(w2 * by.y * much, 0.0) * B.leg * (1.0 - 0.45 * motionAcross(gTo));
  // (the curves are the ankle's own: it goes from its push to its landing as these two leave it, and the foot's pitch turns under it)
  let ball = avatarBall(B.leg, B.ankle * B.leg); let c = cos(push); let n = sin(push);
  let d = mix(tipped(push, 0.0), tipped(-heel, 0.0), x5) + turns * vec2f(ball * c - B.ankle * B.leg * n, ball * n + B.ankle * B.leg * c) - tipped(toes, up);
  return vec4f(up + d.x, toes, runDrawn() * 4.0 * kk * w2 * by.x + d.y, 0.0);
}
fn runGrown() -> f32 { return max((runDrawn() / B.leg + 1.06) / 2.37, 1.0); }
// (grown: how many times the swing of its run at the pace the run is whole (paced: 1.05) it makes now: its fists swing and its heels
// come up so much farther, the arms the legs' balance)
struct RunWho { ${f32s("spring, machine, bone, pitch, twist, far, grown")} }
${own("gR: RunWho")}
fn runWho() {
  var w: RunWho; w.spring = 1.0 - 0.85 * B.heft;
  w.machine = B.machine * (1.0 - max(broad(), B.heft)); w.bone = bony();
  w.pitch = (0.20 + 0.08 * B.heft - 0.1 * w.bone) * (1.0 - 0.6 * w.machine);
  w.twist = armDrive() * 0.9 * (1.0 - 0.1 * w.machine) * (1.0 + 0.25 * w.bone);
  // (a grown chest turns 22 degrees each way; a heavy one less)
  w.pitch += 0.015 * B.he - 0.02 * B.she; w.twist *= (1.0 - 0.15 * B.grown) * (1.0 - 0.35 * B.heft) * (1.0 + 0.06 * B.she + 0.03 * B.he);
  w.grown = runGrown(); w.far = (0.28 + 0.72 * w.grown) * (1.0 - 0.06 * B.she + 0.05 * B.he);
  gR = w;
}
// (a grown arm goes about its shoulder as one piece bent at the elbow: how far ahead of the chest's plumb the upper arm is and how far behind, how far the elbow is bent there, by how fast they go; a hand's place by that, up and ahead, and its reach by the way)
fn runArm(z: vec4f) -> mat3x4f {
  let fast = smoothstep(1.3, 3.2, legPace()); let c = clamp((z - 0.1785) / 0.2735, vec4f(-1.0), vec4f(1.0));
  // The elbow opens behind the hip and folds in front of the ribs, a quarter turn at passing.
  // Swing about the shoulder through a quarter turn at a jog and a third at a sprint.
  let u = -PI / 16.0 + mix(PI / 4.0, PI / 3.0, fast) * (1.0 - 0.06 * B.she + 0.05 * B.he) * armDrive() * c;
  let b = PI * (0.5 + c / 12.0) * mix(0.72, 1.0, armDrive());
  let upper = boneLong(6u) / B.arm; let lower = 1.0 - upper;
  let y = -upper * cos(u) - lower * cos(u + b); let ahead = upper * sin(u) + lower * sin(u + b);
  return mat3x4f(y, ahead, y * y + ahead * ahead);
}
// A RUN'S FISTS: their places from the shoulder in the chest's own frame. A fist that passes the hip goes round it; a bony hand drops.
fn runHand(h: mat3x4f) -> mat3x4f {
  let w = gR; let wide = max(B.hang - 0.14, 0.0); let grown = B.grown > 0.0; var back = vec4f(0.0); var over = back; var arm: mat3x4f;
  var x = 0.2 + (h[0] - 0.2) * w.far * 0.95 + (0.025 * B.he - 0.015 * B.she); var y = -0.55 + (h[1] + 0.55) * w.far * 0.95 + 0.03 * B.she; var z = 0.24 + (h[2] - 0.24) * w.far * 0.95 - 0.015 * B.she;
  // (a grown elbow drives back and out, its hand beside the hip, and over it where the hips are wide)
  if (grown) { arm = runArm(h[2]); x = 0.2 + (h[0] - 0.2) * 0.95 + 0.025 * B.he - 0.015 * B.she; y = arm[0]; z = arm[1]; back = 1.0 - smoothstep(vec4f(-0.1), vec4f(0.2), z); over = 1.0 - smoothstep(vec4f(0.1), vec4f(0.4), z); }
  x -= 0.05 * back; y += 0.75 * wide * over; let round = (B.hang + 0.05 - 0.12 * (B.hang - wide) * back - 0.5 * wide * over) * (1.0 - smoothstep(vec4f(0.05), vec4f(0.3), z)); let d = x - round; x = 0.5 * (x + round + sqrt(d * d + 0.0036));
  // (as far from its shoulder as its elbow's bend says, however wide it goes)
  if (grown) { x -= 0.1 * smoothstep(vec4f(0.2), vec4f(0.42), z); let to = sqrt(max(arm[2] - x * x, vec4f(0.05))) / sqrt(y * y + z * z); y *= to; z *= to; }
  return mat3x4f(x + 0.08 * w.bone, y - 0.12 * (1.0 - smoothstep(vec4f(-0.2), vec4f(0.5), z)) * w.bone, z);
}
// A loose curl for the arm drive. Keep the thumb and index finger
// freer than the outer fingers, including on the first airborne frame.
fn runGrip() -> vec3f {
  return mix(vec3f(0.37, 0.43, 0.55), vec3f(${HUNG}), bony());
}
fn run() -> Pose {
  runWho(); let f = vec2f(fract(B.step), fract(standsFor(1.0) - B.step)); var q: Pose;
  let at = f + (0.03 * B.heft - 0.03 * gR.spring) * sin(2.0 * TAU * f + 0.5 * PI); let sh = goneBack(shares(at.x), shares(at.y)); let U = sh[0] + sh[1]; let D = sh[0] - sh[1]; let w = gR; let one = dot(U, vec4f(1.0));
  // THE FOUR DRAWINGS: bow (more or less than its pitch), tw (how far the left shoulder is turned back), the hips' height (legs), which foot bears, roll (the chest tipped to the right), each fist
  let all = w.pitch + (vec4f(-0.004, 0.026, 0.0, -0.022) + vec4f(0.0125, 0.0375, 0.0125, -0.0125) * B.heft) * (1.0 - w.machine); let tw = dot(D, vec4f(0.159, -0.229, -0.452, -0.504)) * w.twist; let high = vec4f(-0.068) + vec4f(-0.0075, -0.0625, -0.1075, -0.0525) * B.heft + vec4f(0.0, 0.03 * w.machine, 0.0, 0.0);
  // Share the run's pitch between hips and chest, with the pelvis tucked under them.
  let live = B.grown * (1.0 - w.machine); let tucks = live * (0.1 + 0.05 * B.she); let list = 0.035 * B.she * (1.0 + 0.4 * gHers) * dot(D, vec4f(0.9, 1.0, 0.3, -0.5));
  // (its shoulders tip toward the arm that is ahead, the head staying level over them)
  let tips = dot(D, vec4f(-0.0456, -0.0253, 0.0098, 0.0392)) * (1.0 + (1.2 + 1.6 * smoothstep(1.0, 1.8, legPace()) * (1.0 - gBack)) * (1.0 - w.machine)) * (1.0 - 0.5 * w.machine);
  q.hips = vec3f(dot(D, vec4f(0.7, 1.0, 0.4, -0.2)) * 0.01 * B.she * B.leg, dot(U, gStand.hips.y + (high + FOOT_GIVES) * B.leg) + runAir(f.x).y, gStand.hips.z * one); q.weight = dot(D, vec4f(0.173, 0.087, -0.05, -0.158)); q.stretch = gStand.stretch * one;
  q.lean = vec3f(dot(U, gStand.lean.x + 0.27 * all - tucks), 0.1 * tw, list); q.chest = vec3f(dot(U, gStand.chest.x + 0.73 * all + 1.2 * tucks), 0.9 * tw, tips - 1.1 * list); q.head = vec3f(dot(U, gStand.head.x - 0.8 * all), -0.85 * tw, -0.8 * tips);
  let L = runHand(mat3x4f(0.21, 0.129, 0.174, 0.159, -0.664, -0.565, -0.382, -0.34, 0.147, 0.368, 0.452, 0.415)); let R = runHand(mat3x4f(0.121, 0.146, 0.283, 0.309, -0.562, -0.714, -0.684, -0.673, 0.27, 0.097, -0.037, -0.095)); ${sides("q.hand@ = both(sh[0], @, sh[1], ~);")}
  q.gripL = one * runGrip(); q.gripR = q.gripL;
  q.bends = vec4f(0.45 * B.grown * smoothstep(vec2f(0.2), vec2f(-0.1), ${pair("q.hand@.z")}), 0.0, 0.0);
  return q;
}

// COMING TO REST, over HALTS beats: the feet stand where the going left them and step home in turn.
const HALTS = ${HALTS}.0;
// (where a foot stands as the going ends here: on its spot; one in the air is set down toward where it was going)
fn haltStood(e: u32) -> vec2f {
  let t = trodAt(e); let at = spotOf(e); if (t.on) { return at; } let run = side2(gAs, e);
  return mix(at, comesTo(e, run) - gTo * (leads(run) * 0.75 * (1.0 - t.k)), smoothstep(0.0, 0.25, t.k));
}
// (how far each foot has come home, rest beats after a stop: the foot further behind steps home at once, then the other)
fn haltHome(rest: f32, leftBehind: f32) -> vec2f {
  let first = smoothstep(0.0, 0.3, rest); let second = smoothstep(0.2, 0.5, rest);
  // (feet that stand all but beside each other take turns evenly: which is behind is no switch, for both creep on as they come to rest)
  return mix(vec2f(second, first), vec2f(first, second), leftBehind);
}
fn halt(p_: Pose) -> Pose {
  // (one who goes again within a third of a second goes from how far they had come home)
  let rest = select(B.rest, stoodFor() * (1.0 - smoothstep(0.0, 0.3, B.gone)), briefly());
  let p = p_; var q = p; let st = gStand; let l9 = haltStood(0u); let r9 = haltStood(1u); let jl9 = joint(14u); let jr9 = joint(17u);
  let L = vec3f(l9.x - jl9.x, 0.0, l9.y - jl9.z); let R = vec3f(jr9.x - r9.x, 0.0, r9.y - jr9.z);
  let came = haltHome(rest, smoothstep(-0.03 * B.leg, 0.03 * B.leg, dot(r9 - l9, gTo))); let sL = came.x; let sR = came.y;
  // (each is lifted, and the weight goes off it, by how far it has to come: one that is all but home is no step, and bends no knee)
  let far = min(${pair("length((@ - p.foot@).xz)")} / (0.4 * B.leg), vec2f(1.0));
  ${sides("q.foot@ = mix(@, p.foot@, s@) + vec3f(0.0, (0.006 + 0.06 * far.#) * B.leg * sin(PI * s@), 0.0);")} { let points = mix(gFeet, p.turns.xy, vec2f(sL, sR)); q.turns = vec4f(points, p.turns.zw); } q.toes = p.toes * came;
  let home = min(sL, sR);
  let stood = smoothstep(0.9, 1.5, rest);
  q.weight = p.weight * stood + 0.7 * (far.y * sin(PI * sR) - far.x * sin(PI * sL));
  // The gait already fades into this pose. Let the feet take the weight once, without a second swing of the arms or spine.
  q.hips = mix(st.hips, p.hips, stood);
  q.lean = mix(st.lean, p.lean, home); q.chest = mix(st.chest, p.chest, home); q.head = mix(st.head, p.head, home);
  return q;
}

// A suspended leg swings from the pitched pelvis. Ask for its ankle
// in that frame, undoing the toe pivot the foot pass applies to a shoe.
// Otherwise pointing a swimmer's toes draws both heels toward the hips.
fn freeFoot(e: u32, hips: vec3f, lean: vec3f, toe: f32, offset: vec3f) -> vec3f {
  let ul = 12u + 3u * e; let root = joint(1u);
  let hip = root + hips + ryzx(lean) * (joint(ul) - root);
  let tip = tipped(toe, B.leg);
  let at = (hip - joint(ul + 2u) - vec3f(0.0, B.leg + tip.x, tip.y)) * vec3f(sideOf(e), 1.0, 1.0);
  return at + B.leg * offset;
}

// ONE WHO IS BORNE (a game holds them up, or they fly on slowly): they hang from the air, their feet behind them
fn hover(p_: Pose) -> Pose {
  let p = p_; var q = p;
  let way = motionFlight(gTo, legPace()); let go = length(way.xy);
  let pulse = sin(wave(1.6) + TAU * B.dice); let lead = select(-1.0, 1.0, B.dice > 0.5);
  q.hips.y += (0.34 + 0.025 * pulse) * B.leg;
  q.stretch += 0.05 * go;
  q.weight = 0.0;
  let lie = motionProne(way); let left = motionBorne(way, gBow);
  q.lean += vec3f(motionProne(left), 0.0, -0.32 * way.x);
  q.chest += vec3f(-0.25 * lie + 0.18 * way.z, -0.13 * lead * way.y, 0.1 * way.x);
  q.head += vec3f(-0.68 * lie, 0.13 * lead * way.y, 0.19 * way.x);
  q.toes = vec2f(0.8 + 0.27 * go + 1.21 * way.z);
  ${sides("q.foot@ = freeFoot({0u|1u}, q.hips, q.lean, q.toes.#, motionTrail({1.0|-1.0}, lead, left, pulse)); q.hand@ = motionFloat({1.0|-1.0}, lead, way, pulse, B.hang);")}
  q.gripL = vec3f(${HUNG}); q.gripR = q.gripL;
  q.bends = vec4f(0.0); q.turns = vec4f(0.0);
  return q;
}

// HOW A BODY MOVES: its stand, with as much of its going laid over it as its pace over the last third of a second says, and the
// weight of its way: it leans ahead into a start, back against a stop and into a bend.
// IN A LIQUID it treads, upright, its hands sculling and its feet round under it; and lies into its way as it goes, down it or up it
// as it goes down or up: an arm after the other, over and under, the trunk rolling to the arm that reaches, the feet beating.
// (its strokes a second, by how fast it goes on and up)
fn strokes(rise: f32) -> f32 { return mix(0.5, 0.95, smoothstep(0.15, 0.8, length(vec2f(B.speed, rise)) / legFree())) / B.beat; }
fn swim() -> Pose {
  var q: Pose; let leg = B.leg; let v = vec3f(gTo * B.speed, gRise) / legFree(); let swim = motionSwim(v);
  let a = TAU * (gStroke.x - B.ago * gStroke.y); let roll = swim.y * cos(a);
  let L = motionPitch(v, swim) - gBow;
  // Lift the hips as the body goes prone. Rising head first leaves the
  // legs beneath the swimmer, instead of bringing them through the surface.
  let prone = swim.y * smoothstep(0.0, 1.2, L + gBow);
  q.hips = vec3f(0.0, mix(-0.12 * leg - gSunk, gLies - 0.15 * leg, prone) + 0.023 * leg * sin(2.0 * a), -0.1 * leg * prone);
  q.lean = vec3f(L, -0.13 * roll, -0.18 * swim.x);
  q.chest = vec3f(-0.09 * prone, -0.29 * roll + 0.08 * swim.x, 0.06 * swim.x);
  let breath = smoothstep(0.15, 1.0, -sin(a)) * prone;
  q.head = vec3f(-0.12 - 0.33 * prone + 0.2 * swim.z, 0.42 * roll + 0.57 * breath + 0.16 * swim.x, 0.1 * swim.x);
  q.stretch = 0.04 * prone;
  q.toes = vec2f(0.5 + 0.6 * swim.y + L - 0.16);
  ${sides("q.hand@ = motionStroke(a{| + PI}, {1.0|-1.0}, swim); q.foot@ = freeFoot({0u|1u}, q.hips, q.lean, q.toes.#, motionKick(a{| + PI}, {1.0|-1.0}, swim, L));")}
  q.carried = vec2f(1.0);
  // Cup the palm through the pull, then let the fingers uncurl on entry.
  ${sides("q.grip@ = vec3f(0.15, 0.09, 0.14) + vec3f(0.04, 0.06, 0.08) * (0.5 + 0.5 * swim.y * sin(a{| + PI}));")}
  return q;
}
// ON A FACE IT CLIMBS each hand and foot holds a place of the rock (lib/motion/climb), kept in its own frame: left of its middle, over its floor, ahead (avatarWent).
// (how far its limbs reach; its pace by that; and where a limb's hold is as it passes by it. e: the left hand, the right, the left foot, the right)
fn climbReach(leg: f32, arm: f32) -> f32 { return min(0.6 * leg, 0.9 * arm); }
fn climbPace(going: vec2f, leg: f32, arm: f32) -> vec4f { return motionClimb(going, climbReach(leg, arm), sqrt(leg / 9.8)); }
fn climbHome(e: u32, leg: f32, arm: f32) -> vec2f {
  let at = joint(6u + 3u * e); let s = select(-1.0, 1.0, (e & 1u) == 0u); return select(vec2f(at.x + 0.08 * s * leg, at.y - 0.75 * leg), vec2f(at.x + 0.06 * s * arm, at.y + 0.42 * arm), e < 2u);
}
fn holdOf(e: u32) -> vec4f { return motionSaid[gBones - OWN_ROWS + HOLD_AT + e]; }
// (how much a hand has its hold: none of one lower than its arm reaches with the trunk leant over it, twice the arm under its shoulder; all of one 1.7 arms under it or higher)
fn climbHeld(e: u32) -> f32 { let sh = jointY(6u); return smoothstep(sh - 2.0 * B.arm, sh - 1.7 * B.arm, holdOf(e).y); }
// (how far the rock is before its hips and before its shoulders: where none is told, half its thing)
fn climbWalls(kept: u32, half: f32) -> vec2f { let t = ${hold(5)}.xy; let hips = select(half, t.x, t.x > 0.0); return vec2f(hips, select(hips, t.y, t.y > 0.0)); }
fn climb() -> Pose {
  var q = gStand; q.bends = vec4f(0.0); q.turns = vec4f(0.0); let leg = B.leg; q.carried = vec2f(1.0); q.toes = vec2f(-0.15); let c = TAU * (gStroke.x - B.ago * gStroke.y);
  let hl = holdOf(0u); let hr = holdOf(1u); let fl = holdOf(2u); let fr = holdOf(3u); let off = sin(PI * saturate(vec4f(hl.w, hr.w, fl.w, fr.w)));
  // (its trunk lies as the rock before it does, two fifths of a leg off it; it turns and rises to the hand that reaches, and goes over the foot that bears)
  let walls = climbWalls(gBones - OWN_ROWS, gWall); var lies = clamp(atan2(walls.y - walls.x, jointY(6u) - jointY(1u)), -0.5, 0.8);
  // (its trunk leans in over hands that hold under its shoulders, as it presses up over a lip: by how far under them their holds are (hy, their mean over its floor; sh9, its shoulders'), a radian at most, and four tenths of it as its feet come level with the lip)
  let hy = 0.5 * (hl.y + hr.y); let sh9 = jointY(6u); lies = max(lies, min(1.0, 1.25 * atan2(max(sh9 - hy, 0.0), sh9 - jointY(1u))) * mix(0.4, 1.0, smoothstep(0.0, sh9 - 1.7 * B.arm, hy)) * step(1.0e-3, hy)); let way = vec2f(gAside, gRise); let goes = smoothstep(0.1, 0.5, length(way)); let dir = mix(vec2f(0.0, 1.0), way / max(length(way), 0.01), goes);
  // While reaching sideways, shift over the hand and foothold that
  // remain on the face. A fixed grip stays where the wall put it.
  let hand = cos(c) * dir.y + abs(dir.x) * (off.y - off.x);
  let foot = sin(c) * dir.y + abs(dir.x) * (off.w - off.z);
  q.hips = vec3f(0.05 * leg * foot, (-0.03 - 0.025 * goes * cos(2.0 * c)) * leg, clamp(walls.x - 0.4 * leg * (1.0 + 0.3 * B.heft), -0.3 * leg, 0.5 * leg));
  q.lean = vec3f(lies + 0.05, 0.0, -0.07 * foot); q.chest = vec3f(0.0, -0.16 * hand, 0.12 * hand); q.head = vec3f(-0.3 * dir.y - 0.5 * lies, 0.1 * hand + 0.45 * dir.x, -0.06 * hand);
  let shoe = 0.15 * leg; let l = joint(14u); let r = joint(17u);
  q.footL = vec3f(fl.x - l.x, fl.y - l.y, fl.z - shoe - 0.12 * leg * off.z - l.z); q.footR = vec3f(r.x - fr.x, fr.y - r.y, fr.z - shoe - 0.12 * leg * off.w - r.z);
  // (a hand that has let go hangs plumb under its shoulder, a little before it, however the trunk leans)
  let on = vec2f(climbHeld(0u), climbHeld(1u)); let free = vec3f(0.15, -0.8 * cos(lies), 0.1 + 0.8 * sin(lies)); ${sides("q.hand@ = mix(free, vec3f(0.2, 0.6, 0.4), on.#);")}
  // (a foot on the face is braced on it, toes up by half a radian; one on a top, further out than its hands' holds, or on the ground yet, stands flat)
  q.toes = mix(vec2f(-0.15), vec2f(-0.6), (vec2f(1.0) - smoothstep(vec2f(0.03 * leg), vec2f(0.1 * leg), vec2f(fl.z, fr.z) - vec2f(min(hl.z, hr.z)))) * smoothstep(vec2f(1.5 * l.y), vec2f(3.0 * l.y), vec2f(fl.y, fr.y)));
  // (a hand on a hold under its shoulder presses on it flat, its fingers out; one over it grips)
  let flat9 = vec2f(1.0) - smoothstep(vec2f(sh9 - 0.6 * B.arm), vec2f(sh9), vec2f(hl.y, hr.y)); ${sides("q.grip@ = mix(q.grip@, mix(mix(vec3f(0.3, 0.4, 0.45), vec3f(0.06), flat9.#), vec3f(0.1), off.#), on.#);")}
  return q;
}
// ONE WHO SITS (avatar.sit: acts.js): the weight on the seat, the trunk easy over it, each thigh as level as the seat's height leaves it, each foot flat on the floor, where it stood of one who sat down onto a seat behind them (avatar.aft: how far behind their thing's middle their hips then lie) and where the leg comes down to it of one who rides, and hung from the knee
// where the seat is higher than that; on a low seat and on the ground the knees are up, or, of one in a skirt, the legs out before them. SIT_BENDS: the cosine of a knee, 95 degrees; SIT_SKIRT: of one in a skirt on the ground, 168. In a skirt the knees are together, and of a woman in swimwear.
const SIT_BENDS = -0.0872; const SIT_SKIRT = -0.978;
// A two-bone chain in its bend plane. The first coordinate is along the reach, the second toward the knee or elbow.
fn limbBend(d: f32, upper: f32, lower: f32) -> vec2f {
  let along = (upper * upper - lower * lower + d * d) / (2.0 * max(d, 1e-4));
  return vec2f(along, sqrt(max(upper * upper - along * along, 0.0)));
}
fn kneeAxis(s: f32) -> vec3f { return vec3f(1.0, 0.0, -s * 0.12); }
// Share a planted turn between hip and ankle. A boot still on the old
// heading cannot drag the knee all the way round with it.
fn kneeHinge(hip: f32, foot: f32, s: f32) -> vec3f { return ry(hip + 0.5 * motionRound(foot - hip)) * kneeAxis(s); }
fn kneeOff(lx: vec3f, hinge: vec3f) -> vec3f { return normalize(across(cross(lx, hinge), lx)); }
fn sitsLow(high: f32) -> f32 { return 1.0 - smoothstep(0.1, 0.45, high / B.leg); }
fn sitTurns() -> vec4f { return vec4f(vec2f(0.12, -0.12) * select(mix(1.0, -2.5, gTogether), 5.0, gStride > 0.0) + gLegs.x, 0.0, 0.0); }
// (gLegs: how far their legs are turned from the way they face, and how far ahead their hips are: sits.js. The hips turn with them, so what hangs from the waist lies on them as on anyone's, and the chest turns back by as much: from there up they face as they were set)
struct SitLeg { hip: vec3f, knee: vec3f, ankle: vec3f, hangs: f32, out: f32, shut: f32, aside: f32, lounges: f32, over: f32 }
// (the two legs of the pose that sits, as sit found them: a hand on a thigh lies on that one)
${own("gSitL: SitLeg, gSitR: SitLeg")}
// (WHOSE BELLY AND THIGH TOGETHER ARE DEEPER THAN THE THIGH IS LONG have no room before them for a knee that is up: on the ground their legs lie out before them and apart, under the belly, each thigh as level as on a chair, and they sit as upright as there, their hands beside it: how far. Who is held sits as they did)
fn legsLie() -> f32 { return select(0.0, (1.0 - gTogether) * smoothstep(1.2, 1.3, (gBelly + gThigh.w) / length(joint(13u) - joint(12u))), gEase > 0.5); }
fn sitLeg(e: u32) -> SitLeg {
  let s = sideOf(e); let ul = 12u + 3u * e; let hipJ = joint(ul); let kneeJ = joint(ul + 1u); let ankJ = joint(ul + 2u); let a = length(kneeJ - hipJ); let b = length(ankJ - kneeJ); let ankH = ankJ.y;
  // (a thigh whose knee is up lies on none of it: they sit on the flesh under the hip joint alone, as high as that is drawn on 140 builds, by how long and how thick their legs are. Of one the guard holds, a heavy thigh is no seat then by half of what it is thicker by)
  let low = sitsLow(gSeat.x + gThigh.z - gSeat.y - ankH) * (1.0 - gTogether); let lain = low * legsLie(); let raised = low - lain;
  let low9 = mix(gThigh.z - 0.5 * max(gThigh.w - 0.11 * B.leg, 0.0), 0.044 * (a + b) + (0.18 + 0.06 * B.he - 0.06 * B.she) * gThigh.w, gEase); let hip = vec3f(hipJ.x, gSeat.x + mix(gThigh.z, low9, raised), gBacks - gAft); let drop = hip.y - gSeat.y - ankH; let out = gTogether * (1.0 - smoothstep(0.1, 0.4, drop / B.leg)); let chord0 = sqrt(a * a + b * b - 2.0 * a * b * mix(SIT_BENDS, SIT_SKIRT, max(out, lain))); let hangs = step(0.92 * chord0, drop); let tread8 = ${row("21u + e", "gBones - OWN_ROWS")}.y * ${row(20, "gBones - OWN_ROWS")}.z * sitsLow(drop); let down8 = drop - tread8; /* (EACH FOOT OF ONE WHO SITS LOW LIES ON THE GROUND THAT IS UNDER IT, avatarGround's foothold, and not on the level of where they sit: on a hillside the heels of legs laid out down it hung 14 cm over the grass, and up it were in it. A foothold of one who sits is told from their feet's floor, sit's own: whom their game holds a hand over the ground or in it rests on it as anyone, and one set on a wall's top has their legs on that) */ /* (ONE WHO SAT DOWN ONTO A SEAT BEHIND THEM, gAft: the foot stays where it stood, and the knee lies by the two bones between it and the hip; how near a leg folds and how far it reaches is the legs' own solve's) */ /* (AND A SKIRT'S OWN SIT IS ITS OWN WHEREVER ONE SITS LOW, out: there the legs lie out before them as the pose that sits lays a skirt's, and the feet go to where that lays them as the hips go down. Nobody in a skirt is folded knees up by a foot that stayed) */ let chord9 = select(chord0, mix(length(vec2f(down8, ankJ.z - hip.z)), chord0, max(out, lain)), gAft > 0.0 && hangs < 0.5);
  // (THEY SIT AS THEY STAND, EACH THEIR OWN WAY. On the ground one lounges: the leg they stand on out before them, the hand of that side set down behind them, and the other knee up under its hand; another has both knees up over feet that stay. On a chair the foot of the leg they stand on is drawn in and the other set out; a foot that stands where it stood stays. over: one in no skirt who sat down onto a chair as the feminine set does and is no heavy one has the knee of the leg they do not stand on laid over the other)
  let mine = step(0.0, s * gSide); let lounges = gEase * raised * step(0.5, gOwn); let sets9 = gEase * (1.0 - gTogether) * (1.0 - hangs) * mix(mix(0.07, -0.1, mine) * step(gAft, 0.0), mix(-0.06, 0.34, mine) * lounges, raised) * (0.7 + 0.6 * gOwn);
  // (a leg that lies out to a side reaches less far ahead by that: apart, how far out each foot goes, in legs)
  let apart = 0.05 + 0.05 * B.he + 0.22 * lain; let out8 = apart * lain * B.leg; let far9 = min(sqrt(max(chord9 * chord9 - down8 * down8 - out8 * out8, 0.0)) + sets9 * B.leg, sqrt(max(max(0.97 * (a + b) * (a + b), chord9 * chord9) - down8 * down8, 0.0))); let chord = length(vec3f(down8, far9, out8)); let over = B.she * gEase * step(0.0, gAft - 0.01) * (1.0 - gTogether) * (1.0 - raised) * (1.0 - hangs) * step(gThigh.w, 0.135 * B.leg);
  // (the knees of a feminine sit are nearer and lean together to the side of the foot they do not stand on; a masculine one's are further apart)
  // (and on the ground in a skirt, one that comes round to itself (hangs.js shutOf: no open coat and no sash, whose wearers sit as anyone in trousers), they sit to one side: the legs aslant, the ankles crossed, the shin of the leg they stand on over the other's, where they cross (as far up from the ankle as 0.15 of the knee's way out is of the way to it), by as much as both are thick as they are dressed: a lifted foot of the other leaves a tip of a long hem out beside them, the trunk over a hand set down behind their other side: sat, sit, wristSit)
  // (shut: and wherever one sits with the knees together the feet come together too: where each stayed as it stood it held the knees apart)
  let shut = max(max(out, lain), gTogether * gEase); let aside = out * gEase;
  // A closed hem holds the knees near each other. When two dressed
  // shins would be wider than that stance, lay them side by side.
  // Crossing needs the full lift. Interpolating it with side-by-side
  // ankles sinks the two dressed shins through each other.
  let cross9 = step(2.0 * gShin, abs(hip.x));
  let slant = (0.02 * B.she * (1.0 - hangs) + 0.15 * aside) * B.leg * -gSide; let wide = mix(hip.x + s * apart * B.leg * (1.0 - hangs), mix(0.65 * hip.x, mix(s * max(abs(hip.x), gShin), 0.42 * hip.x, cross9), out), max(gTogether, 0.3 * B.she)); let far = far9;
  // (the knee over the line from the hip to the ankle)
  let line = vec3f(0.0, -down8, far) / max(chord, 1.0e-3); let up = vec3f(0.0, line.z, -line.y); let along = (a * a - b * b + chord * chord) / (2.0 * chord); let off = sqrt(max(a * a - along * along, 0.0));
  var knee = hip + line * along + up * off; var ankle = hip + vec3f(0.0, -down8, far);
  if (hangs > 0.5) { knee = hip + a * vec3f(0.0, -0.1564, 0.9877); ankle = knee + b * normalize(vec3f(0.0, -1.0, 0.07 * s - 0.1)); }
  if (gStride > 0.0) { // (ASTRIDE an animal's back, sits.js: each thigh over its side, down and ahead, the shin down along it, the foot no lower than the ground)
    let side9 = clamp((gStride + 0.5 * gThigh.w - abs(hip.x)) / a, 0.2, 0.8); knee = hip + a * vec3f(s * side9, vec2f(-0.55, 0.835) * sqrt(1.0 - side9 * side9)); ankle = knee + b * normalize(vec3f(-0.12 * s, -1.0, -0.22)); ankle.y = max(ankle.y, hip.y - down8); return SitLeg(hip, knee, ankle, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  }
  knee.x = mix(hip.x, wide, 0.8 - 0.3 * lain) + 0.4 * slant; ankle.x = select(wide + slant, mix(ankJ.x, wide + slant, shut), gAft > 0.0 && hangs < 0.5) - 1.15 * aside * cross9 * wide; let shin9 = normalize(vec2f(knee.y - ankle.y, knee.z - ankle.z)); let over9 = aside * cross9 * 2.0 * gShin * (1.0 + 0.15 * wide / mix(hip.x, wide, 0.8)) * mine; ankle.y -= over9 * shin9.y; ankle.z += over9 * shin9.x;
  // (the knee that is laid over the other: over it by both knees' flesh, its shin across the other's and its foot hung)
  if (over > 0.0 && mine < 0.5) { let to = vec3f(-s * 0.35 * wide - hip.x, 1.9 * gThigh.y + knee.y - hip.y, 0.0); knee = hip + vec3f(to.xy, sqrt(max(a * a - dot(to.xy, to.xy), 0.0))); ankle = knee + b * normalize(vec3f(-s * 0.3, -1.0, 0.42)); }
  let turns = ry(gLegs.x); let seat = vec3f(0.0, 0.0, gBacks - gAft); return SitLeg(seat + turns * (hip - seat), seat + turns * (knee - seat), seat + turns * (ankle - seat), hangs, max(out, lain), shut, aside, lounges, over);
}
fn sit() -> Pose {
  var q = gStand; ${BOTH} { let x = sitLeg(e); ${only("gSit@ = x;")} } let l = gSitL; let r = gSitR; let ankL = joint(14u); let ankR = joint(17u); let leg = B.leg; let low = sitsLow(l.hip.y - gSeat.y - ankL.y) * (1.0 - legsLie()); let life = lives();
  q.bends = vec4f(0.0); q.turns = sitTurns(); q.carried = vec2f(1.0);
  q.hips = vec3f(0.0, l.hip.y - jointY(12u), gBacks - gAft);
  
  // (THEY LIVE AS THEY SIT: they look about as one who stands does and the trunk goes a little after, the weight goes from one side to the other, at times they come forward over their knees and go back, and for a while now and then the toes of the foot that is set out tap. Whom the guard holds breathes and sways as before)
  let e9 = gEase * (1.0 - 0.5 * B.heft); let sways = life * mix(sin(wave(0.37) + B.dice * 20.0), 2.2 * tanh(2.0 * sin(wave(0.42) + B.dice * 17.0)), e9); let looks = life * mix(sin(wave(0.23) + B.dice * 31.0), 2.6 * tanh(1.6 * sin(wave(0.55) + B.dice * 23.0) + 0.8 * sin(wave(0.23) + B.dice * 11.0)), e9);
  let fore = e9 * life * (1.0 - low) * (1.0 - gThick) * smoothstep(0.35, 0.95, sin(wave(0.29) + B.dice * 13.0)); let taps = e9 * life * (1.0 - low) * smoothstep(0.7, 0.9, sin(wave(0.43) + B.dice * 9.0)) * max(sin(wave(11.0)), 0.0);
  // (the back of one who sits against a chair's lies along it: they lean on it no further than it stands, a thick one too)
  let backs = gWalled * (1.0 - low);
  let aside = max(l.aside, l.lounges) * gSide; let tall = 1.0 - 0.1 * B.she * (1.0 - low); q.lean = vec3f(mix(mix(-0.1, -0.26, low) * tall + 0.04 * B.he * (1.0 - low), 0.04, backs) - 0.06 * l.aside - 0.08 * l.lounges + 0.2 * fore, 0.12 * aside + gLegs.x, 0.012 * sways - 0.1 * aside); q.chest = vec3f(mix(mix(0.16, 0.42, low) * tall + 0.05 * B.he * (1.0 - low), 0.06, backs) + 0.1 * fore, 0.03 * looks - 0.1 * aside - gLegs.x, -0.02 * sways + 0.05 * aside); q.head = vec3f(mix(-0.03, -0.12, low) - 0.16 * fore, 0.14 * looks - 0.12 * aside, 0.06 * aside);
  // A planted wrist has a fixed height. Lean the rib cage toward
  // the supporting arm until the shoulder is within its easy reach.
  if (aside != 0.0) {
    let height = l.hip.y - gSeat.y + jointY(6u) - jointY(12u);
    let roll = aside * clamp((height - 0.99 * B.arm) / max(abs(jointX(6u)), 1.0e-3), 0.0, 0.45);
    q.chest.z -= roll; q.head.z += roll;
  }
  q.footL = l.ankle - ankL; q.footR = vec3f(ankR.x - r.ankle.x, r.ankle.y - ankR.y, r.ankle.z - ankR.z);
  // (A LEG THAT LIES OUT BEFORE THEM RESTS ON ITS HEEL: its foot goes back with the shin past half a radian, as far as an ankle gives. Flat on the ground under a level shin it was bent down at a right angle, and a boot to the knee was read as one to the thigh, its ankle as the knee)
  let lies9 = clamp(vec2f(atan2(l.ankle.z - l.knee.z, l.knee.y - l.ankle.y), atan2(r.ankle.z - r.knee.z, r.knee.y - r.ankle.y)) - 0.5, vec2f(0.0), vec2f(0.9)) * (vec2f(1.0) - vec2f(l.hangs, r.hangs));
  let mine9 = vec2f(step(0.0, gSide), step(gSide, 0.0)); q.toes = 0.38 * max(vec2f(l.hangs, r.hangs), l.over * (vec2f(1.0) - mine9)) - 0.2 * taps * (vec2f(1.0) - mine9) * (1.0 - l.over) * (vec2f(1.0) - vec2f(l.hangs, r.hangs)) - lies9; ${sides("{ let up9 = lies9.#; let to9 = ahead2(q.turns.#) * tipped(-up9, 0.0).y; q.foot@ -= vec3f({|-}to9.x, 0.015 * B.leg * sin(up9), to9.y); }")} q.handL = vec3f(0.1, -0.75, 0.4); q.handR = q.handL; /* (over a thigh a hand lies with its elbow by their side, one nearer than the other, turned in by a little and its fingers follow it: it falls away under the first, which closes more for that, and rises under the last ones, which close less; over a raised knee they hang) */ ${sides("{ let on9 = gEase * (1.0 - smoothstep(0.1, 0.6, normalize({l|r}.knee - {l|r}.hip).y)); q.grip@ = mix(vec3f(0.22, 0.2, 0.28), vec3f(0.3, 0.33, 0.24), on9); q.bends.# = -on9 * ({0.5 +|0.9 -} 0.4 * gOwn); }")}/* (the one set down behind them lies flat on what they sit on) */ { let set9 = max(l.aside, l.lounges) * mine9; q.gripL *= 1.0 - set9.x; q.gripR *= 1.0 - set9.y; q.bends *= vec4f(vec2f(1.0) - set9, 0.0, 0.0); }
  return q;
}
// (a hand of one who sits lies on its thigh, its fingers toward the knee: its wrist, and how far its thumb is over its little finger, gRoll, with the way its fingers lie)
fn wristSit(e: u32, S: f32) -> array<vec3f, 2> {
  var l = gSitR; if (e == 0u) { l = gSitL; } /* (one whose knees lie one over the other has both hands on the upper) */ let upper = l.over > 0.0; let mine = step(0.0, sideOf(e) * gSide); if (upper) { if (gSide > 0.0) { l = gSitR; } else { l = gSitL; } } let way = normalize(l.knee - l.hip); let fat = gThick; let up9 = smoothstep(0.1, 0.6, way.y) * (1.0 - l.out * (1.0 - gTogether)); let rest = (mine - 0.5) * gEase * (1.0 - up9) * (1.0 - fat) * (1.0 - gTogether); /* (and as far down as the belly lies on the thighs: gBelly; beside it where it lies over the knees: far9) */ let lies9 = gBelly / max(length(l.knee - l.hip), 1.0e-3) - 0.1; let far9 = saturate(3.0 * (lies9 - 0.84)); let t = select(max(mix(0.56, 0.66, up9) + 0.17 * rest + 0.2 * gEase * fat, min(lies9, 0.84)), mix(0.72, 0.84, mine), upper); let up = normalize(across(vec3f(0.0, 1.0, 0.0), way));
  // (its fingers go down as the thigh does from the hip to the knee: down, the knee as thick as the cloth on its shin: knee9, and by 0.06 more of who is no woman, whose wrist is thicker than their fingers; hers, on thighs that are near, lie on the outer half of them)
  let knee9 = gThigh.y; let down = gEase * (0.06 * (1.0 - B.she) + max(0.89 * gThigh.x - knee9, 0.0) / max(length(l.knee - l.hip), 1.0e-3));
  // (beside a belly it lies on the thigh's outer side, turned as that falls)
  let laid = mix(l.hip, l.knee, t) - up * (1.0 - sqrt(1.0 - 0.42 * far9 * far9)) * gThigh.w + vec3f(sideOf(e) * (0.02 * B.leg * max(B.she, 0.7 * gEase * (1.0 - up9)) + 0.8 * far9 * gThigh.w), 0.0, 0.0) + up * (mix(0.89 * gThigh.x, knee9, saturate(2.0 * t - 1.0)) + (0.024 + 0.018 * up9 + (0.035 + 0.16 * max(-way.y, 0.0)) * gSkirt) * S / ${TALL}); let s = sideOf(e); let sets = max(l.aside, l.lounges) * step(0.0, s * gSide);
  // (and on the ground each forearm lies over its raised knee and the hand hangs before it, its fingers down and in)
  let hung = gEase * up9 * (1.0 - l.over) * sitsLow(l.hip.y - gSeat.y - jointY(14u)); let over = l.knee + vec3f(-0.02 * s * B.leg, gThigh.y + 0.023 * S / ${TALL}, 0.12 * B.leg);
  let to9 = normalize(mix(mix(way - down * up, vec3f(-0.30 * s, -0.18, 0.95), hung), vec3f(0.5 * s, 0.0, -0.85), sets));
  return array<vec3f, 2>(mix(mix(laid, over, hung), vec3f(l.hip.x + s * 0.19 * B.leg, gSeat.y + (${THICK} + 0.02 * (1.0 + B.he)) * distance(joint(${HANDS + 2}u + e * 5u), joint(8u + e * 3u)), l.hip.z - 0.18 * B.leg), sets), vec3f(mix(-0.09 * gEase, 0.7, far9) * (1.0 - hung) * (1.0 - sets) + 0.14 * sets, to9.yz));
}
// (a hand's wrist, its palm on its hold: a palm's half under it, off the rock by a hand's thickness and, on its way to the next, a little more)
fn wristOf(e: u32, S: f32) -> vec3f { let h = holdOf(e); return h.xyz - vec3f(0.0, 0.05, 0.035 + 0.1 * sin(PI * saturate(h.w))) * (S / ${TALL}); }
// A LANDING GIVES: the hips go on down at the speed the body fell at, as deep as that brings them, and come up, the harder the slower.
// hard: that speed over 1 m/s (a step down's), in legs' free speeds (sqrt(9.8 leg)) and 2.2 of them: 0.4 a hop of the
// starter's walk.js, 0.9 its jump, 2.5 a fall of 7 m: 0.14, 0.27 and 0.38 m for a leg of 0.85 m (t: seconds since)
fn gives(t: f32, v: f32) -> f32 {
  let free = 2.2 * legFree(); let hard = (v - 1.0) / free; if (t <= 0.0 || hard <= 0.0) { return 0.0; }
  // (what its knees were bent for it already is of that depth)
  let deep = max(0.46 * B.leg * tanh(0.95 * hard) * (1.0 - 0.2 * B.she + 0.12 * B.he) - 0.045 * B.leg * gLands, 0.002 * B.leg); let low = deep * 2.71828 / v; let w = min(t / low, 1.0); var g = deep * w * exp(1.0 - w);
  // (it comes up as fast as legs bring a body to standing with its feet still on the ground: a half wave whose hardest slowing is the pull of its own weight)
  if (t > low) { g = deep * 0.5 * (1.0 + cos(PI * min((t - low) / (PI * sqrt(deep / 19.6)), 1.0))); }
  return g * step(GRAIN, g);
}
fn settles(p_: Pose, go: f32) -> Pose {
  var p = p_;
  // (each written out, in no loop: Windows' older compiler makes what a loop goes round about twice as long, one turn or three, and these are most of the program)
  if (gSwims > 0.0) { p = blend(p, swim(), gSwims); }
  if (gClimbs > 0.0) { p = blend(p, climb(), gClimbs); }
  if (gSits > 0.0) { let by = gSits; let it = sit(); let was9 = p; p = blend(p, it, by);
    // (SITTING DOWN ONTO A SEAT BEHIND THEM AND GETTING UP FROM IT IS A GOING OF ITS OWN, no fade of two poses, over the 1.2 s down and 1.1 s up the going keeps (sat): a grown person gets up from a chair in one to two seconds and sits down a little slower, and a player waits on it, so the quick end. The hips go back first (there at 0.85 of the way) and down after (from 0.1 of it), the feet where they stand. The trunk comes forward over the feet as the hips go, 0.62 rad at the most, what a rise from a chair folds a trunk by: most of it halfway down, and getting up at 0.28 of the way, the weight over the feet before the hips leave the seat; the head stays up by half of it)
    // (THE FOLD IS A SINE HELD AT NOUGHT AND OVER, TIMES ITS ROOT, and no power of the sine: seated, v is 1, and the sine of PI in single floats is a hair under nought. A power of that is no number on an Adreno 710 and 830, where one who had sat down onto a seat behind them was drawn with no trunk, head or arms)
    if (gAft > 0.0) { let u = gSat; let mid = mix(0.72, 0.5, gDown); let v = pow(u, log(0.5) / log(mid)); let arc9 = max(sin(PI * v), 0.0); let fold = 0.62 * arc9 * sqrt(arc9); p.hips.z = mix(was9.hips.z, it.hips.z, smoothstep(0.0, 0.85, u)); p.hips.y = mix(was9.hips.y, it.hips.y, smoothstep(0.1, 1.0, u)); /* (each foot where the stand has it, a little apart, one a little ahead: moved only by what the leg that sits moves it, nothing where it folds and reaches) */ /* (of a skirt that sits low the stand's stance goes too, as her hips go down: her legs lie together, as the pose lays them; and on a chair the two feet's way apart) */ let st9 = 1.0 - by * vec2f(gSitL.shut, gSitL.out); ${sides("p.foot@ = vec3f(st9.x * was9.foot@.x + by * it.foot@.x, p.foot@.y, st9.y * was9.foot@.z + by * it.foot@.z);")}
      // (THE LEG A HAND LIES ON IS THE LEG AS THE GOING HAS IT NOW: the hip where the hips are, the knee by the two bones to the foot where it stands. A wrist laid on the thigh of the pose that sits, while the hips were still elsewhere, went through the thigh they then had, 12 to 14 cm under where it rests)
      { let thigh9 = boneLong(12u); let shin9 = boneLong(13u); ${BOTH} { var l9 = gSitR; if (e == 0u) { l9 = gSitL; } let hip9 = vec3f(l9.hip.x, jointY(12u + 3u * e) + p.hips.y, p.hips.z); let to9 = vec3f(l9.out * (1.0 - gTogether) * (l9.ankle.x - hip9.x), l9.ankle.y - hip9.y, l9.ankle.z - hip9.z); let far9 = max(length(to9), 1.0e-3); let line9 = to9 / far9; let bend9 = limbBend(min(far9, thigh9 + shin9), thigh9, shin9); var knee9 = hip9 + line9 * bend9.x + vec3f(0.0, line9.z, -line9.y) * bend9.y; knee9.x = l9.knee.x; ${only("gSit@.hip = hip9; gSit@.knee = knee9;")} } }
      p.lean.x += fold; p.chest.x += 0.25 * fold; p.head.x -= 0.5 * fold; /* (the hands lie on their thighs while the thighs are under them, the trunk forward over them: they come onto them from 0.15 to 0.5 of the way, and leave them so; nearer the stand a thigh is steep and a hand hangs beside it) */ let lw = smoothstep(0.15, 0.5, u); ${sides("p.hand@ = mix(was9.hand@, it.hand@, lw); p.grip@ = mix(was9.grip@, it.grip@, lw);")} p.bends = mix(was9.bends, it.bends, lw); /* (between where it hangs and where it lies it goes round the thigh's side: straight from one to the other, a hand that hangs close went through it) */ { let round9 = 0.4 * sqrt(smoothstep(0.0, 0.5, u)) * (1.0 - lw); ${sides("p.hand@.x += round9;")} } /* (and a hand that hangs, hangs down as the world has it while the trunk is forward: before the knees, not along the trunk and behind the hips) */ let hung = 1.2 * fold * (1.0 - lw); let hs = sin(hung); let hc = cos(hung); ${sides("p.hand@ = vec3f(p.hand@.x, p.hand@.y * hc, p.hand@.z - p.hand@.y * hs);")} } }
  // (what a landing gives, less at a run, which takes it into its stride: the trunk folds over it and, of one who stands, over the foot that bears the more; the head stays up, the arms come out and ahead after)
  if (gGave.x + gGave.y > 0.0) {
    let g = gGave * (1.0 - 0.5 * go); let part = g.x / B.leg; let after = g.y / B.leg;
    let on9 = (1.0 - go) * (2.0 * gLead - 1.0); p.hips += vec3f(0.22 * on9 * g.x, -g.x, -0.1 * g.x); p.weight = mix(p.weight, 0.4 * on9, min(3.0 * part, 1.0)); p.lean += vec3f(part, 0.0, -0.35 * on9 * part); p.chest += vec3f(0.6 * after, -0.5 * on9 * after, 0.1 * on9 * after); p.head += vec3f(-1.1 * after, 0.5 * on9 * after, 0.2 * on9 * after); p.stretch -= 0.12 * part;
    let out = vec3f(0.6, 0.35, 0.3) * after; ${sides("p.hand@ += out;")}
  }
  // (how far each foot is through its swing is the step's own, whatever gait its pose has; so is how far the body goes till it lands, which tells its ground)
  { let st = vec2f(standsFor(gAs.x), standsFor(gAs.y)); let f = fract(B.step + vec2f(0.0, 0.5)); let sw = select(vec2f(0.0), max(f - st, vec2f(0.0)) / (vec2f(1.0) - st), go > 0.0); let on = select(vec2f(0.0), (vec2f(1.0) - f) * B.stride, sw > vec2f(0.0)); p.swung = vec4f(p.swung.x + on.x, sw.x, p.swung.z + on.y, sw.y);
    // (a foot that swings while the body gives comes up by what the hips go down, most at the middle of its swing: the leg that passes folds as the one that bears does)
    let g9 = gGave.x * (1.0 - 0.5 * go) * step(0.001, go); if (g9 > 0.0) { ${sides("p.foot@.y += g9 * sin(PI * sw.#);")} } }
  // Only a curved path banks the torso. The stride already carries the pitch of a start and its release.
  let bank = 0.16 * tanh(0.4375 * B.turn * B.speed); let to9 = bank * vec2f(gTo.y, -gTo.x); let hips9 = swungBy(to9, -p.lean.y); let chest9 = swungBy(to9, -p.lean.y - p.chest.y);
  p.hips += vec3f(to9.x, 0.0, to9.y) * (0.3 * B.leg);
  let was9 = p.lean; p.lean += vec3f(0.6 * hips9.y, 0.0, -0.6 * hips9.x);
  p.chest += vec3f(chest9.y, 0.0, -chest9.x) - (p.lean - was9);
  p.head += vec3f(-0.8 * to9.y, 0.0, 0.6 * to9.x);
  { let l9 = gLags * (1.0 - max(max(gSwims, gClimbs), gSits)); p.lean.y += l9.x; p.chest.y += l9.y - l9.x; p.head.y -= l9.y;
    // (the arms go out for as long as the hips have yet to come round: the feet step till then, and a knee that swings round to its next stand comes up where a hand would hang)
    let out9 = 0.22 * abs(l9.x); ${sides("p.hand@.x += out9;")} }
  return p;
}

// (A HAND OF ONE WHO SITS THAT HOLDS A THING, kept clear of their thighs and of the floor. hg: where it is asked, in arms from the shoulder (outward, up, ahead). sh, Rc: the shoulder and the chest's turn in the body's own space. A9, B9: what the going said of their legs. down, in: how far the thing comes under the hand and toward the body
// level: one carried level stands over the thigh where it would come down into it, and is beside it, with what points and hangs, where it would not. No wrist is raised over its shoulder for what stands under it: what is taller than that leans, handLies. SEAT_LEVEL: how far under the hand, of their size, a thing carried level may come and still stand over a thigh; SEAT_GAP: how far off the floor and the thigh a thing is kept, of their size; seatDown, seatIn, seatOver: how far a thing comes under the wrist, toward the body and over the wrist, of the room packed for it, hold.js lapPack. SEAT_FACE: how far under the head's joint their chin stands, and how far over their chin their eyes, of their size. B9's last number, nought or under: how far what is carried level gives way from the thigh for their face, as the going measured it)
const SEAT_LEVEL = 0.35; const SEAT_GAP = 0.012; const SEAT_FACE = vec2f(0.05, 0.11);
fn seatDown(hp: f32, size: f32) -> f32 { return (hp - 256.0 * floor(hp / 256.0)) / 200.0 * size; }
fn seatIn(hp: f32, size: f32) -> f32 { let h = floor(hp / 256.0); return (h - 256.0 * floor(h / 256.0)) / 400.0 * size; }
fn seatOver(hp: f32, size: f32) -> f32 { return floor(hp / 65536.0) / 200.0 * size; }
// THE LEG BESIDE A HAND THAT HOLDS, of one plainly grown who stands or goes with a thing at their side. Where the hand is carried (hold.js planned) stands what it holds off a leg that is straight under its hip joint, as they are dressed. A stand and a gait set that leg's foot out of there,
// and the hand goes out by as much as the leg's line has come nearer the shoulder's than that straight leg stands: softly (ease.js avatarOut), on an arm as long as it hung. leg: the line from its hip joint to its foot: how far out each stands, and how high.
// down: how far under the wrist the thing's foot hangs: the leg is read at that height. rest: how far outside the shoulder joint the hip joint stands on the body at rest, m
fn legHeld(hg: vec3f, s: f32, sh: vec3f, Rc: mat3x3f, leg: vec4f, down: f32, rest: f32) -> vec3f {
  let w = sh + Rc * vec3f(s * hg.x, hg.y, hg.z) * B.arm; let t = saturate((leg.z - w.y + down) / max(leg.z - leg.w, 1.0e-3));
  let x9 = avatarOut(hg.x, hg.x + (mix(leg.x, leg.y, t) - s * sh.x - rest) / B.arm); return vec3f(x9, avatarDown(hg.x, hg.y, x9), hg.z);
}
fn seatHeld(hg: vec3f, s: f32, sh: vec3f, Rc: mat3x3f, A9: vec4f, B9: vec4f, down: f32, inner: f32, cw: f32, size: f32) -> vec3f {
  var w = sh + Rc * vec3f(s * hg.x, hg.y, hg.z) * B.arm; let gap = SEAT_GAP * size;
  let long = max(B9.x - A9.z, 1.0e-3); let t = saturate((w.z - A9.z) / long); let t2 = saturate((w.z + 0.14 * size - A9.z) / long); let top = max(mix(A9.x, A9.y, t), select(0.0, mix(A9.x, A9.y, t2), cw >= 3.0)); let out = s * w.x;
  let level = cw >= 3.0 && down < SEAT_LEVEL * size; if (w.y - down < top + select(0.2 * size, gap, level)) { if (level) { if (out - inner < B9.y) {
      // (stood on the thigh, its top may come up before their face: a knee raised by one who sits on the ground is no lap, and what is carried is carried so the face shows, hold.js planned. By the share the going measured it gives way: half of the way out over the thigh's outer side, half down beside it to where it is carried)
      let way9 = -B9.w; w.x = s * mix(out, max(out, B9.y + inner + gap), saturate(2.0 * way9)); w.y = max(w.y, mix(top + down + gap, w.y, saturate(2.0 * way9 - 1.0))); } } else { w.x = s * max(out, B9.y + inner + gap); } }
  w.y = max(w.y, min(B9.z + down + gap, sh.y));
  var l9 = transpose(Rc) * (w - sh) / B.arm; if (level) { l9.z = max(l9.z, hg.z); } return vec3f(s * l9.x, l9.y, l9.z);
}
// A HAND IS CARRIED where what it holds clears them, and hangs no nearer its side than they stand there as they are dressed. (a hand at the
// waist or over it, and one before or behind them, is clear)
// a hand (outward, up, ahead of its shoulder, in arms) and its arm kept off a trunk that is a thing (avatar.move 16 to 19, hold.js): how far out it stands by the side of an arm a
// third of an arm, two thirds and a whole arm under the shoulder, and how far ahead of the shoulder it goes
fn cleared(h: vec3f, c: vec4f) -> vec3f {
  let y = saturate(-h.y); let out = max(max(c.x * min(y / 0.35, 1.0), c.y * smoothstep(0.35, 0.7, y)), max(c.z * smoothstep(0.7, 1.0, y), 0.1)); let past = smoothstep(c.w, c.w + 0.25, abs(h.z));
  let d = h.x - out; let x = mix(0.5 * (h.x + out + sqrt(d * d + 0.0009)), h.x, past); let q = vec3f(x, h.yz); let l = length(q); let most = max(length(h), 0.97); return q * min(1.0, most / max(l, 1e-4));
}
fn carriedTo(h: vec3f, c: vec4f, land: f32, bow: f32) -> vec3f {
  let low = (1.0 - smoothstep(-0.72, -0.42, h.y)) * land; let deep = h.z / (0.34 + 0.8 * c.x); let wide9 = jointX(6u) / B.arm; let deep9 = (h.z * cos(bow) + h.y * sin(bow)) / max(c.z, 0.05);
  // (of one plainly grown whose hand holds nothing, their body's own round where the hand hangs, ease.js avatarRound: as wide as the hand's bound and their shoulder say, as far ahead as that carry's third number, hold.js. A hand before the thigh comes in by it; one that swings past the hip is held off it.
  // bow: how far the chest that carries the hand is bowed ahead: a hand is said in the chest's frame, and how far before their body it hangs is asked upright)
  let side = mix(c.x * sqrt(max(1.0 - deep * deep, 0.0)), avatarRound(wide9, c.x, deep9), B.grown * step(c.w, 0.99));
  // (a grown arm goes out from its shoulder, as long as it hung: ease.js avatarOut and avatarDown)
  let x9 = mix(h.x, avatarOut(h.x, side), low); let at = vec3f(x9, mix(h.y, avatarDown(h.x, h.y, x9), low * B.grown), h.z); let much = min(fract(c.w) / 0.9, 1.0) * land;
  // (the arm goes on with the gait a little: it is no post. Of one plainly grown who goes, walking or running, the arm that holds goes ahead and back with the gait as before and in toward them not at all: a walk's swing comes in beside the hip at its back end and a run's pump goes across the trunk, and either would take what they hold into them)
  let go9 = (1.0 - gIdle) * B.grown * step(1.0, c.w);
  return mix(at, c.xyz + vec3f(0.06 * (1.0 - go9), 0.1, 0.1) * (h - vec3f(0.2, -0.75, 0.15)) * vec3f(1.0, select(0.0, 1.0, c.w >= 3.0), 1.0), vec3f(mix(much, land, go9), much, much));
}

// A PART THAT COMES LATE. a, b, c: what the pose asked of it now, a beat ago and two beats ago; n: how many beats behind the hips
// it is (0..2); over: how far its own mass carries it past its mark (never by more than a sixth of a radian, or of an arm).
fn lateBy(a: vec3f, b: vec3f, c: vec3f, n: f32) -> vec3f { ${LATE}; }
fn late(a: vec3f, b: vec3f, c: vec3f, n: f32, over: f32) -> vec3f { return lateBy(a, b, c, n) - 0.06 * tanh((a - 2.0 * b + c) * over / 0.06); }
fn late1(${f32s("a, b, c, n, over")}) -> f32 { ${LATE} - clamp((a - 2.0 * b + c) * over, -0.16, 0.16); }
// (how late a link comes where it may be no later than most: it comes to that softly)
fn lateIn(n: f32, most: f32) -> f32 { let r = n / max(most, 1e-3); let r2 = r * r; return n / sqrt(sqrt(1.0 + r2 * r2)); }
// one bone of this body, in its own space: a place p at rest goes to P + R (p - its joint)
fn emit(f: u32, R: mat3x3f, P: vec3f) { if (gDry) { return; } let o = gBones + LAID_AT + 3u * f; ${lay(["R[0], P.x", "R[1], P.y", "R[2], P.z"])} }
// (where bone c is, hung from f: R and P are f's, as laid)
fn hungAt(R: mat3x3f, P: vec3f, f: u32, c: u32) -> vec3f { return P + R * (joint(c) - joint(f)); }
// (four numbers of what a person is from the i-th: avatar.move)
fn heldIn(k: Thing, i: u32) -> vec4f { return vec4f(avatar_move(k, i), avatar_move(k, i + 1u), avatar_move(k, i + 2u), avatar_move(k, i + 3u)); }
struct LaidBone { R: mat3x3f, P: vec3f }
// (A LIMB'S BONE LIES AS WHAT LAYS IT, threads abreast: a leg's line, knee's way, then yaw, toes' pitch and a thigh's width or foot's length; an arm's line and thumb's way, a forearm rolled as its hand turns)
fn laidLeg(f: u32) -> LaidBone {
  let o = gBones + LAID_AT + 3u * f; ${got("a b c")} return LaidBone(aimed(normalize(a.xyz), b.xyz) * ry(c.x) * rx(c.y) * sized(1.0, select(1.0, c.z, f % 3u == 2u)), vec3f(a.w, b.w, c.w));
}
fn laidBone(f: u32) -> LaidBone {
  if (f - 12u < 6u) { return laidLeg(f); }
  let o = gBones + LAID_AT + 3u * f; ${got("a b c")} var R = mat3x3f(a.xyz, b.xyz, c.xyz);
  if (f - 6u < 6u && f % 3u != 2u) { let s = sideOf(f / 9u); let d = vec3f(s * A45, -A45, 0.0); R = limb(s, R[0], normalize(R[1])); if (f % 3u == 1u) { R = R * about(d, motionRoll(quatOf(transpose(R) * mat3x3f(${[3, 4, 5].map((i) => row(i, "o") + ".xyz")})), d)); } }
  return LaidBone(R, vec3f(a.w, b.w, c.w));
}
// (how far a shoulder's joint goes as its hand is at h, its elbow as it falls: lifts.js)
fn shoulderGoes(h: vec3f) -> vec3f { let a = h / max(length(h), 1e-5); let p = handHang(a.x, a.y, a.z, mix(0.5, 1.0, gLimber)); return avatarLifts(h.x, h.y, h.z, p.x, p.y, p.z); }
// Blend from the seated pose once. The pose in the output rows after
// this pass can have additive movement on top. Reading those rows again
// each frame would add the same motion throughout the transition.
fn cameFrom(row: u32, kept: u32, at: vec3f, q: vec4f, r: vec3f, fade: vec2f) -> mat2x4f {
  if (fade.y <= 0.0) { return mat2x4f(vec4f(at, 0.0), q); }
  // When laying bones directly, the two mixer rows are free.
  if (fade.x == 0.0) { motionSaid[kept] = skeletons[row]; motionSaid[kept + 1u] = skeletons[row + 1u]; }
  let A0 = motionSaid[kept + 1u]; let long0 = dot(A0, A0);
  if (long0 <= 0.0) { return mat2x4f(vec4f(at, 0.0), q); }
  let q0 = A0 * inverseSqrt(long0);
  return mat2x4f(vec4f(mix(at, motionPut(motionSaid[kept], A0, r), fade.y), 0.0), normalize(mix(q, select(-q0, q0, dot(q0, q) >= 0.0), fade.y)));
}
// (a bone as the thing has it, whose front is -z: its turn and place)
fn stoodAs(A: mat3x3f) -> vec4f { let q = quatOf(A); return vec4f(-q.x, q.y, -q.z, q.w); }
fn stands(p: vec3f, rise: f32) -> vec3f { return vec3f(-p.x, p.y + rise, -p.z); }
// (an arm's bone, turned to run along \`way\`, its thumb's side to \`thumb\`: at rest an arm runs 45 degrees out and down)
fn limb(s: f32, way: vec3f, thumb: vec3f) -> mat3x3f {
  let t = normalize(across(thumb, way)); let c = cross(way, t); let a = s * A45;
  return mat3x3f(way * a - c * A45, way * -A45 - c * a, t);
}
// AN ARM: the hand is asked first, then the elbow found. reaches(): the arm's line to a hand asked at hg; how far along it the elbow lies, how far off, and the
// wrist; the way the elbow points. An arm comes to its full length softly, never quite. In a body of hinges the way under has half its say.
// faced(): that way for a palm to look along palm, the elbow out or in as strains the arm least (lib/hands). bent(): elbow, wrist and that way.
fn reaches(s: f32, hg: vec3f, swung: f32, a1: f32, a2: f32) -> mat3x3f {
  let Rc = gRc; let all = a1 + a2;
  let dv = Rc * (vec3f(s * hg.x, hg.y, hg.z) * all);
  let l0 = length(dv); let r1 = 0.93 * all; let r2 = 0.995 * all; let past = max(l0 - r1, 0.0) / (r2 - r1);
  let dl = max(min(l0, r1) + (r2 - r1) * past * pow(1.0 + past * past * past, -1.0 / 3.0), max(0.08 * all, abs(a1 - a2))); let ax = select(-Rc[1], dv / max(l0, 1e-5), l0 > 1e-5);
  let elbow = limbBend(dl, a1, a2);
  let falls = handHang(s * dot(ax, Rc[0]), dot(ax, Rc[1]), dot(ax, Rc[2]), mix(0.5, 1.0, gLimber));
  return mat3x3f(ax, vec3f(elbow, dl), spun(normalize(across(Rc * (falls * vec3f(s, 1.0, 1.0)), ax)), ax, s * swung));
}
fn faced(s: f32, R: mat3x3f, palm: vec3f) -> vec3f {
  var pole = R[2];
  if (dot(palm, palm) > 0.0) { let m = vec3f(s, 1.0, 1.0); let a = R[0] * m; let h = pole * m; let n = palm * m; pole = spun(pole, R[0], s * handElbow(a.x, a.y, a.z, h.x, h.y, h.z, R[1].x, R[1].y, R[1].z - R[1].x, n.x, n.y, n.z)); }
  return pole;
}
fn bent(S: vec3f, R: mat3x3f, pole: vec3f) -> mat3x3f { return mat3x3f(S + R[0] * R[1].x + pole * R[1].y, S + R[0] * R[1].z, pole); }
// S: its shoulder; hg: where the hand is asked; hgLate: a beat ago; free: how much the arm breaks in turn (the forearm still lies
// as posed a beat ago, and an elbow folds one way only); g0: its grip
${grips}
// (a hand's turn. One carrying what stands upright is level whatever its forearm does; what hangs or points in one hangs plumb, but in its holder's own view, where it lies over its ring: gEyed under 0; a game's own thing is held straight ahead, and neither forearm nor palm's own turn takes it off that, gOwn; one on a face lies on it, fingers up)
fn handLies(s: f32, wayIs: vec3f, thumbIs: vec3f, own: vec3f) -> mat3x3f {
  let wayH = select(select(wayIs, vec3f(0.0, -0.34, 0.94), gEyed < 0.0), vec3f(0.0, 0.0, 1.0), gEyed > 0.0); let thumb = select(select(thumbIs, vec3f(-s, 0.0, 0.0), gEyed < 0.0), vec3f(0.0, 1.0, 0.0), gEyed > 0.0);
  // (one who sits with what points holds it plumb and straight ahead too where their forearm goes down to it, along the thigh and not across: gPoint. What they lay on what they sit on is so whatever their forearm does, pitched as hold.js lays it and turned out along their leg: gLaid, gPitch)
  var plumb9 = gPlumb * step(0.0, gEyed); var own9 = gOwn; if (gPoint > 0.0) { let down9 = gPoint * max(smoothstep(0.3, 0.7, -wayH.y), gLaid); plumb9 = max(gPlumb, down9); own9 = max(gOwn, down9); }
  var way = wayH; var th = thumb;
  // (with none, its forearm's and thumb's own: the same numbers)
  if (max(gLevel + plumb9, gFace.z) > 0.0) { let flat = normalize(vec3f(wayH.x * (1.0 - own9), 0.0, wayH.z) + vec3f(0.0, 0.0, 1e-4));
    // (of one plainly grown, a hand held plumb is plumb as far as a wrist bends to its side, 45 degrees from its forearm: past that the fist would sit beside the forearm's end and not beyond it, and what it holds would lie along the cuff)
    let hang9 = vec3f(s * gPitch.x * gPitch.z, -gPitch.y, gPitch.x * gPitch.w); let wrist9 = mix(1.0, min(1.0, 0.7071 / (0.7071 + sin(max(acos(clamp(dot(wayH, normalize(hang9)), -1.0, 1.0)) - 0.7854, 0.0)))), B.grown);
    way = mix(mix(mix(wayH, flat, gLevel), hang9, (0.94 + 0.06 * gLaid) * plumb9 * wrist9), vec3f(gIn * wayH.x, gFace.xy), gFace.z); th = mix(mix(mix(thumb, vec3f(0.0, 1.0, 0.0), gLevel), vec3f(s * gPitch.y * gPitch.z, gPitch.x, gPitch.y * gPitch.w), plumb9), vec3f(s * gThumb, gRoll, 0.0), gFace.z); }
  // (what stands upright in the hand of one who sits, taller under it than their wrist is raised, leans back and out along their leg till its foot stands on the floor before them: the hand as it lies is turned whole, about the line on the floor across the way it leans, gLean: the unit turn where it leans by nothing)
  if (gEyed != 0.0) { way = gEye * way; th = gEye * th; }
  let w = normalize(way); /* (nor its palm's own turn one that is level, or what stands in it leaned by that: a staff over its holder's face) */ let self9 = (1.0 - own9) * (1.0 - gLevel); let t = spun(normalize(across(th, w)), w, s * own.z * self9); var R = limb(s, spun(w, t, -s * (0.1 * (1.0 - max(gLevel, plumb9)) + own.y * self9)), t); if (gLean.x != 0.0) { let nx9 = -gPitch.w; let nz9 = s * gPitch.z; let k9 = 1.0 - gLean.y; R = mat3x3f(gLean.y + k9 * nx9 * nx9, gLean.x * nz9, k9 * nx9 * nz9, -gLean.x * nz9, gLean.y, gLean.x * nx9, k9 * nx9 * nz9, -gLean.x * nx9, gLean.y + k9 * nz9 * nz9) * R; }
  let fore9 = max(gFore, gWaist); if (fore9 > 0.0) { let q9 = quatOf(R); let f9 = quatOf(gForeR); R = turnedBy(normalize(mix(select(q9, -q9, dot(q9, f9) < 0.0), f9, fore9))); }
  return R;
}
fn turnedBy(q: vec4f) -> mat3x3f { return mat3x3f(motionTurns(q, vec3f(1.0, 0.0, 0.0)), motionTurns(q, vec3f(0.0, 1.0, 0.0)), motionTurns(q, vec3f(0.0, 0.0, 1.0))); }
fn arm(k: u32, S: vec3f, hg: vec3f, hgLate: vec3f, free: f32, g0: vec4f, own: vec3f, left: f32, row: u32) {
  let s = sideOf(k);
  let ua = 6u + k * 3u; let a1 = boneLong(ua); let a2 = boneLong(ua + 1u);
  // (one reach a hand, now's and a beat ago's from one place, the elbow turned on it for how its palm is to look)
  var palm = vec3f(0.0); var A: mat3x3f; var Fl: vec3f;
  for (var j = 0u; j < select(1u, 2u, free > 0.0); j++) {
    let R = reaches(s, select(hgLate, hg, j == 0u), own.x, a1, a2);
    if (j == 0u && max(max(max(gLevel, gEyed), max(gPlumb, gPoint * gLaid)), max(gFace.z, gFore)) > 0.0) { let A0 = bent(S, R, R[2]); let F0 = normalize(A0[1] - A0[0]); palm = handLies(s, F0, normalize(across(S - A0[0], F0) - A0[2] * 0.03 * a1), own) * vec3f(-s * A45, -A45, 0.0); }
    let Bj = bent(S, R, faced(s, R, palm)); if (j == 0u) { A = Bj; } else { Fl = normalize(Bj[1] - Bj[0] + normalize(Bj[1] - S) * 1e-4); }
  }
  let E = A[0]; let pole = A[2]; let ax = normalize(A[1] - S); let U = normalize(E - S);
  var F = normalize(A[1] - E + ax * 1e-4);
  if (free > 0.0) {
    let n = normalize(cross(pole, ax)); let q = cross(n, U); let fold = dot(Fl, q);
    F = normalize(mix(F, U * dot(Fl, U) + q * 0.5 * (fold + sqrt(fold * fold + 0.006)) + n * dot(Fl, n), free));
  }
  let thumb = normalize(across(S - E, F) - pole * 0.03 * a1);
  // (A HAND LAID ON HER ROLLS HER ARM FROM ITS ELBOW, NOT FROM ITS SHOULDER: an elbow swung out turns the upper arm about itself by most of a right angle, and an arm's hole and what is worn under it went round with it and broke through. So that bone keeps half the roll: of the way its thumb's side lies where the arm only swings there, by how much the hand is laid. No joint goes anywhere for it)
  var rolls = across(F, U) - pole * 0.03; if (gWaist > 0.0) { let d9 = gRc * vec3f(s * A45, -A45, 0.0); rolls = mix(normalize(across(rolls, U)), gRc[2] - (d9 + U) * (dot(U, gRc[2]) / (1.0 + dot(d9, U))), 0.5 * gWaist); }
  emit(ua, mat3x3f(U, rolls, vec3f(0.0)), S);
  // (a grown hand that runs is a loose fist: its flight moves neither wrist nor fingers much)
  let fist = B.grown * smoothstep(0.5, 0.66, g0.z);
  // Follow the previous forearm direction, projected onto the wrist's
  // bending plane. Translation of the body cannot flick the fingers.
  // A supported palm stays on its target even when the elbow moves.
  let follow = free * (1.0 - gHolds) * (1.0 - gFace.z) * (1.0 - gWaist) * (1.0 - 0.75 * fist);
  let flex = dot(Fl, cross(F, thumb)) * 0.24 * follow;
  // (left: the share of how the hand was turned at the last pose that stands yet as its carry comes, THE ARMS; row: where that turn is kept)
  var Rw = handLies(s, normalize(F + cross(F, thumb) * flex), thumb, own); { var q9 = quatOf(Rw); if (left > 0.0) { let was9 = motionSaid[row]; q9 = normalize(mix(q9, select(was9, -was9, dot(q9, was9) < 0.0), left)); Rw = turnedBy(q9); } if (!gDry) { motionSaid[row] = q9; } }
  emit(ua + 2u, Rw, E + F * a2); gHandO = Rw; gWristO = E + F * a2;
  // (A WRIST BENT BACK CURLS THE FINGERS, ONE BENT IN OPENS THEM, by 0.35 of it, as their cords run over it: less of a hand shut or holding, none of one lying on something)
  let cords = asin(clamp(dot(F, Rw * vec3f(-s * A45, -A45, 0.0)), -1.0, 1.0)) * ${(0.35 / 1.45).toFixed(3)} * (1.0 - gHolds) * (1.0 - gFace.z) * (1.0 - 0.7 * saturate(g0.z));
  let g = clamp(g0 + vec4f(0.0, vec3f(cords)), vec4f(0.0, vec3f(-0.12)), vec4f(1.0));
  // (a hand's own closing, hand.js: its thumb in its forearm's rows)
  emit(ua + 1u, mat3x3f(F, thumb, vec3f(g.x, 0.0, 0.0)), E);
  // (A HAND AT REST IS ALIVE: each finger opens and closes a little by itself, two slow turns a finger that never meet again, no two alike; less of a hand shut, none of one that holds, lies on something or is a machine's)
  let turns = B.t + 37.0 * B.dice + 11.0 * f32(k); let alive = (0.03 * sin(turns * vec4f(0.83, 0.71, 0.62, 0.55) + vec4f(0.0, 0.7, 1.3, 2.1)) + 0.016 * sin(turns * vec4f(2.3, 1.9, 2.6, 2.1))) * (1.0 - gHolds) * (1.0 - gFace.z) * (1.0 - B.machine) * (1.0 - saturate(1.4 * g0.z));
  let loose = (1.0 - gFace.z * select(0.68, 1.0, gThumb > 0.0)) * vec4f(${EACH.map((e, i) => `fallen(g.${"yzzw"[i]}, ${e})`)}) + alive; if (!gDry) { motionSaid[gBones + 67u + k] = loose; }
}
// (a stride for a speed and a leg, meters: a child takes quick short steps and a giant slow long ones; a walk's is the measured
// walk's for the leg. A run gets faster by longer steps, more of each in the air, and by few more of them: 2.6 a second at 4 m/s, 3.3 at 7, 3.8 at 10 and never over 4.5, however fast it is gone. (Till 14 Dec 3.0 and 4.6, and past 10 m/s shorter steps again, 5.3 a second down a hill: legs that whirled). None is shorter than a slow walk's, 0.6 m/s of a grown one's legs)
const STEPS_MOST = 0.68;
fn strideOf(speed: f32, leg: f32) -> f32 {
  let pace = max(speed / sqrt(9.8 * leg), 0.2123); var s: f32;
  if (pace < 0.56) { s = 2.35 * sqrt(pace); } else if (pace < 0.95) { s = 1.7586 + 0.9888 * (pace - 0.56); } else { s = pace / mix(0.443, STEPS_MOST - 0.3 * exp((1.3 - pace) / 2.13), smoothstep(0.95, 1.3, pace)); }
  return leg * max(0.6, s) * (1.0 - 0.05 * B.she + 0.02 * B.he);
}
// (and the shortest at a speed, whatever asks for short steps, a start, a stop or a steep way: no legs go quicker than a run's ever do)
fn strideLeast(speed: f32, leg: f32) -> f32 { return max(speed, 0.1) * sqrt(leg / 9.8) / STEPS_MOST * (1.0 - 0.05 * B.she + 0.02 * B.he); }
// (a body's speed at a moment T at or before now: kept at each 3/80 of a second of the clock, thirty-two (a whole number
// of rounds to the clock's hour), and at its last pose; \`ring\`: where they lie; lastT, lastV: that pose's; grid: the last kept
// moment's number. One of the hour before is under nought.)
const RING_S = 0.0375;
fn ringAt(ring: u32, i: f32) -> f32 { let n = u32(i32(i) & 31); return motionSaid[ring + n / 4u][n % 4u]; }
fn pastAt(ring: u32, ${f32s("T, lastT, lastV, grid")}) -> f32 {
  if (T >= lastT) { return lastV; }
  let i = max(floor(T / RING_S), grid - 31.0); let a = ringAt(ring, i); let ta = i * RING_S;
  if (i >= grid) { return mix(a, lastV, saturate((T - ta) / max(lastT - ta, 1e-5))); }
  return mix(a, ringAt(ring, i + 1.0), saturate((T - ta) / RING_S));
}

// HOW ONE BODY WENT since its last pose, and what is asked of its next: the pose now and, where it is large enough on the glass
// to show it, a beat and two beats ago.
// (the height in the world of the rock's top where it climbs, its lip; far under the world: none. motion/move says it)
fn motionLip(k: Thing) -> f32 { return -2.0e6; }
// (how much nearer than its own width a thing stands in its mover's way, meters; nought: none. motion/move says it)
fn motionWalled(k: Thing) -> f32 { return 0.0; }
// (how much further off the face of that thing stands for each meter to its left; motion/move says it)
fn motionSkewed(k: Thing) -> f32 { return 0.0; }
// (how high its legs lift a foot onto what is before it, meters; motion/move says it)
fn motionSteps(k: Thing) -> f32 { return 0.0; }
// (motionWalled, but for A TREAD AHEAD ON THE WAY IT GOES UP: that is no wall, though it is more than a step over where its feet are. Its top is no more than a step over that way, steep up for each gone on, where it stands. floorY: where its floor is)
fn walledOf(k: Thing, floorY: f32, steep: f32) -> f32 { let short = motionWalled(k); let high = motionLip(k) - floorY; return select(short, 0.0, high > -1.0e5 && high - max(steep, 0.0) * max(size_x(k) - short, 0.0) < motionSteps(k)); }
// (whether its mover has it stand, or the mover of what leads it)
fn motionStood(k: Thing, led: bool) -> f32 { if (avatar_grounded(k) > 0.5) { return 1.0; } if (led && has(at_parent(k))) { return motionStands(at_parent(k)); } return motionStands(k); }
// (what hangs on one that lies still from now keeps how it hung, under nought; where none was hung a half second since, unseen, it is hung as they lie, under minus one)
fn keptHung(at: f32) -> f32 { return select(-1.0, -2.0, abs(camera.time - at) > 0.5); }
// (nor was it on who came to rest far off, seen so small that it was laid as made and not on what is under it (slack.js fine: was.w, as they were last laid): a leg stood outside their skirt or coat, and whoever walked up to them found it so)
fn hungOn(was: vec4f) -> f32 { return select(was.z, -1.0e4, was.w >= 0.0 && was.w < 1.0); }
// (lies: lib/motion's rest of it, nought while it stirs. feet: its rows of motionAsks where a game hears them, goes.js. ours: lib/motion's hand: it follows by its going's read of its thing)
fn avatarWent(k: Thing, lies: f32, feet: u32, sought: f32, near: u32, hid: bool, band: u32, ours: f32, over: Thing, is: bool) {
  // (ROWS ASKED IN A RUN WAIT ONCE. THE LONG RUN: BEHIND THE FOLLOW (Adreno 620's wall), NO WRITE AHEAD. WHO LEAVES READS TO THE GATE: it comes about at its next pose, seen at its thing)
  let S = size_y(k); let seat = motion_body_seat(k); let up = at_parent(k); let f9 = motion_body_first(k);
  let R = motionRig(k); let first = u32(f9); let said = u32(motion_body_said(k)); if (first == 0u || said == 0u || R == 0u) { return; }
  // (its said rows: the body's, its lean's, two a bone, two a limb (motion.js THE POSE THE GOING SAYS), this pass's)
  let now = camera.time; ${KEPT} let ring = kept + 6u; ${RIG} let told = has(up); gNear = select(near, 0u, told);
  ${got("k0 k1", 0, "kept")} let k5 = ${keptAt(5)}; let said0 = ${row(0, "said")}.x; let inside = camera_inside(k); let laid = !motionBare(over, k); let O = motionSpot(vec3f(0.0), k); let limping = laid && motionFalling(k);
  let valid = k5.w == seat; let lain = lies > 0.0; let seen = ${SEEN_IN ? "motionSeenIn(O, max(S, 0.1), at_space(k))" : "motionSeen(O, max(S, 0.1))"};
  // (a clock not gone on leaves the pose. One posed a frame before went on its length: late in its hour it tells no better)
  let gap = motionSince(k0.w); let stands = valid && k1.w < 0.5 && abs(gap) < 1e-4; let dt = select(motionSpan(gap), 0.0167, stands);
  // (one unposed, the clock standing, is posed as a stander. A SIXTY-FOUR'S SMALL ARE POSED IN THE SAME FRAMES, lib/motion's clock, motionEyed: one posed
  // costs as all, a clock each poses a few a frame. ONCE ALL STAND (avatarCalm.x 0) each is as one a fiftieth as tall, a stand's speed to a walking foot's, 0.03 of the glass or more; whom the device looks out of, unseen: 0.03, hands free: .z)
  let every = select(motionEvery(band, min(abs(seen), max(0.03, 0.02 * abs(seen) * step(inside, 0.5)) + select(avatarCalm.x, avatarCalm.z, inside > 0.5 && max(avatar_move(k, 11), avatar_move(k, 15)) < 1.0))), 0.0, lain || limping); let tick = max(every, 1e-4);
  // (one lying still is said once more, seen or not, and passed by; one unseen, once said, is unposed: lib/motion's)
  let rest = every > 0.0 && floor(now / tick) == floor((now - camera.dt) / tick); let dark = !lain && !limping && seen < 0.0 && sought == 0.0;
  if (is) { if ((rest || dark) && ${body(3)}.x > 0.0) { return; } } else if ((lain && valid && k1.w == 1.0 + lies) || (dark && valid && k1.w > 0.5) || (valid && !stands && gap >= 0.0 && gap < select(1e-4, 3600.0, rest))) { ${ASKED}.y = 0.0; ${LIMBS} return; }
  // WHAT IT IS (avatar.move). is: ARM, WIDTH, STUFF, LAID ABREAST 32 LANES OFF BY NO ROW ITS GOING WRITES: in its frames and till laid
  let a5 = avatar_move(k, 5); let made = u32(avatar_move(k, 7)); ${each("12 13 14", "let J% = joint(%u);")}
  let legT = max(length(J13 - J12) + length(J14 - J13), 0.03 * S); let big = legT / ${STD.leg};
  // (less: a pace of a grown one's legs, for shorter ones. By meters a second alone one a hand high, going at 0.08, stood and slid, and at 0.3 took a run's strides)
  let less = min(sqrt(big), 1.0);
  B.leg = legT; B.ankle = J14.y / legT; B.heft = saturate(0.8 * smoothstep(1.1, 1.6, a5 / max(big, 1.0)) + 0.75 * smoothstep(1.25, 1.9, big));
  if (is) {
    B.arm = boneLong(6u) + boneLong(7u); var hand = length(S * (motionV3(R + 328u) - motionV3(R + 136u))) / (${THUMB} * S / ${TALL}); if (hand < 0.01) { hand = 1.0; }
    ${body(3)} = vec4f(legT, B.ankle, B.arm, B.heft); ${body(4)} = vec4f(2.0 * abs(J12.x) / legT, clamp((abs(J12.x) + (0.086 + 0.03 * f32((made >> 1u) & 1u)) * a5 * S / ${TALL} + 0.03 * hand * S / ${TALL} - abs(jointX(6u))) / max(B.arm, 0.05), 0.03, 0.42), f32((made >> 7u) & 7u) / 7.0, 0.7 + 0.13 * f32((made >> 12u) & 7u)); return;
  }
  let bx = ${BX}; let by = ${BY}; let bz = ${BZ}; let climbs = motionClimbs(k); var mover = motionCarries(k);
  ${WAISTED} if (!hid) { ${FOLLOWED ? "motionFollowed(k, first, R, ours, f32(avatarPass), O, by, cross(bx, by));" : "motionFollows(k, ours, f32(avatarPass));"} }
  let came = ${CAME}O, bx, bz); let W = came.O;
  ${got("k2 k3", 2, "kept")} var spots = ${keptAt(4)}; let k30 = ${keptAt(30)}; let k14 = ${keptAt(14)}; let k15 = ${keptAt(15)}; let ground = ${keptAt(20)}; let k24 = ${keptAt(24)}; let k26 = ${keptAt(26)}; ${got("k6 k7", 27, "kept")} var k29 = ${keptAt(29)}; var sat = ${keptAt("SIT_AT")}; let ride = ${keptAt("RIDE_AT")}; let t5 = ${hold(5)}; let soft = ${row(1, "gBones + SOFT_AT")};
  let sit = avatar_sit(k); let wet = avatar_wet(k); let led = told && avatar_led(k) > 0.5; let footed = motionStood(k, led);
  ${each("4 11 15 1 0", "let a% = avatar_move(k, %);")} let takes = max(step(vec2f(1.0), vec2f(a11, a15)), step(${pair("avatar_move(k, {61|62}u)")}, vec2f(-0.5)));
  // (A LIMB'S SAID ROWS ARE SAID AGAIN WHERE lib/motion's POSE LAYS IT (a loop over it, a fall) or may next (its said row's seat): it keeps its turns there. Legs: the pass's last; arms none)
  ${FOLLOWED ? "motionCameKeeps();" : ""} ${LIMBS}
  let free = sqrt(9.8 * legT); B.t = now; B.dice = fract(f32(first) * 0.61803); B.machine = f32((u32(a4) >> 2u) & 1u); gCard = f32((u32(a4) >> 1u) & 1u) * (1.0 - B.machine);
  // (heft: how much body for its legs. beat: a limb is a pendulum, a heavy body's slower)
  B.beat = sqrt(big) * (1.0 + 0.25 * B.heft); B.loose = f32((made >> 10u) & 3u) / 3.0; B.thin = f32((made >> 15u) & 3u) / 3.0;
  var steps = k2.z; var set = k1.y; var per = k2.w; var vWas = k2.y; var push = k3.x; var pushed = k3.y; var turn = k3.z; var since = k3.w;
  var goes2 = k5.xy; var way = k5.z; var long9 = k30.x; var backs = k30.y; var points = k30.zw; var lags = ${keptAt(31)}; var step2 = vec2f(0.0); var about2 = vec2f(0.0); var anew = false; var homes = false; var stood = k1.x; var still = k1.z; var primed = k1.w; var as2 = k14.xy; var grid = k14.z; var carried = k14.w;
  // (h: their turn about the upright, whichever way they lean; of one who stands on a ceiling (under: head down, and not a tenth of a second off their feet) about the upright turned over: about the other they have none there. The feet take it from here. By where their front points alone one who came up from head down faced about in the moment they passed level, and the hips went round after it, 50 degrees in one picture)
  // (one that lies still has not gone, wherever its last pose was; what carries it is not its going. One told from a thing is carried by it and stands: its going and turning are not theirs, their facing is said on it (motionRide), they walk as they walk about on it. Led (avatar.led) by one that goes by itself and draws nothing, their own mover, they walk as it goes)
  let rides = told && !led; let under = sign(by.y + 0.9 + k15.x); let h = atan2(came.bx.z - under * came.bz.x, -under * came.bx.x - came.bz.z) - motionRide(k, rides).yaw; if (told && led) { mover = motionCarries(up); }
  var about = vec2f(0.0); /* (high7: 0 they are told from nothing, 1 from what they ride; sheltered in it, 1024 and how high over it they are: over 1.5 says a height is kept) */ let calm7 = rides & (avatar_sheltered(k) > 0.5); var high7 = f32(rides); var went7 = vec3f(0.0); if (told) { let d3 = W - motionSpot(vec3f(0.0), up); if (calm7) { high7 = max(1024.0 + dot(d3, rotate(vec3f(0.0, 1.0, 0.0), up)), 2.0); } about = ${pair("dot(d3, rotate(vec3f({1.0, 0.0, 0.0|0.0, 0.0, 1.0}), up))")}; } else { about = W.xz - O.xz; } let d0 = W - k0.xyz; let risen = dot(d0, by); var moved = d0 - by * risen - vec3f(mover.x, 0.0, mover.z) * dt; if (rides) { let on9 = select(vec2f(0.0), about - ride.xy, ride.z > 0.5); moved = rotate(vec3f(on9.x, 0.0, on9.y), up); if (calm7) { went7 = moved + rotate(vec3f(0.0, select(0.0, high7 - ride.z, ride.z > 1.5), 0.0), up); } } let far9 = length(moved); var went = select(far9, 0.0, lain);
  // (back: when its last pose was, by this hour's clock: under nought in the hour before, and the moments it keeps with it)
  let hour = select(0.0, -3600.0, now - k0.w < -1800.0); let back = k0.w + hour; since += hour; grid += hour / RING_S;
  // (nothing is known of how a body went that is new here, was put where it is, up or down as well as along, or whose clock was set back)
  let fresh = !valid || dt < 0.0 || motionLeapt(length(vec2f(went, select(risen, 0.0, rides || lain))), dt);
  // (the set they go by comes on over a third of a second where they change it, and at once where they are new here, or may have the neutral alone: avatar.move 0 and 1)
  let asked0 = select(0.0, clamp(a0, -1.0, 1.0), a1 > 0.5); var set2 = t5.zw;
  if (fresh || a1 < 0.5) { set2 = vec2f(asked0); } else { let soon = 1.0 - exp(-min(dt, 0.05) / 0.12); set2.y += (asked0 - set2.y) * soon; set2.x += (set2.y - set2.x) * soon; }
  B.she = max(set2.x, 0.0); B.he = max(-set2.x, 0.0); B.grown = step(0.5, a1);
  var v = 0.0; var again = false; var dh = 0.0; var s0 = steps; var trodBy = 0.0;
  if (fresh) {
    steps = STAND_AT; per = 1.0 / strideOf(0.0, legT); vWas = 0.0; stood = 999.0; primed = 0.0; again = true;
    ${fill("0.0")}
    for (var r = 15u; r < OWN_ROWS; r++) { ${keptAt("r")} = vec4f(0.0, 0.0, legT * f32(r == 15u), 0.0); }
    // (ONE PUT WHERE THEY ARE, OR WHOSE CLOCK WAS SET BACK, TAKES THEIR POSE AT ONCE, as they did: a first pose comes over TAKES for a body new here alone. The rows of one that was put hold the stance it left, and its hands and feet went 23 to 39 cm against their own thing in one read where 7 to 12, till this line)
    if (valid | (avatarCalm.w > 0.5)) { ${PRESS} = vec4f(-1.0, 0.0, 0.0, 0.0); }
    grid = floor(now / RING_S); carried = 0.0; ${keptAt("SIT_AT")} = vec4f(sit, 0.0);
  } else {
    // (legs make four times their run's first speed at most. Faster for 0.1 s it is CARRIED, wholly at twice that. Whose game says they are on the ground, avatar.grounded, runs as fast as it moves them, to 35 m/s)
    let tops = select(4.0, 12.0, avatar_grounded(k) > 0.5) * free * dt; carried += (smoothstep(1.0, 2.0, went / max(tops, 1.0e-6)) - carried) * (1.0 - exp(-dt / 0.1)); carried *= step(GRAIN, carried);
    went = min(went, tops); v = went / dt; step2 = vec2f(-dot(moved, came.bx), -dot(moved, came.bz)) * (went / max(far9, 1.0e-6)); dh = h - k2.x; dh -= TAU * round(dh / TAU); if (rides != (ride.z > 0.5)) { dh = 0.0; }
    // (its pace is a twentieth of a second's: a mover on a bank is stopped a tick and let go the next, and a stride is laid by it)
    let down = k26.z; let stays = down > 0.0 && now - down < 0.25 && v < 0.25 * less && k15.x == 0.0 && sat.w > 0.75;
    if (primed > 0.5 && dt <= 0.25 && !stays) { v = vWas + (v - vWas) * (1.0 - exp(-dt / 0.05)); }
    if (stays && still != 1.0) { ${fill("v")} vWas = v; since = now - 3.0 * B.beat + 0.01; still = 1.0; steps = floor(steps) + STAND_AT; again = true; ${STILL} stood = max(stood, 0.0); }
    // (it is at rest under 0.2 m/s; under 0.6 where its thing has stopped and it is all but there, for coming home to it is no pace; and while it loses what it had, under a fifth of what that was a third of a second back: the last of a stop is a stand, and no stride held)
    let was1 = pastAt(ring, now - WAKE_S, back, vWas, grid); let rests = v < 0.2 * less || (v < 0.6 * less && !told && length(about) < 0.08 && length(moved - vec3f(about.x - ride.x, 0.0, about.y - ride.y)) < 0.05 * less * dt) || (v < 0.2 * pastAt(ring, now - 4.0 * WAKE_S, back, vWas, grid) && v < was1 - 0.02); let nudged = !lain && !rides && (went > 0.0005 || abs(dh) > 0.002);
    if (primed < 0.5 || dt > 0.25) {
      // (its first pose in a while: it went so for long, or stood so, for as long as it had where it stood; its second: its coming to rest just over)
      ${fill("v")}
      vWas = v; per = 1.0 / strideOf(v, legT); since = select(now - select(999.0, HALTS * B.beat + 1.5 * saturate(a0 - 1.0), primed < 0.5), since, primed > 0.5 && rests && still == 1.0); still = select(2.0, 1.0, rests); primed = 1.0; again = true; anew = true; dh = 0.0; ${STILL}
    }
    // (how steep its way is: how far up for each gone on, over its last 0.75 m (about a step), so a flight reads as one slope, not its treads. In the air it is as it was; what carries it is its floor, and that is level, and so is where it gets off: one who rose from a car's seat to the road beside it stood as on a hill, a foot 20 cm over the road, till they walked. The rise is told by all it went, not by what legs can of it)
    let s9 = select(k29.x + (clamp(risen / max(far9, 0.002), -3.0, 3.0) - k29.x) * select(1.0 - exp(-went / 0.75), 0.0, k15.x > 0.0), 0.0, rides || ride.z > 0.5); k29.x = s9;
    let g1 = floor(now / RING_S);
    for (var i = i32(max(grid + 1.0, g1 - 31.0)); i <= i32(g1); i++) { let g = f32(i); let n = u32(i & 31); var row = motionSaid[ring + n / 4u]; row = select(row, vec4f(mix(vWas, v, saturate((g * RING_S - back) / dt))), ${hot("n % 4u")}); motionSaid[ring + n / 4u] = row; }
    // (a stride shortens at once and lengthens over 0.3 s: by the mean of its speed now and at eight moments RING_S apart behind it, each between two kept speeds, laid to now above: a kept one weighs as those moments are near it, all in three rows. One slowing to a stop keeps its stride: a standing foot is not moved under it)
    let air9 = 1.0 - step(0.1, k15.x);
    if (v > 0.6 * less || v > vWas + 0.001) {
      let n1 = u32(i32(g1)); let at = n1 >> 2u; let w = saturate(vec4f(f32(n1 & 3u) + (now / RING_S - g1)) - vec4f(0.0, 1.0, 2.0, 3.0));
      let sped = v + dot(motionSaid[ring + (at & 7u)], w) + dot(motionSaid[ring + ((at - 1u) & 7u)], vec4f(1.0)) + dot(motionSaid[ring + ((at - 2u) & 7u)], 1.0 - w);
      per = 1.0 / strideOf(min(v, sped / 9.0), legT);
      // (a steep way's steps are shorter and quicker at its speed: down, by how steep, for two treads a step let the body fall past the bearing foot; up, so a step rises 0.376 of a leg at most (two treads of 16 cm for a leg of 0.85 m: two at a time); at a run by 0.7 more at most)
      let slow9 = air9 * (1.0 - smoothstep(0.95, 1.3, v / free));
      per *= 1.0 + slow9 * (2.4 * clamp(-s9 - 0.2, 0.0, 0.45)) + air9 * min(max(s9 * 0.5 / (per * 0.376 * legT) - 1.0, 0.0), 0.7 + 9.0 * slow9);
      // Lateral reach is shorter than a stride along the toe line.
      per *= 1.0 + motionAcross(goes2) * mix(0.65, 0.35, smoothstep(1.0, 2.0, v / free));
      per = min(per, 1.0 / strideLeast(v, legT));
    }
    // (one that brakes stops in more steps and shorter: its legs go on while its ground slows)
    // (a step ends where its own leg ends: while the foot that stands came down for a shorter stride than the speed's now, the count of one plainly grown goes by that foot's, and the next foot is laid for the longer)
    let quick9 = 1.0 + 0.9 * smoothstep(2.0, 8.0, -push) * air9; let by9 = min(select(per, max(per, 1.0 / max(long9, 1.0e-3)), long9 > 0.0 && B.grown > 0.5) * quick9, 1.0 / strideLeast(v, legT));
    // A jump leaves the current stride. While it blends away, stop
    // sending a ground-speed boot behind the rising hip. Advance to the
    // next contact under the tuck, with no further ground strikes.
    let flying = k15.x > 0.0;
    var s1 = steps + went * by9 * select(1.0, smoothstep(0.0, 1.0, k15.y), flying);
    // (no foot lands by the count while the body creeps to a stop, there within a quarter of a leg as it slows now: the count waits just
    // short of that landing. One who only settles to a slow pace walks on: held, the foot that stood was left behind into a split)
    if ((v <= 0.6 * less && v * v * WAKE_S < 0.25 * legT * (was1 - v)) || flying) { let edge = ceil(steps * 2.0) / 2.0; if (steps < edge && s1 >= edge) { s1 = max(steps, edge - 0.0001); } }
    trodBy = select(went, (s1 - steps) / by9, flying);
    steps = s1;
    // (stood, at rest: under nought from when one that was still is moved a little, and the seconds since. One that sets off within half a second of that had stood so)
    let woke = stood < 0.0; let alive = select(now - since, wakes() - stood, woke);
    // WHO TURNS ABOUT RUNS THEIR STRIDE BACK: the foot that came down ahead has stood its stand out, the one about to leave behind them has it all before it, and one in the air goes back to where it left. The same pose, last to first, at the same moment: nothing jumps. (Who has stood has no stride to run back: their feet are home) Counted on, the foot ahead stood till the body hung from it, 0.3 m over the ground
    let was9 = swungBy(goes2, -dh); if (abs(was9.y) > abs(was9.x) && !rests && !flying && went > 0.1 * dt && !(still == 1.0 && (woke || alive > 0.5 * B.beat)) && dot(step2, was9) < -0.3 * went) { B.stride = 1.0 / per; gTo = was9; let m9 = 2.0 + standsFor(select(as2.y, as2.x, fract(s0) < standsFor(as2.x))) - s0; steps += m9 - s0; s0 = m9; about2 = was9; goes2 = -goes2; backs = 1.0 - backs; }
    // (the push comes on over a twentieth of a second, for a stop is over in a third of one, a turn over an eighth, at any pace of poses)
    pushed += ((v - vWas) / dt - pushed) * (1.0 - exp(-30.0 * dt)); push += (pushed - push) * (1.0 - exp(-22.0 * dt)); turn += (dh / dt - turn) * (1.0 - exp(-8.586 * dt));
    // Even a tap has moved the planted feet. Start the catch here so
    // they step home from this stride, however long the previous idle.
    if (rests && still != 1.0) { since = now; still = 1.0; stood = max(stood, 0.0); }
    else if (!rests && still != 2.0) {
      homes = (still == 1.0) & (alive >= 4.0 * WAKE_S);
      // Begin a lateral step on the opposite support. Shift the old and
      // new phase together so this changes no distance or contact count.
      if (homes && abs(step2.x) > abs(step2.y)) {
        let start = floor(s0) + STAND_AT + select(0.0, 0.5, step2.x > 0.0);
        steps += start - s0; s0 = start;
      }
      stood = select(999.0, select(alive, 999.0, woke && stood > -0.5), still == 1.0); since = now; still = 2.0; set = s0;
      // (anew: their feet had come home. One who turns about at a run is slow for a moment and has not stood: they come about as anybody on the way does, through nought. Begun anew there, their stride was another way round at once: the chest by 50 degrees in one picture, the arms by 80)
      anew = stood > 0.5 * B.beat;
    }
    else if (rests && nudged && alive > LIVES) { stood = -1e-4; }
    else if (woke) { stood -= dt; }
    // (one who gets up has stood from when they are up: what they do as they wait begins then, after a halt's end. Counted from before they sat, a hand was at the hip in full the moment the sit let it go, 18 cm in an eighth of a second)
    if (still == 1.0 && sat.x > 0.0 && sit.x <= 0.5) { if (woke || alive > 0.75 * LIVES) { stood = -1e-4; } else { since = max(since, now - HALTS * B.beat); } }
    // (as soon as the feet are home, halt's half a beat, the count waits where a first step starts: one who sets off again has the whole of the first stand before them)
    if (rests && now - since > 0.5 * B.beat) { let f = fract(steps); let to = floor(steps) + select(STAND_AT + 0.5, STAND_AT, f > STAND_AT - 0.25 && f <= STAND_AT + 0.25); if (to != steps) { again = true; } steps = to; }
    if (rests && now - since > 1.7) { ${STILL} }
    // WHICH WAY THEY GO, in their own frame: where (goes2, to the left and ahead), through nought as they turn about, so a foot on its way to where it comes down goes there over and never at once; which way their legs run for it (way), and whether backward (backs: where they go back past 110 degrees from their look, till they are within 100 of it):
    // the hips and legs come about in a quarter of a second. At rest both look ahead again
    if (rests) { way -= way * (1.0 - exp(-8.0 * dt)); } else if (went > 0.1 * dt) {
      let at9 = atan2(step2.x, step2.y); let back9 = abs(at9) > select(1.92, 1.75, backs > 0.5); let soon9 = vec2f(select(1.0 - exp(-dt * 14.0), 1.0, anew), 1.0 - exp(-dt * 9.0));
      // The last travel direction is in the last facing's frame. Carry it into this one before
      // averaging, just as for the planted foot, or the next plant follows the turn of the head.
      goes2 = mix(swungBy(goes2, -dh), step2 / went, soon9.x); way += (select(at9, at9 - sign(at9) * PI, back9) - way) * soon9.y; backs += clamp(f32(back9) - backs, -1.0, 1.0) * select(min(dt / 0.2 / max(abs(f32(back9) - backs), 1.0e-3), 1.0), 1.0, anew);
    }
    // A TURN GOES THROUGH THEM FROM THE HEAD DOWN. The head is where they look, at once; the hips stand where the feet stand (lags.z: how far those are turned from the look, the feet's own word: lib/motion steps them round), or come round as they go; the chest comes after the head and ahead of the hips (lags: the hips, the chest: how far each is turned from the look)
    { let to9 = select(0.0, lags.z - dh, rests); let soon9 = 1.0 - exp(-dt * select(vec2f(13.0, 13.0), vec2f(12.0, 15.0), rests)); var l9 = lags.xy - dh; l9.x += (to9 - l9.x) * soon9.x; l9.y += (0.4 * l9.x - l9.y) * soon9.y; l9.x = clamp(l9.x, -${WAIST}.0, ${WAIST}.0); l9.y = clamp(l9.y, max(l9.x - 0.6, -0.8), min(l9.x + 0.6, 0.8)); lags = vec4f(l9, lags.zw); }
    // (and who says how she stands comes round to who looks at her, in a quarter of a second, also where she has long stood still: lags.w)
    if (a0 > 7.5) { lags.w -= select(0.0, dh, rests); lags.w += (select(0.0, herSeen(k), rests) - lags.w) * (1.0 - exp(-4.5 * dt)); }
    grid = g1;
  }
  ${hold(5)} = vec4f(select(t5.xy, vec2f(0.0), fresh), set2);
  let o2 = vec2f(0.0, 0.5); let b2 = floor(steps + o2); let sets = again || anew; let lit = vec2<bool>(sets) | (b2 != floor(s0 + o2)); let newly = vec2f(lit & vec2<bool>(sets || v > 0.6 * less));
  let f2 = steps + o2 - b2; let f0 = f2 - (steps - s0); B.stride = 1.0 / per; if (any(lit)) { long9 = B.stride; }
  steps -= 2.0 * floor(steps / 2.0); gStood = stood;
  B.speed = v; B.turn = clamp(turn, -6.0, 6.0); B.push = clamp(push, -24.0, 24.0); B.step = steps;
  B.way = way; B.wide = 2.0 * abs(J12.x) / legT; ${GOES} gTo = goes2; gBack = backs;
  if (still == 1.0) { B.rest = max(now - since, 1e-4) / B.beat; } else if (still == 2.0) { B.gone = max(now - since, 1e-4) / B.beat; }
  // A new contact takes the current pace. Holding a sprinter on the slower torso blend pulls the hips down behind the first step.
  // One who turns about, or slowed and goes on, comes down for the pace they had a third of a second back and go to again: for the pace of that moment the foot stood as a walker's while the body ran from it
  if (newly.x + newly.y > 0.0) { let fast = smoothstep(0.8, 1.05, max(v, select(0.0, pastAt(ring, now - 4.0 * WAKE_S, back, vWas, grid), v > vWas)) / free); as2 = select(as2, vec2f(fast), newly > vec2f(0.0)); }
  gAs = as2;
  // EACH FOOT'S SPOT OF THE GROUND, in the body's own frame: it goes by as the body goes on and turns, whichever way, till the foot leaves it; from there it is where the swing began, the body's own. A foot that lands has its spot where it comes down. The way it points is kept with it. WHO SETS OFF FROM A STAND GOES FROM WHERE THEIR FEET ARE, as their last pose laid them: a stand is wider than a gait, and a spot on the gait's line drew the foot that bears 7 cm in over the first step
  { let turned9 = select(0.0, dh, v >= 0.2 * less); let gone9 = step2 * (trodBy / max(went, 1.0e-6)); let hips9 = hipsTo(way);
    ${BOTH} { let run9 = side2(as2, e); let st9 = standsFor(run9); let f9 = side2(f2, e); let was9 = side2(f0, e); let on9 = select(1.0, saturate((st9 - was9) / max(f9 - was9, 1.0e-6)), f9 > st9);
      var at9 = swungBy(select(spots.zw, spots.xy, e == 0u), -turned9 * on9) - gone9 * on9; var to9 = clamp(side2(points, e) - turned9 * on9, hips9 - 0.9, hips9 + 0.9);
      if (side2(vec2f(lit), e) > 0.5) { at9 = comesTo(e, run9) - goes2 * (min(f9, st9) * B.stride); to9 = feetTo(way); }
      if (any(about2 != vec2f(0.0)) && f9 > st9) { gTo = about2; gBack = 1.0 - backs; at9 = comesTo(e, run9); gTo = goes2; gBack = backs; }
      if (homes) { at9 = swungBy(motionSaid[gBones + 51u + e].xz, -dh) - step2; to9 = motionSaid[gBones + LAID_AT + 44u + 9u * e].x - 0.1 * sideOf(e) - dh; }
      points = sided(points, e, to9); if (e == 0u) { spots = vec4f(at9, spots.zw); } else { spots = vec4f(spots.xy, at9); } } }
  ${lay(["W, now", "stood, set, still, select(primed, 1.0 + lies, lain && !fresh)", "h, v, steps, per", "push, pushed, turn, since"], 0, "kept")}
  ${lay(["spots", "goes2, way, seat"], 4, "kept")} ${keptAt(30)} = vec4f(long9, backs, points); ${keptAt(31)} = lags; ${keptAt(14)} = vec4f(as2, grid, carried);
  // (a first pose knows nothing of how it goes: it is said from its second)
  if (fresh) { ${ASKED}.y = 0.0; ${keptAt("RIDE_AT")} = vec4f(about, high7, ride.w); return; }

  // (avatarGround's. flies: how much it is off its feet: by the ground, its speed, its mover or, with no ground seen under feet that go nowhere else, its own way up and down (sped up at once, or falling as
  // what is let go does: its speed up kept twice, one later), on while it moves, till it is stopped. bears: the rest)
  // (ITS FOOTHOLDS ARE KEPT OVER ITS FLOOR WHERE IT LAST STOOD, + 0: as it rises they are as far lower)
  if (risen != 0.0) { ${BOTH} { ${keptAt("21u + e")} -= vec4f(vec3f(risen), 0.0); } }
  let rose = select(0.0, clamp(risen / dt, -20.0, 20.0), dt > 0.0 && !rides); let off = step(1.0e-5, k15.x);
  let drops = smoothstep(0.15, 0.35, k6.z - clamp(k7.w, -12.0, 12.0));
  // (ITS MOVER SAYS WHETHER IT STANDS, and one that rides stands: of who has a floor the ground seen says only how high over a stair's next step they are. It and their own way up and down tell it of who has none)
  // (one with no mover is in the air, once there, till ground is a hand's breadth under it)
  let high = select(vec2f(0.05, 0.35), vec2f(0.01, 0.07), off > 0.5 && !(footed > 0.5) && mover.y > 0.5);
  var leaps = 0.0;
  if (!rides && !(footed > 0.5)) {
    // With no mover and no floor reading, travel along the ground is no evidence against a jump.
    // At speed require a sustained push up or the acceleration of a fall, so a tread is not a take-off.
    let stops = smoothstep(0.3, 0.8, rose - k7.w) * smoothstep(0.2, 0.5, -k7.w);
    let pushOff = smoothstep(1.6, 2.2, rose - k6.z);
    let running = smoothstep(0.3, 0.8, v);
    let rising = smoothstep(0.5, 1.2, min(rose, k7.w) / free);
    let starts = max(mix(pushOff, rising, running), drops * max(off, smoothstep(0.08, 0.16, -rose)));
    let going = off * smoothstep(0.08, 0.16, max(abs(rose), abs(k7.w)));
    let clear = select(smoothstep(0.03, 0.1, ground.x), 1.0, ground.z < 0.5 || ground.x < 0.0);
    leaps = max(1.0 - mover.y, max(starts, going) * (1.0 - stops) * clear);
  }
  // A liquid can be the entire world. A missing floor (-1) leaves a
  // submerged body afloat even while it travels level or treads in place.
  // A rider, a wader or a mover with its feet down still has support.
  let depth = smoothstep(0.36, 0.5, wet);
  let afloat = f32(depth > 0.0 && !rides && !(footed > 0.5) && (ground.z < 0.5 || ground.x == -1.0));
  // (whose game says they are on the ground, avatar.grounded, bears wholly on their feet, whatever is seen under them and however fast they are moved)
  let flies = select(max(max(smoothstep(high.x, high.y, ground.x) * saturate(2.0 + ground.w), carried), max(leaps, afloat)), 0.0, avatar_grounded(k) > 0.5); let bears = 1.0 - flies;
  var flown = k15; flown.z = legT; let quick = mix(k7.w, rose, 1.0 - exp(-dt * 30.0)); let rise = mix(k6.z, clamp(rose, -12.0, 12.0), 1.0 - exp(-dt * 12.0)); var arms = k7.z; var falls = k26.zw; var in6 = k6; var sits = 0.0;
  // ALL OFF ITS FEET (seat, air, landing, liquid, rock) BEHIND ONE TEST: unasked, every weight of it nought, it stays so, a stroke's phase where it was
  if (any(max(max(vec4f(flies, climbs, sit.x, sat.x), vec4f(k15.xyw, sat.w)), vec4f(abs(k29.yzw), max(k7.z, max(k6.x, k6.y)))) > vec4f(0.0))) {
  // (IT SITS as told, avatar.sit: onto a seat behind it over 1.2 s and off it over 1.1 s, the going's (settles); where it sits as it stands, set on a seat or riding, by a fade of 0.4 s each way)
  if (sit.x > 0.5) { sat = vec4f(sat.x, mix(sat.yz, sit.yz, select(1.0 - exp(-8.0 * dt), 1.0, sat.x <= 0.0)), 0.0); }
  sat.x = saturate(sat.x + select(-dt, dt, sit.x > 0.5) / select(0.4, select(1.1, 1.2, sit.x > 0.5), avatar_aft(k) > 0.0)); sits = smoothstep(0.0, 1.0, sat.x);
  // (in the air a moment off the ground, at once as it leaps; down again in 1/8 s, its arms in three. w: the seconds it neither sped up as what falls does nor fell: it is borne)
  let aired = flown.x > 0.0; flown.x = select(0.0, flown.x + dt, flies > 0.5);
  let lifts = max(smoothstep(0.06, 0.2, flown.x), smoothstep(0.5, 1.2, quick / free) * step(1.0e-5, flown.x)); let arms2 = follows(k7.z, k29.w, lifts, select(1.0 / 0.12, 25.0, lifts > k7.z), dt); arms = arms2.x; k29.w = arms2.y;
  flown.w = saturate(flown.w + dt * select(-5.0, mix(1.0, -2.0, drops), flies > 0.5));
  // (how it fell. x: when it landed; y: how fast it fell then, or falls)
  let above = select(k24.z, 0.0, flies > 0.5 && !aired) + risen; ${keptAt(24)}.z = above;
  if (flies > 0.5) { falls.y = max(falls.y * exp(-dt / 0.06), -min(rose, k7.w)); } else if (aired) { falls.x = now - max(dt - max(-risen, 0.0) / max(falls.y, 0.1), 0.0); }
  // IT LANDS ON ITS FEET: over the last 0.16 s before it is down where it left the ground, or on ground it nears, its legs leave
  // their tuck for the stand, or the stride's own next landing (the ground's height comes a twentieth of a second late)
  var lands = 0.0; var nears = 0.0;
  if (flies > 0.5 && falls.y > 0.0) {
    let home = (1.0 - smoothstep(0.06 * falls.y, 0.24 * falls.y, above)) * (1.0 - smoothstep(0.1, 0.4, -above / legT));
    // (near the eye her thread tells when it will be down, on whatever: goes.js comes)
    let comes = select(vec4f(0.0), motionAsks[gNear + 8u], gNear != 0u); let told = select(0.0, 1.0 - smoothstep(0.06, 0.24, comes.x - now), comes.w > 0.5);
    lands = smoothstep(0.3, 1.0, falls.y) * max(max(home, told), select(0.0, 1.0 - smoothstep(0.11 * falls.y, 0.29 * falls.y, ground.x), ground.x > 0.005)); nears = lands * smoothstep(0.15, 0.3, flown.x) * (1.0 - smoothstep(0.5, 1.1, B.speed / free));
  }
  // (its feet under it: as it nears, and behind its touch till its going or its stand has it)
  { let was = sat.w; let since = now - falls.x; let on = went > 0.6 * B.speed * dt && B.speed > 0.6 * less; let to = select(select(0.0, was, since < select(0.8 * B.beat, 0.09 - 0.07 * smoothstep(1.05, 1.4, B.speed / free), on)), nears, flies > 0.5); let on9 = follows(was, k29.z, to, select(select(1.0 / 0.09, 1.0 / 0.045, on), 1.0 / 0.035, to > was), dt); sat.w = on9.x; k29.z = on9.y; }
  // (y: how much it is off its feet, which its whole pose goes by: legs, trunk and what its feet ask of the ground)
  { let on9 = follows(flown.y, k29.y, min(lifts, 1.0 - lands), 25.0, dt); flown.y = on9.x; k29.y = on9.y; }
  ${keptAt("SIT_AT")} = sat;
  // (IT SWIMS off its feet, its middle under a liquid, avatar.wet: its floor's depth, in heights; it climbs as its mover says)
  // ITS HOLDS go by it as it goes on and turns: one out of reach let go at once, kept half as far again with no rock before a hand (it presses up over a lip). The rock is the world's shape's,
  // by avatarGround: where it tells none, or further in than the limb reaches, as far as before its trunk
  var pace = vec4f(0.0); if (climbs != 0.0 || k6.y > 0.01) { B.arm = boneLong(6u) + boneLong(7u); pace = climbPace(vec2f(goes2.x * v, rise), legT, B.arm); }
  if (max(climbs, k6.y) > 0.01) {
    let walls = ${hold(4)}; let trunk = climbWalls(kept, 0.5 * size_x(k)); let shift = W - k0.xyz; let d = climbs * vec3f(-dot(shift, came.bx), shift.y, -dot(shift, came.bz)); let cd = cos(dh * climbs); let sd = sin(dh * climbs);
    // OVER A LIP NO HOLD IS IN THE AIR OVER THE ROCK, AND NONE IN IT (lip: how high the rock's top lies over its floor, its mover's word; -1: none). A hand's hold is on the lip, half a palm over the top and two past its edge, as that comes under its home, and stays while the body rises. A foot's is on the top as that comes within a high step of its home (0.45 of a leg, and what the body rises while the foot comes): the right first, the left when the right stands there; a foot on its way waits no higher than its step. As a climb begins its right foot bears on the ground it stood on, till that is out of reach or the top in it. (top: the highest this limb's hold lies; onto: how far out it lies there; face: how far in it may go under the top; high: how high it may be now)
    let lip = max(motionLip(k) - (W.y - 0.5 * size_y(k)), -1.0); let lipped = lip > -1.0; let palm = 0.05 * size_y(k) / ${TALL};
    // (edge: how far before its middle the lip's edge is, by a hand that has it; -1: none has. A foot's holds go by it: the body comes over the edge as it tops out)
    let h0 = ${hold(0)}; let h1 = ${hold(1)}; var edge = -1.0; if (lipped && k6.y >= 0.01) { let on0 = h0.w <= 0.0 && h0.y >= lip + 0.5 * palm - 0.02 * legT; let on1 = h1.w <= 0.0 && h1.y >= lip + 0.5 * palm - 0.02 * legT; if (on0 || on1) { edge = select(h1.z, select(h0.z, min(h0.z, h1.z), on1), on0) - d.z - 2.0 * palm; } }
    for (var e = 0u; e < 4u; e++) {
      let was = ${hold("e")}; var wall = nth(walls, e); let by = select(select(trunk.x, edge, edge > -0.5), trunk.y, e < 2u); let rock = wall > 0.0 && wall < by + select(0.5 * legT, B.arm, e < 2u); if (!rock) { wall = by; } var home = climbHome(e, legT, B.arm); var to = motionReach(home, pace, k6.w, e);
      let top = lip + select(jointY(14u), 0.5 * palm, e < 2u); let onto = by + select(0.25 * legT, 2.0 * palm, e < 2u); let q = was.xyz - d; let face = max(q.x * sd + q.z * cd, wall); let high = select(min(top, home.y + 0.45 * legT), top, e < 2u); let other = ${hold("5u - e")};
      var held = was.w; var tops = false; if (lipped && max(home.y + select(0.45 * legT + max(rise, 0.0) * sqrt(legT / 9.8), 0.0, e < 2u), to.y) >= top && (e != 2u || (other.w <= 0.0 && other.y >= lip + jointY(14u) - 0.06 * legT))) { if (was.y - d.y < top - 0.06 * legT && held <= 0.0) { held = 1.0e-4; } home.y = min(home.y, top); to = vec3f(to.x, top, 0.0); wall = onto; tops = true; }
      // (as a climb begins a limb has its first hold: the pose's coming is its way to it)
      var p = vec4f(to.xy, wall, -1.0); if (e == 3u) { let r = joint(17u); p = vec4f(r.x, r.y, r.z + 0.15 * legT, 0.0); }
      if (k6.y >= 0.01) { p = vec4f(q.x * cd - q.z * sd, q.y, q.x * sd + q.z * cd, held); p = motionHold(p, home, vec4f(to.xy, wall, to.z), pace.z, select(1.3, 0.8, rock) * climbReach(legT, B.arm), climbReach(legT, B.arm), dt * motionReaching(pace, sqrt(legT / 9.8))); }
      // (on its way to the top a limb comes up to its height first and over the edge after, a foot a tenth of a leg over it at the middle of its way (over): none comes at it through the corner. Come to the top it is on it; a foot whose step the top is still over is on its way yet; under the top no hold goes further in than it lay or the shape tells rock)
      if (lipped) { let over = select(0.0, 0.1 * legT * sin(3.14159265 * saturate(p.w)), tops && e >= 2u && p.w > 0.0); if (tops && p.w > 0.0) { p.y = mix(p.y, top + over, 1.0 - exp(-dt * 20.0)); } if (tops && p.w == -1.0) { p.y = top; p.z = onto; } if (p.y > high + over) { p.y = high + over; if (high < top && p.w <= 0.0) { p.w = 0.999; } } if (p.y < top - 0.02 * legT && k6.y >= 0.01) { p.z = min(p.z, face); } }
      ${hold("e")} = p;
    }
  }
  let in2 = k6.xy + (vec2f(depth * flies, climbs) - k6.xy) * (1.0 - exp(-dt * 8.0)); in6 = vec4f(in2 * step(vec2f(GRAIN), in2), 0.0, fract(k6.w + dt * mix(strokes(rise), pace.w, climbs)));
  }
  // Take-off chooses the leading leg once. Its foot still has to land after the airborne blend ends.
  ${keptAt(15)} = flown; ${keptAt(29)} = k29; ${keptAt("RIDE_AT")} = vec4f(about, high7, select(ride.w, step(0.5, select(fract(B.dice * 3.7), fract(steps + 0.999), v > 0.25 * free)), flown.x > 0.0 && k15.x == 0.0));
  // (each hand takes what it holds, and lets it go, over TAKES: at once in the last pose of one who lies still)
  ${keptAt(28)} = vec4f(select(saturate(k7.xy + (2.0 * takes - 1.0) * dt / ${TAKES}), takes, lain), arms, quick); ${keptAt(27)} = vec4f(in6.xy, rise, in6.w);
  // ONE WHO PRESSES ON A THING IN ITS WAY HAS A HOLD ON IT FOR EACH HAND, in the rows a climb's holds lie in. How much it presses (the first pose's row, w; nought with no wall said it stays so, unworked): all of it where its mover says the thing stands 0.7 of its width before its middle or nearer, none where it stands its width off (a door swung away is let go); it comes evenly over 0.3 s (its hips and feet all but stop where they are as its body goes on to the thing, and its hands are on it as they meet) and goes over 0.6 s where it stands, whose feet come back under it by steps, and over 0.25 s where it walks on; none of one who climbs or is off its feet, and none where its mover says no top (a person, another mover: no hand goes to them). Its mover says a wall only while it wishes to go: its holds stay as they lay while the press leaves it.
  // A hold: before its shoulder and a little out, on the face as that lies across its way (its mover's skew); over the edge of the thing's top (its wrist's thickness over it: top9, how high the top lies over its floor) where that is under its chest, a fifth of an arm under its shoulder, else on the face at that height; over9 (kept under nought, by halves): how much it lies on the top
  let r9 = kept + CARRY_AT - 1u; let short9 = walledOf(k, W.y - 0.5 * S, k29.x); let was9 = motionSaid[r9].w; if (max(short9, was9) > 0.0) { let sx9 = size_x(k); let top9 = motionLip(k) - (W.y - 0.5 * S);
    let on9 = was9 + clamp(smoothstep(0.03 * sx9, 0.3 * sx9, short9) * (1.0 - climbs) * (1.0 - flown.y) * step(-1.0e5, top9) - was9, -dt / select(0.6, 0.25, v > 0.4 * free), dt / 0.3); motionSaid[r9].w = on9 * step(1.0e-4, on9);
    if (short9 > 0.0 && top9 > -1.0e5 && max(climbs, k6.y) <= 0.01) { let size9 = S / ${TALL}; let arm9 = boneLong(6u) + boneLong(7u); let face9 = max(sx9 - short9, 0.0);
      for (var e = 0u; e < 2u; e++) { let sh9 = joint(6u + 3u * e); let y0 = sh9.y - 0.2 * arm9; let y1 = top9 + 0.07 * size9; let over9 = saturate((y0 - y1) / (0.1 * size9)); ${hold("e")} = vec4f(1.1 * sh9.x, min(y0, y1), max(face9 + 1.1 * sh9.x * motionSkewed(k), 0.0) + 0.05 * size9 * over9, -0.5 * over9); } } }
  // (EACH FOOT THAT LANDS WHILE IT BEARS IS COUNTED, as it went on, not as it was put: lib/motion's footsteps tells the game. Its ankle's last place, set down by its ankle)
  let trod = vec4f(k26.xy + select(vec2f(0.0), newly, bears > 0.5 && !again), falls.xy); ${keptAt(26)} = trod;
  if (feet != 0u) { ${BOTH} { let a = ${keptAt("16u + e * 2u")}.xyz - vec3f(0.0, B.ankle * legT, 0.0); motionAsks[feet + e] = vec4f(W + came.bx * a.x + came.bz * a.z + by * a.y, side2(trod.xy, e)); } }
  // (how its speed changed since, for what is soft of it, and how it goes through the air: one in what has its own air about it, avatar.sheltered, as they go in that. A skirt stood out in a moving train as behind a motorcycle. A picture drawn before its game has laid it anew says nothing of its pace: that holds, and dies away over an eighth of a second. Read as a halt, it opened the coat of one who flies and shut it again, picture by picture)
  { let m = gBones + SOFT_AT; let on = select(W - k0.xyz, went7, calm7); let goes = select(on / max(dt, 0.001), soft.xyz * exp(-8.0 * dt), dot(on, on) == 0.0 && soft.w == 1.0 + f32(calm7)); let kick = goes - soft.xyz; ${lay(["select(vec3f(0.0), kick, soft.w == 1.0 + f32(calm7) && dt > 0.0 && dt < 0.25 && dot(kick, kick) < 900.0), clamp(dt, 0.0, 0.07)", "goes, 1.0 + f32(calm7)"], 0, "m")} }
  // (how fine: by the pixels they stand in, and by no lod of the world: what hangs of one near is laid whole where a device draws the world by a quarter. By the lod too, a player at 230 pixels on a Pixel 8a was laid as one of 58, and their boots ran out through their skirt)
  let fine = smoothstep(40.0, 100.0, seen * camera.resolution.y); keeps(fine, seen, (1.0 - flown.y) * (1.0 - k6.x) * (1.0 - sits)); let asked = gBones + ASKED_AT; if (hid) { motionSaid[asked].y = 0.0; ${LASTS} = vec4f(0.0, 0.0, now, select(fine, keptHung(hungOn(${LASTS})), lain)); return; } motionSaid[asked].y = select(1.0, 3.0, fine > 0.0); motionSaid[asked].w = now;
}
// (a weight goes to where it is asked, its speed as continuous as its place: a follow damped as it is stiff. x: the weight; y: its speed. Under GRAIN, a float's grain of one, it is nought: what it gates ends)
fn follows(${f32s("x, v, to, w, dt")}) -> vec2f { let t = max(dt, 0.0); let e = exp(-w * t); let d = x - to; let a = clamp(v, -w, w) + w * d; let on = vec2f(saturate(to + (d + a * t) * e), (clamp(v, -w, w) - w * a * t) * e); return on * step(GRAIN, on.x); }
const GRAIN = 5.96e-8;
// (what a going left is asked: its said rows' place, nought where it asks no pose. NTH: their stir's row, w their thing while asked)
fn askedOf(k: Thing) -> u32 {
  gRig = motionRig(k); gTall = size_y(k); if (!has(k) || gRig == 0u || u32(motion_body_first(k)) == 0u) { return 0u; }
  let said = u32(motion_body_said(k)); gBones = said + SAID_AT + OWN_ROWS; return select(said, 0u, said == 0u || ${ASKED}.y == 0.0);
}
// (1: their trunk is one solid thing: it does not bend, and goes as their hips go)
fn solidOf(k: Thing) -> f32 { return f32((u32(avatar_move(k, 4)) >> 3u) & 1u); }
// (one whom loops of the whole body hide goes on where something hangs on them: lib/motion/slack.js)
fn hangsAny(k: Thing) -> bool {
  let R = motionRig(k); if (R == 0u || motionBy(R) != avatarPass) { return false; } if (avatar_move(k, 20) + avatar_move(k, 24) > 0.0 || ((u32(avatar_move(k, 4)) >> 16u) & 15u) != 0u) { return true; }
  for (var e = 0u; e < ${WIDES[0]}u; e++) { if (distance(motionV3(R + 8u + (${SLEEVES}u + e * ${WIDES[1]}u) * 16u), motionV3(R + 24u)) > 0.002) { return true; } } return false;
}
// THE POSE ITS MOTION ASKS AT ONE MOMENT (n: now, a beat and two beats ago). The moves lay a gait's 2 s past a place's change, a pace's end 1.52 (PACE's w: its ask); the hands turn it, stand who has none, end it.
// (a wait by its number: every other one is this person's own (gOwn), the rest are thrown. A hand at the hip they stand on, both at the hips, or neither; and a man's hang, or both are at his hips: one alone is how a woman stands)
fn waitsAs(n: f32) -> vec2f { let x = select(hash(u32(n), u32(gOwn * 255.0)).x, gOwn, n - 2.0 * floor(0.5 * n) < 0.5); return step(mix(0.45, 0.8, B.he), x) * max(${pair("max({|-}gSide, 0.0)")}, vec2f(step(0.8, x))); }
// (which places her hands have in her own way: at her waist where her arms would be folded and cannot be, and none under a cloak, stances.js rides)
fn herHands(k: Thing) -> vec4f { let w = avatarHerStood(abs(avatar_move(k, 0)), fract(2.0 * avatar_move(k, 2))); let h = avatarHerHands(w.x); let over = step(vec2f(${CROSSES[0]}), h.xy) * step(h.xy, vec2f(${CROSSES[1]})) + step(vec2f(${CROSSES[2]}), h.xy) * step(h.xy, vec2f(${CROSSES[3]})); return select(select(h, vec4f(mix(h.xy, vec2f(${PUTS.waist}.0), over), h.zw), w.z >= 1.0), vec4f(0.0), w.z >= 2.0); }
// (the line of stances.js PLACES each hand lies by, of the side they stand on and of the other: on the bone of the hip, of whoever stands in no way of those)
fn laysAt(k: Thing) -> vec2f { return select(vec2f(${PUTS.waist - 1}.0), abs(herHands(k).xy) - 1.0, gWay > 0.0); }
// (and hers, which of her hands are laid on her: her own way's the first two, then as she shifts, and so on)
fn herWaits(k: Thing, n: f32) -> vec2f { let h = herHands(k); let w = select(step(vec2f(0.5), h.xy), h.zw, n - 3.0 * floor(n / 3.0) > 1.5); return select(w.yx, w, gSide > 0.0); }
// (a turn of ahead, about and aside, said of one who faces the way a gait runs, as one facing a to the right of it says it; what it bows ahead by so much)
fn leant(t: vec3f, much: f32, a: f32) -> vec3f { let c = cos(a); let s = sin(a); let x = t.x * much; return vec3f(x * c + t.z * s, t.y, t.z * c - x * s); }
fn avatarMoves(i: u32) {
  ${WHO("let a = i >> 2u; if (a >= motionStirs_count()) { return; } let l = i & 3u; let trods = l == 3u; let n = select(l, 0u, trods);", "var pace = vec2f(0.0); if (B.rest <= HALTS) { let ends = ranged(); pace = vec2f(paced(0.015, 0.4, ends), paced(0.8, 1.05, ends)); }")} if (!trods) { ${PACE} = vec4f(pace, 0.0, asked.w); }
  // (A GAIT'S MOMENT IS TWO BANDS', its feet's rows and the rest; one borne, the first's whole)
  let one = gBorne.y != 0.0; if (!(${GAITS}) || (trods && (one || n > 0u))) { return; } let all = trods || one; var p: Pose;
  if (!trods) { gStand = stand(); if (gFast < 1.0) { p = walk(); }
    // Use the same measured gait at shoulders and hips. Instantaneous speed
    // used to snap the arms into a sprint on the first lateral step.
    if (gFast > 0.0) { let r = run(); if (gFast < 1.0) { p = blend(p, r, gFast); } else { p = r; } }
    // THE GAIT IS DRAWN FOR THE WAY ITS LEGS RUN, AND THEY LOOK ANOTHER: the hips face their legs' way as far as a trunk twists, the chest goes a third of that with them, the head keeps to the look. What each leans along the way and across it, on the one under it, it leans there still, said by how it faces.
    // Lean with forward travel. The feet can reverse underneath a chest that still faces ahead.
    let h9 = hipsTo(B.way); let c9 = 0.35 * h9; let much9 = (1.0 - 0.6 * gBack) * abs(gTo.y); let bow9 = p.lean.x + p.chest.x;
    p.lean = gStand.lean + leant(p.lean - gStand.lean, much9, B.way - h9) + vec3f(0.0, h9, 0.0); p.chest = gStand.chest + leant(p.chest - gStand.chest, much9, B.way - c9) + vec3f(0.0, c9 - h9, 0.0); p.head = gStand.head + leant(p.head - gStand.head, much9, B.way) - vec3f(0.0, c9, 0.0);
    // (their arms are drawn from a chest that bows: of the bow it gives up they keep theirs, or a hand ahead comes up to the chin)
    { let a9 = bow9 - p.lean.x - p.chest.x; let cs9 = vec2f(cos(a9), sin(a9)); ${sides("p.hand@ = vec3f(p.hand@.x, dot(p.hand@.yz, vec2f(cs9.x, -cs9.y)), dot(p.hand@.yz, cs9.yx));")} }
    let hips9 = swungBy(vec2f(p.hips.x, p.hips.z - gStand.hips.z), B.way);
    // Follow the foot taking the load, with the shoulders countering
    // the hips. Maintain a soft knee between successive sideways steps.
    let across = motionAcross(gTo) * (1.0 - B.machine);
    let load = cos(TAU * (B.step - 0.25 * standsFor(gFast)));
    let shift = across * load;
    p.hips = vec3f(hips9.x + 0.035 * shift * B.leg, p.hips.y - across * B.leg * (0.028 + 0.014 * load * load), hips9.y + gStand.hips.z);
    p.lean.z += 0.038 * shift; p.chest.z -= 0.062 * shift; p.head.z += 0.024 * shift;
    ${sides("p.hand@ += (1.0 - B.machine) * motionSideHand(gTo, {1.0|-1.0}, load, gFast);")}
    let points9 = footPoints(); p.turns = vec4f(p.turns.xy + points9, p.turns.zw); }
  if (all) { let q = strides(); p.footL = q.L; p.footR = q.R; p.carried = q.carried; p.swung = q.swung; }
  let o = gBones + 12u * n; if (!trods) { ${lay(LAYS.slice(0, 4))} ${lay(LAYS.slice(7), 7)} } if (all) { ${lay(LAYS.slice(4, 7), 4)} }
}
fn avatarHands(i: u32) {
  ${ASKS("let a = i / 3u; if (a >= motionStirs_count()) { return; } let n = i - 3u * a;", "let took = " + PACE + "; let lain = took.w == asked.w; let pace = took.xy * f32(lain);")}
  gSince = select(camera.time - fall.z - ago, -1.0, flown.x > 0.0 || fall.z <= 0.0); gGave = vec2f(0.0); if (flown.y < 0.999 && fall.z > 0.0) { let since = camera.time - fall.z - ago; gGave = (1.0 - flown.y) * ${pair("gives(since{| - 0.06 * body.beat}, fall.w)")}; }
  if (land < 1.0) {
  // (of who sits alone: they sit back till their own back is against a chair's, or as far ahead of it as theirs is thick and what hangs from their shoulders has room between, gBacks; gWalled: one stands behind them; gThick: how much thicker their thighs are than most. Whom the guard holds is set ahead of it alone, as they were)
  if (gSits > 0.0) {
    let thigh = avatar_move(k, 28); let laps = avatar_move(k, 34); /* (and one open at its sides with a panel before it, 20: 4, is a skirt too: her knees were as far apart as in trousers, and the panel sank between them) */ gSkirt = max(step(0.5, avatar_move(k, 57)), step(3.5, avatar_move(k, 20))); /* (a thigh may be broader than it is high: in no skirt a hand lies by how high it is) */ gThigh = S * vec4f(select(max(thigh, laps), laps, gEase > 0.5 && laps > 0.0 && gSkirt < 0.5), avatar_move(k, 29), max(0.62 * thigh, avatar_move(k, 35)), thigh); gTogether = max(gSkirt, step(0.5, -avatar_move(k, 57))); gShin = S * avatar_move(k, 30);
    let wall = avatar_back(k).x; let deep = avatar_move(k, 37) / 0.96;
    // (as broad as it is straight, 28, or as high as it is raised, 34)
    gThick = saturate(max(thigh, laps) / 0.088 - 1.0); gBelly = 0.0;
    if (gEase > 0.5) {
      gBelly = S * avatar_move(k, 36) / 0.96; gWalled = step(0.001, wall);
      gBacks = gWalled * clamp(S * (deep - 0.015 + 0.06 * step(0.5, avatar_move(k, 24))) - wall, -0.12 * S, 0.1 * S);
    }
    else { gBacks = select(0.0, clamp(S * (deep + 0.005) - wall, 0.0, 0.1 * S), wall > 0.001); }
  }
  // (it treads with the liquid at its shoulders, as far as the ground under it lets it, and lies in its face as it goes, head not yet under)
  if (max(gSwims, gClimbs) > 0.0) { gStroke = vec2f(k6.w, mix(strokes(k6.z), climbPace(vec2f(gAside, gRise), body.leg, body.arm).w, step(0.5, k6.y))); let bed = ${keptAt(20)};
  let wet = avatar_wet(k); gSunk = clamp(${SHOULDER} - wet, 0.0, ${SHOULDER} - 0.5) * S; gLies = max(wet - 0.5, 0.0) * S * (1.0 - smoothstep(${SHOULDER}, 1.0, wet)); if (bed.z > 0.5 && bed.x != -1.0) { gSunk = min(gSunk, max(bed.x, 0.0)); } gWall = 0.5 * size_x(k); }
  }
  if (max(gSwims, abs(gBorne.y)) > 0.0) { gBow = motionTipped(${BY}, -${BZ}); }
  // (a hand that holds a thing is carried where it is, one who sits too: seatHeld clears their legs)
  let hp9 = ${pair("avatar_move(k, {61|62}u)")}; var held9 = vec2f(0.0); var lands9 = vec2f(land); if (gSits > 0.0) { held9 = hp9 * ${pair("step(1.0, gCarry@.w)")}; lands9 = select(vec2f(land), vec2f(1.0 - max(gSwims, gClimbs)), held9 > vec2f(0.0)); }
  // (one plainly grown who runs carries what they hold beside the leg that swings: as far out of their shoulder as their hip joint and the thing's own room toward them stand, where nearer a lifted thigh would come up into it. And an arm with a thing hangs as from an upright chest: a run's bow would take the hand back and what it holds into them: bow9)
  // A START BEGINS FROM THE POSE THEY STOOD IN and goes to the gait's over its first 0.45 of a beat. One who rested but briefly (avatarPose) keeps their gait. (that pose, then now's: a device makes a program by its calls)
  var p: Pose; let gaits = ${GAITS}; if (gaits) { p = laid(n); p.toes = p.swung.yw; }
  let starts = B.rest <= 0.0 && (!lain || (B.gone < 0.45 && !briefly())); let goes = select(starts, go >= 1.0 && gBorne.y <= 0.0, lain); let off = max(gAloft + gArms, gLands) > 0.0;
  // (ONE BRANCH PAST A STAND'S TURN, THE AIR AND A LANDING, a device works both arms of a short one: who wholly goes, unborne and long begun, is their gait. A turn says all it goes by, field by field: laid back as one, a Mali held the stand's rest and nought gone through each start. A halt eases 1.5 beats; one borne hangs in its moment's rows)
  if (starts | !goes | off | (land < 1.0)) { gStand = stand();
  if (starts | !goes) {
  ${STOOD}
  if (lain) {
  if (gaits) {
    let h = p; p = blend(h, w, go);
    // (a foot the going's end sets down comes down as a step, highest at half the gait)
    let ends = max(go - smoothstep(0.015, 0.4, legPace()), 0.0) / max(go, 0.001); let arc = 0.2 * go * (1.0 - go) * ends;
    ${sides("p.foot@.y += arc * length(w.foot@.xz - h.foot@.xz);")}
    // (one who sets off at a run is at its pace before its gait is theirs: till then a foot in the air is lifted as far as that lacks, 0.15 of a leg at the middle of its swing. The second foot went a meter along the ground in an eighth of a second)
    let lacks = 2.4 * B.leg * (1.0 - 0.65 * motionAcross(gTo)) * (1.0 - go * gFast) * smoothstep(0.8, 1.05, legPace()); if (lacks > 0.0) { ${BOTH} { let t9 = trodAt(e); let k9 = select(t9.k * (1.0 - t9.k), 0.0, t9.on); ${only("p.foot@.y += lacks * k9 * k9;")} } }
  }
  if (starts) {
    let f = fract(B.step); let on = 2.0 * fract(0.5 * (B.step - gSet)); let went = select(on, 0.0, on > 1.5); let f0 = fract(vec2f(f, fract(f + 0.5)) - went + 1.0); let e = u32(f0.x >= f0.y);
    // (the feet they stood on are left behind, as far as the spot of the one that bears has come from under them: it stands where it stood, whatever is left of the stand)
    let j9 = joint(14u + 3u * e); let b9 = ${its("before.foot@")}; let d = vec2f(j9.x + sideOf(e) * b9.x, j9.z + b9.z) - spotOf(e);
    ${sides("before.foot@ -= vec3f({|-}d.x, 0.0, d.y);")}
    // Let the gait and the reach of the supporting leg set the hip height throughout the first step.
    let firstStep = max(smoothstep(0.0, 0.45, B.gone), smoothstep(0.0, 0.5, went));
    let gait = p; p = blend(before, p, firstStep);
    // (the foot they stood on leaves the ground as its gait lifts it, whatever is left of the stand: half a lift skims)
    ${only("p.foot@.y = max(p.foot@.y, gait.foot@.y); p.toes.# = max(p.toes.#, gait.toes.#);")}
    let through = select(vec2f(0.0), saturate(went / max(1.0 - f0, vec2f(0.2))), f0 >= vec2f(WALK_STANDS));
    let up = 0.075 * B.leg * (1.0 - 0.5 * motionAcross(gTo));
    // (of one plainly grown the foot that takes the first step goes at once and evenly to where their walk lands it, and stands there: it went off slowly behind a body already going, to a place part their stand's still, which went on with them)
    let walks9 = gaits && B.grown > 0.5;
    ${sides("if (through.# > 0.0) { var to9 = gait.foot@; if (walks9) { to9 = w.foot@; } p.foot@ = mix(p.foot@, to9, mix(smoothstep(0.0, 0.8, through.#), saturate(through.# / 0.8), B.grown)) + vec3f(0.0, up * sin(PI * through.#), 0.0); }")}
    // (the foot that bore goes and points where its gait lands it by the end of its own first swing, as the other does: held back with the rest of them it was a hand's length short of there, and jumped, and turned as it stood)
    let comes9 = sided(smoothstep(vec2f(0.0), vec2f(1.0), through), e, smoothstep(trodAt(e).st, 1.0, side2(f0, e) + went));
    if (gaits) { p.turns = vec4f(mix(p.turns.xy, w.turns.xy, comes9), p.turns.zw); let at9 = mix(${its("p.foot@")}.xz, ${its("w.foot@")}.xz, side2(comes9, e)); ${only("p.foot@ = vec3f(at9.x, p.foot@.y, at9.y);")} }
    // (and the arms of one plainly grown go with that first step: their gait's as its foot comes down, where the rest of them takes 0.45 of a beat)
    if (B.grown > 0.5) { let arms9 = max(firstStep, smoothstep(0.0, 0.8, max(through.x, through.y))); ${sides("p.hand@ = mix(before.hand@, gait.hand@, arms9);")} p.bends = mix(before.bends, gait.bends, arms9); }
  } } }
  if (off) {${OFF}
  } }
  p = settles(p, go); let size9 = S / ${TALL}; let run9 = gFast * B.grown * land * step(vec2f(1.0), ${pair("gCarry@.w")}); let bow9 = (p.lean.x + p.chest.x) * run9 * step(${pair("gCarry@.w")}, vec2f(2.99));
  // (the last number: the chest's bow, since a free hand's round is asked upright)
  ${BOTH} { var c = ${its("gCarry@")}; let fast9 = side2(run9, e); if (fast9 > 0.0) { let bow = side2(bow9, e); c = vec4f(mix(c.x, max(c.x, (abs(jointX(12u + 3u * e)) + seatIn(side2(hp9, e), size9) + SEAT_GAP * size9 - abs(jointX(6u + 3u * e))) / B.arm), fast9), c.y + bow * c.z, c.z - bow * c.y, c.w); } let to = carriedTo(${its("p.hand@")}, c, side2(lands9, e), p.lean.x + p.chest.x); ${only("p.hand@ = to;")} }  // (an arm that hangs free hangs plumb, however the chest that carries it tips)
  // ONE WITH A LONG THING IN BOTH HANDS STANDS AND GOES WITH THEIR CHEST TURNED TO IT, the shoulder of the hand that has its handle back, and their face ahead (hold.js both): it comes and goes with their hands (the going's, 28; which hand was the other's, the bones' pass's). A number under nought where a lap would be says a hand is the other one (avatar.move 61, 62)
  { let fore9 = select(vec2f(motionSaid[kept + CARRY_AT + 5u].y, motionSaid[kept + CARRY_AT + 11u].y), vec2f(1.0), hp9 < vec2f(0.0)) * smoothstep(vec2f(0.0), vec2f(1.0), ${keptAt(28)}.xy) * (1.0 - max(gSwims, gClimbs)); let turn9 = ${BLADED.toFixed(3)} * (fore9.y - fore9.x); p.chest.y += turn9; p.head.y -= turn9; }
  // WHAT A GROWN ONE'S FREE HANDS DO AS THEY WAIT: arms that only hang are a soldier's. From their halt's end (HALTS beats stood, where avatarWent begins one first seen standing: no hand at a hip in a first pose), over 1.5 s, and while alive at rest, each 9 s stood are a wait (waitsAs),
  // begun at their own moment, gone from the last to this in 1 s. One who sets off leaves it as their start goes, over its 0.45 of a beat, by how long
  // they had stood (gStood) and nothing that changes as they go, so no hand leaps. A hand that holds keeps what it holds.
  // (the hip their weight is on, gSide: that hip stands out and up and its shoulder low, and a hand comes to rest on it. On the other hip it lay under the shoulder that is up, the trunk gone over away from it: a shrug held)
  // (x, y: a hand at the hip, left, right)
  // (AND NONE OF ONE WHOSE POSES ARE HELD, an art of squares: its standing people are still, and a hand that came and went would have each drawn again at every throw. lib/motion's stepped.js says in their seventh row when it last held them, 1 s over the clock, so a row nobody wrote says never; the clock turns in the hour)
  // (as far as the plumb, nought of who wholly goes, 0.9 of a beat gone)
  var do9: vec2f; var laidL9: vec4f; var laidR9: vec4f; let c16 = heldIn(k, 16u); 
  if (gIdle > 0.0 || B.gone < 0.9) {
  let first9 = u32(motion_body_first(k)); let since9 = abs(camera.time + 1.0 - skeletons[first9 + 6u].y); let kept9 = f32(first9 > 0u) * step(min(since9, abs(3600.0 - since9)), 0.5);
  let st9 = select(select(B.rest * B.beat, gStood, B.rest <= 0.0), wakes() - gStood - B.ago, gStood < 0.0); let tk9 = st9 / 9.0 + B.dice; let ti9 = floor(tk9); let u9 = clamp(fract(tk9) / 0.13, 0.0, 1.0);
  let was9 = max(ti9 - 1.0, 0.0); let to9 = u9 * u9 * u9 * (u9 * (6.0 * u9 - 15.0) + 10.0); let alive9 = lives() * (1.0 - kept9); do9 = mix(waitsAs(was9), waitsAs(ti9), to9) * alive9;
  // (hers are laid from her first pose, and stay as her own way has them when no more moves: stances.js)
  if (gWay > 0.0) { do9 = mix(herWaits(k, 0.0), mix(herWaits(k, was9), herWaits(k, ti9), to9), alive9); }
  // (and come as her feet step home, 1.2 beats after her last stride: she has not come to rest till they lie there)
  let laid9 = step(0.01, gWay); let halt9 = HALTS * B.beat * (1.0 - 0.6 * laid9); do9 *= ${pair("step(gCarry@.w, 0.99)")} * step(vec2f(0.0), hp9) * (B.grown * land * (1.0 - gAloft) * smoothstep(halt9, halt9 + 1.5, st9) * (1.0 - smoothstep(0.0, 0.45, B.gone)));
  // (at the hip the hand lies on what they wear there, its elbow out and behind, a little further or less by who they are. A hip is the hips': the hand is hung on them where they stand (the hung hands' rows, under), not said from the shoulder, which a chest that bows or tips carries off the hip)
  { let hands9 = laysAt(k); let on9 = select(hands9.yx, hands9, gSide > 0.0); let in9 = 0.5 - fract(abs(avatar_move(k, select(7u, 0u, gWay > 0.0))));
    ${sides("laid@9 = avatarHerAt(on9.#); if (on9.# < 1.5 || on9.# == " + (PUTS.belt - 1) + ".0) { laid@9.x += in9; } else if (on9.# < " + (PUTS.under - 1) + ".0) { laid@9.x += c16.y; laid@9.z *= c16.w; } else if (on9.# != " + (PUTS.hair - 1) + ".0) { let broad@9 = avatarBroad(on9.# + 1.0, jointX(6u) / B.arm); laid@9.x *= select(1.0, broad@9.x, laid@9.x < 0.0); laid@9.z = laid@9.z * c16.w + broad@9.y; } p.grip@ = mix(p.grip@, avatarHerGrip(on9.#), do9.#); p.bends.# += avatarHerFingers(on9.#).w * do9.#;")} }
  // (AND THEIR BODY ANSWERS THE ARM, by how much of the hand has come: they settle onto that leg, the hips further over its foot, its shoulder down and a little back, the head level and turned a little the other way. Their legs stand as they stood: both feet flat where they were, the hips no lower and tipped no further, so the leg that bears is as straight as their stand has it and the other's knee no looser, a little straighter as the hips go from over it: who stands has legs all but straight (checks/crouch). A hand laid on a body that stands square is a doll's)
  { let hz9 = gSide * (do9.x + do9.y) * (1.0 - laid9); p.chest += vec3f(0.0, 0.08, -0.06) * hz9; p.head += vec3f(0.0, -0.16, 0.06) * hz9; p.hips.x += 0.03 * hz9 * B.leg; }
  }
  // (a grown one's by the whole of that tip, the weight's and what their stand lists the chest back by, and all of it after the side has held the hand out: the stand's share laid before it was kept by one hand and lost by the other, which stood out)
  // (the weight's share is of one who stands; the chest's list of one who stands or walks, whose arm hangs as a weight, and less as they run: runHand drives a runner's arms from the chest. Behind the body's answer to a hand at a hip: the other arm hangs plumb by the list that answer gives the chest too, not off the thigh)
  let plumb = 0.9 * p.weight * tipping().y * gIdle + 0.9 * max(B.grown, gEase * gIdle) * (p.lean.z + p.chest.z) * (1.0 - gFast); ${sides("p.hand@.x {-|+}= plumb * plumbed(p.hand@, step(gCarry@.w, 0.99));")}
  { let c = c16; let thing = solidOf(k) > 0.5;
    // (nor does one plainly grown of great bulk have an arm in their trunk, where it holds nothing)
    let bulk = B.grown * smoothstep(0.2, 0.32, c.y) * land; if (thing || bulk > 0.0) { ${sides("{ let to = cleared(p.hand@, c); p.hand@ = select(mix(p.hand@, to, bulk * step(gCarry@.w, 0.99)), to, thing); }")} }
    if (!thing) { p.bends += vec4f(0.3 * bulk * smoothstep(vec2f(-0.8), vec2f(-0.45), ${pair("p.hand@.y")}) + vec2f(0.45 * B.grown * smoothstep(0.12, 0.28, c.y) * gSits), 0.0, 0.0); } }
  // (the hands hung on the body: where, the bone twice over, and how much they are, standing: no hand is hung in a leap, whose arms are its own)
  if (n == 0u) { for (var e = 8u; e < 12u; e++) { ${body("e")} = vec4f(0.0); }
    // (a hand laid on them as they stand: stances.js PLACES, by how much of it has come)
    ${sides(body("{8|9}u") + " = select(vec4f(0.0), vec4f(joint({6|9}u) + laid@9.xyz * B.arm{| * vec3f(-1.0, 1.0, 1.0)}, 2.0 * laid@9.w + min(do9.#, 0.999)), do9.# > 0.0);")} }
  if (n == 0u && land < 1.0) {
  // (what a hand that holds is kept clear of, of one who sits: the top of their thigh at the hip and at the knee, how far ahead each is, how far out the leg is, and what the thing is over: the seat, of what they lay, and the floor of what else; and how far the thigh goes out for each of it that goes ahead, which is how what they lay beside it lies; and, under nought, the share of their face, chin to eyes, that standing what they carry level on the thigh would put it before and carrying it did not, measured as they sit upright from their hip joint, so no sway of theirs moves it. The knee as it is drawn: where the legs' own solve bends it, on the hinge sit turns. What is carried level and stands over a thigh keeps the knee sit said: how it stands over a thigh as that is drawn is not built)
  if (gSits > 0.0) { ${BOTH} { if (side2(held9, e) > 0.0) { var l = gSitR; if (e == 0u) { l = gSitL; } let r9 = 0.89 * gThigh.x; let d9 = l.ankle - l.hip; let n9 = max(length(d9), 1.0e-4); let x9 = d9 / n9; let lb9 = limbBend(n9, boneLong(12u), boneLong(13u)); let knee9 = abs(l.hip.x + x9.x * lb9.x + kneeOff(x9, kneeHinge(gLegs.x, nth(sitTurns(), e), sideOf(e))).x * lb9.y); ${body("8u + e")} = vec4f(${THIGH}, l.hip.z, saturate((knee9 - abs(l.hip.x)) / max(l.knee.z - l.hip.z, 1.0e-3))); ${LAID} let hq9 = select(p.handR, p.handL, e == 0u); let jh9 = joint(12u + 3u * e); let su9 = joint(6u + 3u * e) - jh9; let oq9 = seatOver(side2(held9, e), size9); let lq9 = max(l.knee.z - l.hip.z, 1.0e-3); let zq9 = su9.z + hq9.z * B.arm; let aq9 = l.hip.y + su9.y + hq9.y * B.arm + oq9; let tq9 = max(aq9, max(mix(${THIGH}, saturate(zq9 / lq9)), mix(${THIGH}, saturate((zq9 + 0.14 * size9) / lq9))) + seatDown(side2(held9, e), size9) + SEAT_GAP * size9 + oq9); let cq9 = l.hip.y + joint(5u).y - jh9.y - SEAT_FACE.x * size9; let wq9 = saturate((min(tq9, cq9 + SEAT_FACE.y * size9) - max(aq9, cq9)) / (SEAT_FACE.y * size9)); ${body("10u + e")} = vec4f(l.knee.z, max(abs(l.hip.x) + r9, select(knee9, abs(l.knee.x), ${its("gCarry@.w")} >= 3.0 && seatDown(side2(held9, e), 1.0) < SEAT_LEVEL) + gThigh.y), select(gSeat.y, gSeat.x, select(hi9, ly9 - 256.0 * hi9, e == 0u) > 0.5), -wq9); } } }
  // (one that sits has each hand that holds nothing on its thigh. One whose trunk is a thing has its lap inside it: its hands are as hands that hold, and stay by the thing's sides as it stands with them, cleared. Said as a number in the test that stood, and by no branch more: the kernel's page, a Pixel 8a and every Adreno)
  if (gSits > 0.0) { let thing = solidOf(k); ${BOTH} { if (${its("gCarry@.w")} + thing < 1.0) { let w = wristSit(e, S); let laid9 = select(gSits, smoothstep(0.15, 0.5, gSat), gAft > 0.0); ${body("8u + e")} = vec4f(w[0], 6.0 + min(laid9, 0.999)); ${body("10u + e")} = vec4f(w[1], laid9); } } }
  // (one that climbs has hands on its holds, places of its own frame, whose number is 3)
  if (gClimbs > 0.0) { ${BOTH} { ${body("8u + e")} = vec4f(wristOf(e, S), 6.0 + min(gClimbs * climbHeld(e), 0.999)); } }
  }
  // ONE WHO PRESSES ON A THING IN ITS WAY LEANS IN OVER ITS HANDS, ITS LEGS BEHIND IT: by how much it presses (the going's). ITS BODY IS SET WHERE ITS OWN ARMS REACH ITS HOLDS, whatever its build (wy9, wz9: how high its wrists press and how far ahead; low9: how far under its chest that is, in arms; has9: none of a top further down than its hands reach, which is a little over its step: it bends far down to one knee high). Its hips go a fifth of a leg behind where it stands, a third as it walks, and down 0.13 of a leg for each arm its hands are under its chest; its trunk leans in over them till its arms are nine tenths out to its wrists (the angle at its hips of a triangle of its trunk, its arm and the way from hip to wrist), 0.3 rad at least, and at most 0.45 where its hands press at its chest and 0.7 more for each arm they are under it, to 1.16 (it does not lunge after a door that swings away), its head up by half of it; its feet are 0.14 of a leg behind its hips, 0.3 as it walks, where its stride reaches half a leg ahead of them: its knees and shins stay out of what it pushes (they swung into it at each step).
  // ITS FEET GO BEHIND IT, AND COME BACK UNDER IT, AS STEPS where it stands: the right in the first half of the press's coming, the left in the second, each lifted a tenth of a leg at the middle of its way: a foot that is down stays where it stands. Of one that walks both go evenly with the press, by its gait's own steps: as it comes up to the thing they are left where they are. Each hand that carries nothing lies flat and is asked to its hold (a place of its own frame, whose number is 3), there before the lean is whole, where that is more than the hand is asked elsewhere
  { let press = ${PRESS}.w * land * (1.0 - gAloft);
    if (press > 0.0) { let hl9 = holdOf(0u); let hr9 = holdOf(1u); let wy9 = 0.5 * (hl9.y + hr9.y) - 0.05 * S / ${TALL}; let wz9 = 0.5 * (hl9.z + hr9.z) - 0.035 * S / ${TALL}; let hipY9 = jointY(1u); let trunk9 = max(jointY(6u) - hipY9, 1.0e-3); let arm9 = boneLong(6u) + boneLong(7u);
      let low9 = (jointY(6u) - 0.25 * arm9 - wy9) / arm9; let has9 = 1.0 - smoothstep(1.72, 1.78, low9); let drop9 = 0.13 * clamp(low9, 0.0, 1.75) * has9 * B.leg; let in9 = smoothstep(0.0, 1.0, press);
      let hips9 = (0.2 + 0.13 * go) * B.leg; let to9 = vec2f(wz9 + hips9, wy9 - hipY9 + drop9); let far9 = max(length(to9), 1.0e-3); let lean9 = mix(0.3, clamp(atan2(to9.x, to9.y) - acos(clamp((trunk9 * trunk9 + far9 * far9 - 0.81 * arm9 * arm9) / (2.0 * trunk9 * far9), -1.0, 1.0)), 0.3, min(0.45 + 0.7 * clamp(low9, 0.0, 1.0), 1.16)), has9);
      p.lean.x += lean9 * in9; p.head.x -= 0.5 * lean9 * in9; p.hips.y -= drop9 * in9; p.hips.z -= hips9 * in9;
      let back9 = hips9 + (0.14 + 0.16 * go) * B.leg; let step9 = saturate(vec2f(2.0 * press - 1.0, 2.0 * press)); let lift9 = 0.1 * B.leg * (1.0 - go) * sin(PI * step9); let off9 = back9 * mix(smoothstep(vec2f(0.0), vec2f(1.0), step9), vec2f(press), go);
      ${sides("p.foot@.z -= off9.#;")} p.footL.y += lift9.x; p.footR.y += lift9.y;
      ${BOTH} { let w9 = min(1.5 * press, 1.0) * has9 * step(${its("gCarry@.w")}, 0.99); ${only("p.grip@ = mix(p.grip@, vec3f(0.06), w9);")}
        if (n == 0u) { let had9 = ${body("8u + e")}.w; if (w9 > had9 - 2.0 * floor(0.5 * had9)) { ${body("8u + e")} = vec4f(wristOf(e, S), 6.0 + min(w9, 0.999)); } } } } }
  lays(n, p); if (n == 0u) { ${ASKED}.z = asked.w; }
}
// ITS BONES FROM THE THREE: what is far from the hips comes late. TWO PROGRAMS OF ONE HEAD (SAYS, SAID; between \`~\` the trunk over the hips, the feet's only of one who stands: UP): the feet's asks each ankle, stands the hips on them and lays them with their ask's moment (rows 51 to 55; its thing's ways, place 56 to 58; its coming about 64, 65); the pose's, at that moment, lays the bones. A workgroup a body, as the moves'.
// (its feet's rows of motionAsks near the eye, or nought)
${own("gNear: u32, gEase: f32, gStraight: f32")}
fn avatarFeet(i: u32) {
  ${SAYS(0)} ${NEAR}
  if (asked.y < 0.0) { ${ASKED}.y = asked.x - 1.0; return; }
  let first = u32(motion_body_first(k)); if (motionBare(motion_stirs_over(s), k)) { ${motion.owns ? "motionOwns(k, gRig, lies, (u32(motion_stirs_held(s)) & 1u) != 0u);" : "skeletons[first + 1u].w = 1.0;"} }
  ${LOW} gTo = ${keptAt(5)}.xy;
  // (its thing's ways, an ankle at rest: asked where read, never held)
  let W = motionSpot(vec3f(0.0), k); let came = motionCame(k, W, ${BX}, ${BZ}); motionRootQ = came.turn; motionRootAt = came.off; let stub = jointY(14u) * 0.85 * f32((u32(avatar_move(k, 7)) >> 6u) & 1u);
  // WHERE EACH ANKLE IS ASKED. A foot gives under its weight, as far as its leg has length for. The hips are kept no
  // higher than both legs reach: the body sinks onto a long step and rises over a foot under it.
  // THE FEET CARRY THE BODY (avatarGround's footholds): its floor is midway between its feet's ground. A foot stepping
  // up rises in the first three fifths of its swing, drawn back as it leaves by four tenths of the rise; one stepping down comes down evenly once its heel is past the edge it stood over, carried ahead by a quarter of the drop: each keeps just over the line of
  // the edges between, and no higher. No foot goes nearer than its own length to what stands before the body.
  let feetAt = motionCameAt(first, gRig) + 3u; let face = ${keptAt(2)}.x + PI; let own2 = sqrt(legT / 9.8); let ride = motionRide(k, has(at_parent(k)) && avatar_led(k) < 0.5); ${each("footTurn toes air high gave base", "var %: vec2f;")}
  ${BOTH} {
    let F = ${keptAt("21u + e")}; let sw = side2(p.swung.yw, e); let falls = saturate((sw - 0.2) / 0.8);
    base = sided(base, e, mix(F.y, mix(F.x, F.y, select(mix(falls, smoothstep(0.0, 1.0, falls), 0.25), smoothstep(0.0, 0.6, sw), F.y > F.x)), step(1.0e-6, sw)) * bears * ground.z);
  }
  var bore = 0.5 * (base.x + base.y); let most = select(1.0e9, ground.y + 4.0 * legT * (1.0 - bears) * (1.0 - saturate(20.0 * wet6.y)) + 0.5 * legT * wet6.y, ground.z > 0.5);
  ${WAISTED} let spins = motionSpins(feetAt, face + came.yet, motion_body_seat(k) + 0.5 * f32(ride.on), own2);
  ${BOTH} {
    let s = sideOf(e); let ul = 12u + e * 3u; let fg = ${its("p.foot@")};
    // (a foot going to a lower tread has its toes down for it and is lifted less: the tread it left is over the next)
    let Fu = ${keptAt("21u + e")}; let rises = clamp(Fu.y - Fu.x, -0.5 * legT, 0.5 * legT) * bears * ground.z; let sw = side2(p.swung.yw, e); let toe = side2(p.toes, e) + 0.7 * max(-rises, 0.0) / legT * hill(0.3, 0.6, 1.0, sw); toes = sided(toes, e, toe);
    let aired = smoothstep(0.0, 0.035 * legT, fg.y); air = sided(air, e, aired); let car = saturate(side2(p.carried, e)); let tp = tipped(toe, max(fg.y, 0.035 * legT * car));
    let pull = 0.4 * max(rises, 0.0) * hill(0.0, 0.15, 0.5, sw) - 0.25 * max(-rises, 0.0) * hill(0.1, 0.5, 1.0, sw);
    let hip = ${HIP}; let points9 = ahead2(side2(p.turns.xy, e)); let tip9 = points9 * tp.y - gTo * pull; let tips9 = tp.y - pull * dot(points9, gTo); let to = vec3f(jointX(ul + 2u) + s * fg.x + tip9.x, jointY(ul + 2u) + fg.y * (1.0 - 0.6 * smoothstep(0.0, 0.3, abs(rises) / legT)) + tp.x + side2(base, e) - bore, min(joint(ul + 2u).z + fg.z + tip9.y, most));
    var gives = FOOT_GIVES * legT * (1.0 - aired) * (1.0 - car) * (1.0 - eased(0.0612, 0.4403, dot(to.xz - hip.xz, runs9) / legT)) * (1.0 - eased(0.0903, 0.6918, clamp(toe, 0.0, 1.4)));
    gives = min(gives, 0.5 * jointY(ul + 2u));
    { let room = max(0.999 * legT - length(to - hip), 0.0); let less = min(gives, room); let near = max(0.004 - abs(gives - room), 0.0) / 0.004;
      gives = less - 0.001 * near * near * smoothstep(0.0, 0.004, less); }
    gave = sided(gave, e, gives); var At = to - vec3f(0.0, gives, 0.0);
    // (how far it is moved to fit its tread)
    if (gNear != 0u) { let M = motionMoved(gNear + e * 4u) * bears; At -= vec3f(dot(M, came.bx.xz), 0.0, dot(M, came.bz.xz)); }
    { let F = motionHolds(feetAt + 1u, 2u, e, motionAboard(ride, came.O - came.bx * At.x - came.bz * At.z), motionAboard(ride, came.O), face, max(fg.y / legT, 1.0 - bears), vec2f(spins.x, came.yet), legPace(), legT, own2, spins.y, spins.z > 0.5); let d = motionAshore(ride, F.at) - came.O; At = vec3f(-dot(d, came.bx), At.y + F.lift, -dot(d, came.bz)); footTurn = sided(footTurn, e, F.yaw); } if (e == 0u) { feetL = At; ${keptAt(25)}.z = tips9; } else { feetR = At; ${keptAt(25)}.w = tips9; }
  }
  ${keptAt(31)}.z = 0.5 * (footTurn.x + footTurn.y);
  // As the hips turn through a planted step, carry the free ankle round
  // the supporting shoe. Measure clearance across the hips, in meters.
  let across9 = vec2f(cos(H0.y), -sin(H0.y));
  let gap9 = feetL.xz - feetR.xz; let width9 = avatarBall(legT, jointY(14u));
  let short9 = width9 - dot(gap9, across9);
  if (short9 > 0.0 && bears > 0.0) {
    let near9 = 1.0 - smoothstep(width9, 3.0 * width9, abs(dot(gap9, vec2f(-across9.y, across9.x))));
    let shift9 = vec3f(across9.x, 0.0, across9.y) * (short9 * near9 * bears);
    let free9 = 0.5 * (1.0 + air.x - air.y);
    feetL += shift9 * free9; feetR -= shift9 * (1.0 - free9);
  }
  // On a continuous slope evaluate the plane at the ankles after they
  // turn and separate. A landing height sampled ahead of the swing can
  // be below the supporting boot by the time the player reverses.
  let plane = vec2f(-dot(feetL.xz, ${keptAt(24)}.xy), -dot(feetR.xz, ${keptAt(25)}.xy));
  let slope = max(-vec2f(${keptAt(21)}.w, ${keptAt(22)}.w), vec2f(0.0));
  let lift = (plane * bears * ground.z - base) * slope;
  base += lift; let mid = 0.5 * (lift.x + lift.y); bore += mid;
  ${sides("feet@.y += lift.# - mid;")}
  // THE HIPS STAND BETWEEN THE FEET: they go over a foot by 0.14 of a leg at most from their middle, so a foot stood wide does not take them out.
  // THE HEAD STANDS OVER ITS FEET: its plumb line is within a tenth of a leg, a hand's width, of the ankles' line, however it leans, whichever foot bears: the hips' shift holds it, the trunk keeps its turn
  if (still > 0.0) { ${UP} let lat = hipsP.x - 0.5 * (feetL.x + feetR.x); hipsP.x -= beyond(lat, 0.14 * legT, 0.03 * legT) * still;
    let top = hipsP + ${TRUNK}; let ab = feetR.xz - feetL.xz;
    let off = top.xz - feetL.xz - ab * saturate(dot(top.xz - feetL.xz, ab) / max(dot(ab, ab), 1.0e-6)); let far = length(off);
    let go = off / max(far, 1.0e-5) * beyond(far, 0.065 * legT, 0.012 * legT) * still * (1.0 - ${PRESS}.w); hipsP.x -= go.x; hipsP.z -= go.y; }
  ${BOTH} {
    let ul = 12u + e * 3u; let fg = ${its("p.foot@")}; let toe = side2(p.toes, e); let At = ${its("feet@")}; let hip = ${HIP};
    let far = length(At.xz - hip.xz); let held = hip.y - (At.y + sqrt(max(legT * legT * 0.996 - far * far, 0.0)));
    high = sided(high, e, min(held, held * (1.0 - smoothstep(0.0, 0.1 * legT, fg.y)) * (1.0 - eased(0.12, 0.5, clamp(toe, 0.0, 1.4)))));
  }
  { let c = 0.012 * legT; let m = max(high.x, high.y); let e1 = max(c - abs(high.x - high.y), 0.0) / c; let top = m + e1 * e1 * c * 0.25;
    let e2 = max(c - abs(top), 0.0) / c; hipsP.y -= max(top, 0.0) + e2 * e2 * c * 0.25;
    // (the hips rise and sink no faster than a leg falls free, or than the body just fell, or than legs that push it into a leap: a foot's ground is another's at once, its hips the body. Kept over a hundred: under, none is)
    let kept5 = ${keptAt(24)}.w - 100.0; let fell5 = ${keptAt(26)}; let leaps5 = f32(${keptAt(15)}.x > 0.0) * step(0.2 * legFree(), ${keptAt(28)}.w); let most5 = (legFree() * (1.0 + 8.0 * leaps5) + max(fell5.w, 0.0) * exp(-max(camera.time - fell5.z, 0.0) / 0.25)) * spins.y;
    if (kept5 > -50.0 && spins.z < 0.5) { hipsP.y = clamp(hipsP.y + bore, kept5 - most5, kept5 + most5) - bore; } ${keptAt(24)}.w = hipsP.y + bore + 100.0; }
  ${lay(["feetL, base.x", "feetR, base.y", "hipsP, asked.w", "air, footTurn", "toes, gave", BX + ", W.x", BY + ", W.y", BZ + ", W.z"], 51, "gBones")} ${lay(["came.turn", "came.off, -0.5 * S - stub + bore"], 64, "gBones")}
}
fn avatarPose(i: u32) {
  ${SAYS(SIDES)} ${got("footL footR hips9 air9 toe9 wayX wayY wayZ", 51, "gBones")} if (hips9.w != asked.w) { return; }
  ${SAID.join("")} ${ROOT}
  // (READS FIRST: one behind a store waits for it. THE SECOND LANE LAYS THE RIGHT ARM. AN ASK IS USED ONCE, till the going asks again (its program may be made again alone))
  hipsP = hips9.xyz; let bore = 0.5 * (footL.w + footR.w); let P2 = hipsP + R1 * (J2 - J1); let P3 = P2 + R2 * (J3 - J2); let P4 = P3 + R3 * (J4 - J3);
  // ONE THIS DEVICE LOOKS OUT OF (camera/inside) CARRIES WHAT A HAND HOLDS WHERE THAT EYE SEES IT: low in its view (0.6 of its half height under its middle), before that hand's own shoulder, never nearer the view's edge than 0.3 of its half width, seven tenths of an arm ahead, and stays there as the eye looks up and down,
  // as they walk and run. The hand lies as it does on a level forearm straight ahead (hold.js), turned whole with the eye; a fist that holds what hangs is asked over the view's middle (0.35 of its half height, a tenth of an arm more for how far a fist's hold lies under its wrist), and lies over its ring, palm down, fingers ahead and a little down, turned whole with the eye as the other is, whoever they are: what hangs is right under the fist, in view (a game's thing swings from the fist: lib/worn hung.js). Everyone else's device lays the carry it laid: a pose is each device's own.
  // (the eye and its ways in the pose's frame: x left, y up from the feet, z ahead; a place of it lies in its thing by motionHere(stands()), which this undoes)
  let eyed9 = camera_inside(k) > 0.5; var eyeP9 = vec3f(0.0); var eyeR9 = vec3f(0.0); var eyeU9 = vec3f(0.0); var eyeF9 = vec3f(0.0); gEyed = 0.0;
  if (eyed9) { let in9 = mat3x3f(wayX.xyz, wayY.xyz, wayZ.xyz); let back9 = motionBack(motionRootQ); let as9 = vec3f(-1.0, 1.0, -1.0);
    eyeP9 = as9 * (motionTurns(back9, (mainCamera.at - vec3f(wayX.w, wayY.w, wayZ.w)) * in9 - motionRootAt) - vec3f(0.0, rise, 0.0));
    eyeR9 = as9 * motionTurns(back9, mainCamera.right * in9); eyeU9 = as9 * motionTurns(back9, mainCamera.up * in9); eyeF9 = as9 * motionTurns(back9, mainCamera.forward * in9);
    gEye = mat3x3f(-eyeR9, eyeU9, eyeF9); }
  // THE ARMS. A hand that hangs free ends the chain: it comes after the chest that carries it, the forearm after,
  // thrown the way the body is not going. What comes late in a gait does so by a twentieth of its stride at most.
  // (cw: how this hand carries, hold.js planned. To the eye of its holder, a game's own hung thing their arm carries level before them, 4.6, is what hangs, 2.8)
  // A LONG THING IS IN BOTH HANDS (hold.js both; avatar.move 61, 62 under nought: which hand is the other one, and where its fist goes from the wrist of the one that has the handle). That arm is laid first, in this lane too, and the other goes to where the thing is.
  ${GOES}
  let fores9 = ${pair("avatar_move(k, {61|62}u)")}; let fore9 = select(select(2u, 1u, fores9.y < 0.0), 0u, fores9.x < 0.0); let much9 = select(saturate(1.0 - max(wet6.x, wet6.y)), 0.0, fore9 > 1u); let joins9 = much9 > 0.0;
  ${SIDES ? "for (var j9 = select(1u, 0u, joins9 && e9 == fore9); j9 < 2u; j9++) { let e = select(e9, 1u - e9, j9 == 0u); gDry = j9 == 0u;" : "for (var j9 = 0u; j9 < 2u; j9++) { let e = select(j9, 1u - j9, joins9 && fore9 == 0u);"} gFore = 0.0; gWaist = 0.0;
    let s = sideOf(e); let sh = P3 + R3 * (joint(6u + e * 3u) - J3); let hh = ${its("hung@_")}; let lap = ${its("lap@")}; let cw0 = avatar_move(k, 11u + 4u * e); let cw = select(cw0, 2.8, eyed9 && cw0 >= 4.0 && fract(cw0) < 0.75); let hp9 = avatar_move(k, 61u + e);
    ${thrice("var hg@ = select(%.handR, %.handL, e == 0u);")}
    // A HAND AT REST IS HUNG ON THE BONE IT LIES ON (drawn.js): where that bone stands, its arm is asked, with no lag
    { let hb = floor(0.5 * hh.w); if (hb > 0.5) { let at9 = select(select(P3 + R3 * (hh.xyz - J3), hipsP + R1 * (hh.xyz - J1), hb < 1.5), hh.xyz, hb > 2.5); let l9 = transpose(Rc) * (at9 - sh) / B.arm; let hg9 = vec3f(s * l9.x, l9.y, l9.z); let w9 = hh.w - 2.0 * hb; /* (a hand of one who says how she stands comes to its place round her, by its side first, and well before her to one on her chest: straight it went through her) */ let round9 = 4.0 * w9 * (1.0 - w9) * step(7.5, abs(avatar_move(k, 0))) * vec3f(0.2, 0.0, select(hg9.z, 0.25 + max(hg9.z, 0.0), hb > 1.5)); ${thrice("hg@ = mix(hg@, hg9, w9) + round9;")}
      // (a hand laid on them: the way its fingers and its thumb go there, said of the bone it lies on: stances.js)
      if (hb < 2.5) { let hands9 = laysAt(k); let on9 = select(hands9.y, hands9.x, (avatar_move(k, 2) < 0.5) == (e == 0u)); let m9 = vec3f(s, 1.0, 1.0); var Rb9 = Rh; if (hb > 1.5) { Rb9 = Rc; } var goes9 = avatarHerFingers(on9).xyz; var thumb9 = avatarHerThumb(on9); /* (along her thigh, of one who says it: as far out as that leg stands out, and as the cloth that goes down over it has them: rests.js overThigh) */ if (on9 == ${PUTS.waist - 1}.0) { let in9 = avatarBroad(on9 + 1.0, jointX(6u) / B.arm).x; goes9.x *= in9; thumb9.x *= in9; } if (on9 == ${PUTS.thigh - 1}.0) { let leg9 = ${its("foot@")}.xyz - hipsP - R1 * (joint(12u + 3u * e) - J1); goes9.x += max(0.0, s * 0.85 * leg9.x / max(0.1, -leg9.y)) + fract(avatar_move(k, 7u)); } gForeR = Rb9 * limb(s, normalize(goes9) * m9, thumb9 * m9); gWaist = smoothstep(0.0, 1.0, w9 / 0.999); } } }
    { if (sits > 0.0) { if (hp9 > 0.0) { let dn9 = seatDown(hp9, size); let in_9 = seatIn(hp9, size); ${asked3("seatHeld(h, s, sh, Rc, hh, lap, dn9, in_9, cw, size)", "sits")} } } }
    // (and who stands or goes: a stand leans the loose leg out to its planted foot as their weight goes over, a gait sets it. Of what hangs or points at their side: what is level is before them. The leg is its hip joint and foot as asked here: its knee's bow out of that line is the legs' loop's)
    { let on9 = step(0.5, hp9) * step(cw, 2.99) * (1.0 - sits) * (1.0 - max(wet6.x, wet6.y));
      if (on9 > 0.0) { let hj9 = ${HIP}; let ft9 = ${its("foot@")}; let leg9 = vec4f(s * hj9.x, s * ft9.x, hj9.y, ft9.y); let dn9 = seatDown(hp9, size); let rest9 = abs(jointX(12u + 3u * e)) - abs(jointX(6u + 3u * e)); ${asked3("legHeld(h, s, sh, Rc, leg9, dn9, rest9)", "on9")} } }
    let on9e = joins9 && e == fore9; let held9e = eyed9 && (cw >= 1.0 || on9e); let hangs9e = step(2.6, cw) * step(cw, 2.99);
    var shA = sh; if (held9e) { let ahead9 = select(0.0, 0.23, joins9); let far9 = (0.72 + ahead9) * B.arm; let high9 = far9 * tan(0.5 * select(mainCamera.fov, 1.0, mainCamera.fov < 0.05)); let wide9e = min(0.2 * B.arm, 0.7 * high9 * mainCamera.resolution.x / max(mainCamera.resolution.y, 1.0));
      // (no nearer their trunk than 0.3 of an arm before the eye: who looks straight down holds it before them, not in their chest)
      // (a long thing in both hands is further ahead, what of it comes back past them no nearer the eye than it must be; the other hand comes from lower and further ahead yet, and hangs there when it lets go)
      let from9 = select(vec3f(0.42, 0.24 + ahead9, ahead9), vec3f(0.25, 0.17 + 0.7 * high9 / far9, 0.7), on9e); shA = eyeP9 - (eyeR9 * (s * from9.x) + eyeU9 * from9.y - eyeF9 * from9.z) * B.arm; var at9e = eyeP9 + eyeF9 * far9 - eyeR9 * (s * wide9e) - eyeU9 * (mix(0.6, -0.35, hangs9e) * high9 - hangs9e * 0.05 * B.arm); at9e.z = max(at9e.z, eyeP9.z + 0.3 * B.arm); if (on9e) { at9e = shA - eyeU9 * B.arm; }
      let l9e = transpose(Rc) * (at9e - shA) / B.arm; let hg9e = vec3f(s * l9e.x, l9e.y, l9e.z); hgN = hg9e; hgL = hg9e; hgE = hg9e; }
    // NO HAND GOES INTO WHAT STANDS BEFORE THE BODY, as no foot does: none is asked further ahead than the footing's wall leaves a hand's length for. One who climbs has its hand a wrist's thickness off the rock, and past the face only at its hold's height, over a lip
    if (ground.z > 0.5 && ground.y < 1.0e8) { let press9 = ${PRESS}.w; let room = ground.y + 0.26 * legT - mix(${STD.hand.toFixed(3)}, 0.04, max(saturate(4.0 * wet6.y), saturate(3.0 * press9))) * size; let under9 = select(1.0e9, holdOf(e).y - mix(0.02, 0.07, press9) * size, max(wet6.y, press9) > 0.0); ${thrice("{ var P9 = Rc * vec3f(s * hg@.x, hg@.y, hg@.z) * B.arm; let past9 = shA.z + P9.z - room; if (past9 > 0.0 && shA.y + P9.y < under9) { P9.z -= past9; let h9 = transpose(Rc) * P9 / B.arm; hg@ = vec3f(s * h9.x, h9.y, h9.z); } }")} }
    // THE OTHER HAND ON A LONG ONE: its fist under it, its fingers up round it, its thumb's side the way it points (of a bar, whose other fist is under this one, the way it goes on up), turned half of the way from its forearm's line to straight across it. WHERE A GAME'S MOTION HAS THE HAND WITH THE HANDLE ELSEWHERE THAN THIS POSE (an eighth of an arm and more: less is a frame's way of a gait's swing) it goes where that hand was last drawn of the chest as that was drawn (what lays a trunk carries this arm too; by the eye, of the body), so an aim or a kick takes both; what is past its arm it lets go of
    if (on9e) {
      let o9 = 1u - e; let n9 = -side2(fores9, e) - 1.0; let v9 = (vec3f(n9 - 256.0 * floor(n9 / 256.0), floor(n9 / 256.0) - 256.0 * floor(n9 / 65536.0), floor(n9 / 65536.0)) * 0.005 - 0.64) * size; let so9 = sideOf(o9) * A45;
      let on9 = v9.x * vec3f(A45, so9, 0.0) + v9.y * vec3f(-so9, A45, 0.0) + vec3f(0.0, 0.0, v9.z); let grip9 = (0.07 * vec3f(so9, -A45, 0.0) - 0.034 * sideOf(o9) * vec3f(A45, so9, 0.0)) * size;
      var q9 = quatOf(gHandO); var w9 = gWristO;
      { let f9 = u32(motion_body_first(k)) + motionHead; let h9 = 8u + 3u * o9; let A9 = skeletons[f9 + 2u * h9 + 1u]; let A3 = skeletons[f9 + 7u];
        if (dot(A9, A9) > 0.0) { let back9 = motionBack(select(normalize(A3), motionRootQ, eyed9)); let on3 = select(quatOf(Rc), vec4f(0.0, 0.0, 0.0, 1.0), eyed9); let q0 = motionMul(back9, normalize(A9)); let p0 = motionTurns(back9, motionPut(skeletons[f9 + 2u * h9], A9, S * motionV3(gRig + 8u + h9 * 16u)) - select(motionPut(skeletons[f9 + 6u], A3, S * motionV3(gRig + 56u)), motionRootAt, eyed9)); let w0 = select(P3, vec3f(0.0, -rise, 0.0), eyed9) + motionTurns(on3, vec3f(-p0.x, p0.y, -p0.z)); let q1 = motionMul(on3, vec4f(-q0.x, q0.y, -q0.z, q0.w));
          let off9 = smoothstep(0.12, 0.25, distance(w0 + motionTurns(q1, on9), w9 + motionTurns(q9, on9)) / B.arm); w9 = mix(w9, w0, off9); q9 = normalize(mix(q9, select(q1, -q1, dot(q1, q9) < 0.0), off9)); } }
      let at9 = w9 + motionTurns(q9, on9); let line9 = normalize(at9 - w9 - motionTurns(q9, grip9)) * select(1.0, -1.0, v9.z < -0.02 * size); let fa9 = normalize(at9 - shA - Rc * (vec3f(s * 0.12, -0.5, 0.05) * B.arm)); let way9 = normalize(mix(fa9, normalize(across(fa9, line9)), 0.6)); let th9 = normalize(across(line9, way9));
      gForeR = limb(s, way9, th9); let to9 = at9 - (0.07 * way9 + 0.034 * s * cross(way9, th9)) * size - shA; gFore = much9 * (1.0 - smoothstep(1.02, 1.2, length(to9) / B.arm)); let l9 = transpose(Rc) * to9 / B.arm; let hg9 = vec3f(s * l9.x, l9.y, l9.z); ${thrice("hg@ = mix(hg@, hg9, gFore);")}
    }
    // A HAND TAKES WHAT IT HOLDS, AND LETS IT GO, OVER TAKES: WHERE ITS ARM CARRIES IT COMES OVER THAT TOO, NEVER AT ONCE. One laid again with a thing in hand, or with it gone, has that hand brought from where the last pose asked it toward where the carry puts it now, by the share of what is left that the curve gives this pose: there as the time ends, however far apart the poses come, wherever the carry goes meanwhile. The hand's turn comes by the same share (arm).
    // (kept of each arm, CARRY_AT: the carry it was last laid by; where its hand was asked, with when its carry changed: this hour's clock and one more, nought of rows new to this body, which take the carry as it is, under nought where none comes; its hand's turn; what closed its fingers, three rows, the bones' pass's)
    let rows9 = kept + CARRY_AT + 6u * e; var left9 = 0.0;
    { let carry9 = vec4f(avatar_move(k, 8u + 4u * e), avatar_move(k, 9u + 4u * e), avatar_move(k, 10u + 4u * e), min(side2(fores9, e), 0.0) + cw); let was9 = motionSaid[rows9 + 1u]; var came9 = was9.w;
      if (any(motionSaid[rows9] != carry9)) { if (!gDry) { motionSaid[rows9] = carry9; } came9 = select(camera.time + 1.0, -1.0, came9 == 0.0); } else if (came9 == 0.0) { came9 = -1.0; }
      if (came9 > 0.0) { var age9 = camera.time + 1.0 - came9; age9 += 3600.0 * step(age9, -1800.0); var gap9 = camera.time - soft0.z; gap9 += 3600.0 * step(gap9, -1800.0);
        if (age9 >= ${TAKES} || lies > 0.0) { came9 = -1.0; } else { left9 = (1.0 - smoothstep(0.0, ${TAKES}, age9)) / max(1.0 - smoothstep(0.0, ${TAKES}, age9 - gap9), 1.0e-6); let shift9 = (was9.xyz - hgN) * left9; hgN += shift9; hgL += shift9; hgE += shift9; } }
      if (!gDry) { motionSaid[rows9 + 1u] = vec4f(hgN, came9); } }
    // (each person's hand hangs as theirs does, lolls.js: none of it in one quite flat or quite shut)
    let g3 = ${its("p.grip@")}; let own2 = 2.0 * avatar_move(k, 2); let g = vec4f(g3, g3.z) + 4.0 * g3.z * (1.0 - g3.z) * avatar_move(k, 3) * mix(avatarLolls(fract(own2), select(step(s, 0.0), step(0.0, s), own2 < 1.0), B.she, B.he), vec4f(${HERO.fingers}), gHero * (1.0 - gWaist));
    let onLand = 1.0 - max(wet6.x, wet6.y); gHolds = max(step(1.0, cw), gFore); let level9 = avatarLevel(cw); gLevel = step(0.0, level9) * onLand; gPlumb = step(2.0, cw) * step(cw, 2.99) * onLand; gOwn = (step(2.0, cw) * step(cw, 2.6) + step(4.0, cw)) * onLand; if (cw > 2.6 && cw < 2.99 && hp9 > 0.0) { gOwn = onLand; } gPoint = 0.0; gLaid = 0.0; gLean = vec2f(0.0, 1.0); gPitch = vec4f(0.0, 1.0, 0.0, 1.0); if (sits > 0.0) { gPoint = sits * step(1.0, cw) * step(cw, 1.99) * step(0.5, hp9) * onLand; ${LAID} let c9 = select(hi9, ly9 - 256.0 * hi9, e == 0u); let a9 = (c9 - 128.0) * 0.008726646; let n9 = inverseSqrt(1.0 + hh.w * hh.w); gLaid = step(0.5, c9); gPitch = select(gPitch, vec4f(sin(a9), cos(a9), hh.w * n9, n9), c9 > 0.5); let up9 = cw >= 3.0 && hp9 > 0.0; let cs9 = saturate(((shA + Rc * vec3f(s * hgN.x, hgN.y, hgN.z) * B.arm).y - lap.z - SEAT_GAP * size) / max(seatDown(hp9, size), 1.0e-3)); gLean = select(gLean, vec2f(sqrt(1.0 - cs9 * cs9), cs9), up9); gPitch = select(gPitch, vec4f(0.0, 1.0, hh.w * n9, n9), up9); } let on9 = min(select(0.0, hh.w - 6.0, hh.w >= 6.0), ${PRESS}.w) * (1.0 - sits) * onLand; let hw9 = holdOf(e).w; gFace = select(vec3f(mix(Rh[1].yz, mix(vec2f(1.0, 0.0), vec2f(0.0, 1.0), saturate(-2.0 * hw9) * step(-0.75, hw9)), on9 / max(on9 + wet6.y, 1.0e-4)), max(wet6.y, saturate(3.0 * on9))), lap.yzw, lap.w > 0.0); gRoll = select(0.0, lap.x, lap.w > 0.0); /* (which way its thumb points on that: in, and out where its fingers point back: the palm is on it either way) */ gThumb = select(-1.0, 1.0, lap.w > 0.0 && lap.z < 0.0); /* (over a level thigh its fingers keep some of its forearm's way in: laid straight ahead its wrist bends by all of that) */ gIn = select(0.0, 0.42 * avatar_move(k, 3) * smoothstep(0.65, 0.9, lap.z), lap.w > 0.0); gEyed = select(0.0, 1.0 - 2.0 * hangs9e * onLand, held9e && cw >= 1.0); if (level9 > 0.0) { gLean = vec2f(-sin(level9), cos(level9)); }
    let free = step(0.001, lz) * loose9 * (1.0 - gLevel) * (1.0 - gFore) * select(1.0, 0.0, held9e); let lf = gLoose * free * (1.0 - 0.6 * saturate(g.z)) * (1.0 - wet6.y);
    let hgD = hgN / max(length(hgN), 1e-4); let tb = transpose(Rc) * (gs * vec3f(1.0, 0.0, 1.0)) * (-0.12 * lf); var thrown = vec3f(s * tb.x, tb.y, tb.z); thrown -= hgD * dot(thrown, hgD);
    thrown *= min(length(thrown), 0.08) / max(length(thrown), 1e-4);
    let lagMost = B.stride / max(B.speed, 0.05) / (20.0 * LAG);
    // (A SHOULDER GOES WITH ITS HAND: up and in as that is raised over it, ahead as it reaches or crosses the chest, the hand where it was asked. Of one this device looks out of, its carry's own)
    /* (a heroine's, and the shoulder of the hand at her waist is up by it) */ let goes9 = select(shoulderGoes(hgN), vec3f(0.0), held9e) + vec3f(0.0, 0.06, 0.0) * (gHero * gWaist); let to9 = thrown - goes9;
    arm(e, shA + Rc * (vec3f(s * goes9.x, goes9.yz) * B.arm), lateBy(hgN, hgL, hgE, lateIn(0.2 * lf, lagMost)) + to9, lateBy(hgN, hgL, hgE, lateIn(0.7 * lf, lagMost)) + to9 + 0.25 * thrown, free * gLimber, g, select(vec3f(side2(p.bends.xy, e), side2(p.bends.zw, e), side2(p.turns.zw, e)), vec3f(0.7, 0.0, 0.0), held9e), left9, rows9 + 2u);
  }
  // (THE FIRST POSE OF ONE WHO ALREADY STOOD DRAWN AS THEMSELVES COMES OVER TAKES, AS A HAND TAKES WHAT IT HOLDS: one whose tables were home here (avatar.home) before this pass's programs were stood as lib/motion seats them, and is seen so; one this pass poses first is seen in no other stance and takes its pose at once. Kept under the carry's rows are the start of this transition and how much of the seated pose is left.
  // THE CLOCK BEGINS WHEN THE BONES' PASS HAS LAID THEM ONCE, NOT WHEN THIS PASS FIRST RUNS: begun here, in a game with no pass of its own that reads the bones the time was spent before a bone was laid, and the pose came in one picture all the same (20,222 pixels of a glass in one picture where at once was 22,381; in a game with such a pass it eased). The bones' pass keeps each hand's place as it lays it (kept 16: nought of rows new to a body), so that row says it has laid them; till then one seen standing holds that stand whole)
  if (e9 < 1u) {
    var born = ${PRESS}; var leftOf = 0.0;
    if (!motionBare(motion_stirs_over(s), k) || lies > 0.0 || avatar_home(k) <= 0.5) { born.x = -1.0; }
    if (born.x == 0.0) {
      leftOf = 1.0;
      if (any(motionSaid[kept + 16u] != vec4f(0.0))) { born.x = camera.time + 1.0; }
    } else if (born.x > 0.0) {
      let age = motionSince(born.x - 1.0);
      if (age >= ${TAKES}) { born.x = -1.0; } else { leftOf = 1.0 - smoothstep(0.0, ${TAKES}, age); }
    }
    ${PRESS}.x = born.x; ${PRESS}.y = leftOf; ${PRESS}.z = 0.0;
    ${ASKED}.x = 0.0; ${ASKED}.y = -1.0; emit(0u, sized(1.0, 1.0), vec3f(0.0)); emit(1u, R1, hipsP); emit(2u, R2, P2); emit(3u, R3, P3); emit(4u, R4, P4);
  // A FACE IS SEEN AT REST: the head's way up leans aside by twenty degrees at most, ahead or back by twenty-five, whatever the trunk under it leans (what is past is rolled back at the head's foot, softly); a word that tilts it keeps its own
  { var Rhead = Rc * ryzx(hd); if (still > 0.0) { let up = Rhead[1]; let aside = atan2(up.x, up.y); let ahead = atan2(up.z, up.y);
    let bz = beyond(aside, 0.29, 0.06) * still; let bx = beyond(ahead, 0.38, 0.06) * still; Rhead = rz(bz) * (rx(-bx) * Rhead); }
    emit(5u, longer(Rhead, sqh), P4 + R4 * (J5 - J4)); }

  // A LEG: the foot is asked first, then the knee found: a hinge about its hips' side, turned as its foot is: it points ahead of a leg that hangs, goes up before one lifted, never turns over. One in the air is never drawn quite straight.
  // A foot near its ground lies as it does (avatarGround's slope).
  ${BOTH} {
    let s = sideOf(e);
    let ul = 12u + e * 3u; let hip = ${HIP}; var T2 = ${its("foot@")}.xyz; let G = ${keptAt("24u + e")};
    let lain2 = select((1.0 - smoothstep(0.02, 0.12, (T2.y - ${its("foot@")}.w + bore - jointY(ul + 2u)) / max(S, 1.0e-6))) * bears, 0.0, seen < 0.07);
    let thigh = boneLong(ul); let shin = boneLong(ul + 1u); let leg = thigh + shin;
    // At full tuck the ankle goes to the outside of the hip on a radius of three tenths of a leg.
    var d2 = T2 - hip; var l2 = length(d2); let folds = max(0.3 * leg, abs(thigh - shin));
    if (l2 < folds) { let out = normalize(vec3f(s, -0.2, 0.3)); let line = d2 + out * (folds - l2);
      d2 = normalize(select(out, line, dot(line, line) > 1.0e-8)) * folds; T2 = hip + d2; l2 = folds; }
    let reach = leg * 0.999;
    let R1 = 0.9919 * leg; let R2 = 0.995 * leg; let soft = select(l2, R1 + (R2 - R1) * (1.0 - exp(-(l2 - R1) / (R2 - R1))), l2 > R1); let want = mix(min(l2, reach), soft, side2(air9.xy, e));
    if (want < l2) { T2 = hip + d2 * (want / l2); d2 = T2 - hip; l2 = want; }
    let lx = d2 / max(l2, 1e-4); let lb = limbBend(l2, thigh, shin); let la = lb.x; let lh = lb.y;
    // (on a face a knee turns out as far as the rock before it leaves room)
    let kneeAhead = clamp((T2.z + 0.09 * leg - hip.z - lx.z * la) / max(lh, 1.0e-3), 0.2, 0.95);
    let hinge = mix(kneeHinge(H0.y, side2(p.turns.xy + air9.zw, e), s), Rh * kneeAxis(s), wet6.x);
    var kp = normalize(across(mix(kneeOff(lx, hinge), vec3f(s * sqrt(1.0 - kneeAhead * kneeAhead), 0.0, kneeAhead), wet6.y), lx));
    let knee = hip + lx * la + kp * lh;
    // Both segments turn about the same axle even in a deep fold. A pole
    // projected onto a shin parallel to it loses its direction and flips.
    let axle = cross(kp, lx); let upper = knee - hip; let lower = T2 - knee;
    emit(ul, mat3x3f(upper, cross(upper, axle), vec3f(0.0)), hip);
    emit(ul + 1u, mat3x3f(lower, cross(lower, axle), vec3f(0.0)), knee);
    // In recovery the sole follows the line from its centre to the knee. Ease out of the roll over an ankle's
    // height and back to the gait's pitch as the shin comes through vertical. Keep the contact solve intact.
    let yaw = s * 0.1 + side2(p.turns.xy, e) + side2(air9.zw, e);
    var pitch = side2(toe9.xy, e);
    if (side2(p.swung.yw, e) > 0.0) {
      let clear = side2(air9.xy, e) * bears * (1.0 - max(sits, max(wet6.x, wet6.y)));
      let ankle = jointY(ul + 2u); let free = smoothstep(0.0, ankle, T2.y + bore - ${its("foot@")}.w - ankle);
      let trail = dot(knee.xz - T2.xz, ahead2(yaw));
      let flex = atan2(max(trail, 0.0), max(knee.y - T2.y, 0.0) + ankle);
      pitch = mix(pitch, max(pitch, flex), clear * free * smoothstep(0.0, shin, trail));
    }
    // (a foot that gives is so much shorter)
    emit(ul + 2u, mat3x3f(-mix(vec3f(0.0, 1.0, 0.0), normalize(vec3f(G.x, 1.0, G.y)), lain2), vec3f(0.0, 0.0, 1.0), vec3f(yaw, pitch, 1.0 - side2(toe9.zw, e) / max(jointY(ul + 2u), 1e-3))), T2);
  }
  // (a tail: what hangs behind on its own bones)
  let go = smoothstep(0.05, 0.6, B.speed / legT); let runs = smoothstep(2.9, 4.9, B.speed / legT);
  let side = clamp(B.turn * 0.22, -0.7, 0.7) + (pl.lean.y - p.lean.y) * 2.2 + (p.hips.x - pl.hips.x) / legT * 3.0 + sin(TAU * B.step - 0.9) * 0.1 * go + sin(wave(1.3) + B.dice * 30.0) * 0.06 * life;
  let lift = (0.16 * go + 0.4 * runs) + clamp((pl.hips.y - p.hips.y) / legT * 4.0, -0.6, 0.6) + (p.lean.x - pl.lean.x) * 1.5 + sin(2.0 * TAU * B.step - 0.7) * 0.04 * go + sin(wave(0.9) + B.dice * 11.0) * 0.03 * life;
  // (one that sits has it out by its side, wholly where something stands behind: one that hangs is lifted level, and one that stands up, person.js \`rises\`, lies over on its side, level however far the hips lean)
  let wall = avatar_back(k).x; let walled = step(0.001, wall) * sits; let over9 = sits * step(jointY(18u), jointY(19u)); let Rt = Rh * rx(over9 * atan2(Rh[2].y, Rh[1].y)) * ryzx(vec3f(lift + 0.7 * (sits - over9), side + 0.9 * sits + 0.95 * walled, -0.5 * PI * over9));
  var Pt = hipsP + R1 * (joint(18u) - J1); Pt.z += walled * max(0.085 * S - wall - avatar_aft(k) - Pt.z, 0.0);
  // (THE TAIL'S SECOND BONE IS THE TAIL AS THE FLOOR HAS IT: as upright as their hips, it carries nothing lower than made, though the hips sink or a turn tips it down behind. What rides a tail rides this bone by its nearness to the floor (dressed.js floored): a tail's end on the floor stays there as they stand, walk or sit)
  let upright = max(Rh[1].y, 0.0) * (1.0 - over9); let Rf = Rt * rx(upright * atan2(max(Rt[2].y, 0.0), max(Rt[1].y, 1e-4))); let Pf = hungAt(Rf, Pt + vec3f(0.0, upright * max(jointY(18u) - Pt.y, 0.0), 0.0), 18u, 19u);
  emit(18u, Rt, Pt); emit(19u, Rf, Pf);
  ${lay(["bears, 0.0, 0.0, seen"], 66, "gBones")} ${lay(["0.0, select(fine, keptHung(hungOn(soft0)), lies > 0.0), B.beat, 0.0"], 69, "gBones")} ${keptAt(23)} = p.swung; }
}
// ITS BONES, A THREAD EACH behind a pose not yet laid (its ask under nought), by six rows (its coming about, rise to its feet's floor, the feet's; what they bear, thighs' rock, soft parts kept, size
// on the glass; each hand's closing; the soft row's, beat), in the thing's frame (front -z, floor half its height under its place; legs with no feet stand on their ends), each joint with that rise: STORED ONCE, as
// the skeleton's rows. Where something lies over the whole body they are SAID TO lib/motion: each bone's place in its parent's frame, in the size box, how much longer it is
// drawn along its up, its turn from its parent, as long, squared, as drawn wider; each foot's place and lie. No law of lib/motion's leans it.
fn avatarBones(i: u32) {
  let l = i & 63u; var j = l; if (l - 40u < 8u) { j = l / 4u * 3u - 22u; } else if (j >= ${HANDS}u) { return; }
  ${stir("64u")}${OURS}
  ${BODY}
  let S = size_y(k); ${KEPT} ${RIG}
  if (${ASKED}.y >= 0.0) { return; }
  ${ROOT} ${got("had looseL looseR soft0", 66, "gBones")} let hung = skeletons[first + 4u].w;
  let makes = motionBare(motion_stirs_over(s), k); let rows = first + motionHead;
  let rest = R + 8u + j * 16u; let parent = select(motionData[rest + 3u], 0xffffffffu, makes);
  var upR: mat3x3f; var upP: vec3f; if (parent != 0xffffffffu) { let up = laidBone(parent); upR = up.R; upP = up.P; }
  let L = laidBone(j); let A = L.R; let P = L.P;
  let r = S * motionV3(rest); var at = stands(P, rise); var turn2 = stoodAs(A); let size2 = vec2f(length(A[1]), length(A[0]));
  // (WHAT IS KEPT FROM POSE TO POSE IS BEGUN ANEW WHERE A BONE CAME OUT NO NUMBER, and the row stays as it was last laid. Each kept number is made of itself, so one that was once none stayed none: whoever had it was gone from then on, in what hangs from their bones alone, and so was the next to take their rows)
  if ((bitcast<u32>(dot(at.xyzz, turn2)) << 1u) >= 0xff000000u) { for (var n = 0u; n < OWN_ROWS; n++) { ${keptAt("n")} = vec4f(); } return; }
  // (ITS TOES TURN BACK ON ITS BALL, where its sole meets its ground as it tips (tipped), by as far as it is tipped, so what bears lies flat till it is lifted, and come in line with it as the ball goes up, by as high as that is far from the ankle: said to lib/motion/soles.js, which lays them, under their body's seat)
  if (j == 14u || j == 17u) { if (${TOES > 0}) { let own9 = ${TOES}u + j / 17u; let ball9 = joint(own9) - joint(j); let floors9 = vec2f(motionSaid[gBones + 51u].w, motionSaid[gBones + 52u].w); let high9 = P.y + (A * ball9).y - side2(floors9, j / 17u) + 0.5 * (floors9.x + floors9.y);
    motionSaid[said + 2u + own9 * 2u] = vec4f(clamp(motionSaid[gBones + LAID_AT + 3u * j + 2u].y, 0.0, 1.4) * (1.0 - smoothstep(0.0, 1.0, high9 / max(ball9.z, 1.0e-3))), motion_body_seat(k), 0.0, 0.0); }
    let e = j / 17u * 2u; ${keptAt("16u + e")} = vec4f(at, had.x); ${keptAt("17u + e")} = turn2; motionSaid[said + LIMB_AT + e] = vec4f(at, had.x); motionSaid[said + LIMB_AT + 1u + e] = turn2; }
  if (makes) {
    at = motionHere(at); turn2 = motionMul(motionRootQ, turn2);
    // (a first pose comes over TAKES from what the row holds, the pose's pass saying the share left; a row nothing laid, its turn noughts, takes the pose as it is)
    let leftOf = ${PRESS}.xy; let came = cameFrom(rows + j * 2u, said + 2u + j * 2u, at, turn2, r, leftOf); at = came[0].xyz; turn2 = came[1];
    motionPuts(rows + j * 2u, at, turn2, size2.y, size2.x / size2.y, r);
    // (what hangs rides its bone till its own pass has come: lib/motion/slack.js; and a foot's toes till theirs has: soles.js, made behind the first picture)
    for (var c = select(${TOES || RIGGED}u, ${CHAINS}u, hung == 0.0); c < ${TOES > 0 ? TOES + 2 : RIGGED}u; c++) {
      let o9 = R + 8u + c * 16u; if (motionData[o9 + 3u] != j) { continue; } if (c < ${RINGS}u || c >= ${BACKS}u) { motionPuts(rows + c * 2u, at, turn2, size2.y, size2.x / size2.y, r); continue; }
      // (a joint of a hem goes with the thigh; one that stands under the knee turns about the knee, from as the thigh lies toward as the shin does, by how far the shin lies across the thigh, wholly from a right angle on, and before the leg wholly; and by part9, how much of the last stretch of its thread is under the knee: with the thigh alone a long skirt stood out before who sits, their shins bare)
      let way9 = (c - ${RINGS}u) / ${ROUND[1]}u; let end9 = R + 8u + ((way9 + 1u) * ${ROUND[1]}u + ${RINGS - 1}u) * 16u; let rest9 = motionV3(o9); let T9 = laidLeg(j); let knee9 = motionV3(R + 8u + (j + 1u) * 16u).y; var on9 = j; var P9 = T9.P; var q9 = stoodAs(T9.R);
      if (rest9.y < knee9) {
        let N9 = laidLeg(j + 1u); let low9 = motionV3(end9).y; let part9 = min(1.0, (knee9 - low9) / max(motionV3(end9 - 16u).y - low9, 1e-4)); let c9 = dot(normalize(T9.R[1]), normalize(N9.R[1])); let s9 = part9 * mix(select(1.0, sqrt(1.0 - min(c9 * c9, 1.0)), c9 > 0.0), 1.0, max(cos(f32(way9) * ${(2 * Math.PI) / ROUND[0]}), 0.0));
        let qn = stoodAs(N9.R); q9 = normalize(mix(q9, select(-qn, qn, dot(q9, qn) >= 0.0), s9)); on9++; P9 = N9.P;
      }
      let came9 = cameFrom(rows + c * 2u, said + 2u + c * 2u, motionHere(stands(P9, rise) + motionTurns(q9, S * (rest9 - motionV3(R + 8u + on9 * 16u)))), motionMul(motionRootQ, q9), S * rest9, leftOf); motionPuts(rows + c * 2u, came9[0].xyz, came9[1], size2.y, size2.x / size2.y, S * rest9);
    }
  } else {
    if (parent != 0xffffffffu) { let qp = motionBack(stoodAs(upR)); at = motionTurns(qp, at - stands(upP, rise)); turn2 = motionMul(qp, turn2); }
    motionSaid[said + 2u + j * 2u] = vec4f(at / S, size2.x); motionSaid[said + 3u + j * 2u] = turn2 * sqrt(size2.y);
  }
  // (the root's thread says them laid: bare, said, the soft row, the ask to take back)
  if (j == 0u) { ${ASKED}.x = 1.0; ${LASTS} = vec4f(0.0, 0.0, camera.time, soft0.y); if (makes) { skeletons[first + 1u].w = 1.0; } ${lay(["motion_body_seat(k) * select(1.0, " + (motion.owns ? 0 : -1) + ".0, makes), motion_stirs_lies(s), " + THICK + ", 0.0", "0.0, 0.0, 0.0, 1.0"], 0, "said")} }
  // THE HANDS' BONES, each on the one before it as its finger is closed (hand.js), none hung from: A THREAD A FINGER, its hand's bone laid again in each: the hand's own lane its thumb, 40 to 47 the rest
  // (from one place: a device makes twice what is asked from two. One that holds is closed round it (hold.js), finger by finger, thumb last)
  if (j == 8u || j == 11u) {
    let h = j / 9u; let took = side2(${keptAt(28)}.xy, h); var a = vec4f(0.0); var c = a; var hx = 0.0;
    // (one that lets go opens from how it was closed: kept while it holds, CARRY_AT, read once the thing is gone)
    if (took > 0.0) { let was9 = kept + CARRY_AT + 6u * h + 3u; let fore9 = avatar_move(k, 61u + h) < 0.0; if (fore9 || avatar_move(k, 11u + 4u * h) >= 1.0) { for (var f = 0u; f < 2u; f++) { let is = heldIn(k, 39u + 9u * h + 4u * f); if (f == 0u) { a = vec4f(avatar_move(k, 6u + 41u * h), is.xyz); c.x = is.w; } else { c = vec4f(c.x, is.xyz); hx = is.w; } } motionSaid[was9] = a; motionSaid[was9 + 1u] = c; motionSaid[was9 + 2u] = vec4f(hx, f32(fore9), 0.0, 0.0); } else { a = motionSaid[was9]; c = motionSaid[was9 + 1u]; hx = motionSaid[was9 + 2u].x; } }
    ${/gOne/.test(grips) ? "gOne = l / 32u * (1u + (l & 3u)); " : ""}${/gLolls/.test(grips) ? "gLolls = avatar_move(k, 3); " : ""}gripHand(GripHand(turn2, at, size2.y, r, length(S * motionV3(R + 8u + 20u * 16u) - S * motionV3(R + 8u + 8u * 16u)) / ${THUMB}, select(0u, rows, makes), said + 2u, S, motion_stirs_lies(s) == 0.0 && had.w * camera.resolution.y < 220.0, avatar_move(k, 56)), h, select(looseR, looseL, h == 0u), motionSaid[gBones + LAID_AT + 23u + 9u * h].x, a, c, hx, smoothstep(vec4f(0.36, 0.24, 0.12, 0.0), vec4f(0.86, 0.74, 0.62, 0.5), vec4f(took)), smoothstep(0.5, 1.0, took));   // (under 220 px each finger is one piece: a joint of it is two pixels)
  }
}
// THE WALL AHEAD OF EACH PERSON AND A CLIMBER'S ROCK, IN A PROGRAM OF ITS OWN AHEAD OF THE GROUND'S: a program asks the shape in one place (a compiler lays the way again at each), and an Adreno 710 and 830 lose the device by one that asks it twice and feels both feet besides. A climber's rock is asked at its next holds and before its hips and shoulders, as that comes on, an eighth of a second. Asked from a little behind, an arm and a leg from its middle: a slope is so far off at its head.
// Who leans is asked the ground down their own up here too (+ 20, x: how far it lies under their floor), by the same line of the program.
// Kept (+ 20, y): how far ahead a foot may be placed, over nought: nought is not told yet, as of a page whose walls' program is still made, and holds no foot
fn avatarWalls(i: u32) {
${grounds("return;")}  var wall = 1.0e9; var walls: vec4f; var trunk: vec2f; let back = 0.35 * legT; var arm: f32; var pace: vec4f; var going: vec2f;
  if (climbs) { trunk = ${hold(5)}.xy; going = vec2f(${keptAt(5)}.x * ${keptAt(2)}.y, k6.z); ${RIG} arm = boneLong(6u) + boneLong(7u); pace = climbPace(going, legT, arm); }
  ${motion.cameLag ? "if (hand) { if (!climbs) { R = u32(motion_body_own(k)); } if (R != 0u) { " + motion.cameLag("W = vec3f(W.x + lag.x, W.y, W.z + lag.y);") + " } }" : ""}
  // (the look ahead goes up as its way does: a slope or a flight it goes up is no wall before it)
  let steep9 = ${keptAt(29)}.x; let up8 = normalize(vec2f(1.0, max(steep9, 0.0)));
  for (var n = 0u; n < 1u + u32(leans) + 6u * u32(climbs); n++) {
    let e = n - 1u; var from = W + by * 0.5 * (legT - S); var way = up8.x * -bz + up8.y * by; var long = (2.4 * ${AHEAD} + 0.2) * legT;
    if ((n > 0u) & leans) { from = W; way = -by; long = 0.9 * S; } else if (n > 0u) {
      var to = vec2f(0.0, jointY(select(1u, 6u, e == 5u))); if (e < 4u) { to = motionReach(climbHome(e, legT, arm), pace, k6.w, e).xy + going / motionReaching(pace, sqrt(legT / 9.8)) * (1.0 - saturate(${hold("e")}.w)); }
      from = vec3f(W.x, floorY + to.y, W.z) - bx * to.x + bz * back; way = -bz; long = back + arm + legT;
    }
    let far = motionWall(from, way, long).w;
    let met = select(0.0, far - back, far >= 0.0);
    if (n == 0u) { if (far >= 0.0) { wall = far * up8.x; } } else if (leans) { ${keptAt(20)}.x = select(1.0e9, far - 0.5 * S, far >= 0.0); } else if (e < 4u) { walls = select(walls, vec4f(met), ${hot("e")}); } else if (met > 0.0) { let was = side2(trunk, e - 4u); trunk = sided(trunk, e - 4u, select(met, was + (met - was) * select(1.0 - exp(-8.0 * dt), 1.0, k6.y < 0.2), was > 0.0)); }
  }
  if (climbs) { ${hold(4)} = walls; ${hold(5)} = vec4f(trunk, ${hold(5)}.zw); }
  // (and a thing its mover says stands in its way, which the shape holds not: the nearer of the two)
  let short = walledOf(k, floorY, steep9); if (short > 0.0) { wall = min(wall, max(size_x(k) - short, 0.0)); }
  let most = max(wall - 0.26 * legT, 1.0e-4); if (most != k20.y) { ${keptAt(20)}.y = most; }
}
// THE GROUND UNDER EACH PERSON, IN A PROGRAM OF ITS OWN (with the shape the pose's is too long for a phone).
// Kept for the pose (+ 20): how far its floor is over the ground under its middle (under nought: the shape
// has none), how far ahead a foot may be placed, 1, and how much the shape says the floor its mover has (under nought: it has none); of each foot (+ 21, 22) ITS FOOTHOLD: the height of the
// ground it left, of its ground as the foot takes it and of its ground, each over where its floor was at its last going (+ 0), which lays them under its next; and (+ 24, 25) its slope (behind the first: how high it is over where it last left the ground, the going's, how high its hips stand, the pose's; behind the second: how far ahead of where it stands each ankle is as its foot tips). A foothold is where the
// foot stands or will land (+ 16, 18 and its swing, + 23), and NO FURTHER FROM ITS FLOOR THAN A LEG STEPS: past that it
// is as far as a leg steps, level with the floor by twice as far, and the ground a foot left no further. A standing foot keeps its ground and follows it where it moves slowly, as ground does: an
// ankle rolled over an edge keeps its side.
// UP IS ITS THING'S OWN UP, here and in its going: how far it rose, how far it went over its ground and how high a foothold is are read along and across it, never by the world's y: one
// a game lays round a world, turned to its own ground, goes as on a flat one. WHO LEANS FROM THE WORLD'S UP by over 25 degrees (leans: on a wall, a ceiling, a round world's
// side) has two grounds, the shape's down the world's y and down its own (avatarWalls'), and stands on the nearer: one laid down has the first alone, one on a wall the second. Their feet are level with their floor, which their thing says.
fn avatarGround(i: u32) {
${grounds(keptAt(20) + " = vec4f(0.0); return;")}  let risen = dot(W - was.xyz, by); let led = avatar_led(k) > 0.5; let rides = has(at_parent(k)) && !led; let known = !rides && k20.z > 0.5; let most = select(k20.y, 1.0e9, k20.y == 0.0);
  var trodden = -1.0e30; let steep9 = ${keptAt(29)}.x; let swung = ${keptAt(23)}; let gone9 = ${keptAt(2)}; ${got("k24 k25", 24, "kept")} let runs = ${keptAt(14)}.xy; let stood9 = motionStood(k, led); let borne9 = motionCarries(k).y; let near = select(u32(motion_stirs_near(s)), 0u, rides | leans);
  // WHAT IT STANDS ON IS ITS MOVER'S WORD: its floor is under its feet. The shape tells how the ground lies there where it says the same of its middle, but for what a height that comes to its ground over a moment
  // (motion/move SETS) is late by as it goes up or down; where it says another (a thing the shape holds not, or where it was, or more coarsely than it is) each foot it speaks of is level with the floor. (told at once as it
  // comes to stand, then slowly from one to the other, quickly back: a stair's edge is a moment's)
  let footed = !rides & (stood9 > 0.5); let climbed = k6.z; let was20 = k20.w; let apart = 0.04 * legT * (1.0 + 2.0 * min(abs(climbed), 1.0));
  // (once for both feet. fades: what 0.05 s leaves)
  let way9 = 1.0 / max(gone9.w, 1.0e-3); let rests9 = smoothstep(0.0, 1.0, ${keptAt("SIT_AT")}.x); /* (who sits bears nothing on a foot, which rests on its ground all the same, on the heel: under the ankle, and not where it would stand flat) */ let tips = k25.zw * (1.0 - rests9); let to2 = -${keptAt(5)}.xy; let points = ${keptAt(30)}.zw; let yaw = atan2(bz.x, bz.z); let fades = exp(-dt / 0.05);
  let aloft = (k15.x > 0.0) | (borne9 < 0.5) | (!footed & (gone9.y < 0.5) & (risen > (1.9 + climbed) * dt));
  // (ITS MIDDLE BY ITSELF, AHEAD OF ITS FEET: no line of their loop asks whose turn it is. As the first of three turns, its half behind a test of the count, an Adreno 710 and an 830 ran the feet's half in its turn:
  // a foot before the first, whose row is the body's own ground, so who stood was told 0.44 m of air and hung. One who rides is level with its floor: none)
  let shaped = select(motionGround(W, 0.9 * S).w, -2.0e30, rides); let same = select(0.0, 1.0 - smoothstep(apart, 2.0 * apart, abs(floorY - shaped + climbed / 24.0)), shaped > -1.0e29); var tells = was20; if (same != was20) { tells += (same - was20) * (1.0 - exp(-dt / select(0.1, 0.4, same < was20))); }
  var trust = select(1.0, select(same, tells, known && was20 >= 0.0 && abs(same - tells) > 0.01), footed);
  // (THE SHAPE TELLS A GROUND NO FINER THAN ITS CELL THERE (motionFine). Of one no mover says stands, whose floor lies within a cell of what stands, ground told that is not at it, or none told, puts nobody in the air where no ray says so (k20.w: -1 less how far that is so), and each foot the shape alone speaks of is level with their floor, as of one a mover says stands. Read to the centimeter, 2 m cells told a block's top 0.7 m low and a stand's 0.9 m step not at all, and who stood still on one far off hung in the air till the eye came near. Their own way up and down tells it of them as ever)
  ${motion.listed.includes("motionFine") ? "if (!footed) { if (motionFine(vec3f(W.x, floorY, W.z)) > 0.0) { trust = same; } }" : ""}
  // (then each foot. waits9: a foot of one whose ground is not known yet has asked and is not answered: the first answer is where it stands, at once, and nothing is come to from a floor nobody told)
  for (var e = 0u; e < 2u; e++) {
    var G = vec4f(0.0, 1.0, 0.0, -2.0e30); var lo = risen - 0.35 * legT; var hi = risen + 0.5 * legT; var had9: f32;
    // (from where the thing was as the pose placed the foot: a standing foot asks one spot; its rows in one run)
    let sw = side2(swung.yw, e); let row = near + e * 4u; let row9 = near + 9u + 3u * e; let own = ${keptAt("16u + e * 2u")}; var moved: vec2f; var n9: vec4f; if (near != 0u) { moved = motionMoved(row); had9 = motionAsks[row + 1u].w; n9 = motionAsks[row9]; } let turns9 = side2(points, e); let at = own.xz + ahead2(turns9) * side2(tips, e); var on2 = at + to2 * side2(swung.xz, e); on2.y = max(on2.y, -most);
    var P = was.xz + bx.xz * on2.x + bz.xz * on2.y;
    // (a swinging foot lands within a leg's step of where its floor will be: it goes on up or down as it has, the way left)
    let left9 = (1.0 - fract(gone9.z + 0.5 * f32(e))) * way9; let goes9 = select(0.0, clamp(climbed * left9 / max(gone9.y, 0.6), -0.5 * legT, 0.5 * legT), sw > 0.0); lo += min(goes9, 0.0); hi += max(goes9, 0.0);
    if (near != 0u) { let face = yaw + turns9 + select(-0.1, 0.1, e == 0u); P -= moved * own.w; let on9 = clamp(dt, 0.001, 0.07) * select(smoothstep(0.15, 0.45, sw), 1.0, sw <= 0.0); G = motionSole(row, P, face, S, on9); trodden = max(trodden, G.w);
      // (where it lands next is known as it stands: asked then, taken as it leaves. to9: its share of the stride to go, ahead of its thing)
      let to9 = min(left9 + mix(${AHEAD} * min(way9, 2.4 * legT), RUN_LANDS * runHolds(way9, legT), side2(runs, e)), most);
      // (in its swing the one after: an answer is later than a run's stance, and what it lands on now is in hand. Who stands asks none)
      if (gone9.y > 0.6) { let next9 = at - to2 * dot(at, to2) + to2 * (to9 + select(0.0, way9, sw > 0.0)); motionNext${soles.includes("motionNexts") ? "s(row9, n9" : "(row9"}, was.xz + bx.xz * next9.x + bz.xz * next9.y, face, S); } else if (n9.w != 0.0) { motionAsks[row9].w = 0.0; }
      if (sw > 0.0 && G.w < -1.0e29) { G = motionSoon(row9, row, P, S, on9); } }
    let met = G.w > -1.0e29; if (!met && !rides && !leans) { G = motionGround(vec3f(P.x, W.y, P.y), 0.9 * S); } /* (OF ONE WHO SITS IT IS TOLD OVER THEIR FEET'S FLOOR, and held within a leg's step of that. Told over their thing's, which one set on a wall's top has far under it, it was held under the top: both shins went down through the wall) */ G.w -= select(0.0, ${keptAt("SIT_AT")}.z, rests9 > 0.0);
    let F0 = ${keptAt("21u + e")}; var F = F0; let off = (G.w - floorY) / max(select(risen - lo, hi - risen, G.w > floorY), 1.0e-3); let level = 1.0 - select(trust, 1.0, met) * (1.0 - select(smoothstep(1.0, 2.0, abs(off)), 1.0, rides || !(abs(off) < 2.0))); let to = risen + clamp(G.w - floorY, lo - risen, hi - risen) * (1.0 - level) * smoothstep(0.1, 0.6, max(own.w, rests9)) + select(clamp(steep9 * dot(P - W.xz, to2.x * bx.xz + to2.y * bz.xz), lo - risen, hi - risen) * level, 0.0, met || rides);
    // (ground that neither a thing nor the shape has told of yet lies as its way does, up or down by how steep that is: level with the body it is treads off on a flight. What carries it is level from the first: its way before that is known here for a going longer. w: its height is the body's floor, no ground under it: told again till there is. had9: it has an answer; now9: of what it asks. A foot that has left keeps what it was told of where it comes down, and not the ground it left: that one's two heights are one)
    let now9 = had9 != 0.0 && motionTold(near + e * 4u); let comes = had9 != 0.0 && !now9 && known && F.z >= lo && F.z <= hi && (sw <= 0.0 || (!met && F.w < 0.5 && F.x != F.y));
    if (!comes && (now9 || sw > 0.0 || !known || F.w > 0.5 || F.z < lo || F.z > hi || abs(to - F.z) < 4.0 * dt)) { F.z = to; F.w = step(1.0e-5, level);
      // Negative w is the share of this face that runs continuously
      // under the mover. A separate stair keeps its own tread height.
      if (footed && F.w == 0.0 && G.y > 0.0) {
        let grade = G.xz / G.y;
        let error = abs(G.w - floorY + dot(grade, P - W.xz));
        F.w = -smoothstep(0.0, apart, length(grade) * legT) * (1.0 - smoothstep(apart, 2.0 * apart, error));
      }
    }
    F.y = select(F.z, clamp(F.y + (F.z - F.y) * (1.0 - fades), lo, hi), known); if (sw <= 0.0 || !known) { F.x = F.y; } F.x = clamp(mix(F.x, F.y, (1.0 - smoothstep(0.1, 0.4, gone9.y)) * (1.0 - fades)), lo, hi);
    // (aloft its footholds rise and fall with it, to its floor: no ground it left holds it back)
    if (aloft) { F = vec4f(vec3f(risen) + select(vec3f(0.0), F0.xyz, known) * fades, 1.0); }
    ${keptAt("21u + e")} = F;
    let k9 = select(k24, k25, e != 0u); var lies9 = k9.xy;
    if (!comes && (met || sw <= 0.0 || level < 1.0)) { lies9 = select(clamp(-vec2f(dot(G.xyz, bx), dot(G.xyz, bz)) / max(G.y, 0.1), vec2f(-0.7), vec2f(0.7)) * (1.0 - level), vec2f(0.0), level == 1.0); }
    // The stored slope is in the body's frame. Until the next contact
    // arrives it stays fixed in the world as the player turns.
    else if (known && any(k9.xy != vec2f(0.0))) { lies9 = -swungBy(k9.xy, gone9.x - yaw); }
    if (any(lies9 != k9.xy)) { ${keptAt("24u + e")} = vec4f(lies9, k9.zw); }
  }
  let waits9 = (near != 0u) & (k20.z < 0.5) & ((motionAsks[near + 1u].w == 0.0) | (motionAsks[near + 5u].w == 0.0));
  let under = select(select(shaped, max(shaped, trodden), shaped > -1.5e30), floorY, rides);
  let now20 = vec4f(select(select(min(floorY - under, select(1.0e30, k20.x, leans)), -1.0, under < -1.5e30), select(trust, 1.0, trodden > -1.0e29 && shaped > -1.5e30) * clamp(floorY - under, -0.2 * legT, 0.2 * legT), footed), most, select(1.0, 0.0, waits9), select(select(-1.0, trust - 2.0, trodden < -1.0e29), trust, footed)); if (any(now20 != k20)) { ${keptAt(20)} = now20; }
}
fn avatarGoes(n: u32) {
  let is = (n & 32u) != 0u; let i = n - ((n + 32u) >> 6u) * 32u; ${stir()} let k = motion_stirs_body(s); let live = u32(motion_stirs_live(s)); if (!has(k) || (live != avatarPass && (live != 0u || !hangsAny(k)))) { return; }
  // (whom whole-body loops hide is asked no pose, going on for what hangs on them; one laid for a rest is passed by, unread till it stirs)
  let lies = motion_stirs_lies(s); if (live == avatarPass && lies > 0.0) { if (motionLaid(k, lies)) { return; } } avatarWent(k, lies, u32(motion_stirs_feet(s)), motion_stirs_sought(s), u32(motion_stirs_near(s)), live == 0u, i >> 6u, motion_stirs_hand(s), motion_stirs_over(s), is); ${NTH ? "if (!is) { " + NTH + "i].w = f32(k.at) * step(0.5, " + ASKED + ".y); }" : ""}
}
fn avatarMovesBy(i: u32, turn: u32) { if (turn == 0u) { avatarMoves(i); } else { avatarFeet(i); } }
`;

;$run.rule=2;$module("avatar/pass.js",$m,{});
