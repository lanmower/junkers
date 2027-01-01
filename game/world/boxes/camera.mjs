import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./camera.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};



import { BOX, OF, RULED, marks, up as holderOf } from "./rows.mjs";
import { BOX_WORDS, WORDS_N } from "./form.mjs";
import { GLASS, CLEAR } from "./styles.mjs";
import { ASKS, OFFED, raws, rootOf } from "./hangs.mjs";
import { besides, blocked as blocks, deep, holds, lies, relays, rounds, scrolls, stays, touched } from "./beside.mjs";



const cuts = [], NEW = 0, STANDS = 1, OFF = 2, GOES = 3;
export function blocked(cutouts, safe) {
  blocks(cutouts, GLASS.wide - safe[1], GLASS.wide); cuts.length = 0;
  for (let i = 1; i < cutouts.length; i++) { const [x, y, w, h] = cutouts[i], e = y + h <= safe[0] ? 1 : x + w >= GLASS.wide - safe[1] ? 0 : x + w <= safe[3] ? 2 : -1; if (e !== -1) cuts.push([x, y, x + w, y + h, e]); }
  for (const b of raws.keys()) OFFED[b] = 0;
}
const stands = (b, by) => { if (OFFED[b] === by) return false; OFFED[b] = by; marks(b, RULED); return true; };

const R = [0, 0, 0, 0], T = [0, 0, 0, 0], U = [0, 0, 0, 0], off = [0, 0, 0]; let edge = -1;
const spansGlass = (r) => (r[0] <= 0 && r[2] >= GLASS.wide) || (r[1] <= 0 && r[3] >= GLASS.high);
function sees(b) {
  const words = BOX.u[b * BOX_WORDS + WORDS_N] !== 0 && lies(b, T, 2), framed = (scrolls(b) || OF[b]?.press !== undefined) && lies(b, R, true) && !spansGlass(R); if (!framed && !lies(b, R)) return;
  const all = !spansGlass(R) ? R : words ? T : null, read = framed ? R : words ? T : null; if (all === null) return;
  U[0] = Math.min(U[0], all[0]); U[1] = Math.min(U[1], all[1]); U[2] = Math.max(U[2], all[2]); U[3] = Math.max(U[3], all[3]);
  if (read !== null) for (const [x0, y0, x1, y1, e] of cuts) if (read[2] > x0 && read[0] < x1 && read[3] > y0 && read[1] < y1) { edge = e; off[0] = Math.max(off[0], Math.ceil(all[2] - x0)); off[1] = Math.max(off[1], Math.ceil(y1 - all[1])); off[2] = Math.max(off[2], Math.ceil(x1 - all[0])); }
}
function measures(b) {
  edge = -1; off[0] = off[1] = off[2] = 0; U[0] = U[1] = Infinity; U[2] = U[3] = -Infinity;
  for (let k = b; k !== 0; k = holderOf(k)) if (!stays(k)) return false;
  
  sees(b); if (!scrolls(b)) holds(b, b, lies(b, R) && !spansGlass(R), sees);
  return U[0] < U[2];
}

const wayOf = (by) => ((by / CLEAR) | 0) - 1, how = (b, by) => (ASKS[b] >> (3 * wayOf(by) + 3)) & 7;
const leaves = (b, by, r) => { const e = wayOf(by), far = by % CLEAR; return (how(b, by) & 4) !== 0 && (e === 0 ? r[0] < far : e === 1 ? r[3] + far > GLASS.high : r[2] + far > GLASS.wide); };

const apart = (r, s, k) => Math.abs(r[k] - s[k]) > 0.5 && Math.abs(r[k + 2] - s[k + 2]) > 0.5 && Math.abs(r[k] + r[k + 2] - s[k] - s[k + 2]) > 1, moved = (r, s) => apart(r, s, 0) || apart(r, s, 1);

const plate = (r, s) => { const least = Math.min(r[2] - r[0], r[3] - r[1]), near = (k) => r[k] - s[k] < least && s[k + 2] - r[k + 2] < least; return r[0] >= s[0] && r[1] >= s[1] && r[2] <= s[2] && r[3] <= s[3] && (near(0) || near(1)); };
const lands = (r, by, s) => { const e = wayOf(by), far = by % CLEAR, x = e === 0 ? -far : e === 2 ? far : 0, y = e === 1 ? far : 0, on = (x, y) => r[0] + x < s[2] && s[0] < r[2] + x && r[1] + y < s[3] && s[1] < r[3] + y; return !spansGlass(s) && on(x, y) && !on(0, 0); };

const along = [];
function goes(s, by, on) {
  along.length = 0; along.push(s); if (how(s.b, by) === 0 || leaves(s.b, by, s.was)) return false;
  if ((how(s.b, by) & 2) !== 0) for (let i = 0; i < along.length; i++) for (const t of raws.values()) {
    if (t === null || t.state === GOES || t.round !== GLASS.round || t.deep !== s.deep || along.includes(t)) continue;
    const r = along[i].was, kin = plate(r, t.was) || plate(t.was, r); if (!kin && !lands(r, by, t.is)) continue;
    const can = t.state === NEW && t.by === 0 && (how(t.b, by) & 2) !== 0 && !leaves(t.b, by, t.was); if (kin ? !can && !on && t.state === NEW : !on) return false;
    if (can) along.push(t);
  }
  return true;
}

const came = [];
export function offCamera(glasses) {
  besides(glasses); if (cuts.length === 0 || raws.size === 0) return;
  rounds(glasses, false); came.length = 0; let laid = false;
  for (let [b, s] of raws) {
    if (!glasses.has(rootOf(b))) continue;
    if (s === null) raws.set(b, (s = { b, round: -1, state: NEW, went: 0, deep: -1, was: [0, 0, 0, 0], is: [0, 0, 0, 0], by: 0, off: [0, 0, 0], edge: -1 }));
    const anew = s.round !== GLASS.round; if (anew) { s.round = GLASS.round; s.state = NEW; s.went = s.by = 0; s.deep = -1; if (stands(b, 0)) laid = true; }
    if (s.state === GOES || (!anew && !touched(b)) || !measures(b)) continue;
    if (s.state !== NEW) {
      if (!moved(U, s.is)) { if (s.state === OFF || edge === -1) continue; }
      else { s.state = $z(s.went += $adds(1)) > 1 ? GOES : NEW; s.by = 0; if (stands(b, 0)) laid = true; if (s.state === GOES) continue; }
    }
    s.deep = -1; came.push([s, deep(b)]);
  }
  if (laid) relays();
  while (came.length !== 0) {
    const least = Math.min(...came.map((c) => c[1])), level = []; for (let i = came.length; i-- > 0; ) if (came[i][1] === least) level.push(came.splice(i, 1)[0][0]);
    for (const s of level) { measures(s.b); s.deep = least; s.edge = edge; for (let k = 0; k < 4; k++) s.was[k] = s.is[k] = U[k]; for (let k = 0; k < 3; k++) s.off[k] = off[k]; }
    
    for (const s of level) if (s.edge !== -1 && s.by === 0) {
      const by = (e) => (e + 1) * CLEAR + s.off[e], ways = [0, 1, 2].filter((e) => e === s.edge || ((how(s.b, by(e)) & how(s.b, by(s.edge)) & 4) !== 0 && s.off[e] < s.off[s.edge])).sort((p, q) => s.off[p] - s.off[q]), free = ways.find((e) => goes(s, by(e), false));
      if (free !== undefined || goes(s, by(s.edge), true)) { const to = by(free ?? s.edge); for (const t of along) t.by = to; }
    }
    laid = false; for (const s of level) { s.state = s.by === 0 ? STANDS : OFF; if (stands(s.b, s.by)) laid = true; }
    if (laid) { relays(); for (const s of level) if (measures(s.b)) for (let k = 0; k < 4; k++) s.is[k] = U[k]; }
  }
}

;$run.rule=2;$module("boxes/camera.mjs",$m,{});
