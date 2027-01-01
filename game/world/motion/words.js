import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./words.js";$run.rule=3;




import { sentence } from "../lib/sentence.mjs";
export const MIDDLE = 0.01;
export function sides(limbs) {
  const at = limbs.map(([a, b]) => [(a[0] + b[0]) / 2, (a[2] + b[2]) / 2]), mean = (list, of) => list.reduce((s, i) => s + of(i), 0) / list.length, x = (i) => at[i][0], z = (i) => at[i][1], all = at.map((_, i) => i), twos = [], rows = [], out = [];
  let mid = mean(all, x); const alone = new Set(all);
  for (const j of all) for (let i = 0; i < j; i++) twos.push([i, j, (x(i) + x(j) - 2 * mid) ** 2 + (z(i) - z(j)) ** 2]);
  for (const [i, j] of twos.sort((a, b) => a[2] - b[2])) if (alone.has(i) && alone.has(j)) { alone.delete(i); alone.delete(j); rows.push(x(j) < x(i) ? [j, i] : [i, j]); }
  if (rows.length) mid = mean(rows.flat(), x);
  for (const i of alone) rows.push([i]);
  rows.sort((a, b) => mean(b, z) - mean(a, z)).forEach((r, row) => r.forEach((i, n) => { const off = r.length > 1 ? (x(i) - x(r[1 - n])) / 2 : x(i) - mid; out[i] = { row, off, side: r.length > 1 ? 2 * n - 1 : Math.abs(off) < MIDDLE ? 0 : Math.sign(off) }; }));
  return out;
}

export const faults = (at, why, name = "motion-asked") => { at.message = why; at.stack = `${name}: ${why}\n${String(at.stack).replace(/^Error\n/, "")}`; Promise.reject(sentence(name, at)); };
export const listed = ["motionSide", "motionTakes", "motionTook", "motionTurn", "motionElsewhere", "motionSpot"];
export const shader = `
var<storage, read> motionData: array<u32>;
var<private> motionShare: f32;
// (1: a motion over the body whose going is said poses its legs. motion.js says it, goes.js reads it)
fn motionTakes(share: f32) { motionShare = share; }
fn motionTook() -> f32 { return motionShare; }
// (a limb's side, as sides() told it: -1 left, 1 right, 0 neither)
fn motionSide(lo: u32) -> f32 { return f32(motionData[lo + 7u] & 3u) - 1.0; }
// motionSpot: WHERE A POINT OF A THING IS, for what is kept of it from a pose to the next or held against another. toWorld tells a picture, and lays all that
// stands in another space than its camera 1e31 m away, so no picture has it: told by that, one posed in the frame the camera was not with it yet had gone that far, and kept it. There it is told by its own place and ways.
// (toWorld is asked in the return and never ahead of the test: laid there, an Adreno 840 poses nobody, the kernel's page)
// motionElsewhere: whether that is so of a space (nought, the screen: never).
fn motionElsewhere(space: f32) -> bool { return (space != 0.0) & (space != f32(camera.space)); }
fn motionSpot(p: vec3f, k: Thing) -> vec3f { if (motionElsewhere(at_space(k))) { return vec3f(at_x(k), at_y(k), at_z(k)) + rotate(p * vec3f(size_x(k), size_y(k), size_z(k)), k); } return toWorld(p, k); }
fn motionTurn(every: f32) -> bool { return floor(camera.time / every) != floor((camera.time - camera.dt) / every); }
`;

;$run.rule=2;$module("motion/words.js",$m,{});
