import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./press.js";$run.rule=3;


const SIDE = 0.55, UP = 0.6, DOWN = 0.3;

export function pressedBy(places, rear, u) {
  const C = 0.02 * u, W = 80, H = 120, M = new Float32Array(W * H).fill(9);
  places((x, y, z) => { const i = Math.round(x / C) + W / 2, j = Math.round(y / C); if (z < -0.02 * u && i >= 0 && j >= 0 && i < W && j < H && -z < M[j * W + i]) M[j * W + i] = -z; });
  const lies = Uint8Array.from(M, (v) => +(v < 9)), cell = (v, n) => Math.min(n - 1, Math.max(0, Math.round(v / C) + (n === W ? W / 2 : 0)));
  
  const down = (from, step, n, more) => { for (let k = 1, c = from + step; k < n; k++, c += step) M[c] = Math.min(M[c], M[c - step] + more * C); };
  for (let j = 0; j < H; j++) { down(j * W, 1, W, SIDE); down(j * W + W - 1, -1, W, SIDE); } for (let i = 0; i < W; i++) { down(i, W, H, UP); down((H - 1) * W + i, -W, H, DOWN); }
  return Object.assign((x, y, z, more) => {
    const s = Math.min(W - 1.001, Math.max(0, x / C + W / 2)), t = Math.min(H - 1.001, Math.max(0, y / C)), i = Math.floor(s), j = Math.floor(t), f = s - i, g = t - j, o = j * W + i, least = (M[o] * (1 - f) + M[o + 1] * f) * (1 - g) + (M[o + W] * (1 - f) + M[o + W + 1] * f) * g - 0.003 * u - more, SOFT = 0.02 * u, over = Math.max(0, 1 - Math.abs(-z - least) / SOFT), body = rear(x, y);
    return Math.max(z, Math.min(-Math.min(-z, least) + (over * over * SOFT) / 4, body > 8 ? 0 : body - 0.006 * u));
  }, { hid: (x, y) => lies[cell(y, H) * W + cell(x, W)] === 1 });
}

;$run.rule=2;$module("avatar/press.js",$m,{});
