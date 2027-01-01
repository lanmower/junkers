import{detail,gpu}from"../../../spawn/draw/gpu.mjs";import{module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./clouds.js";$run.rule=3;

import "../frame/lens.js";
import "../light/light.js";
import "../frame/words.js";
import { affords } from "../light/now.js";
import "../noise/tiled.js";


const N = 1024, T = 32, S = N / T, TILES = S * S, SPOTS = 16, RAYS = (T * T) / SPOTS, FAR = 40000, CLEAR = 3.9 / 60000;


const LOW = N / 4, STRIP = LOW / T, CELLS = [46.875, 312.5, 1250], SHADE = CELLS.length * STRIP * STRIP, ALL = N + LOW;

const BANDS = 32, CLEAR_STEPS = 64, STEPS = CLEAR_STEPS + BANDS, THROUGH = BANDS / 2, VISITS = 128, MOST = 2 * VISITS, HIDES = 20, KEEPS = 5, ROUND = 64,
  
  LASTS = SPOTS * Math.ceil(Math.log(255) / -Math.log(1 - 1 / KEEPS));

const HALF = 3 * Math.SQRT2 * T / N, DONE = SPOTS * KEEPS + 1, BINS = 40, LEAP = 20;

const WITNESSES = 64, ASKED = 192, JUMPS = ASKED / HIDES, WALK = 12, WAITS = 16;
export const listed = ["cloudNoise", "clouds", "cloudLayer", "clouded", "sky", "cloudLit", "Cloud", "cloudShadow", "skyCloud_", "cloudOver__plainer", "cloudWalk_", "cloudWay", "cloudTurns", "cloudMarch", "cloudFill", "cloudGrains"];
export const detailRange = [0.5, 2];

const AGAIN = 4, GRAIN = 64;

const HI_MAP = Object.freeze([N, ALL]), LO_MAP = Object.freeze([N >> 1, ALL >> 1]), NO_MAP = Object.freeze([1, 1]);
export const textures = { cloudMap: { format: "rgba16float", size: () => (affords() !== true ? NO_MAP : detail < 1 ? LO_MAP : HI_MAP) }, cloudGrain: { format: "rgba8unorm", size: Object.freeze([GRAIN, GRAIN, GRAIN]) } };


const due = new Uint32Array(S * (S + STRIP) + 1), cloudReady = new Uint32Array(4), cloudGiven = new Uint32Array(1);
export const buffers = { cloudKept: () => (affords() !== true ? 16 : (N * N * 8) >> (2 * (detail < 1))), cloudReach: () => (affords() !== true ? 16 : (LOW * LOW * 8) >> (2 * (detail < 1))), cloudPlan: () => 64 + 16 * MOST + 24 * TILES, cloudDue: due, cloudReady, cloudGiven, cloudWitness: () => (WITNESSES + ASKED + 1) * 16 };

const awake = "cloudGiven";
const LANES = S * STRIP;
export const passes = [
  { label: "clouds picked", shader: "cloudTurns", count: () => LANES, awake },
  { label: "clouds marched", shader: "cloudMarch", count: () => MOST * (RAYS >> (2 * (detail < 1))), awake: "cloudDue", ahead: "wake" },
  { label: "clouds picture", shader: "cloudFill", target: "cloudMap", tiles: [S, S + STRIP], awake: "cloudDue", ahead: "wake" },
  { label: "cloud noise", shader: "cloudGrains", target: "cloudGrain", times: () => (passes[3].ran ? 0 : 1), awake },
];

on("draw", () => { const ready = +(passes[1].ran && passes[2].ran), low = +(detail < 1); if (cloudReady[0] !== ready || cloudReady[1] !== low) { cloudReady[0] = ready; cloudReady[1] = low; gpu.writeBuffer(cloudReady); } if (cloudGiven[0] !== (cloudGiven[0] = +(affords() === true))) gpu.writeBuffer(cloudGiven); });
export const shader = `
fn cloudNoise(p: vec3f) -> vec4f { return textureSampleLevel(cloudGrain, repeatSampler, p * ${1 / AGAIN}, 0.0); }
fn cloudGrains(p: Pixel) -> vec4f {
  let at = p.uv * ${AGAIN}.0;
  let a = tiledWorley(at, ${AGAIN}, 1u); let b = tiledWorley(at * 2.0, ${2 * AGAIN}, 2u); let c = tiledWorley(at * 4.0, ${4 * AGAIN}, 3u);
  let smooth_ = (tiledNoise(at * 2.0, ${2 * AGAIN}, 4u).x + 0.5 * tiledNoise(at * 4.0, ${4 * AGAIN}, 5u).x + 0.25 * tiledNoise(at * 8.0, ${8 * AGAIN}, 6u).x) / 1.75;
  let billow = 0.625 * a + 0.25 * b + 0.125 * c;
  return vec4f(saturate(billow + (smooth_ - 0.5) * (1.0 - billow)), a, b, c);
}
struct Cloud { at: vec3f, color: vec3f, density: f32, sun: f32, cosine: f32, high: f32 }
fn clouds(at: vec3f) -> vec4f { return vec4f(0.0); }
fn cloudLayer() -> vec2f { return vec2f(900.0, 1700.0); }
fn cloudLobe(cosine: f32, g: f32) -> f32 { let o = 1.0 + g * g - 2.0 * g * cosine; return (1.0 - g * g) / (o * sqrt(o)); }
// THE LIGHT A CLOUD SENDS THE EYE, the game's own to say again: light that turned once, twice and more, each less by half, let deeper in by half and
// nearer to every way alike (Wrenninge), and the sky's from above and below, half of it at the foot. 0.6: a deep cloud that faces the sun sends
// 0.69 of what white ground does (0.6 of the shares' sum, each over one and itself), as a heap's measured albedo.
fn cloudLit(c: Cloud) -> vec3f {
  let beam = mix(cloudLobe(c.cosine, 0.75), cloudLobe(c.cosine, -0.2), 0.5); var sum = 0.0; var share = 1.0;
  for (var k = 0; k < 4; k++) { sum += share * exp(-c.sun * share) * mix(1.0, beam, share); share *= 0.5; }
  return c.color * (sunColor() * (0.6 * sum) + mix(skylight(vec3f(0.0, -1.0, 0.0)), skylight(vec3f(0.0, 1.0, 0.0)), 0.5 + 0.5 * c.high) * (0.5 + 0.5 * c.high));
}
var<storage, read_write> cloudKept: array<vec2u>;
var<storage, read_write> cloudReach: array<vec2u>;
struct CloudFrame {
  eye: vec3f, space: u32,
  turn: u32, changed: u32, relit: u32, count: u32,
  low: u32, filled: u32, left: u32, cursor: u32, phase: u32
}
struct CloudPick { eye: vec3f, word: u32 }
struct CloudTile { visits: u32, last: u32, stable: u32, x: f32, y: f32, z: f32 }
struct CloudPlan { frame: CloudFrame, picks: array<CloudPick, ${MOST}>, tiles: array<CloudTile, ${TILES}> }
var<storage, read_write> cloudPlan: CloudPlan;
var<storage, read_write> cloudDue: array<u32>;
var<storage, read_write> cloudWitness: array<vec4f>;
var<uniform> cloudReady: vec4u;
fn cloudSlots() -> u32 { return clamp(u32(round(${VISITS}.0 * mainCamera.detail * mainCamera.detail)), ${VISITS / 4}u, ${MOST}u); }
// One workgroup owns the schedule. First probe the layer and the light.
var<workgroup> cloudStir: array<atomic<u32>, 3>;
var<workgroup> cloudBins: array<atomic<u32>, ${BINS}>;
var<workgroup> cloudStarts: array<u32, ${BINS}>;
fn cloudAsk(i: u32) {
  let was = cloudWitness[i];
  var now = was;
  if (i < ${WITNESSES}u) {
    if (all(was == vec4f(0.0)) || was.w < -1.0) { return; }
    let a = clouds(was.xyz).a; now.w = select(a, -2.0, a <= 0.0);
    if (was.w < 0.0) { cloudWitness[i] = now; return; }
  } else if (i < ${WITNESSES + ASKED}u) {
    let l = cloudLayer();
    let h = hash(i, 3u); let wide = ${(LOW * CELLS[1]).toFixed(1)}; let home = round(mainCamera.at / wide) * wide;
    now = clouds(vec3f(home.x + (h.x - 0.5) * wide, mix(l.x, l.y, h.y), home.z + (h.z - 0.5) * wide));
    if ((now.a > 0.0) != (was.a > 0.0)) { atomicAdd(&cloudStir[1], 1u); }
  } else {
    let l = cloudLayer();
    now = vec4f(sunColor() + skylight(vec3f(0.0)), dot(sunDirection(), vec3f(1.0, 3.0, 7.0)) + l.x * 0.01 + l.y * 0.03);
    if (any(abs(now.rgb - was.rgb) > max(now.rgb, was.rgb) * ${1 / HIDES} + 0.001)) { atomicStore(&cloudStir[2], 1u); }
  }
  if (any(now != was)) { cloudWitness[i] = now; atomicStore(&cloudStir[0], 1u); }
}
var<workgroup> cloudNow: CloudFrame;
var<workgroup> cloudRestart: bool;
var<workgroup> cloudShadows: u32;
fn cloudBegin() {
  var s = cloudPlan.frame;
  if (s.count > 0u) { s.turn++; }
  if (atomicLoad(&cloudStir[2]) != 0u) { s.relit = s.turn; }
  let layer = cloudLayer(); let eye = mainCamera.at; let moved = distance(eye, s.eye);
  let nearest = max(layer.x - eye.y, eye.y - layer.y);
  let reset = atomicLoad(&cloudStir[1]) > ${Math.floor(JUMPS)}u || cloudReady.x == 0u ||
              mainCamera.space != s.space || s.low != cloudReady.y || moved > ${(0.42 * LOW * CELLS[0]).toFixed(1)};
  if (reset || atomicLoad(&cloudStir[0]) != 0u || moved > max(nearest, 30.0) / 300.0) {
    s.changed = s.turn; s.left = ${SHADE}u; s.eye = eye; s.space = mainCamera.space; s.low = cloudReady.y;
  }
  // Rebuild shade before marching. A smaller leap invalidates only the sky.
  if (reset) { s.filled = 0u; }
  let mid = 0.5 * (layer.y - layer.x) + max(nearest, 0.0);
  cloudRestart = reset || moved > max(mid * ${1 / HIDES}, ${LEAP}.0);
  if (s.left > 0u) {
    s.phase = 1u - s.phase;
    cloudShadows = select(s.phase, cloudSlots() / 4u, s.filled < ${SHADE}u);
  }
  cloudNow = s;
}
// Visit fresh tiles first, then older ones. Visible tiles get 8 extra half-octaves.
fn cloudBin(k: u32) -> u32 {
  if (cloudRestart) { cloudPlan.tiles[k].visits = 0u; return 0u; }
  if (cloudNow.filled < ${SHADE}u) { return 0u; }
  let way = cloudWay((vec2f(f32(k % ${S}u), f32(k / ${S}u)) + 0.5) * ${T}.0);
  let layer = cloudLayer(); let y = mainCamera.at.y;
  let holds = (way.y > -${HALF.toFixed(4)} && y < layer.y) || (way.y < ${HALF.toFixed(4)} && y > layer.x);
  var visits = cloudPlan.tiles[k].visits; let last = cloudPlan.tiles[k].last;
  if (!holds && visits > 1u) { visits = 0u; cloudPlan.tiles[k].visits = 0u; }
  let due = visits < ${DONE}u || last <= cloudNow.changed;
  if (visits > 0u && (!holds || (!due && cloudPlan.tiles[k].stable >= ${LASTS}u))) { return 0u; }
  let halfAngle = lensHalf_(); let on = dot(way, mainCamera.forward) + ${HALF.toFixed(4)};
  let seen = mainCamera.fov == 0.0 || (on > 0.0 && all(abs(vec2f(dot(way, mainCamera.right), dot(way, mainCamera.up))) - vec2f(${HALF.toFixed(4)}) < on * halfAngle));
  if (visits == 0u) { return select(${BINS - 2}u, ${BINS - 1}u, seen); }
  if (!seen && !due) { return 0u; }
  let age = min(cloudNow.turn - last, 4095u) + 1u;
  return 1u + u32(2.0 * log2(f32(age))) + select(0u, 8u, seen);
}
// A tile takes a unique ticket inside its bin. Add the population of higher
// bins to get its slot. No list or histogram crosses a dispatch boundary.
@compute @workgroup_size(${LANES}) fn cloudTurns(@builtin(local_invocation_index) lane: u32) {
  for (var i = lane; i <= ${WITNESSES + ASKED}u; i += ${LANES}u) { cloudAsk(i); }
  workgroupBarrier();
  if (lane == 0u) { cloudBegin(); }
  workgroupBarrier();

  // The bottom strip holds reach at left, then three rolling shadow maps.
  let x = lane % ${S}u;
  let cell = ${CELLS.length * STRIP}u * (lane / ${S}u) + x;
  let off = (cell + ${SHADE - STRIP}u - cloudNow.cursor) % ${SHADE}u;
  cloudDue[${TILES}u + lane] = u32(x >= ${STRIP}u && off < cloudShadows);
  var tickets: array<vec2u, ${TILES / LANES}>;
  for (var j = 0u; j < ${TILES / LANES}u; j++) {
    let k = lane + j * ${LANES}u; cloudDue[k] = 0u; let bin = cloudBin(k);
    if (bin != 0u) { tickets[j] = vec2u(bin, atomicAdd(&cloudBins[bin], 1u)); }
  }
  workgroupBarrier();
  if (lane < ${BINS}u) {
    var start = 0u;
    for (var bin = lane + 1u; bin < ${BINS}u; bin++) { start += atomicLoad(&cloudBins[bin]); }
    cloudStarts[lane] = start;
  }
  workgroupBarrier();
  let taken = min(cloudStarts[0], cloudSlots());
  for (var j = 0u; j < ${TILES / LANES}u; j++) {
    let rank = tickets[j]; let slot = cloudStarts[rank.x] + rank.y;
    if (slot >= taken) { continue; }
    let k = lane + j * ${LANES}u; let t = cloudPlan.tiles[k]; var visits = t.visits;
    if (visits > 1u && (t.last <= cloudNow.relit || (t.last <= cloudNow.changed && cloudNow.turn - t.last > ${ROUND}u))) { visits = 0u; }
    cloudPlan.picks[slot] = CloudPick(vec3f(t.x, t.y, t.z), k + ${TILES}u * visits);
  }
  if (lane == 0u) {
    var s = cloudNow; s.count = taken;
    s.cursor = (s.cursor + cloudShadows) % ${SHADE}u;
    if (cloudReady.x != 0u) {
      if (s.filled < ${SHADE}u) { s.filled += cloudShadows; } else { s.left -= cloudShadows; }
    }
    cloudPlan.frame = s; cloudDue[${due.length - 1}] = u32(taken > 0u);
  }
}
fn cloudWay(px: vec2f) -> vec3f {
  let p = px * ${2 / N} - 1.0; let y = 1.0 - abs(p.x) - abs(p.y);
  return normalize(vec3f(select(p.x, (1.0 - abs(p.y)) * select(-1.0, 1.0, p.x >= 0.0), y < 0.0), y, select(p.y, (1.0 - abs(p.x)) * select(-1.0, 1.0, p.y >= 0.0), y < 0.0)));
}
fn cloudAt(way: vec3f) -> vec2f {
  let p = way.xz / (abs(way.x) + abs(way.y) + abs(way.z)); let f = (1.0 - abs(p.yx)) * select(vec2f(-1.0), vec2f(1.0), p >= vec2f(0.0));
  return select(p, f, way.y < 0.0) * 0.5 + 0.5;
}
// THE SHADE. A place is found where its line to the sun meets the layer's middle height: the texel there, of the squares that come round.
// (slope: meters across a meter up toward the sun. A sun under 3 degrees shades as one there)
fn cloudSlope() -> vec2f { let s = sunDirection(); return s.xz / max(s.y, 0.05); }
// (a square's last row is its first again, a square further: what is read between them has no seam)
fn cloudSquare(p: vec2f, cell: f32, low: f32) -> vec2f { return (fract((p / cell - 0.5) / (low - 1.0)) * (low - 1.0) + 0.5) / low; }
fn cloudShade(at: vec3f, layer: vec2f) -> vec4f {
  let n = f32(textureDimensions(cloudMap).x); if (n < 8.0) { return vec4f(0.0); }
  let low = n * 0.25; let sc = ${N}.0 / n;
  let slope = cloudSlope(); let p = at.xz + slope * (0.5 * (layer.x + layer.y) - at.y); let off = abs(at.xz - mainCamera.at.xz - slope * (at.y - mainCamera.at.y)); let far = max(off.x, off.y);
  // (each square over the next, that one where it ends: the widest alone fades to none)
  var sum = vec4f(0.0); var left = 1.0;
  ${CELLS.map((c, k) => `if (left > 0.0) {
    let share = left * (1.0 - smoothstep(${(0.42 * LOW * c).toFixed(1)}, ${(0.49 * LOW * c).toFixed(1)}, far)); if (share > 0.0) { sum += share * textureSampleLevel(cloudMap, linearSampler, vec2f(f32(${k + 1}) * ${LOW / N}, ${N / ALL}) + vec2f(${LOW / N}, ${LOW / ALL}) * cloudSquare(p, ${c.toFixed(3)} * sc, low), 0.0); } left -= share;
  }`).join(" ")}
  return sum;
}
fn cloudShaded(q: vec2u, cell: f32, low: u32, through: u32) -> vec4f {
  let layer = cloudLayer(); let slope = cloudSlope(); let wide = f32(low - 1u) * cell; let own = (vec2f(q) + 0.5) * cell; let thick = layer.y - layer.x;
  let place = own + round((mainCamera.at.xz + slope * (0.5 * (layer.x + layer.y) - mainCamera.at.y) - own) / wide) * wide;
  let sun = normalize(vec3f(slope.x, 1.0, slope.y)); let long = min(thick / sun.y, ${FAR}.0); var tau = 0.0; var sum = vec4f(0.0); let dice = hash(q.y * low + q.x, 5u).x;
  let inv = 1.0 / f32(through); let qtr = through >> 2u;
  for (var k = 0u; k < through; k++) {
    tau += clouds(vec3f(place.x, 0.5 * (layer.x + layer.y), place.y) + sun * ((0.5 - (f32(k) + dice) * inv) * long)).a * (inv * long);
    if (k % qtr == qtr - 1u) { sum[k / qtr] = min(tau, 1000.0); }
  }
  return sum;
}
fn cloudTau(at: vec3f, layer: vec2f) -> f32 {
  if (at.y >= layer.y) { return 0.0; }
  let s = cloudShade(at, layer); if (at.y <= layer.x) { return s.w; } let z = clamp((layer.y - at.y) / (layer.y - layer.x), 0.0, 1.0) * 4.0; let k = min(i32(z), 3);
  return mix(select(0.0, s[max(k - 1, 0)], k > 0), s[k], z - f32(k));
}
fn cloudSpot(k: u32) -> vec2u { return vec2u((k ^ (k >> 1u)) & 1u, k & 1u); }
fn cloudMarch(i: u32) {
  let sh = cloudReady.y; let sc = f32(1u << sh); let nSide = ${N}u >> sh; let lowSide = ${LOW}u >> sh; let rays = ${RAYS}u >> (2u * sh); let tq = ${T / 4}u >> sh;
  if (i / rays >= cloudPlan.frame.count) { return; }
  let pick = cloudPlan.picks[i / rays]; let tile = pick.word % ${TILES}u; var visit = pick.word / ${TILES}u; let n = i % rays;
  let from = cloudPlan.frame.eye; let seen = pick.eye; let moves = visit > 0u && any(from != seen);
  // (a mean that is moved to another place counts as one round of its spots)
  if (moves) { visit = min(visit, (visit - 1u) % ${SPOTS}u + ${SPOTS + 1}u); }
  if (n == 0u) {
    // Record visits only after a march, so picks made while it sleeps stay due.
    var after = visit + 1u; if (after > ${SPOTS * (KEEPS + ROUND)}u) { after -= ${SPOTS * ROUND}u; }
    let t = cloudPlan.tiles[tile];
    let stable = select(select(t.stable + 1u, 1u, t.last <= cloudPlan.frame.changed), ${LASTS}u, after == 1u);
    cloudPlan.tiles[tile] = CloudTile(after, cloudPlan.frame.turn + 1u, stable, from.x, from.y, from.z);
  }
  let q = vec2u((tile % ${S}u) * tq + (n & (tq - 1u)), (tile / ${S}u) * tq + (n >> (3u - sh))); let low = q.y * lowSide + q.x;
  // (a square's spots in an order that fills it evenly; a first visit says all, by a ray anywhere in it)
  let turn = (max(visit, 1u) - 1u) % ${SPOTS}u; let part = (max(visit, 1u) - 1u) / ${SPOTS}u; let px = q * 4u + 2u * cloudSpot(turn & 3u) + cloudSpot(turn >> 2u); let slot = px.y * nSide + px.x;
  let h = hash(slot, visit); var wide = 2.0;
  if (visit > 0u && cloudReach[low].y == 0u) { wide = select(4.0, ${HIDES}.0, visit >= ${DONE}u && cloudFar((vec2f(q) + 0.5) / f32(lowSide)).b == 0.0); }
  let ray = cloudWay(select(vec2f(px) + h.xy, (vec2f(q) + h.xy) * 4.0, visit == 0u) * sc); let layer = cloudLayer(); let thick = layer.y - layer.x;
  let dice = fract(52.9829189 * fract(dot(vec2f(px), vec2f(0.06711056, 0.00583715))) + 0.618034 * f32(part));
  var t = 0.0; var end = ${FAR}.0;
  if (abs(ray.y) < 0.0001) { if (from.y < layer.x || from.y > layer.y) { end = 0.0; } }
  else { let a = (layer.x - from.y) / ray.y; let b = (layer.y - from.y) / ray.y; t = max(min(a, b), 0.0); end = min(max(a, b), end); }
  let nears = select(t, ${FAR}.0, t == 0.0);
  // (no layer met, nought kept)
  if (t >= end && visit > 0u && !moves && all(cloudKept[slot] == vec2u(0u)) && cloudReach[low].y == 0u) { return; }
  // (THE WALK: a fine step is a band or a hundredth of the way, a tenth at most, or, in a cloud so thin, a tenth of an optical depth, as far as brings the ray home in the steps left: from inside a thin layer a level ray has 40 km of it to go; a clear one two, four in a clear square (its rays together search it finely), HIDES where a whole picture's squares round it hold none (what forms is met as its light would stand), or what brings it home in CLEAR_STEPS; cloud met is walked again finely till eight are clear.
  // ITS CLOUD IS LIT BEHIND IT, WAITS at a time (threads run in step), steps on end as one by its share to a part in HIDES of its light)
  let bands = f32(${BANDS}u >> sh); let clearSteps = f32(${CLEAR_STEPS}u >> sh); let steps = i32(${STEPS}u >> sh);
  let band = thick / bands; let grow = pow(max(end / max(t, 350.0), 1.0), 1.0 / clearSteps) - 1.0; let sun = sunDirection(); let cosine = dot(ray, sun);
  var sum = vec3f(0.0); var through = 1.0; var begins = 0.0; var ends = 0.0; var sends = 0.0; var met = 0.0; var fine = 0; var went = 0; var thin = 0.0;
  var saw: array<vec4f, ${WAITS}>; var lay: array<vec2f, ${WAITS}>; var one: vec4f; var its: vec2f;
  loop {
    var held = 0u;
    for (; went < steps && t < end && through > 0.01 && held < ${WAITS}u; went++) {
      let small = min(0.1 * t + 4.0, max(band, 0.01 * t)); let pace = min(select(max(wide * small, grow * t), max(small, min(thin, t * (pow(end / max(t, small), 1.0 / f32(steps - went)) - 1.0))), fine > 0), end - t);
      let far = t + pace * dice; let at = from + ray * far; let c = clouds(at); var whole = its.y > 0.0;
      if (c.a > 0.0) {
        if (fine == 0 && pace > small) { fine = i32(max(wide, 8.0)); continue; }
        fine = 8; thin = 0.1 / c.a;
        let keeps = exp(-c.a * pace); let w = through * (1.0 - keeps) * exp(-${CLEAR} * far); its.y += w; whole = its.y >= ${1 / HIDES};
        if (hash(slot + (u32(went) << 20u), visit).z * its.y <= w) { one = c; its.x = far; }
        if (met == 0.0) { begins = t; let w = slot % ${WITNESSES}u; let s = cloudWitness[w]; if (all(s == vec4f(0.0)) || s.w < -1.0) { cloudWitness[w] = vec4f(at, -1.0); } } ends = t + pace; sends += w * far; met += w; through *= keeps;
      } else { fine = max(fine - 1, 0); }
      if (whole) { saw[held] = one; lay[held] = its; held++; its.y = 0.0; }
      t += pace;
    }
    if (its.y > 0.0) { saw[held] = one; lay[held] = its; held++; its.y = 0.0; }
    if (held == 0u) { break; }
    for (var k = 0u; k < held; k++) {
      let c = saw[k]; let far = lay[k].x; let at = from + ray * far; let cell = select(${CELLS[1]}, ${CELLS[0] * 1.5}, far < ${0.4 * LOW * CELLS[0]});
      let tau = clouds(at + sun * (0.15 * cell)).a * (0.35 * cell) + clouds(at + sun * (0.65 * cell)).a * (0.65 * cell) + cloudTau(at + sun * (1.4 * cell), layer);
      sum += cloudLit(Cloud(at, c.rgb, c.a, tau, cosine, saturate((at.y - layer.x) / thick))) * lay[k].y;
    }
  }
  let color = min(vec4f(sum, met), vec4f(1000.0)); let own = 1.0 / f32(1u + min(part, ${KEEPS - 1}u)); let stood = cloudReach[low];
  // ITS SPOT IS THE MEAN OF ITS RAYS, all of the square a first visit's. WHERE THE EYE MOVED each texel is first what the picture held where its cloud, as far off as it stands (one that holds none: where the layer begins, or, from in it, far off), was seen from the place before,
  // and the further it moved the more of it is this ray's, a quarter at a texel, to a half: a cloud about the eye is another in a frame, and far clouds, which moved by nothing, stay as fine as they were
  let fnSide = f32(nSide); let fLow = f32(lowSide); let fAll = fnSide + fLow;
  for (var k = 0u; k < ${SPOTS}u; k++) {
    let at = q * 4u + vec2u(k & 3u, k >> 2u); let here = at.y * nSide + at.x; let mine = visit == 0u || here == slot; if (!mine && !moves) { continue; }
    let was = cloudKept[here]; var held = vec4f(unpack2x16float(was.x), unpack2x16float(was.y)); var by = select(0.0, own, mine);
    if (moves) {
      let on = (vec2f(at) + 0.5) / fnSide; let r = cloudFar(on);
      let before = cloudAt(cloudWay((vec2f(at) + 0.5) * sc) * select(nears, r.a / r.b * ${FAR}.0, r.b > 0.0) + from - seen); let goes = distance(before, on) * fnSide;
      held = textureSampleLevel(cloudMap, linearSampler, vec2f(before.x, min(before.y, 1.0 - 0.5 / fnSide) * (fnSide / fAll)), 0.0); by = max(by, 0.5 * goes / (goes + 1.0));
    }
    // (a word a clear visit leaves is nought: a half's last steps round back)
    let kept = mix(held, color, by); var a = vec2u(pack2x16float(kept.rg), pack2x16float(kept.ba)); if (met == 0.0) { a = select(a, vec2u(0u), a == was); }
    if (visit == 0u || any(a != was)) { cloudKept[here] = a; cloudDue[tile] = 1u; }
  }
  let far = mix(vec4f(unpack2x16float(stood.x), unpack2x16float(stood.y)), vec4f(vec2f(begins, ends) * met, met * ${FAR}.0, sends) * ${1 / FAR}, select(${1 / KEEPS}, 1.0, visit < 2u));
  var b = vec2u(pack2x16float(far.rg), pack2x16float(far.ba)); if (met == 0.0) { b = select(b, vec2u(0u), b == stood); }
  if (visit == 0u || any(b != stood)) { cloudReach[low] = b; cloudDue[${S}u * (${S}u + (tile / ${S}u) / 4u) + (tile % ${S}u) / 4u] = 1u; }
}
fn cloudFill(p: Pixel) -> vec4f {
  let sh = cloudReady.y; let n = ${N}u >> sh; let low = ${LOW}u >> sh;
  if (p.px.y < n) { let k = cloudKept[p.px.y * n + p.px.x]; return vec4f(unpack2x16float(k.x), unpack2x16float(k.y)); }
  let q = vec2u(p.px.x % low, p.px.y - n);
  if (p.px.x >= low) { let sc = f32(1u << sh); return cloudShaded(q, select(select(${CELLS[2]}, ${CELLS[1]}, p.px.x < 3u * low), ${CELLS[0]}, p.px.x < 2u * low) * sc, low, ${THROUGH}u >> sh); }
  let k = cloudReach[q.y * low + q.x]; return vec4f(unpack2x16float(k.x), unpack2x16float(k.y));
}
// (half the sun's light that turned in the cloud falls as the sun's: by two streams a cloud tau deep lets 1 / (1 + 0.11 tau) by, Bohren)
// (a picture not begun holds nought, a clear sky: nothing lit asks whether it is)
fn cloudShadow(at: vec3f) -> f32 {
  let tau = cloudTau(at, cloudLayer()); return 0.5 * (exp(-tau) + 1.0 / (1.0 + 0.11 * tau));
}
// (a square's sixteen texels round a place, side texels wide at home, by four reads, a cubic B-spline: no texel shows)
fn cloudSmooth(at: vec2f, side: f32, home: vec2f, dims: vec2f) -> vec4f {
  let p = at * side - 0.5; let c = floor(p); let f = p - c; let f2 = f * f; let f3 = f2 * f;
  let w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0; let w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0; let w3 = f3 / 6.0; let a = w0 + w1; let b = 1.0 - a;
  let most = vec2f(side - 0.5); let lo = (home + clamp(c - 0.5 + w1 / a, vec2f(0.5), most)) / dims; let hi = (home + clamp(c + 1.5 + w3 / b, vec2f(0.5), most)) / dims;
  return a.y * (a.x * textureSampleLevel(cloudMap, linearSampler, lo, 0.0) + b.x * textureSampleLevel(cloudMap, linearSampler, vec2f(hi.x, lo.y), 0.0))
    + b.y * (a.x * textureSampleLevel(cloudMap, linearSampler, vec2f(lo.x, hi.y), 0.0) + b.x * textureSampleLevel(cloudMap, linearSampler, hi, 0.0));
}
fn cloudSeen(on: vec2f) -> vec4f { let d = vec2f(textureDimensions(cloudMap)); if (d.x < 8.0) { return vec4f(0.0); } return cloudSmooth(on, d.x, vec2f(0.0), d); }
fn cloudFar(on: vec2f) -> vec4f { let d = vec2f(textureDimensions(cloudMap)); if (d.x < 8.0) { return vec4f(0.0); } return cloudSmooth(on, d.x * 0.25, vec2f(0.0, d.x), d); }
fn clouded(color: vec3f, direction: vec3f) -> vec3f {
  if (camera.space != mainCamera.space) { return color; }
  let c = cloudSeen(cloudAt(direction)); return color * (1.0 - c.a) + c.rgb;
}
// (the sky of a game that writes none)
fn sky(direction: vec3f) -> vec3f { return clouded(skyPlain_(direction), direction); }
// (the clouds from the eye to a place: their light, and the share of it they hide. The sky's clouds are the game's to lay: past FAR none)
// Direct lighting has no volume map. A view through an opening uses its own air.
fn cloudOver__plainer(at: vec3f) -> vec4f {
  if (!isEye && isMainCamera) { return yonderCloud_(at); }
  return vec4f(0.0);
}
fn skyCloud_(at: vec3f) -> vec4f {
  let layer = cloudLayer();
  if (!isEye) { if (isMainCamera) { return yonderCloud_(at); } return vec4f(0.0); }
  if ((max(mainCamera.at.y, at.y) < layer.x) | (min(mainCamera.at.y, at.y) > layer.y)) { return vec4f(0.0); }
  let to = at - mainCamera.at; let far = length(to); if ((far > ${FAR}.0) | (far == 0.0)) { return vec4f(0.0); }
  let on = cloudAt(to / far); let r = cloudFar(on); if (r.b <= 0.0) { return vec4f(0.0); }
  let begins = r.r / r.b * ${FAR}.0; let ends = max(r.g / r.b * ${FAR}.0, begins + 1.0);
  return cloudSeen(on) * smoothstep(begins, ends, far);
}
// AS AN OPENING'S PICTURE SEES THEM (lib/portal): the picture is of the eye's own place, so the way's part in the layer is walked, in WALK steps begun a part in, a pixel its own, each lit through the shade.
fn cloudWalk_(at: vec3f) -> vec4f {
  let layer = cloudLayer();
  if (max(camera.at.y, at.y) < layer.x || min(camera.at.y, at.y) > layer.y) { return vec4f(0.0); }
  let from = wayFrom_(at); let to = at - from; let long = length(to); if (long > ${FAR}.0 || long == 0.0) { return vec4f(0.0); } let way = to / long; var t = 0.0; var end = long;
  if (abs(way.y) > 0.0001) { let a = (layer.x - from.y) / way.y; let b = (layer.y - from.y) / way.y; t = max(min(a, b), 0.0); end = min(max(a, b), long); }
  let pace = (end - t) * ${1 / WALK}; if (pace <= 0.0) { return vec4f(0.0); }
  let part = wayPart_(at); let cosine = dot(way, sunDirection());
  var sum = vec3f(0.0); var through = 1.0; var met = 0.0;
  for (var k = 0; k < ${WALK} && through > 0.01; k++) {
    let far = t + pace * (f32(k) + part); let p = from + way * far; let c = clouds(p); if (c.a <= 0.0) { continue; }
    let keeps = exp(-c.a * pace); let w = through * (1.0 - keeps) * exp(-${CLEAR} * far); sum += cloudLit(Cloud(p, c.rgb, c.a, cloudTau(p, layer), cosine, saturate((p.y - layer.x) / (layer.y - layer.x)))) * w; met += w; through *= keeps;
  }
  return vec4f(sum, met);
}
`;

;$run.rule=2;$module("clouds/clouds.js",$m,{});
