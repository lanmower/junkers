import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./folds.js";$run.rule=3;headFolds.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn headFold_1mhps2j(d: f32, wide: f32, px: f32) -> f32 {
  let w: f32 = max(wide, (px * 1.1));
  return ((exp((((-d) * d) / (w * w))) * wide) / w);
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn headFolds(ax: f32, y: f32, much: f32, felt: vec4f, px: f32) -> f32 {
  let deep: f32 = clamp__1izd6cj(((0.75 * much) - 0.25), 0.0, 1.0);
  if ((((max(deep, max(max(felt[0], felt[1]), max(felt[2], felt[3]))) <= 0.0) || (y > 48.0)) || (y < (-145.0))) || (ax > 108.0)) {
    return 0.0;
  }
  let young: f32 = max(0.0, (1.0 - (3.0 * deep)));
  let late: f32 = (deep * smooth__1yus4sk(0.9, 2.0, much));
  let t: f32 = clamp__1izd6cj((((-52.0) - y) / 58.0), 0.0, 1.0);
  let brow: f32 = max((max((headFold_1mhps2j((((y - 21.5) - ((0.0022 * ax) * ax)) + (0.03 * ax)), (1.1 + (1.6 * young)), px) * (1.0 - smooth__1yus4sk(14.0, 50.0, ax))), (headFold_1mhps2j((((y - 27.2) - ((0.0016 * ax) * ax)) + (0.03 * ax)), (1.2 + (1.6 * young)), px) * (1.0 - smooth__1yus4sk(18.0, 54.0, ax)))) * max(deep, felt[0])), (((0.8 * headFold_1mhps2j(((y - 32.9) - ((0.0012 * ax) * ax)), 1.2, px)) * (1.0 - smooth__1yus4sk(6.0, 40.0, ax))) * late));
  let frown: f32 = ((((mix__1mm36jn(0.7, 1.0, felt[1]) * headFold_1mhps2j((((ax - 8.5) + (3.0 * felt[1])) - (0.12 * (y - 10.0))), 1.3, px)) * smooth__1yus4sk(0.0, 8.0, y)) * (1.0 - smooth__1yus4sk((10.0 + (6.0 * felt[1])), (18.0 + (8.0 * felt[1])), y))) * max(late, felt[1]));
  let nose: f32 = (((headFold_1mhps2j((((ax - 41.0) - (23.0 * t)) + ((8.0 * t) * t)), (2.6 + (5.4 * young)), px) * (1.0 - smooth__1yus4sk((-62.0), (-48.0), y))) * smooth__1yus4sk((-120.0), (-96.0), y)) * max(deep, (felt[2] * (1.0 - young))));
  let mouth: f32 = ((((0.6 * headFold_1mhps2j(((ax - 43.0) - (0.1 * (y + 112.0))), 2.2, px)) * (1.0 - smooth__1yus4sk((-118.0), (-108.0), y))) * smooth__1yus4sk((-140.0), (-122.0), y)) * late);
  let under: f32 = (((((0.6 * headFold_1mhps2j(((length(vec2f(((ax - 52.0) / 24.0), ((y + 4.0) / 17.0))) - 1.0) * 17.0), 1.8, px)) * (1.0 - smooth__1yus4sk((-15.0), (-8.0), y))) * smooth__1yus4sk(28.0, 42.0, ax)) * (1.0 - smooth__1yus4sk(56.0, 74.0, ax))) * deep);
  let eye: f32 = ((((0.7 * max(headFold_1mhps2j(((y + 8.0) - (0.36 * (ax - 72.0))), (1.1 + (1.4 * young)), px), headFold_1mhps2j(((y + 11.0) + (0.3 * (ax - 72.0))), (1.1 + (1.4 * young)), px))) * smooth__1yus4sk(73.0, 79.0, ax)) * (1.0 - smooth__1yus4sk(81.0, 95.0, ax))) * max(deep, felt[3]));
  return max(max(max(brow, frown), max(nose, mouth)), max(under, eye));
}`;linesOf.wgsl=`const LINES_lrkfvn: array<vec4f, 66> = array<vec4f, 66>(vec4f(0.7876, 2.402, 0.0, 68.0), vec4f(50.52, (-0.3333), (-0.005101), 0.0002165), vec4f((-85.12), (-74.53), (-61.73), (-51.12)), vec4f(0.6492, 2.402, 0.0, 100.0), vec4f(56.78, 0.831, (-0.02567), (-0.00149)), vec4f((-115.4), (-106.0), (-94.95), (-85.62)), vec4f(0.6763, 1.652, 1.0, (-54.0)), vec4f((-24.55), (-0.7136), 0.01814, 0.0003768), vec4f(39.38, 48.48, 59.27, 68.38), vec4f(0.8241, 1.051, 1.0, (-83.0)), vec4f((-14.95), (-0.6343), (-0.007274), 0.001301), vec4f(69.12, 77.62, 87.62, 96.12), vec4f(0.5432, 1.502, 1.0, (-80.0)), vec4f((-20.76), (-0.4569), (-0.06024), 0.0), vec4f(72.12, 77.25, 82.75, 87.88), vec4f(0.4015, 2.327, 1.0, (-72.0)), vec4f((-25.21), (-0.006781), (-0.004669), (-0.002923)), vec4f(61.38, 68.15, 75.85, 82.62), vec4f(0.42, 1.051, 1.0, (-47.0)), vec4f(8.314, (-0.06763), (-0.0185), (-0.0000416)), vec4f(36.62, 43.48, 51.27, 58.12), vec4f(0.4175, 1.351, 1.0, (-55.0)), vec4f((-20.03), (-0.6694), 0.03355, 0.0), vec4f(47.38, 52.42, 57.83, 62.88), vec4f(0.9, 1.952, 0.0, 66.0), vec4f(49.7, (-0.3245), 0.0005019, 0.0002096), vec4f((-84.38), (-73.38), (-58.38), (-47.38)), vec4f(0.9, 1.802, 0.0, 96.0), vec4f(58.91, 0.2998, (-0.04973), (-0.000437)), vec4f((-109.1), (-100.8), (-90.97), (-82.62)), vec4f(0.9, 1.502, 1.0, (-82.0)), vec4f((-13.73), (-0.4966), (-0.00428), 0.001213), vec4f(69.12, 77.03, 86.22, 94.12), vec4f(0.6256, 1.351, 1.0, (-60.0)), vec4f((-21.08), (-0.5527), 0.01449, 0.00002582), vec4f(47.62, 55.75, 65.25, 73.38), vec4f(0.7698, 1.502, 1.0, (-51.0)), vec4f((-21.24), (-0.8228), 0.01428, 0.0002812), vec4f(40.38, 46.92, 54.33, 60.88), vec4f(0.3874, 1.502, 1.0, (-38.0)), vec4f(8.523, 0.1556, (-0.02283), 0.000677), vec4f(26.62, 34.15, 42.85, 50.38), vec4f(0.9, 1.652, 0.0, 63.0), vec4f(49.43, (-0.2873), 0.003454, 0.0001526), vec4f((-84.38), (-73.38), (-52.38), (-41.38)), vec4f(0.5796, 1.051, 0.0, 27.0), vec4f(54.33, (-1.101), 0.00426, 0.0004683), vec4f((-41.88), (-32.33), (-20.92), (-11.38)), vec4f(0.9, 1.201, 1.0, (-56.0)), vec4f((-22.03), (-0.6145), 0.01838, (-0.0004319)), vec4f(44.88, 52.1, 60.4, 67.62), vec4f(0.7145, 1.051, 1.0, (-44.0)), vec4f(8.062, 0.08834, (-0.02197), (-0.0001027)), vec4f(31.12, 39.33, 48.92, 57.12), vec4f(0.5337, 1.502, 0.0, 92.0), vec4f(84.83, 0.2971, (-0.01154), 0.0006173), vec4f((-109.1), (-98.22), (-85.03), (-74.12)), vec4f(0.8483, 1.652, 1.0, (-77.0)), vec4f((-13.67), (-0.5937), (-0.03024), 0.0), vec4f(68.12, 73.78, 79.97, 85.62), vec4f(0.423, 1.051, 1.0, (-85.0)), vec4f((-27.24), (-0.7736), (-0.01561), 0.0), vec4f(75.12, 81.45, 88.55, 94.88), vec4f(0.3722, 0.9009, 1.0, (-59.0)), vec4f(8.991, (-0.3979), (-0.01121), 0.00003752), vec4f(45.38, 53.8, 63.7, 72.12));
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn headFold_1mhps2j(d: f32, wide: f32, px: f32) -> f32 {
  let w: f32 = max(wide, (px * 1.1));
  return ((exp((((-d) * d) / (w * w))) * wide) / w);
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn linesOf(head: f32, ax: f32, y: f32, px: f32) -> f32 {
  var deep: f32 = 0.0;
  let start: i32 = select(select(14, 8, (head == 1.0)), 0, (head == 0.0));
  let count: i32 = select(8, 6, (head == 1.0));
  {
    var i: i32 = 0;
    loop {
      if !(i < count) { break; }
      let at: i32 = (3 * (start + i));
      let it: vec4f = LINES_lrkfvn[at];
      let c: vec4f = LINES_lrkfvn[(at + 1)];
      let ends: vec4f = LINES_lrkfvn[(at + 2)];
      let along: f32 = mix__1mm36jn(y, ax, it[2]);
      let over: f32 = mix__1mm36jn(ax, y, it[2]);
      let t: f32 = (along + it[3]);
      deep = max(deep, (((it[0] * headFold_1mhps2j((over - (c[0] + (t * (c[1] + (t * (c[2] + (t * c[3]))))))), it[1], px)) * smooth__1yus4sk(ends[0], ends[1], along)) * (1.0 - smooth__1yus4sk(ends[2], ends[3], along))));
      continuing {
        i = i + 1;
      }
    }
  }
  return deep;
}`;headLined.wgsl=`fn headFolds_4tkum6(ax: f32, y: f32, much: f32, felt: vec4f, px: f32) -> f32 {
  let deep: f32 = clamp__1izd6cj(((0.75 * much) - 0.25), 0.0, 1.0);
  if ((((max(deep, max(max(felt[0], felt[1]), max(felt[2], felt[3]))) <= 0.0) || (y > 48.0)) || (y < (-145.0))) || (ax > 108.0)) {
    return 0.0;
  }
  let young: f32 = max(0.0, (1.0 - (3.0 * deep)));
  let late: f32 = (deep * smooth__1yus4sk(0.9, 2.0, much));
  let t: f32 = clamp__1izd6cj((((-52.0) - y) / 58.0), 0.0, 1.0);
  let brow: f32 = max((max((headFold_1mhps2j((((y - 21.5) - ((0.0022 * ax) * ax)) + (0.03 * ax)), (1.1 + (1.6 * young)), px) * (1.0 - smooth__1yus4sk(14.0, 50.0, ax))), (headFold_1mhps2j((((y - 27.2) - ((0.0016 * ax) * ax)) + (0.03 * ax)), (1.2 + (1.6 * young)), px) * (1.0 - smooth__1yus4sk(18.0, 54.0, ax)))) * max(deep, felt[0])), (((0.8 * headFold_1mhps2j(((y - 32.9) - ((0.0012 * ax) * ax)), 1.2, px)) * (1.0 - smooth__1yus4sk(6.0, 40.0, ax))) * late));
  let frown: f32 = ((((mix__1mm36jn(0.7, 1.0, felt[1]) * headFold_1mhps2j((((ax - 8.5) + (3.0 * felt[1])) - (0.12 * (y - 10.0))), 1.3, px)) * smooth__1yus4sk(0.0, 8.0, y)) * (1.0 - smooth__1yus4sk((10.0 + (6.0 * felt[1])), (18.0 + (8.0 * felt[1])), y))) * max(late, felt[1]));
  let nose: f32 = (((headFold_1mhps2j((((ax - 41.0) - (23.0 * t)) + ((8.0 * t) * t)), (2.6 + (5.4 * young)), px) * (1.0 - smooth__1yus4sk((-62.0), (-48.0), y))) * smooth__1yus4sk((-120.0), (-96.0), y)) * max(deep, (felt[2] * (1.0 - young))));
  let mouth: f32 = ((((0.6 * headFold_1mhps2j(((ax - 43.0) - (0.1 * (y + 112.0))), 2.2, px)) * (1.0 - smooth__1yus4sk((-118.0), (-108.0), y))) * smooth__1yus4sk((-140.0), (-122.0), y)) * late);
  let under: f32 = (((((0.6 * headFold_1mhps2j(((length(vec2f(((ax - 52.0) / 24.0), ((y + 4.0) / 17.0))) - 1.0) * 17.0), 1.8, px)) * (1.0 - smooth__1yus4sk((-15.0), (-8.0), y))) * smooth__1yus4sk(28.0, 42.0, ax)) * (1.0 - smooth__1yus4sk(56.0, 74.0, ax))) * deep);
  let eye: f32 = ((((0.7 * max(headFold_1mhps2j(((y + 8.0) - (0.36 * (ax - 72.0))), (1.1 + (1.4 * young)), px), headFold_1mhps2j(((y + 11.0) + (0.3 * (ax - 72.0))), (1.1 + (1.4 * young)), px))) * smooth__1yus4sk(73.0, 79.0, ax)) * (1.0 - smooth__1yus4sk(81.0, 95.0, ax))) * max(deep, felt[3]));
  return max(max(max(brow, frown), max(nose, mouth)), max(under, eye));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn headFold_1mhps2j(d: f32, wide: f32, px: f32) -> f32 {
  let w: f32 = max(wide, (px * 1.1));
  return ((exp((((-d) * d) / (w * w))) * wide) / w);
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn linesOf_5z4mci(head: f32, ax: f32, y: f32, px: f32) -> f32 {
  var deep: f32 = 0.0;
  let start: i32 = select(select(14, 8, (head == 1.0)), 0, (head == 0.0));
  let count: i32 = select(8, 6, (head == 1.0));
  {
    var i: i32 = 0;
    loop {
      if !(i < count) { break; }
      let at: i32 = (3 * (start + i));
      let it: vec4f = LINES_lrkfvn[at];
      let c: vec4f = LINES_lrkfvn[(at + 1)];
      let ends: vec4f = LINES_lrkfvn[(at + 2)];
      let along: f32 = mix__1mm36jn(y, ax, it[2]);
      let over: f32 = mix__1mm36jn(ax, y, it[2]);
      let t: f32 = (along + it[3]);
      deep = max(deep, (((it[0] * headFold_1mhps2j((over - (c[0] + (t * (c[1] + (t * (c[2] + (t * c[3]))))))), it[1], px)) * smooth__1yus4sk(ends[0], ends[1], along)) * (1.0 - smooth__1yus4sk(ends[2], ends[3], along))));
      continuing {
        i = i + 1;
      }
    }
  }
  return deep;
}
const LINES_lrkfvn: array<vec4f, 66> = array<vec4f, 66>(vec4f(0.7876, 2.402, 0.0, 68.0), vec4f(50.52, (-0.3333), (-0.005101), 0.0002165), vec4f((-85.12), (-74.53), (-61.73), (-51.12)), vec4f(0.6492, 2.402, 0.0, 100.0), vec4f(56.78, 0.831, (-0.02567), (-0.00149)), vec4f((-115.4), (-106.0), (-94.95), (-85.62)), vec4f(0.6763, 1.652, 1.0, (-54.0)), vec4f((-24.55), (-0.7136), 0.01814, 0.0003768), vec4f(39.38, 48.48, 59.27, 68.38), vec4f(0.8241, 1.051, 1.0, (-83.0)), vec4f((-14.95), (-0.6343), (-0.007274), 0.001301), vec4f(69.12, 77.62, 87.62, 96.12), vec4f(0.5432, 1.502, 1.0, (-80.0)), vec4f((-20.76), (-0.4569), (-0.06024), 0.0), vec4f(72.12, 77.25, 82.75, 87.88), vec4f(0.4015, 2.327, 1.0, (-72.0)), vec4f((-25.21), (-0.006781), (-0.004669), (-0.002923)), vec4f(61.38, 68.15, 75.85, 82.62), vec4f(0.42, 1.051, 1.0, (-47.0)), vec4f(8.314, (-0.06763), (-0.0185), (-0.0000416)), vec4f(36.62, 43.48, 51.27, 58.12), vec4f(0.4175, 1.351, 1.0, (-55.0)), vec4f((-20.03), (-0.6694), 0.03355, 0.0), vec4f(47.38, 52.42, 57.83, 62.88), vec4f(0.9, 1.952, 0.0, 66.0), vec4f(49.7, (-0.3245), 0.0005019, 0.0002096), vec4f((-84.38), (-73.38), (-58.38), (-47.38)), vec4f(0.9, 1.802, 0.0, 96.0), vec4f(58.91, 0.2998, (-0.04973), (-0.000437)), vec4f((-109.1), (-100.8), (-90.97), (-82.62)), vec4f(0.9, 1.502, 1.0, (-82.0)), vec4f((-13.73), (-0.4966), (-0.00428), 0.001213), vec4f(69.12, 77.03, 86.22, 94.12), vec4f(0.6256, 1.351, 1.0, (-60.0)), vec4f((-21.08), (-0.5527), 0.01449, 0.00002582), vec4f(47.62, 55.75, 65.25, 73.38), vec4f(0.7698, 1.502, 1.0, (-51.0)), vec4f((-21.24), (-0.8228), 0.01428, 0.0002812), vec4f(40.38, 46.92, 54.33, 60.88), vec4f(0.3874, 1.502, 1.0, (-38.0)), vec4f(8.523, 0.1556, (-0.02283), 0.000677), vec4f(26.62, 34.15, 42.85, 50.38), vec4f(0.9, 1.652, 0.0, 63.0), vec4f(49.43, (-0.2873), 0.003454, 0.0001526), vec4f((-84.38), (-73.38), (-52.38), (-41.38)), vec4f(0.5796, 1.051, 0.0, 27.0), vec4f(54.33, (-1.101), 0.00426, 0.0004683), vec4f((-41.88), (-32.33), (-20.92), (-11.38)), vec4f(0.9, 1.201, 1.0, (-56.0)), vec4f((-22.03), (-0.6145), 0.01838, (-0.0004319)), vec4f(44.88, 52.1, 60.4, 67.62), vec4f(0.7145, 1.051, 1.0, (-44.0)), vec4f(8.062, 0.08834, (-0.02197), (-0.0001027)), vec4f(31.12, 39.33, 48.92, 57.12), vec4f(0.5337, 1.502, 0.0, 92.0), vec4f(84.83, 0.2971, (-0.01154), 0.0006173), vec4f((-109.1), (-98.22), (-85.03), (-74.12)), vec4f(0.8483, 1.652, 1.0, (-77.0)), vec4f((-13.67), (-0.5937), (-0.03024), 0.0), vec4f(68.12, 73.78, 79.97, 85.62), vec4f(0.423, 1.051, 1.0, (-85.0)), vec4f((-27.24), (-0.7736), (-0.01561), 0.0), vec4f(75.12, 81.45, 88.55, 94.88), vec4f(0.3722, 0.9009, 1.0, (-59.0)), vec4f(8.991, (-0.3979), (-0.01121), 0.00003752), vec4f(45.38, 53.8, 63.7, 72.12));
fn headLined(ax: f32, y: f32, much: f32, felt: vec4f, px: f32, own: f32) -> f32 {
  let hers: bool = ((own >= 16.5) && (own <= 19.5));
  let now: f32 = headFolds_4tkum6(ax, y, select(much, 0.0, hers), vec4f(felt[0], felt[1], felt[2], felt[3]), px);
  let deep: f32 = min((0.625 * much), 1.3);
  if ((((!hers || (deep <= 0.0)) || (y > 48.0)) || (y < (-145.0))) || (ax > 108.0)) {
    return now;
  }
  return max(now, (deep * linesOf_5z4mci(f32(select(select(2, 1, (own < 18.5)), 0, (own < 17.5))), ax, y, px)));
}`;



import { clamp, mix, smooth } from "./person.js";

export function headFold(d, wide, px) { const w = Math.max(wide, px * 1.1); return (Math.exp((-d * d) / (w * w)) * wide) / w; }
export function headFolds(ax, y, much, felt, px) {
  const deep = clamp(0.75 * much - 0.25, 0, 1); if (Math.max(deep, Math.max(Math.max(felt[0], felt[1]), Math.max(felt[2], felt[3]))) <= 0 || y > 48 || y < -145 || ax > 108) return 0;
  const young = Math.max(0, 1 - 3 * deep), late = deep * smooth(0.9, 2, much), t = clamp((-52 - y) / 58, 0, 1);
  const brow = Math.max(Math.max(headFold(y - 21.5 - 0.0022 * ax * ax + 0.03 * ax, 1.1 + 1.6 * young, px) * (1 - smooth(14, 50, ax)), headFold(y - 27.2 - 0.0016 * ax * ax + 0.03 * ax, 1.2 + 1.6 * young, px) * (1 - smooth(18, 54, ax))) * Math.max(deep, felt[0]), 0.8 * headFold(y - 32.9 - 0.0012 * ax * ax, 1.2, px) * (1 - smooth(6, 40, ax)) * late);
  const frown = mix(0.7, 1, felt[1]) * headFold(ax - 8.5 + 3 * felt[1] - 0.12 * (y - 10), 1.3, px) * smooth(0, 8, y) * (1 - smooth(10 + 6 * felt[1], 18 + 8 * felt[1], y)) * Math.max(late, felt[1]);
  const nose = headFold(ax - 41 - 23 * t + 8 * t * t, 2.6 + 5.4 * young, px) * (1 - smooth(-62, -48, y)) * smooth(-120, -96, y) * Math.max(deep, felt[2] * (1 - young));
  const mouth = 0.6 * headFold(ax - 43 - 0.1 * (y + 112), 2.2, px) * (1 - smooth(-118, -108, y)) * smooth(-140, -122, y) * late;
  const under = 0.6 * headFold((Math.hypot((ax - 52) / 24, (y + 4) / 17) - 1) * 17, 1.8, px) * (1 - smooth(-15, -8, y)) * smooth(28, 42, ax) * (1 - smooth(56, 74, ax)) * deep;
  const eye = 0.7 * Math.max(headFold(y + 8 - 0.36 * (ax - 72), 1.1 + 1.4 * young, px), headFold(y + 11 + 0.3 * (ax - 72), 1.1 + 1.4 * young, px)) * smooth(73, 79, ax) * (1 - smooth(81, 95, ax)) * Math.max(deep, felt[3]);
  return Math.max(Math.max(Math.max(brow, frown), Math.max(nose, mouth)), Math.max(under, eye));
}

const LINES = [
  [0.7876, 2.402, 0, 68], [50.52, -0.3333, -0.005101, 0.0002165], [-85.12, -74.53, -61.73, -51.12],
  [0.6492, 2.402, 0, 100], [56.78, 0.831, -0.02567, -0.00149], [-115.4, -106, -94.95, -85.62],
  [0.6763, 1.652, 1, -54], [-24.55, -0.7136, 0.01814, 0.0003768], [39.38, 48.48, 59.27, 68.38],
  [0.8241, 1.051, 1, -83], [-14.95, -0.6343, -0.007274, 0.001301], [69.12, 77.62, 87.62, 96.12],
  [0.5432, 1.502, 1, -80], [-20.76, -0.4569, -0.06024, 0], [72.12, 77.25, 82.75, 87.88],
  [0.4015, 2.327, 1, -72], [-25.21, -0.006781, -0.004669, -0.002923], [61.38, 68.15, 75.85, 82.62],
  [0.42, 1.051, 1, -47], [8.314, -0.06763, -0.0185, -4.16e-05], [36.62, 43.48, 51.27, 58.12],
  [0.4175, 1.351, 1, -55], [-20.03, -0.6694, 0.03355, 0], [47.38, 52.42, 57.83, 62.88],
  [0.9, 1.952, 0, 66], [49.7, -0.3245, 0.0005019, 0.0002096], [-84.38, -73.38, -58.38, -47.38],
  [0.9, 1.802, 0, 96], [58.91, 0.2998, -0.04973, -0.000437], [-109.1, -100.8, -90.97, -82.62],
  [0.9, 1.502, 1, -82], [-13.73, -0.4966, -0.00428, 0.001213], [69.12, 77.03, 86.22, 94.12],
  [0.6256, 1.351, 1, -60], [-21.08, -0.5527, 0.01449, 2.582e-05], [47.62, 55.75, 65.25, 73.38],
  [0.7698, 1.502, 1, -51], [-21.24, -0.8228, 0.01428, 0.0002812], [40.38, 46.92, 54.33, 60.88],
  [0.3874, 1.502, 1, -38], [8.523, 0.1556, -0.02283, 0.000677], [26.62, 34.15, 42.85, 50.38],
  [0.9, 1.652, 0, 63], [49.43, -0.2873, 0.003454, 0.0001526], [-84.38, -73.38, -52.38, -41.38],
  [0.5796, 1.051, 0, 27], [54.33, -1.101, 0.00426, 0.0004683], [-41.88, -32.33, -20.92, -11.38],
  [0.9, 1.201, 1, -56], [-22.03, -0.6145, 0.01838, -0.0004319], [44.88, 52.1, 60.4, 67.62],
  [0.7145, 1.051, 1, -44], [8.062, 0.08834, -0.02197, -0.0001027], [31.12, 39.33, 48.92, 57.12],
  [0.5337, 1.502, 0, 92], [84.83, 0.2971, -0.01154, 0.0006173], [-109.1, -98.22, -85.03, -74.12],
  [0.8483, 1.652, 1, -77], [-13.67, -0.5937, -0.03024, 0], [68.12, 73.78, 79.97, 85.62],
  [0.423, 1.051, 1, -85], [-27.24, -0.7736, -0.01561, 0], [75.12, 81.45, 88.55, 94.88],
  [0.3722, 0.9009, 1, -59], [8.991, -0.3979, -0.01121, 3.752e-05], [45.38, 53.8, 63.7, 72.12],
];


export function linesOf(head, ax, y, px) {
  let deep = 0; const start = head === 0 ? 0 : head === 1 ? 8 : 14, count = head === 1 ? 6 : 8;
  for (let i = 0; i < count; i++) { const at = 3 * (start + i), it = LINES[at], c = LINES[at + 1], ends = LINES[at + 2], along = mix(y, ax, it[2]), over = mix(ax, y, it[2]), t = along + it[3]; deep = Math.max(deep, it[0] * headFold(over - (c[0] + t * (c[1] + t * (c[2] + t * c[3]))), it[1], px) * smooth(ends[0], ends[1], along) * (1 - smooth(ends[2], ends[3], along))); }
  return deep;
}

export function headLined(ax, y, much, felt, px, own) {
  const hers = own >= 16.5 && own <= 19.5, now = headFolds(ax, y, hers ? 0 : much, [felt[0], felt[1], felt[2], felt[3]], px), deep = Math.min(0.625 * much, 1.3); if (!hers || deep <= 0 || y > 48 || y < -145 || ax > 108) return now;
  return Math.max(now, deep * linesOf(own < 17.5 ? 0 : own < 18.5 ? 1 : 2, ax, y, px));
}
export const FOLDS = `${headFolds.wgsl}
${linesOf.wgsl}
${headLined.wgsl}
fn headFolded(laid: vec2f, du: vec2f, dv: vec2f, much: f32, felt: vec4f, px: f32, own: f32) -> vec3f {
  let h = headLined(abs(laid.x), laid.y, much, felt, px, own);
  let slope = vec2f(dpdxFine(h), dpdyFine(h));
  // At a grazing angle the two steps cover different lengths of skin.
  // Fade each slope as its step spans the narrowest crease (2.2 mm).
  let mm = vec2f(347.0, 532.0);
  let span = vec2f(length(du * mm), length(dv * mm));
  return vec3f(h, slope * (1.0 - smoothstep(vec2f(0.0), vec2f(2.2), span)));
}
`;

;$run.rule=2;$module("avatar/folds.js",$m,{});
