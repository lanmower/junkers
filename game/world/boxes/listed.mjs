import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./listed.mjs";$run.rule=3;




export const MAKERS = new Map(), stirred = [];

export function row(box, makes) { if (makes) MAKERS.set(box, makes); else MAKERS.delete(box); stirred.push(box); }


export function heights(n, each) {
  const tall = new Float32Array(n).fill(each), sums = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) { sums[i] += each; const up = i + (i & -i); if (up <= n) sums[up] += sums[i]; }
  return { n, tall, sums, each, known: false };
}


export function grown(L, n) {
  if (n > L.tall.length) { const cap = Math.max(n, 2 * L.tall.length, 16), tall = new Float32Array(cap), sums = new Float64Array(cap + 1); tall.set(L.tall.subarray(0, L.n)); sums.set(L.sums.subarray(0, L.n + 1)); L.tall = tall; L.sums = sums; }
  for (let i = L.n + 1; i <= n; i++) { L.tall[i - 1] = L.each; L.sums[i] = L.each + before(L, i - 1) - before(L, i - (i & -i)); }
  L.n = n; return L;
}
export function is(L, i, h) { const d = h - L.tall[i]; if (d === 0) return; L.tall[i] = h; for (let k = i + 1; k <= L.n; k += k & -k) L.sums[k] += d; }
export function before(L, i) { let s = 0; for (let k = i; k > 0; k -= k & -k) s += L.sums[k]; return s; }

export function rowAt(L, y) {
  let i = 0, left = y; for (let step = 1 << (31 - Math.clz32(L.n | 1)); step > 0; step >>= 1) { const k = i + step; if (k <= L.n && L.sums[k] <= left) { i = k; left -= L.sums[k]; } }
  return i < L.n ? i : L.n - 1;
}

;$run.rule=2;$module("boxes/listed.mjs",$m,{});
