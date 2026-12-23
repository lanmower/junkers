import{WeakSet}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./faceplace.js";$run.rule=3;



const U = 1 / 16000, WIDE = 0.035, LOW = 1.525, HIGH = 1.605, NX = 14, NY = 16, AHEAD = 0.06;

const SIDE = 0.058, CHIN = 1.47, HAIRLINE = 1.645, BACK = 0.03;

function cells(P, C, f, put) {
  const at = (v, k) => P[C[v] * 3 + k] * U, ax = at(f, 0), ay = at(f, 1), az = at(f, 2), bx = at(f + 1, 0), by = at(f + 1, 1), bz = at(f + 1, 2), cx = at(f + 2, 0), cy = at(f + 2, 1), cz = at(f + 2, 2);
  if (Math.max(ax, bx, cx) < -WIDE || Math.min(ax, bx, cx) > WIDE || Math.max(ay, by, cy) < LOW || Math.min(ay, by, cy) > HIGH || Math.max(az, bz, cz) < AHEAD) return;
  const d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (Math.abs(d) < 1e-12) return;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const x = -WIDE + (2 * WIDE * (i + 0.5)) / NX, y = LOW + ((HIGH - LOW) * (j + 0.5)) / NY, u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d, v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d; if (u < 0 || v < 0 || u + v > 1) continue;
    if (u * az + v * bz + (1 - u - v) * cz >= AHEAD) put(j * NX + i);
  }
}
function inFace(P, C, f) { let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { x += P[C[f + k] * 3]; y += P[C[f + k] * 3 + 1]; z += P[C[f + k] * 3 + 2]; } x = (x * U) / 3; y = (y * U) / 3; z = (z * U) / 3; return Math.abs(x) < SIDE && y > CHIN && y < HAIRLINE && z > BACK; }

export function sheets(P, C) {
  const at = new Map(), all = [], of = new Int32Array(C.length / 3).fill(-1), key = (v) => `${P[v * 3]},${P[v * 3 + 1]},${P[v * 3 + 2]}`, mine = [];
  of.forEach((_, t) => { if (inFace(P, C, t * 3)) { mine.push(t); for (let k = 0; k < 3; k++) { const q = key(C[t * 3 + k]), had = at.get(q); if (had === undefined) at.set(q, [t]); else had.push(t); } } });
  for (const t of mine) {
    if (of[t] >= 0) continue; const s = { tris: [], cells: new Set(), share: 0 }, ask = [t]; of[t] = all.length;
    while (ask.length !== 0) { const q = ask.pop(); s.tris.push(q); cells(P, C, q * 3, (c) => s.cells.add(c)); for (let k = 0; k < 3; k++) for (const o of at.get(key(C[q * 3 + k])) ?? []) if (of[o] < 0) { of[o] = all.length; ask.push(o); } }
    s.share = s.cells.size / (NX * NY); all.push(s);
  }
  return all;
}

function without(g, is) { const keep = []; for (let c = 0; c < g.C.length; c++) if (is[(c / 3) | 0] === 0) keep.push(c); const o = { ...g, c: keep.length, C: Uint16Array.from(keep, (c) => g.C[c]) }; if (g.CP !== undefined) o.CP = Uint16Array.from(keep, (c) => g.CP[c]); else if (g.uv !== undefined) o.uv = Uint16Array.from(keep.flatMap((c) => [g.uv[c * 2], g.uv[c * 2 + 1]])); return o; }

const clear = new WeakSet();

export function offFace(g) {
  if (clear.has(g.P.buffer)) return g;
  let gone = false; const mend = (x) => { if (!x?.n) return x; const C = x.CP ?? x.C, is = new Uint8Array(C.length / 3); for (const s of sheets(x.P, C)) if (s.share > 0.5) for (const t of s.tris) is[t] = 1; if (!is.includes(1)) return x; gone = true; return without(x, is); };
  const near = mend(g), lo = mend(g.lo), old = mend(g.old); if (!gone) { clear.add(g.P.buffer); return g; } return { ...near, lo, old };
}

;$run.rule=2;$module("avatar/faceplace.js",$m,{});
