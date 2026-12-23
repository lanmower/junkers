import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./stumps.js";$run.rule=3;
import { v3 } from "./person.js";

export function ringsIn(next) {
  const all = [];
  while (next.size) { const first = next.keys().next().value, ring = []; let k = first; while (next.has(k)) { const to = next.get(k); ring.push(k); next.delete(k); k = to; } if (k === first && ring.length > 4) all.push(ring); }
  return all;
}

export function closesEnd(C, ways, to, rows, lay) {
  const N = C.length, sum = (l) => l.reduce((s, v) => v3.add(s, v), [0, 0, 0]), M = v3.mul(sum(C), 1 / N), R = C.map((c) => v3.sub(c, M)), n = v3.norm(sum(R.map((r, k) => v3.cross(R[(k + 1) % N], r))));
  const wide = R.reduce((s, r) => s + v3.len(r), 0) / N, J = to && v3.sub(to, M), tip = J && v3.dot(J, n) > Math.max(0.25 * wide, 0.5 * v3.len(J)) ? J : v3.mul(n, 0.25 * wide), high = v3.len(tip), up = v3.norm(tip);
  const own = R.map((_, k) => { const c = v3.norm(v3.sub(R[(k + 1) % N], R[(k + N - 1) % N])), w = ways[k]; return v3.norm(v3.sub(w, v3.mul(c, v3.dot(w, c)))); }), goes = own.map((_, k) => v3.norm(sum([-2, -1, 0, 1, 2].map((q) => own[(k + q + N) % N]))));
  
  const curve = (i, u) => { const k = (i + N) % N, r = R[k], v = 1 - u, a = v ** 3, b = 3 * v * v * u, c = 3 * v * u * u, d = u ** 3, side = v3.dot(r, up); return r.map((x, e) => (a + b + 0.55 * c) * x + 0.55 * b * high * goes[k][e] + c * (tip[e] - 0.55 * side * up[e]) + d * tip[e]); };
  const corner = (k, r) => { const u = r / rows, x = v3.cross(v3.sub(curve(k, Math.min(1, u + 0.05)), curve(k, Math.max(0, u - 0.05))), v3.sub(curve(k + 2, u), curve(k - 2, u))); lay(k % N, u, v3.add(M, curve(k, u)), r === rows ? up : v3.norm(x)); };
  for (let r = 0; r < rows; r++) for (let k = 0; k < N; k++) for (const [a, b] of r + 1 < rows ? [[0, 0], [1, 1], [1, 0], [0, 0], [0, 1], [1, 1]] : [[0, 0], [1, 1], [1, 0]]) corner(k + a, r + b);
}

;$run.rule=2;$module("avatar/stumps.js",$m,{});
