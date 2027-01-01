import{WeakMap,WeakRef}from"../../../spawn/core/weak.mjs";import{gpu,parts}from"../../../spawn/draw/gpu.mjs";import{files}from"../../../spawn/device/device.mjs";import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./solids.js";$run.rule=3;


import { FM, VM, LM, lists } from "./room.js";
import { own } from "./share.js";
import { read } from "../lib/tree.mjs";
import { squared } from "../ray/box.js";
import { bounds, holds as keepOf, node, nodes, VOID as NOWHERE, placing } from "./cubes.js";







export const W = { laid: [VM, FM, LM, ...Object.keys(keepOf())], BOX: { box: true }, SOON: { soon: true }, BAD: { bad: true, parts: [], x: 0, y: 0, z: 0, hull: null }, byForm: new WeakMap(), made: new Map(), named: new Map(), forms: new Map(), nodes: new Map(), reading: new Map(), line: [], thread: null, busy: null, open: 0, came: [], plain: [], plains: new Map() };
own.solids = W;
export const { BOX, SOON, BAD } = W;





export function tells(is, hull) {
  const out = [is === BOX ? -1 : is === null ? -2 : is === undefined ? -3 : is.parts.length];
  if (is !== BOX && is !== null) {
    if (is) { out.push(is.x, is.y, is.z); for (const { verts, faces } of is.parts) out.push(verts.length, faces.length, ...verts, ...faces); }
    if (hull === null) out.push(0); else out.push(hull.verts.length, hull.faces.length, hull.x, hull.y, hull.z, ...hull.verts, ...hull.faces);
  }
  return new Uint8Array(new Float32Array(out).buffer);
}

function lands(w, job, is) {
  if (own.solids !== w) return;
  job.is = is === undefined ? BAD : is; job.of = job.form = null; if (job.as === null) w.open--; w.came.push(job);
  if (job.ends !== undefined) { for (const ends of job.ends) ends(); job.ends = undefined; }
  if (job.more !== null) { for (const j of job.more) lands(w, j, job.is); job.more = null; }
}

const follows = (w, job, had) => { job.as = had; w.open--; if (had.is !== SOON) lands(w, job, had.is); else (had.more ??= []).push(job); };


let bell = 0, starts;
export function rests() { if (bell === 0 && W.thread !== null && W.busy === null && W.line.length === 0) bell = setTimeout(() => { bell = 0; W.thread?.terminate(); W.thread = null; }, 1e4); }

function begins(w) {
  if (own.solids !== w || w.thread !== null) return;
  if (starts === undefined) $later("physics/thread.js", () => import("./thread.js")).then((m) => { starts = m.starts; begins(w); next(w); });
  if (!starts) return void (starts = 0);
  w.thread = starts(w, { next, lands, follows, queues, boxed, again }); rests();
}

function next(w) {
  if (own.solids !== w || w.busy !== null) return;
  if (w.line.length > 0 && !starts) return begins(w);
  clearTimeout(bell); bell = 0;
  let job, all;
  
  do {
    if ((all = waits(w)).length === 0) return rests();
    job = all.reduce((a, b) => (ahead(b, a) ? b : a)); w.line.splice(all.indexOf(job), 1);
  } while (readied(w, job));
  const f = job.form, list = nodes(f.roots), hands = [];
  w.busy = job; job.away = list;
  begins(w);
  w.thread.postMessage([list.map((M) => { if (job.most < 0 && M.B === null) hands.push(M.v.buffer); return [M.v, M.subs.map((s) => [list.indexOf(s.node), s.copies, s.model]), M.B]; }), f.roots.map(([M, model]) => [list.indexOf(M), model]), job.fine, job.size[0], job.size[1], job.size[2], job.most, job.plain], hands);
}

const boxed = (all) => ({ box: all.reduce((b, is) => b.map((q, k) => (k < 3 ? Math.min(q, is[k]) : Math.max(q, is[k]))), NOWHERE.concat(0, 0, 0, 0)) });
function readied(w, job) {
  const f = job.form;
  if (!f.cube && (job.most >= 0 || !job.plain || f.roots.some(([M]) => M.B === null))) return false;
  lands(w, job, job.most === -3 ? boxed(f.roots.map(([M]) => bounds(M))) : f.cube ? BOX : f.tris);
  return true;
}

function queues(w, job) { if (!readied(w, job)) { joins(w, job); next(w); } }


export const joins = (w, job) => w.line.push(job.most === -3 ? { deref: () => job } : new WeakRef(job));
export const waits = (w) => (w.line = w.line.filter((ref) => ref.deref() !== undefined || (w.open--, false))).map((ref) => ref.deref());

const waited = (job) => job.slots.length > 0 || job.asked || (job.more !== null && job.more.some((j) => j.slots.length > 0));
function ahead(a, b) { const of = waited(a); return of !== waited(b) ? of : a.plain !== b.plain ? a.plain : a.form.n < b.form.n; }
function again(w, job) { job.ps = named(job.asks, job.of); reads(w, job); }
function reads(w, job) {
  const asks = job.asks;
  Promise.all(job.ps).then((ns) => {
    if (own.solids !== w) return;
    job.ns = ns;
    let key = job.fine + "/" + job.a + "/" + job.b + "/" + job.most;
    for (let k = 0; k < ns.length; k++) key += "/" + ns[k] + (asks[2 * k + 1] ? "m" : "");
    const had = w.made.get(key)?.deref();
    if (had !== undefined && had !== job) return follows(w, job, had);
    lists(w.made, key, job);
    return formed(w, ns, asks, job.of).then((f) => {
      if (own.solids !== w) return;
      if (f === undefined) { w.made.delete(key); return again(w, job); }
      
      if (f === null) return lands(w, job, null);
      job.form = f; queues(w, job);
    });
  }).catch(() => { if (own.solids === w && job.is === SOON) lands(w, job); });
}








const boxless = (asks, most) => most < 0 && !asks.includes(true);

const named = (asks, of) => asks.filter((_, k) => k % 2 === 0).map((mesh) => gpu.mesh(mesh, of, 1)), alike = (a, b) => a.length === b.length && a.every((x, k) => x === b[k]), part = (s, sx) => Math.round((s / sx) * 64);
export function wraps(asks, of, fine, sx, sy, sz, most) {
  const w = W, any = boxless(asks, most), a = any ? 0 : part(sy, sx), b = any ? 0 : part(sz, sx), ps = named(asks, of);
  if (any) fine = 0;
  
  let list = w.byForm.get(ps[0]);
  if (list === undefined) w.byForm.set(ps[0], (list = []));
  const had = list.find((j) => j.most === most && alike(j.ps, ps) && j.asks.every((x, k) => k % 2 === 0 || x === asks[k]) && fits(j, fine, sx, sy, sz)); if (had !== undefined) return had;
  const job = { is: SOON, fine, plain: false, a, b, most, ps, asks, of, ns: null, size: [sx, sy, sz], form: null, name: "", more: null, as: null, away: null, slots: [], asked: false };
  list.push(job); w.open++; if (!squared(of)) begins(w);
  reads(w, job);
  return job;
}
export const drawn = (job, asks, most) => job.most === most && alike(job.asks, asks);
export const fits = (job, fine, sx, sy, sz) => boxless(job.asks, job.most) || (job.fine === fine && job.a === part(sy, sx) && job.b === part(sz, sx));
export const stands = (job, of) => Promise.all(named(job.asks, of)).then((ns) => job.ns === null || ns.every((n, k) => n === job.ns[k]));

export function placed(is, sx, sy, sz) {
  const key = sx + "/" + sy + "/" + sz;
  let p = is.placed.get(key);
  
  if (p === undefined) { if (is.placed.size > 8) is.placed.clear(); is.placed.set(key, (p = placing(is.tris, sx, sy, sz))); }
  return p;
}

export const waiting = () => W.open;




const LAST = 5;
export function plain(t, asks) {
  const w = W; let p = w.plains.get(t);
  if (p !== undefined && alike(p.asks, asks)) return p;
  w.plains.set(t, (p = { t, asks, s: undefined, slots: [] }));
  const is = (s) => { if (own.solids !== w || w.plains.get(t) !== p) return; p.s = s && s.n >= 9 ? s : null; if (p.s !== null) w.plain.push(p); };
  plainest(w, t, asks).then(is, () => is(null));
  return p;
}
export const forgets = (t) => W.plains.delete(t);
function plainest(w, t, asks) {
  const ps = parts(t), ns = [], lods = []; if (!squared(t)) begins(w);
  for (let k = 0; k < asks.length; k += 2) { const l = asks[k + 1] ? 1 : ps.find((p) => p.mesh === asks[k])?.lods?.length + 1 || LAST; lods.push(l); ns.push(gpu.mesh(asks[k], t, l)); }
  
  return Promise.all(ns).then((got) => formed(w, got, asks, t, lods)).then((f) => (f === undefined && own.solids === w ? plainest(w, t, asks) : f));
}

function nodeOf(w, n, lod) {
  const key = n + "/" + lod, had = w.nodes.get(key)?.deref() ?? w.reading.get(key);
  if (had !== undefined) return had;
  const p = read(n, lod > 1 ? LAST : 1).then((got) => got && Promise.all(got[1].map((m, k) => (k % 2 === 0 ? nodeOf(w, m, lod) : m))).then((kids) => (kids.includes(undefined) ? undefined : lists(w.nodes, key, node(got[0], kids, got[2]))))), over = () => { w.reading.delete(key); };
  w.reading.set(key, p); p.then(over, over);
  return p;
}

function formed(w, ns, asks, t, lods) {
  let key = "";
  for (let k = 0; k < ns.length; k++) key += "/" + ns[k] + (asks[2 * k + 1] ? "m" : lods === undefined || lods[k] === 1 ? "" : "p");
  const had = w.forms.get(key)?.deref();
  if (had !== undefined) return had;
  const p = Promise.all(ns.map((n, k) => (n === 0 ? null : nodeOf(w, n, lods?.[k] ?? 1)))).then((all) => {
    const roots = all.map((M, k) => [M, asks[2 * k + 1]]).filter(([M]) => M !== null);
    if (all.includes(undefined) || roots.length === 0) { w.forms.delete(key); return all.includes(undefined) ? undefined : null; }
    
    const M = roots[0][0];
    return { as: p, roots, n: roots.reduce((n, [M]) => n + 9 * M.all, 0), tris: { tris: roots, hull: null, placed: new Map() }, by: new Map(), box: undefined, cube: squared(t) && M.all === 12 && M.n === 12 && M.v.every((q) => q * q === 0.25) };
  });
  p.catch(() => { w.forms.delete(key); });
  return lists(w.forms, key, p);
}

export const spans = (t, asks, waits) => {
  const fns = [], all = [];
  for (let k = 0; k < asks.length; k += 2) if (asks[k + 1]) all.push(modelBox(asks[k])); else fns.push(asks[k], false);
  if (fns.length > 0) all.push(plainest(W, t, fns).then((f) => (!f ? null : new Promise((ok) => { const job = (f.box ??= jobOf(f, 1, 1, 1, -3)), is = () => ok(job.is?.box ?? null); if (waits) job.asked = true; if (job.is === SOON) (job.ends ??= []).push(is); else is(); }))));
  return Promise.all(all).then((got) => { const b = NOWHERE.concat(NOWHERE, 0, 0, 0, 0); got.forEach((is, k) => { const o = fns.length > 0 && k === got.length - 1 ? 0 : 6; if (is) for (let a = 0; a < 3; a++) { b[o + a] = Math.min(b[o + a], is[a]); b[o + 3 + a] = Math.max(b[o + 3 + a], is[3 + a]); } if (is && o === 0) for (let a = 6; a < 10; a++) b[6 + a] = is[a]; }); return b; });
};

const modelBox = (path) => files.bytes(path.replace(/(?=\?|$)/, ".rig")).then((bytes) => { if (!bytes) return null; const b = JSON.parse(new TextDecoder().decode(bytes)).box, x = b[3] - b[0], y = b[4] - b[1], z = b[5] - b[2], high = y || Math.max(x, z) || 1; return [-x / high / 2, 0, -z / high / 2, x / high / 2, y / high, z / high / 2]; });
const jobOf = (f, sx, sy, sz, most) => { const job = { is: SOON, fine: 32, plain: true, a: 0, b: 0, most, ps: [], asks: [], of: null, ns: null, size: [sx, sy, sz], form: f, name: "", more: null, as: null, away: null, slots: [], asked: false }; W.open++; queues(W, job); return job; };

export function rough(s, sx, sy, sz, still) {
  const key = still ? 0 : 1 + part(sy, sx) * 65536 + part(sz, sx);
  let job = s.by.get(key);
  if (job === undefined) { if (s.by.size > 8) s.by.clear(); s.by.set(key, (job = jobOf(s, sx, sy, sz, still ? -1 : 0))); }
  return job;
}
export function meets(job) {
  const is = job.is;
  if (is === SOON || is === BAD) return null;
  if (is === null || is === BOX) return BOX;
  if (is.tris !== undefined) return is;
  const h = is.hull;
  return h === null ? BOX : (is.rough ??= { parts: [{ verts: h.verts, faces: h.faces }], x: h.x, y: h.y, z: h.z, hull: null });
}

;$run.rule=2;$module("physics/solids.js",$m,{});
