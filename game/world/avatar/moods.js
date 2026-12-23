import{WeakMap}from"../../../spawn/core/weak.mjs";import{module as $module,on,time}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./moods.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};

import { bodies } from "../lib/bodies.mjs";
import { read } from "./says.js";
import { smooth } from "./forms.js";
const N = 8, face = (...n) => Float32Array.from(n), REST = face(0, 0, 0, 0, 0, 0, 0, 0);

const LAUGH = face(0.70, 1.35, 0.70, 0.75, 0.30, 0.00, 0.80, 0.00), GIGGLE = face(0.35, 1.15, 0.30, 0.45, 0.30, 0.00, 0.80, 0.00), JOY = face(0.68, 1.25, 0.50, 0.70, 0.55, 0.00, 0.35, 0.00), HELLO = face(0.00, 1.00, 0.30, 0.00, 0.00, 0.00, 0.00, -0.30), SMILE = face(0.00, 0.70, 0.10, 0.00, 0.10, 0.00, 0.25, 0.00),
  CROSS = face(0.00, -0.70, -0.15, 0.00, -0.45, 0.90, 0.35, 0.00), SAD = face(0.10, -0.80, 0.00, 0.00, 0.15, -1.00, 0.25, 0.00), STRAIN = face(0.15, -0.10, 0.55, 0.55, -0.40, 0.80, 0.60, 0.00), AWE = face(0.70, 0.00, -0.35, 0.00, 1.00, -0.30, 0.00, 0.00), LOW = face(0.00, 0.35, 0.00, 0.00, 0.10, 0.00, 0.00, 0.80);

const NAMED = { hello: () => HELLO, cheer: (i) => (i ? JOY : STRAIN), laugh: (i, line) => (/giggle/.test(line) ? GIGGLE : LAUGH), no: () => CROSS, dance: () => SMILE, bow: () => LOW, slash: () => STRAIN, chop: () => STRAIN, stab: () => STRAIN, block: () => STRAIN, throw: () => STRAIN, hit: () => STRAIN, dodge: () => AWE }, SAID = [[/\b(sobs?|cr(y|ies)|weeps?|shivers?|trembl\w*|cowers?|slumps?|droops?|sags?|faints?)\b/, SAD], [/\bgiggl\w*|chuckl\w*/, GIGGLE], [/\b(laugh\w*|heaves?|double over)\b/, LAUGH], [/\b(shakes? head|no|wags?|hands? stop|stomps?)\b/, CROSS], [/\b(punch\w*|kicks?|chops?|flex|lunges?|thrusts?|headbang)\b/, STRAIN], [/\b(jumps?|leaps?|pumps?|claps?|bounces?|flips?|backflip)\b/, JOY], [/\b(wav\w*|spins?|twirls?|shimm\w*|hips|sways?|swings?|nods?|thumb)\b/, SMILE], [/\b(falls?|lean back|recoil\w*)\b/, AWE], [/\b(bows?|curtsy|pray|look down)\b/, LOW]];

const acts = new WeakMap(), momentsOf = (a, set) => { let by = acts.get(a); if (!by) acts.set(a, (by = [])); return (by[set] ??= (() => { const lines = a.lines[set], { beats } = read(lines); let end = 0; const of = beats.map((b, i) => { const line = lines[i] ?? "", is = NAMED[a.name]?.(i, line) ?? SAID.find(([w]) => w.test(line))?.[1] ?? REST; end = b.at + b.s; return { at: b.at, is, shakes: is === LAUGH || is === GIGGLE ? b.osc.find((o) => o.kind === "heave")?.rate ?? 4 : 0 }; }); return { of, end }; })()); };

const faces = new Map(), to = new Float32Array(N), heard = new Float32Array(512), of = (t) => { let f = faces.get(t); if (f === undefined) faces.set(t, (f = { n: new Float32Array(N), act: null, set: 0, since: 0, ear: null, src: null, peak: -60, said: new Float32Array(5), talked: false })); hearer.wake?.(); return f; };

export function feels(t, a, set = 0, since = 0) { if (a === null) { const f = faces.get(t); if (f !== undefined) f.act = null; return; } if (a.lines === undefined) return; const f = of(t); f.act = momentsOf(a, set); f.since = since; }

bodies.speaks = (t, src, gone) => { if (gone) { for (const f of faces.values()) if (f.src === src) { src.disconnect(f.ear); f.ear = f.src = null; } return; } if (t.avatar === undefined) return; const f = of(t); if (f.src !== null) f.src.disconnect(f.ear); f.src = src; f.ear = src.context.createAnalyser(); f.ear.fftSize = 1024; f.ear.smoothingTimeConstant = 0; src.connect(f.ear); };

const EASE = 0.075, SETTLE = 0.25, TALK = 0.028;


const EDGES = [90, 250, 420, 620, 860, 1160, 1560, 2100, 2850, 3800, 5200, 7600, 11000], IN = [.29,-.6,1.18,.26,.16,.36,.73,-.15,-.64,-1.01,.42,-1.1,-.92,-.65,-.95,-.19,-.57,-.54,1.36,-.22,.86,-.28,.04,.68,-.49,.51,-.73,-.53,-.45,-.17,-.47,.52,.05,1.67,-.09,.92,-1.44,-.47,-.06,.62,-1.48,.9,.58,1.36,-.5,1.1,-.65,.66,1,.5,.21,.67,-.02,-1.65,-.15,1.91,.69,.04,-.26,-.33,-.27,-1.08,.05,-1.96,.2,-2.74,.73,1.75,.17,-.43,-.57,-.48,.35,-1.53,-.56,-1.11,-.11,1.56,.03,-.27,.17,-.08,-.43,-.73,.09,-.46,-.12,.83,-.17,.17,.44,2.23,-.6,-1.42,.87,-.3,1.57,.88,.05,-.49,-.26,1.56,-.4,-.45,1.22,-.08,-.81,.64,-.71,1.75,.55,-.61,-1.14,-.07,.5,-.12,.12,-.53,1.13,1.29,.37,.26,-.6,-.18,-.9,-.38,-.49,-.12,-1.38,-.08], AT = [.28,.49,-.22,-.19,-.14,-0,.09,-.07,-.25,-.01], OUT = [-.51,-.31,.05,-.59,-.08,.93,.3,.54,-.37,.92,.38,.48,.12,-.94,-.37,-.8,-.44,-.06,-.13,.13,.08,-1.01,-.4,-.54,.13,-.76,-.14,-.61,.07,-.91,-.28,-.44,-.49,.38,.18,-.6,.17,-.21,.22,-.21], OFF = [.06,.03,.03,-.21];
const bands = new Float32Array(13), mid = new Float32Array(10), says = new Float32Array(5);
function listens(f, dt) {
  const { ear } = f, per = ear.context.sampleRate / ear.fftSize; ear.getFloatFrequencyData(heard); let all = 1e-12; for (let b = 0; b < 12; b++) { let s = 1e-12; for (let i = Math.ceil(EDGES[b] / per); i < EDGES[b + 1] / per && i < heard.length; i++) s += 10 ** (heard[i] / 10); all += s; bands[b] = 10 * Math.log10(s); }
  const loud = 10 * Math.log10(all); f.peak = Math.max(loud, f.peak - 1.5 * dt, -60); bands[12] = loud; for (let b = 0; b < 13; b++) bands[b] = Math.min(1.2, Math.max(0, (bands[b] - f.peak + 48) / 48));
  for (let j = 0; j < 10; j++) { let s = AT[j]; for (let b = 0; b < 13; b++) s += bands[b] * IN[b * 10 + j]; mid[j] = Math.tanh(s); } for (let o = 0; o < 4; o++) { let s = OFF[o]; for (let j = 0; j < 10; j++) s += mid[j] * OUT[j * 4 + o]; says[o] = s; }
  
  const on = smooth(0.12, 0.4, bands[12]); says[0] = Math.max(0, 0.28 + 1.45 * (says[0] - 0.28)) * on; says[1] = 1.5 * says[1] * on; says[2] = 1.4 * says[2] * on; says[3] = 1.3 * says[3] * on; says[4] = 0.35 * Math.max(0, bands[12] - 0.72) / 0.28;
}
function moves(t, f, now, dt) {
  to.fill(0); let shakes = 0; const u = now - f.since;
  if (f.act !== null) { let m = null; for (const b of f.act.of) if (u >= b.at) m = b; if (u > f.act.end) f.act = null; else if (m !== null) { to.set(m.is); shakes = m.shakes; } }
  if (shakes > 0) to[0] *= 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * shakes * u));
  const k = dt < 0 ? 1 : 1 - Math.exp(-dt / (to[0] > 0 ? EASE : SETTLE)), q = dt < 0 ? 1 : 1 - Math.exp(-dt / TALK), n = f.n, fast = shakes > 0; let most = 0, went = 0;
  for (let i = 0; i < N; i++) { const d = (to[i] - n[i]) * (i === 0 && fast ? q : k); n[i] += d; went = Math.max(went, Math.abs(d)); most = Math.max(most, Math.abs(n[i])); }
  const idle = most < 0.004 && f.act === null; if (idle) n.fill(0);
  const bone = t["avatar/mood"]; if (f.ear !== null && bone?.on !== 3) listens(f, dt); else says.fill(0); const m = f.said; let talks = 0; for (let i = 0; i < 5; i++) { $z(m[i] += $adds((says[i] - m[i]) * (i === 4 ? k : q))); talks = Math.max(talks, Math.abs(m[i])); } if (f.ear === null && talks < 0.004) { m.fill(0); talks = 0; }
  const still = idle && talks === 0 && f.ear === null; if (bone === undefined) { if (!still) t["avatar/mood"] = { on: 1, n, said: m }; return still; }
  
  if (talks > 0 || f.talked) bone.said = m; f.talked = talks > 0; if (bone.on > 1) return still; if (still ? bone.on !== 0 : went > 0.0005 || bone.on !== 1) { bone.n = n; bone.on = still ? 0 : 1; }
  return still;
}
let last = 0;
const runs = (dt) => { const now = time.now; for (const [t, f] of faces) if (t.avatar === undefined || moves(t, f, now, dt)) faces.delete(t); }, hearer = on("frame", () => { const now = time.now, dt = Math.min(0.1, Math.max(0, now - last)); last = now; runs(dt); if (faces.size === 0) return hearer.wake && "loop"; });

bodies.still?.push(() => runs(-1));

;$run.rule=2;$module("avatar/moods.js",$m,{});
