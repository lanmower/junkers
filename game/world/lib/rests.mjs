import{parts}from"../../../spawn/draw/gpu.mjs";import{files}from"../../../spawn/device/device.mjs";import{module as $module,watch}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./rests.mjs";$run.rule=3;

import { riders } from "./riders.mjs";
import { sentence } from "./sentence.mjs";
export function mul(a, ao, b, bo, out, oo) {
  const ax = a[ao], ay = a[ao+1], az = a[ao+2], aw = a[ao+3], bx = b[bo], by = b[bo+1], bz = b[bo+2], bw = b[bo+3];
  out[oo] = timesX(ax,ay,az,aw,bx,by,bz,bw); out[oo+1] = timesY(ax,ay,az,aw,bx,by,bz,bw);
  out[oo+2] = timesZ(ax,ay,az,aw,bx,by,bz,bw); out[oo+3] = timesW(ax,ay,az,aw,bx,by,bz,bw);
}
export function turns(q, qo, v, vo, out, oo) {
  const x = q[qo], y = q[qo+1], z = q[qo+2], w = q[qo+3], u = v[vo], t = v[vo+1], s = v[vo+2];
  out[oo] = axis(x,y,z,w,u,t,s); out[oo+1] = axis(y,z,x,w,t,s,u); out[oo+2] = axis(z,x,y,w,s,u,t);
}


export function timesX(ax,ay,az,aw,bx,by,bz,bw) { return aw*bx+ax*bw+ay*bz-az*by; }
export function timesY(ax,ay,az,aw,bx,by,bz,bw) { return aw*by-ax*bz+ay*bw+az*bx; }
export function timesZ(ax,ay,az,aw,bx,by,bz,bw) { return aw*bz+ax*by-ay*bx+az*bw; }
export function timesW(ax,ay,az,aw,bx,by,bz,bw) { return aw*bw-ax*bx-ay*by-az*bz; }
export function axis(x,y,z,w,vx,vy,vz) {
  const cz=x*vy-y*vx+w*vz, cy=z*vx-x*vz+w*vy;
  return vx+2*(y*cz-z*cy);
}

export function ordered(name, bones) {
  const list = [], seen = new Set(), visit = (n) => {
    if (seen.has(n)) { if (!list.includes(n)) throw new Error(`rig ${name}: "${n}" hangs from itself`); return; }
    const b = bones[n]; if (!b) throw sentence("motion-bone", new Error(`rig ${name}: no bone "${n}"`));
    seen.add(n); if (b.parent !== undefined) visit(b.parent);
    list.push(n);
  };
  for (const n in bones) visit(n);
  return list;
}


const Q = new Float64Array(4), V = new Float64Array(3);
export function laid(said) {
  const box = said.box, high = box[4] - box[1] || Math.max(box[3] - box[0], box[5] - box[2]) || 1, mid = [(box[0] + box[3]) / 2, box[1], (box[2] + box[5]) / 2], bones = {}, frame = [], names = []; let uneven;
  for (let i = 0; i < said.bones.length; i++) { const n = said.bones[i].name; names.push(n && !names.includes(n) ? n : "bone" + i); }
  for (let i = 0; i < names.length; i++) {
    const b = said.bones[i], e = b.rest, s = e[7], p = b.parent < 0 ? null : frame[b.parent], w = { at: [e[0], e[1], e[2]], turn: [e[3], e[4], e[5], e[6]], size: s };
    if (!(s > 0 && Math.abs(e[8] - s) <= s / 1024 && Math.abs(e[9] - s) <= s / 1024)) uneven ??= names[i];
    if (p) { turns(p.turn, 0, e, 0, V, 0); w.at = [p.at[0] + p.size * V[0], p.at[1] + p.size * V[1], p.at[2] + p.size * V[2]]; mul(p.turn, 0, e, 3, Q, 0); w.turn = [Q[0], Q[1], Q[2], Q[3]]; w.size = p.size * s; }
    frame.push(w);
    bones[names[i]] = { parent: p ? names[b.parent] : undefined, at: [(w.at[0] - mid[0]) / high, (w.at[1] - mid[1]) / high, (w.at[2] - mid[2]) / high], turn: w.turn, size: w.size };
  }
  return { high, mid, names, bones, frame, uneven };
}

const models = new Map();
function placesOf(path) {
  if (models.has(path)) return models.get(path);
  models.set(path, undefined);
  const comes = (is) => { models.set(path, is); for (const c of riders.of.keys()) if (!riders.posed?.(c) && parts(c).some((p) => p.model === path)) asFiled(c); }, none = () => comes(null);
  files.bytes(path + ".rig", undefined, none).then((bytes) => {
    const said = bytes && JSON.parse(new TextDecoder().decode(bytes)); if (!said?.bones.length) return none();
    const is = laid(said); comes(is.uneven === undefined ? ordered(path, is.bones).map((n) => is.bones[n].at) : null);
  }).catch(none);
}


const sizedBy = new Set(), sized = (c) => { if (!sizedBy.has(c)) { sizedBy.add(c); watch(c, (_, gone) => { sizedBy.delete(c); if (!gone && !riders.posed?.(c)) asFiled(c); }); } };
export function asFiled(c) {
  const L = riders.of.get(c); if (L === undefined) return;
  let is = null, path = "", late = false; for (const p of parts(c)) if (p.model !== undefined) { sized(c); const m = placesOf(p.model); if (m === undefined) late = true; else if (m !== null && (is === null || m.length > is.length)) { is = m; path = p.model; } }
  const tall = c.size?.y ?? 1;
  for (let i = 0; i < L.length; i += 2) {
    const r = L[i]["bone/rest"], b = L[i + 1]; if (r === undefined) continue;
    if (is !== null && !late && b >= is.length) { Promise.reject(sentence("motion-bone", new Error(`bone: ${b} is no bone of rig ${path}, which has ${is.length}`))); continue; }
    const at = is === null || late ? undefined : is[b], x = at === undefined ? 0 : Math.fround(at[0] * tall), y = at === undefined ? 0 : Math.fround(at[1] * tall), z = at === undefined ? 0 : Math.fround(at[2] * tall);
    if (r.x !== x) r.x = x;
    if (r.y !== y) r.y = y;
    if (r.z !== z) r.z = z;
  }
}

;$run.rule=2;$module("lib/rests.mjs",$m,{});
