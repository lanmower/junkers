import{module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./lands.js";$run.rule=3;
import { trods, found } from "./goes.js";
import * as M from "./motion.js";
import { pathOf } from "./paths.js";
const V = [0, 0, 0];
function lands(m) {
  m.treads = 0;
  const data = M.buffers.motionData, r = M.rigAt(m.rig), R = r.at, K = data[m.at + 1], s = (data[m.at + 2] - 1) * K, tracks = m.at + M.HEAD, out = [], feet = [];
  r.stood.forEach((foot, leg) => {
    const posed = data[tracks + data[data[R + 6] + leg * M.LIMB]] & 511, asked = data[tracks + foot] & 0x40000; if (posed === 0 && asked === 0) return;
    m.treads |= 1 << leg; const { at, holds } = pathOf(m, r, foot, s); let lo = Infinity, hi = -Infinity; for (let k = 1; k < at.length; k += 3) { lo = Math.min(lo, at[k]); hi = Math.max(hi, at[k]); }
    
    if (hi - lo > holds) feet.push({ leg, at, lo, mid: (lo + hi) / 2, holds, up: false });
  });
  const N = K - 1, i = (k) => (m.loop ? k % N : Math.min(k, N)), low = (f, k) => f.at[i(k) * 3 + 1] - f.lo;
  
  for (let k = 1; k < (m.loop ? 2 * N + 1 : K); k++) {
    for (const f of feet) f.up ||= low(f, k) + f.lo > f.mid;
    for (const f of feet) if (f.up && low(f, k) + f.lo <= f.mid) {
      const stands = feet.filter((g) => !g.up);
      if (stands.length === 0 ? low(f, k + 1) < low(f, k) : !stands.some((g) => low(f, k) <= low(g, k) + f.holds)) continue;
      f.up = false; if (!m.loop || k > N) out.push([i(k) / N, f.leg, f.at[i(k) * 3], f.at[i(k) * 3 + 2]]);
    }
  }
  m.lands = out.sort((a, b) => a[0] - b[0]);
}
function treads(e) {
  const t = e.t, over = M.lain(t); let top = null;
  for (let i = 0; e.s.slot >= 0 && i < over.length; i++) { const o = over[i], m = M.motionOf(o); if (m === undefined || (m.lands !== undefined && m.treads === 0)) continue; const L = o.motion.over; if (L !== undefined && (m.loop === true ? !M.goes(o, L) : L.out === 0) && L.gone === 0 && L.weight >= 0.5 && (m.lands ?? lands(m), m.treads !== 0) && (top === null || L.since >= top.motion.over.since)) top = o; }
  if (top === null) { e.o = null; e.hid = 0; return; }
  if (t.at === undefined) return;
  const L = top.motion.over, m = M.motionOf(top), r = M.rigAt(m.rig), phase = M.phaseOf(L); e.hid = m.treads;
  if (e.o === top && !(phase - e.done > 1 || phase < e.done)) for (const l of m.lands) if (m.loop ? Math.floor(phase - l[0]) + l[0] > e.done : l[0] > e.done && l[0] <= phase) {
    const z = t.size; V[0] = l[2] * (z?.x ?? 1); V[1] = r.high ? 0 : -(z?.y ?? 1) / 2; V[2] = l[3] * (z?.z ?? 1);
    M.turnedBy(t, V); found.push(t, r.stood[l[1]], t.at.x + V[0], t.at.y + V[1], t.at.z + V[2]);
  }
  e.o = top; e.done = phase;
}

on("tick", () => trods.forEach(treads));

;$run.rule=2;$module("motion/lands.js",$m,{});
