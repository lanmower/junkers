import{changedAt as $changedAt,drop as $drop,goneAt as $goneAt,havingAt as $havingAt,module as $module,on}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./stares.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("avatar/stares.js",9,0),$s1=$site("avatar/stares.js",24,1),$s2=$site("avatar/stares.js",26,2),$s3=$site("avatar/stares.js",27,3),$s4=$site("avatar/stares.js",28,4);
import { BI, FI as F, FACE_BIT, STD, TALL } from "./person.js";
import { avatarHash } from "./prints.js";
import { AT, ROWS, held } from "./feels.js";
import "./corner.js";
import "./mood.js";
import "../motion/skin.js";
import "../motion/words.js";
export const avatarFelts = $havingAt($s0, "avatar/feels");


const rows = new Map(), free = [];
function face(t) {
  const r = rows.get(t);
  if (t.avatar && !t["avatar/stead"]) {
    if (r) return;
    const row = free.pop() ?? $z(held.most += $adds(1));
    rows.set(t, row); t["avatar/feels"] = { row };
  } else if (r) {
    rows.delete(t); free.push(r);
    if (t["avatar/feels"] !== undefined) $drop(t, "avatar/feels");
  }
}
for (const t of $havingAt($s1, "avatar")) {let $g0=$run.rule=$runs($run.thing=t);face(t);;};$run.rule=3;$run.thing=null;
on("frame", () => {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $goneAt($s2, "avatar")) {let $g1=$run.rule=$runs($run.thing=t);face(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s3, "avatar/stead")) {let $g2=$run.rule=$runs($run.thing=t);face(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s4, "avatar.face", "avatar/stead")) {let $g3=$run.rule=$runs($run.thing=t);face(t);;};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}});

export const stares = () => rows.size, listed = ["avatarStares"];

const EYE = [TALL - STD.headCentre[1], STD.headCentre[2] + 0.075], g = (v) => v.toFixed(5);
export const shader = `
${avatarHash.wgsl}
var<storage, read> skeletons: array<vec4f>;
var<storage, read_write> avatarFaces: array<vec4f>;
fn avatarStares(i: u32) {
  if (i >= avatarFelts_count()) { return; } let k = avatarFelts_k(i); let r = ${ROWS}u * u32(avatar_feels_row(k)); if (r == 0u || r + ${ROWS}u > arrayLength(&avatarFaces)) { return; }
  let first = u32(motion_body_first(k)); let h = skeletons[first]; let shown = motionShown(k, first, h); let lives = f32(first != 0u); let playing = avatar_mood_on(k);
  // (what their driver says, and the effort of one who runs or falls, by how fast their body goes (its own rows, lib/motion): from over a walk on, whole at a sprint. One a guard holds makes none)
  var on = playing > 0.0; var jaw = vec4f(0.0); var brow = vec4f(0.0); var lip = vec4f(0.0); var odd = vec4f(0.0);
  if (on) { jaw = vec4f(avatar_mood_n(k, 0u), avatar_mood_n(k, 1u), avatar_mood_n(k, 2u), avatar_mood_n(k, 3u)); brow = vec4f(avatar_mood_n(k, 4u), avatar_mood_n(k, 5u), avatar_mood_n(k, 6u), avatar_mood_n(k, 7u)); lip = vec4f(avatar_mood_more(k, 0u), avatar_mood_more(k, 1u), avatar_mood_more(k, 2u), avatar_mood_more(k, 3u)); odd = vec4f(avatar_mood_more(k, 4u), avatar_mood_more(k, 5u), avatar_mood_more(k, 6u), avatar_mood_more(k, 7u));
    jaw += vec4f(avatar_mood_said(k, 0u), 0.0, avatar_mood_said(k, 1u), avatar_mood_said(k, 2u)); lip.x += avatar_mood_said(k, 3u); brow.x += avatar_mood_said(k, 4u); }
  let sits = length(avatar_sit(k)) > 0.0; let grown = (u32(avatar_face(k, ${F.bits}) + 0.5) & ${FACE_BIT.grown}u) != 0u; if ((first != 0u) & !sits & grown) {
    let runs = smoothstep(2.6, 7.0, length(skeletons[first + 2u].xyz)); /* (who says how she stands is glad to be looked at: a small smile that her cheeks and her lower lids join, less of it as her face does something) */ if ((abs(avatar_move(k, 0u)) > 7.5) & (playing < 1.5)) { let glad = (1.0 - runs) * (1.0 - min(1.0, abs(jaw.y))); on = true; jaw += glad * vec4f(0.0, 0.6, 0.08, 0.0); brow.z += 0.16 * glad; } if (runs > 0.0) { let free = runs * (1.0 - min(1.0, abs(jaw.y))); on = true; jaw += free * vec4f(0.14, 0.0, 0.3, 0.22); brow += free * vec4f(-0.25, 0.5, 0.4, 0.0); }
  }
  // (a plainly grown woman with the heroine's figure, her stand says so, stances.js rides: her eyes stay on who stands before her)
  let blinks = avatarBlinks(k, 0u); let seed = fract(avatar_face(k, ${F.iris}) * 0.00137 + avatar_face(k, ${F.browTone}) * 0.00021); let hers = (first != 0u) & grown & (avatar_move(k, 0u) > 4.5);
  // (and her brow, which climbs from a low inner end, is level as she laughs: lifted as it is, it is a wicked laugh)
  if (hers) { brow.y -= 0.3 * smoothstep(0.85, 1.25, jaw.y); }
  avatarFaces[r] = jaw; avatarFaces[r + 1u] = brow; avatarFaces[r + 2u] = lip; avatarFaces[r + 3u] = odd;
  // (how the head stands: its bone's turn and place; of one no bones move, as it was made)
  let bone = first + motionHead + ${2 * BI.head}u; var T = vec4f(0.0, 0.0, 0.0, 1.0); var A = vec4f(0.0, 0.0, 0.0, 1.0); if (shown) { T = skeletons[bone]; A = skeletons[bone + 1u]; } let q = normalize(A);
  let own = motionSize(k); let big = avatar_face(k, ${F.headS}); let at = vec3f(0.0, 0.5 - big * ${g((EYE[0]) / TALL)} + (big * avatar_face(k, ${F.eyeY}) / ${TALL}), -big * ${g(EYE[1] / TALL)});
  let eye = motionSpot(motionPut(T, A, select(own, vec3f(own.y), !shown || motion_body_tall(k) > 0.5) * at) / own, k); let ahead = normalize(rotate(motionTurns(q, vec3f(0.0, 0.0, -1.0)), k)); let up = normalize(rotate(motionTurns(q, vec3f(0.0, 1.0, 0.0)), k));
  // (they look elsewhere at a blink, and once between two; one glance in five goes away from who stands there, of her above and of whoever smiles none, and hers are small)
  let mid = 0.45 * (blinks.x + blinks.y); let past = step(mid, blinks.x); let n = 2.0 * blinks.z + past; let j = smoothstep(0.0, 0.1, blinks.x - past * mid);
  let here = mix(vec2f(avatarHash(vec2f(n - 1.0, seed * 37.0)), avatarHash(vec2f(n - 1.0, seed * 53.0 + 2.0))), vec2f(avatarHash(vec2f(n, seed * 37.0)), avatarHash(vec2f(n, seed * 53.0 + 2.0))), j) - 0.5;
  let away = (1.0 - clamp(jaw.y, 0.0, 1.0)) * select(mix(step(0.8, avatarHash(vec2f(n - 1.0, seed * 71.0 + 5.0))), step(0.8, avatarHash(vec2f(n, seed * 71.0 + 5.0))), j), 0.0, hers); let roams = here * lives * select(1.0, 0.4, hers);
  // (what a game says of it goes over that by how far it is meant: mood.js look, eyes)
  let meant = avatar_mood_eyes(k, 2u); let sought = avatar_mood_look(k, 3u); let says = vec2f(avatar_mood_eyes(k, 0u), avatar_mood_eyes(k, 1u)) + roams * select(0.1, select(0.0, 0.06, playing < 1.5), sought > 0.0);
  avatarFaces[r + ${AT.own}u] = vec4f(roams, 1.0 - 0.85 * away * lives * (1.0 - clamp(-meant, 0.0, 1.0)), avatarShut(k, 0u)); avatarFaces[r + ${AT.ahead}u] = vec4f(ahead, f32(on)); avatarFaces[r + ${AT.up}u] = vec4f(up, clamp(sought, 0.0, 1.0)); avatarFaces[r + ${AT.eye}u] = vec4f(eye, clamp(meant, 0.0, 1.0));
  avatarFaces[r + ${AT.sought}u] = vec4f(motionSpot(vec3f(0.0), k) + vec3f(avatar_mood_look(k, 0u), avatar_mood_look(k, 1u), avatar_mood_look(k, 2u)), 0.0); avatarFaces[r + ${AT.says}u] = vec4f(says, 0.0, 0.0);
}
`;

;$run.rule=2;$module("avatar/stares.js",$m,{});
