import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./steps.js";$run.rule=3;
import { C, FL, FOOT, FR, HL, HR } from "./says.js";
import { TAU, mix, smooth } from "./forms.js";


export const BEAT = 2.1;


const S = [0.05, 0, 0, 0, 0.2], HEEL = [0.04, 0.04, 0.02, 0.6, 0.05], KICK = [0.04, 0.66, 0.42, 0.2, 0.05], KNEE = [0.05, 0.3, 0.46, 0.5, 0.1], DIG = [0.14, 0.4, 0.02, -0.5, 0.4], UNDER = [0.04, -0.06, 0, 0, 0.1, 1], BACK = [0.04, -0.26, 0.03, 0.6, 0.1, 1], LEAD = [0.04, 0.2, 0, 0, 0.1], KNEED = [0.04, 0.24, 0.36, 0.45, 0.05];
const out = (x, up) => (up ? [x, 0.02, 0.02, 0.45, 0.1] : [x, 0, 0, 0, 0.25]), turn = (a) => [[0.07, 0.03, 0.02, 0.3, a, 1], [0.07, -0.03, 0.02, 0.3, -a, 1]], both = (a) => [...a, ...a.map(([l, r, b]) => [r, l, -b])];
export const STEPS = {
  
  beat: { each: 1, at: both([[S, HEEL, 0.8]]) },
  
  touch: { each: 1, at: both([[out(0.26), S, 0.5], [out(0.26), out(-0.18, 1), 0.9]]) },
  
  vine: { each: 1, at: both([[out(0.3), out(0), 0.3], [out(0.3), [-0.34, 0.14, 0, 0, 0], -0.6], [out(0.62), out(-0.34), 0.5], [out(0.62), [-0.42, 0.5, 0.32, 0.1, 0], 0.9]]) },
  kick: { each: 2, at: both([[KICK, S, -0.95], [S, S, -0.2]]) },
  knees: { each: 2, at: both([[KNEE, S, -0.95], [S, S, -0.2]]) },
  heels: { each: 2, at: both([[DIG, S, -0.95], [S, S, -0.2]]) },
  
  cross: { each: 1, at: [[[-0.2, 0.18, 0, 0, 0], [0.05, -0.02, 0.02, 0.5, 0.2], 0.7], [[-0.16, 0.16, 0.02, 0.5, 0], [0.1, -0.16, 0, 0, 0.25], -0.7], [[0.2, -0.12, 0, 0, 0.3], [0.1, -0.14, 0.02, 0.4, 0.2], 0.7], [[0.16, -0.12, 0.02, 0.4, 0.25], [0.08, 0.14, 0, 0, 0.15], -0.7]] },
  
  run: { each: 2, at: both([[KNEED, UNDER, -0.6], [LEAD, BACK, 0.2]]) },
  
  twist: { each: 2, at: [[...turn(0.7), 0.4], [...turn(-0.45), -0.4]] },
};

export function steps(v, way, t, e, w) {
  const { each, at } = STEPS[way], x = t * BEAT * each, i = Math.floor(x), f = x - i, n = at.length, of = (k) => at[((k % n) + n) % n], A = of(i - 1), B = of(i), D = of(i + 1), s = smooth(0, each > 1 ? 0.75 : 0.5, f), slips = [false, false], foot = Math.abs(w.J[14][0]) / w.leg;
  
  [FL, FR].forEach((g, k) => { const a = A[k], b = B[k], q = k ? -1 : 1; slips[k] = !!b[5]; [FOOT.out, FOOT.ahead, FOOT.up, FOOT.toes].forEach((c, j) => { const to = mix(a[j], b[j], s); v[g + c] = mix(v[g + c], w.skirt ? c === FOOT.up ? Math.min(to, 0.06) : c === FOOT.ahead ? 0.42 * to : to : to, e); }); v[g + FOOT.yaw] = mix(v[g + FOOT.yaw], q * mix(a[4], b[4], s), e); });
  
  const over = ([l, r, q]) => [(l[0] - r[0]) / 2 + 0.75 * q * (foot + (l[0] + r[0]) / 2), q], [a, b, d] = [over(A), over(B), over(D)], at1 = (j) => (f < 0.6 ? mix(a[j], b[j], smooth(-0.4, 0.45, f)) : mix(b[j], d[j], smooth(0.6, 1.45, f))), q = at1(1), p = t * BEAT, down = 0.5 + 0.5 * Math.cos(TAU * (p - 0.55)), sways = 0.06 + 0.1 * w.sways;
  v[C.hx] = mix(v[C.hx], at1(0), e); v[C.hroll] = mix(v[C.hroll], sways * q, e); v[C.side] = mix(v[C.side], -1.6 * sways * q, e); v[C.tip] += 0.06 * e * q; v[C.hyaw] = mix(v[C.hyaw], -0.12 * q, e); v[C.twist] = mix(v[C.twist], 0.3 * q, e);
  v[C.hy] = mix(v[C.hy], -0.045 - 0.07 * down, e); v[C.bow] += 0.06 * e * down; v[C.nod] += 0.1 * e * Math.cos(TAU * (p - 0.7));
  
  for (const [h, k] of [[HL, 1], [HR, -1]]) { v[h + 1] -= 0.07 * e * (down - 0.5); v[h + 2] += 0.1 * e * k * q; v[h] += 0.05 * e * k * q; }
  return slips;
}

export function stands(A, B, u, S, s) {
  const dx = B[C.rx] - A[C.rx], dz = B[C.rz] - A[C.rz], dy = B[C.yaw] - A[C.yaw]; if (Math.abs(dx) + Math.abs(dz) + Math.abs(dy) < 1e-3) return [B[C.rx], B[C.rz], B[C.yaw]];
  const first = (Math.abs(dx) > 0.02 ? dx : dy || 1) * s > 0, d = Math.min(0.26, 0.42 * S), q = smooth(0, 1, (u - (first ? 0 : d)) / d); return [mix(A[C.rx], B[C.rx], q), mix(A[C.rz], B[C.rz], q), mix(A[C.yaw], B[C.yaw], q)];
}

export const lifted = (speed) => 0.085 * smooth(0.12, 1.4, speed);

;$run.rule=2;$module("avatar/steps.js",$m,{});
