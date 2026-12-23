import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./shoulders.js";$run.rule=3;



import { BI, clamp, heavyOf, held, mix, noPerson, placeIn, smooth } from "./person.js";
import { builtOf } from "./built.js";
import { figureOf } from "./hers.js";
import { armsDown } from "./cloth.js";

const FROM = 0.105, FALLS = 0.46, MOST = 0.06, ROUND = 0.01, BIN = 0.01, BINS = 36, ROOT = 0.181;
const laps = (n, f, k = 1) => { for (let i = 0; i < n; i += k) f(i, Math.min(n, i + k)); }, E = 0.001, t = [0, 0, 0], pp = [0, 0, 0], p = [0, 0, 0]; function hang({ sk, bones, bw, stood }, x, y, z, i, o) { let X = 0, Y = 0, Z = 0; for (let k = 0; k < 4; k++) { const w = bw[i * 4 + k]; if (w > 0) { placeIn(sk, bones[i * 4 + k], x, y, z, p); X += w * p[0]; Y += w * p[1]; Z += w * p[2]; } } return stood(X, Y, Z, bones, bw, i * 4, o); }

function steps(S, std, i, hx, hy) { const o = i * 3, a = std[o], b = std[o + 1], c = std[o + 2]; hang(S, a, b, c, i, t); const x0 = t[0], yy = t[1]; hang(S, a + E, b, c, i, pp); const ux = (pp[0] - x0) / E, uy = (pp[1] - yy) / E; hang(S, a, b + E, c, i, pp); const vx = (pp[0] - x0) / E, vy = (pp[1] - yy) / E, det = ux * vy - vx * uy; if (Math.abs(det) < 0.05) return; std[o] = a + (hx * vy - vx * hy) / det; std[o + 1] = b + (ux * hy - hx * uy) / det; }
const at = (a, x) => { const q = clamp(x / BIN - 0.5, 0, BINS - 1.001), b = q | 0; return a[b] + (a[b + 1] - a[b]) * (q - b); };



const mound = (u, v) => { const h = Math.max(0, 1 - u * u - v * v); return h * h * h; };
function back(x, y, man) {
  const spine = mound(x / 0.039, (y - 1.22) / 0.27);
  const traps = mound(x / 0.115, (y - 1.31) / 0.19);
  const lumbar = mound((x - (man ? 0 : 0.035)) / (man ? 0.11 : 0.065), (y - 1.11) / 0.22);
  const blade = mound((x - 0.095 - 0.48 * (y - 1.305)) / 0.081, (y - 1.305) / 0.098);
  const lat = mound((x - 0.093 - 0.42 * (y - 1.19)) / 0.085, (y - 1.19) / 0.145);
  const shoulder = mound((x - 0.178) / 0.086, (y - 1.336) / 0.092);
  return (man ? 0.004 : 0.003) * shoulder + (man ? 0.015 : 0.003) * traps + (man ? 0.016 : 0.001) * lumbar + (man ? 0.006 : 0.0015) * lat
    + (man ? 0.009 : 0.005) * blade + (man ? 0.003 : -0.002) * spine;
}

export function shouldered(P, sk, std, n, bones, bw, how) {
  const own = noPerson(P, how); if (!own && (P.move.machine || sk.out)) return;
  
  if (own && sk.out) return; const K = own ? Math.max(0.5, Math.abs(sk.J[BI.leftUpperArm][0]) / ROOT) : 1;
  const man = builtOf(P) ? 1 : 0, relief = own || held(P) || sk.stance ? 0 : 1 - heavyOf(P);
  const S = { sk, bones, bw, stood: armsDown(sk, BI) };
  
  const is = [], H = []; laps(n, (i, e) => { for (let o = i * 3; i < e; i++, o += 3) {
    const ax = Math.abs(std[o]), y = std[o + 1];
    if (relief > 0 && ax < 0.265 && y > 0.95 && y < 1.42 && std[o + 2] < 0) {
      const reach = smooth(0, -0.048, std[o + 2]) * smooth(0.95, 1.01, y) * smooth(1.42, 1.37, y);
      std[o + 2] -= relief * reach * back(ax, y, man);
    }
    if (y < 0.9 || y > 1.52 || ax < 0.035 || ax > 0.6) continue;
    
    
    if (P.hers?.figure) {
      const r = ax - 0.18, z = std[o + 2];
      const cap = Math.max(0, 1 - (r / 0.095) ** 2 - (z / 0.09) ** 2);
      std[o + 1] += 0.016 * cap * cap * smooth(1.32, 1.375, std[o + 1]);
    }
    hang(S, std[o], std[o + 1], std[o + 2], i, t); const s = std[o] < 0 ? -1 : 1; is.push(i); H.push((t[0] * s) / K, t[1] / K);
  } }, 16);
  if (is.length < 60) return;
  const top = new Float64Array(BINS).fill(-9); laps(is.length, (k) => { for (let x = H[k * 2], q = x / BIN, b = Math.max(0, (q - 4) | 0); b < BINS && b < q + 3; b++) { const d = x - (b + 0.5) * BIN; if (d > -0.025 && d < 0.025) { const h = H[k * 2 + 1] - 6 * d * d; if (h > top[b]) top[b] = h; } } });
  const y0 = at(top, FROM); let end = 0; for (let b = Math.ceil(FROM / BIN); b < BINS && top[b] > y0 - 0.11; b++) end = (b + 0.5) * BIN;
  if (!(end > FROM + 0.04)) return;
   const her = own ? 0 : (P.hers?.much ?? 0) * (1 - 0.8 * heavyOf(P)), falls = mix(FALLS, figureOf(P).falls, her),  round = (1 + man) * ROUND * (P.hers?.figure ? 1 : 1 - her);
  
  let down = new Float64Array(BINS); const last = end - 0.02; for (let b = 0; b < BINS; b++) { const x = Math.min((b + 0.5) * BIN, last), d = Math.max(0, x - FROM); down[b] = clamp(at(top, x) - y0 + (falls * d * d) / (d + 0.015), 0, MOST) * smooth(FROM - 0.01, FROM + 0.03, x); }
  
  for (let b = 0; b < BINS; b++) down[b] += round * smooth(last - 0.035 - 0.025 * man, last + 0.02, (b + 0.5) * BIN);
  (() => { for (let q = 0; q < 4; q++) { const a = down.slice(); for (let b = 1; b < BINS - 1; b++) down[b] = 0.25 * a[b - 1] + 0.5 * a[b] + 0.25 * a[b + 1]; } })();
  
  const big = builtOf(P) === null ? 1 : Math.max(1, sk.S[BI.leftUpperArm][0] / K), ARMS = new Set([BI.leftUpperArm, BI.rightUpperArm, BI.leftLowerArm, BI.rightLowerArm]), armed = (i) => { let a = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (ARMS.has(bones[k])) a += bw[k]; return a; };
  is.forEach((i, k) => {
    const x = H[k * 2], y = H[k * 2 + 1], s = std[i * 3] < 0 ? -1 : 1, d = at(down, x), under = at(top, Math.min(x, last)) - y, thick = mix(1, big, smooth(last - 0.06, last + 0.03, x) * smooth(0.75, 1, armed(i))), f = d * (1 - smooth(0.04 * thick, 0.19 * thick, under)), g = d * (1 - smooth(0.08 * thick, 0.34 * thick, under));
    
    
    const cap = her * smooth(0.035, 0.085, x) * smooth(0.17, 0.025, under);
    const inward = mix(0.36, 0.12, her) * g * smooth(last - 0.05, last + 0.02, x) + 0.011 * cap * smooth(0.065, 0.16, x);
    const drop = f + cap * (0.023 - 0.03 * smooth(0.074, last - 0.016, x) + 0.039 * smooth(last - 0.056, last + 0.025, x));
    if (inward || drop) steps(S, std, i, -s * inward * K, -drop * K);
  });
}

;$run.rule=2;$module("avatar/shoulders.js",$m,{});
