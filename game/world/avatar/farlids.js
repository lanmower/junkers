import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./farlids.js";$run.rule=3;
"no things";
import { NEAR, nearestIn } from "./nearest.js";


export function offBall(p, move, per, balls, C, faces, times, mm) {
  const open = p.slice(), shut = p.slice(), to = move.slice(); for (let i = 0; i < p.length; i++) if (move[i] !== 0) shut[i] += move[i] * per;
  for (const b of balls) { const V = about(p, b, C, faces); clear(open, b, V, b[3] * times + 0.2 * mm); clear(shut, b, V, b[3] * times + 0.2 * mm); }
  for (let i = 0; i < p.length; i++) if (move[i] !== 0) to[i] = (shut[i] - open[i]) / per; return [open, to];
}

function about(p, b, C, faces) {
  const reach = (2.2 * b[3]) ** 2, by = new Uint8Array(p.length / 3), V = []; for (let v = 0, o = 0; o < p.length; v++, o += 3) { const x = p[o] - b[0], y = p[o + 1] - b[1], z = p[o + 2] - b[2]; if (z > -0.3 * b[3] && x * x + y * y + z * z < reach) by[v] = 1; }
  for (let i = 0; i < faces.length; i += 3) { const u = C[faces[i] * 3], v = C[faces[i + 1] * 3], w = C[faces[i + 2] * 3]; if (by[u] && by[v] && by[w]) V.push(u * 3, v * 3, w * 3); } return V;
}

let P = new Float64Array(9); 
function clear(q, b, V, need) {
  const bx = b[0], by0 = b[1], bz = b[2], L = V.length;
  for (let go = 0; go < 4; go++) for (let i = 0; i < L; i += 3) {
    const i0 = V[i], i1 = V[i + 1], i2 = V[i + 2];
    const p0 = q[i0] - bx, p1 = q[i0 + 1] - by0, p2 = q[i0 + 2] - bz;
    const p3 = q[i1] - bx, p4 = q[i1 + 1] - by0, p5 = q[i1 + 2] - bz;
    const p6 = q[i2] - bx, p7 = q[i2 + 1] - by0, p8 = q[i2 + 2] - bz;
    P[0] = p0; P[1] = p1; P[2] = p2; P[3] = p3; P[4] = p4; P[5] = p5; P[6] = p6; P[7] = p7; P[8] = p8;
    nearestIn(0, 0, 0, P);
    const s = NEAR[0], t = NEAR[1], r = 1 - s - t;
    const nx = r * p0 + s * p3 + t * p6, ny = r * p1 + s * p4 + t * p7, nz = r * p2 + s * p5 + t * p8;
    const d = Math.sqrt(nx * nx + ny * ny + nz * nz);
    if (d >= need) continue;
    const by = (need - d) / (r * r + s * s + t * t) / (d || 1);
    const gx = nx * by, gy = ny * by, gz = nz * by;
    q[i0] += gx * r; q[i0 + 1] += gy * r; q[i0 + 2] += gz * r;
    q[i1] += gx * s; q[i1 + 1] += gy * s; q[i1 + 2] += gz * s;
    q[i2] += gx * t; q[i2 + 1] += gy * t; q[i2 + 2] += gz * t;
  }
}

;$run.rule=2;$module("avatar/farlids.js",$m,{});
