import{Worker,storage}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./thread.js";$run.rule=3;import { FM, VM, LM, lists } from "./room.js";
import { own } from "./share.js";
import { BOX, joins, waits } from "./solids.js";
import { nodes } from "./cubes.js";

function told(b) {
  if (b.byteLength < 4 || b.byteLength % 4 !== 0) return;
  const f = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)), count = f[0];
  if (count === -1) return BOX;
  if (count === -2) return null;
  if (!((count >= 1 && count <= 255) || count === -3) || f.length < 2) return;
  let at = count === -3 ? 1 : 4;
  const parts = [], take = (head) => {
    const nv = f[at], nf = f[at + 1], start = at + head;
    at = start + nv + nf;
    if (!(nv >= 12 && nv <= VM * 3 && nf >= 4 && nf <= FM + LM) || at > f.length) return;
    return { verts: f.subarray(start, start + nv), faces: f.subarray(start + nv, at) };
  };
  for (let k = 0; k < count; k++) { const p = take(2); if (!p) return; parts.push(p); }
  let hull = null;
  if (f[at] !== 0) {
    const i = at;
    hull = take(5);
    if (!hull) return;
    hull.x = f[i + 2]; hull.y = f[i + 3]; hull.z = f[i + 4];
  }
  return { parts, x: f[1], y: f[2], z: f[3], hull };
}

export function starts(w, { next, lands, follows, queues, boxed, again }) {
  const thread = new Worker("physics/wrap.js", { unseen: true });
  thread.onmessage = (e) => {const $r=$run.rule,$t=$run.thing;try{
    if (own.solids !== w || w.thread !== thread) return void thread.terminate();
    const job = w.busy, list = job.away, home = (is) => { w.busy = job.away = null; lands(w, job, is); next(w); };
    
    if (e.data === 0) { w.busy = null; queues(w, job); return next(w); }
    
    if (Array.isArray(e.data)) {
      e.data[0].forEach((got, k) => { if (got !== null) { list[k].v = got[0]; list[k].B = got[1]; } });
      const p = e.data[2], { tris } = job.form; if (p) { p.roots = tris.tris; tris.placed.set(job.size.join("/"), p); }
      return home(job.most === -3 ? boxed(e.data[1]) : e.data[1] === null ? tris : told(e.data[1]));
    }
    if (typeof e.data !== "string") { const is = told(e.data); $run.rule=2;if (is !== undefined && job.most > 0 && typeof storage === "object") storage.write(job.name, e.data);;$run.rule=$r; return home(is); }
    const had = w.named.get((job.name = e.data))?.deref(), works = () => { if (w.thread === thread && w.busy === job) thread.postMessage(1); }, leaves = () => { thread.postMessage(0); w.busy = job.away = null; next(w); };
    if (had !== undefined && had !== job) { follows(w, job, had); return leaves(); }
    lists(w.named, job.name, job);
    
    
    $run.rule=2;if (typeof storage === "object") storage.read(job.name).then((b) => { const is = b ? told(b) : undefined; if (is === undefined || w.thread !== thread || w.busy !== job) return works(); lands(w, job, is); leaves(); }, works);
    else works();;$run.rule=$r;
  }finally{$run.rule=$r;$run.thing=$t}};
  
  thread.onerror = () => {
    thread.terminate(); if (w.thread !== thread) return;
    const job = w.busy, lost = (M) => M.v.length === 0 && M.n > 0;
    w.busy = w.thread = null;
    if (job !== null) {
      if (job.away.some(lost)) { w.nodes.clear(); w.forms.clear(); const all = waits(w); w.line = []; for (const j of all) if (!nodes(j.form.roots).some(lost)) joins(w, j); else if (j.plain) lands(w, j); else { j.form = null; again(w, j); } }
      lands(w, job);
    }
    next(w);
  };
  return thread;
}

;$run.rule=2;$module("physics/thread.js",$m,{});
