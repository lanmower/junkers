import{havingAt as $havingAt,module as $module,time}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./strides.js";$run.rule=3;const $s0=$site("motion/strides.js",26,0);




import { counts, firstOf, stillAt, strodeBy } from "./motion.js";
import { LASTS, table } from "./places.js";

const MARK = 0.6, LONG = LASTS / MARK, TURN = 3600 / MARK, NEVER = 0xffff;

const REST = 0.3, STANDS = 128, STILL = 255, ONCE = MARK / REST;

const BYTES = 4, WORDS = BYTES + LONG / 4, bytesOf = (at) => new Uint8Array(T.rows.buffer, 4 * (at + BYTES), LONG);

const gave = new Map();
const T = table(WORDS, (t, rows, at) => { const g = gave.get(t); rows[at] = NEVER; rows[at + 1] = g?.by ?? firstOf(t); if (g !== undefined) { rows[at] |= (g.m + 1) << 16; bytesOf(at).set(g.is); } }, (rows) => { buffers.motionStrode = rows; });
export const buffers = { motionStrode: T.rows };
strodeBy((t) => T.at(t), (t) => T.goes(t));

const told = () => {
  const all = [], now = (Math.floor(time.now / MARK) + 1) % TURN, still = (t) => firstOf(t) !== undefined && stillAt(t);
  for (const [t, p] of T.of) {
    const at = p * WORDS, m = T.rows[at] & NEVER, is = bytesOf(at).slice(), far = m === NEVER ? LONG : Math.min((now - m + TURN) % TURN, LONG), last = m === NEVER ? 0 : is[m % LONG], stood = last >= STANDS && firstOf(t) !== undefined, lies = still(t); if (far === LONG && !lies && !stood) continue;
    if (lies || stood) for (let k = 0; k < far; k++) is[(now - k + TURN) % LONG] = stood ? Math.min(last + (far - k) * ONCE, STILL) : STILL; all.push([t, T.rows[at + 1], lies || stood ? now : m, is]);
  }
  for (const t of $havingAt($s0, "motion/body")) if (!T.of.has(t) && t.motion.body.said !== 0 && still(t)) all.push([t, t.motion.body.first, now, new Uint8Array(LONG).fill(STILL)]);
  return all;
};
export const kept = {
  of: "motion/body",
  names: () => T.home(told),
  
  named(all) { for (const [t, by, m, is] of all) if (!gave.has(t)) { gave.set(t, { by, m, is }); T.anew(t); } },
  takes() { gave.clear(); T.plays(); },
};


export const passes = [{ label: "body strides", shader: "motionStriding", count: () => (T.rows[0] === 1 || time.now < counts.went + 2 * MARK ? counts.stirs : 0), awake: "motionAwake", ahead: "wake", spared: true }];

export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> motionStrode: array<u32>;
fn motionStriding(i: u32) {
  if (i >= motionStirs_count()) { return; } let s = motionStirs_k(i); let at = u32(motion_stirs_strode(s)) * ${WORDS}u; let k = motion_stirs_body(s); if (at == 0u || !has(k)) { return; }
  let turn = camera.time / ${MARK} + fract(f32(motionStrode[at + 1u] % 8191u) * 0.618034); let m = u32(turn) % ${TURN}u; let word = motionStrode[at]; let was = word & ${NEVER}u; if (m == was) { return; } let lays = motionStrode[0] == 1u; if (!lays) { motionStrode[at] = (word & 0xffff0000u) | m; }
  let byte = at + ${BYTES}u + (m % ${LONG}u) / 4u; let bits = 8u * (m % 4u); let told = (motionStrode[byte] >> bits) & 255u;
  // (a turn with no pass tells nothing, but of who stood at the last: none went since, and one that lies still stands too. One come to from elsewhere than the turn before it, a first, began it is not known when: it is not told)
  let gap = select((m + ${TURN}u - was) % ${TURN}u, ${LONG}u, was == ${NEVER}u); var stood = 0u; if (!lays && was != ${NEVER}u) { stood = (motionStrode[at + ${BYTES}u + (was % ${LONG}u) / 4u] >> (8u * (was % 4u))) & 255u; stood = select(0u, stood, stood >= ${STANDS}u); }
  if (!lays) { let lies = u32(motion_stirs_lies(s)) != 0u; for (var j = 0u; j < min(gap, ${LONG}u); j++) { let n = (m + ${TURN}u - j) % ${LONG}u; let w = at + ${BYTES}u + n / 4u; motionStrode[w] = (motionStrode[w] & ~(255u << (8u * (n % 4u)))) | (select(0u, min(stood + (gap - j) * ${ONCE}u, ${STILL}u), stood != 0u && (j != 0u || lies)) << (8u * (n % 4u))); } if (lies) { return; } }
  let live = u32(motion_stirs_live(s)); let said = u32(motion_body_said(k)); let R = motionRig(k); if (live == 0u || said == 0u || R == 0u || (!lays && gap != 1u && stood == 0u)) { return; }
  // (one out of view is unposed, and as it is seen again begins anew)
  let limbs = motionData[R + 2u]; let own = said + 2u + 2u * (motionData[R] + limbs); if (abs(motionSince(motionSaid[own].w)) > 0.1) { return; } var legs = false; for (var j = 0u; j < limbs; j++) { legs |= motionData[motionData[R + 6u] + 8u * j + 3u] == 1u; }
  var rest = motionSaid[said].z; if (live != 1u) { rest = select(0.0, max(motionSince(motionSaid[own + 3u].w), 1.0e-3), motionSaid[own + 1u].z == 1.0); }
  let row = own + select(2u, 3u, live == 1u); let part = select(2u, 0u, live == 1u); let x = 0.5 * motionSaid[row][part]; let goes = select(motionSaid[own + 6u].y, fract(x), legs);
  if (lays) {
    // (WHAT IS AS NEAR AS A BYTE TELLS STANDS AS IT IS: laid, it would shake by what the byte leaves out. The last byte of a stand is that and longer)
    // (A TURN IS LAID AT ITS SECOND FRAME, wherever it was come to from: how fast it goes is known by then, by its own clock, and so how far it went since the mark its byte is of. Laid as that byte alone tells, and not before a turn was seen to begin, a second gone to had up to 0.6 s of another stride ahead of it, and feet that stood by that one. And no turn is laid while they stand where they went, or go where they stood: whoever walked as a record begins is seen to a frame or two behind it)
    let since = camera.time - bitcast<f32>(motionStrode[at + 2u]); let went = fract(goes - bitcast<f32>(motionStrode[at + 3u]) + 0.01) - 0.01; let tells = (word >> 16u) != 0u && ((word >> 16u) + ${TURN - 1}u - m) % ${TURN}u < ${LONG}u && told != 0u;
    if (tells && ((told >= 128u) != (rest > 0.0) || !(since > 0.0 && since <= ${MARK / 2}))) { motionStrode[at + 2u] = bitcast<u32>(camera.time); motionStrode[at + 3u] = bitcast<u32>(goes); return; }
    motionStrode[at] = (word & 0xffff0000u) | m; if (!tells) { return; } let age = fract(turn) * ${MARK};
    if (told >= 128u) { let to = (f32(told - 128u) + 0.5) * ${REST} + age; if (rest > 0.0 && (to - rest > ${REST} || (rest - to > ${REST} && told != ${STILL}u))) { if (live == 1u) { motionSaid[said].z = to; } else { motionSaid[own + 3u].w = camera.time - to; } } }
    else if (told != 0u && rest == 0.0) { let to = fract((f32(told) - 0.5) / 127.0 + age * went / since); if (abs(fract(to - goes + 0.5) - 0.5) > 1.0 / 127.0) { if (legs) { motionSaid[row][part] = 2.0 * (floor(x) + to); } else { motionSaid[own + 6u].y = to; } } }
    return;
  }
  // A live frame can arrive partway into a mark. Interpolate the forward turn between its two samples back to the mark the reader will use.
  let before = bitcast<f32>(motionStrode[at + 2u]); var phase = goes;
  if (rest == 0.0) {
    let since = motionSince(before); let age = fract(turn) * ${MARK};
    if (before != 0.0 && gap == 1u && since > age && since <= age + ${MARK}) {
      let then = bitcast<f32>(motionStrode[at + 3u]);
      phase = fract(goes - fract(goes - then) * (age / since));
    }
    motionStrode[at + 3u] = bitcast<u32>(goes);
  }
  motionStrode[at + 2u] = select(0u, bitcast<u32>(camera.time), rest == 0.0);
  motionStrode[byte] |= select(1u + min(u32(127.0 * phase), 126u), 128u + min(u32(rest / ${REST}), 127u), rest > 0.0) << bits;
}
`;

;$run.rule=2;$module("motion/strides.js",$m,{});
