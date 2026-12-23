import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./dice.js";$run.rule=3;

import { dice } from "./throws.js";
import { hex, ownTone, SKINS, tone8 } from "./guard.js";
import { aside, SHORT } from "./aside.js";


const sides = (part, rest) => ["left", "right"].map((s) => `{"name":"${s}${part}","on":"${s}${part}",${rest}`).join();

export const nobody = '{"body":{"tall":1.7,"hips":0,"bust":0,"butt":0,"thighs":0},"skin":{"tone":"#f6f3ec","matter":"paper"},"face":null,"hide":["head","trunk","arms","hands","legs","feet"],"wear":[],"also":[{"name":"top","on":"chest","tone":"#f6f3ec","matter":"paper","shapes":[{"shape":"tube","at":[0,0.34,0],"to":[0,0.47,0],"r":[0.12,0.02],"sides":5},{"shape":"tube","at":[0,0.34,0],"to":[0,0.21,0],"r":[0.12,0.02],"sides":5,"tone":"#c9d3ea"},{"shape":"tube","at":[0,0.23,0],"to":[0,0.14,0],"r":[0.02,0.04],"sides":4,"tone":"#c9d3ea"}],"blend":0},{"name":"chest","on":"chest","tone":"#f6f3ec","matter":"paper","blend":0,"shapes":[{"shape":"tube","at":[0,0.13,0],"to":[0,-0.3,0],"r":[0.19,0.17],"sides":4},{"shape":"tube","at":[0,0.13,0],"to":[0,0.18,0],"r":[0.19,0.03],"sides":4,"tone":"#c9d3ea"}]},{"name":"corner","on":"chest","tone":"#f2975a","matter":"paper","blend":0,"shapes":[{"shape":"slab","at":[0.108,0.03,0.108],"d":"M10 10 L90 10 L90 90 Z","size":0.16,"thick":0.004,"turn":[0,45,0]},{"shape":"slab","at":[-0.102,-0.22,0.102],"d":"M10 10 L90 90 L10 90 Z","size":0.1,"thick":0.004,"turn":[0,-45,0]}]},{"name":"coat","on":"hips","tone":"#c9d3ea","matter":"paper","blend":0,"shapes":[{"shape":"tube","at":[0,0.02,0],"to":[0,-0.41,0],"r":[0.17,0.25],"sides":4}]},' + sides('Arm', '"tone":"#f6f3ec","matter":"paper","blend":0,"shapes":[{"shape":"tube","at":[0,0.03,0],"to":[0,-0.25,0],"r":[0.068,0.045],"sides":4}]}') + ',' + sides('Forearm', '"tone":"#c9d3ea","matter":"paper","blend":0,"shapes":[{"shape":"tube","at":[0,0,0],"to":[0,-0.22,0],"r":[0.05,0.04],"sides":4},{"shape":"tube","at":[0,-0.21,0],"to":[0,-0.33,0],"r":[0.045,0.01],"sides":4,"tone":"#f6f3ec"}]}') + ',' + sides('Shin', '"tone":"#f6f3ec","matter":"paper","blend":0,"shapes":[{"shape":"tube","at":[0,0.02,0],"to":[0,-0.4,0],"r":[0.065,0.045],"sides":4},{"shape":"tube","at":[0,-0.43,-0.02],"to":[0,-0.43,0.15],"r":[0.05,0.02],"sides":4,"tone":"#c9d3ea"}]}') + ']}';

export function roll(seed) {
  const HAIRS = ['#16120f', '#2a1c14', '#3d291c', '#5b3a22', '#7a4a26', '#a0652f', '#c58a3e', '#e2c078', '#b5482a', '#8d8f94', '#e6e3dc', '#d85a8f', '#3aa6c9', '#6a4fc0', '#3fa35a'];
  const CLOTHS = ['#e9e6dd', '#22242c', '#d23a34', '#f2c632', '#2f6fd0', '#3f9b4b', '#f07f1e', '#7a49b8', '#f08ab0', '#1f9d93', '#22305a', '#8a5a3a', '#b9c0c8', '#f1e6c8', '#6fc3e8', '#9bd27a', '#e86a5a', '#4a4f5c'];
  const IRISES = ['#3b2a1e', '#5a3d2a', '#2d4f8e', '#3f7f6a', '#6b7f3a', '#555a66', '#8a5a2a'];

  const r = dice(seed * 2654435761 + 97), of = (a) => a[Math.floor(r() * a.length)], between = (a, b) => +(a + (b - a) * r()).toFixed(3), chance = (p) => r() < p;
  
  chance(0.12); const tall = between(1.52, 1.92);
  const P = { says: 'rolled ' + seed, body: { tall, head: between(0.94, 1.08), wide: between(0.86, 1.18), bulk: between(0.82, 1.3), legs: between(0.93, 1.07), belly: chance(0.3) ? between(0.2, 0.9) : 0, bust: chance(0.45) ? between(0.2, 0.7) : 0 }, skin: { tone: of(SKINS) } };
  
  for (let k = 0; k < 4; k++) r();
  P.head = { wide: between(0.92, 1.1), long: between(0.92, 1.1), jaw: between(0.2, 0.8), chin: between(0.2, 0.8), cheeks: between(0.2, 0.9), ears: between(0.3, 0.8), nose: between(0.3, 0.9) };
  P.face = { eyes: { size: between(0.85, 1.2), apart: between(0.9, 1.1), high: between(-0.2, 0.2), tilt: between(-0.3, 0.4), shape: of(['round', 'round', 'almond', 'sleepy']), iris: of(IRISES), lash: chance(0.5) ? between(0.5, 1) : 0.1, lid: between(0.05, 0.3) }, brows: { thick: between(0.3, 1), tilt: between(-0.3, 0.3) }, mouth: { wide: between(0.35, 0.7), curve: between(0, 0.8), lips: between(0, 0.7) }, blush: between(0.1, 0.6), freckles: chance(0.15) ? between(0.4, 1) : 0 };
  const hk = r();
  if (hk > 0.06) {
    const kind = of(['straight', 'straight', 'wavy', 'wavy', 'curly', 'coily']), len = of([0.02, 0.05, 0.08, 0.12, 0.2, 0.3, 0.45, 0.6]);
    P.hair = { tone: of(HAIRS), kind, length: len, top: kind === 'coily' ? between(0.04, 0.12) : between(0.02, 0.05), sides: between(0.3, 1), part: of(['left', 'right', 'middle', 'none', 'back']), fringe: chance(0.5) ? between(0.3, 0.9) : 0, tie: len > 0.15 && chance(0.4) ? of(['tail', 'tails', 'bun', 'buns', 'braid', 'braids', 'knot']) : 'none' }; between(0.12, 0.5); 
  }
  if (chance(0.14)) P.beard = { length: of([0.01, 0.03, 0.06, 0.15]), moustache: between(0, 1), wide: between(0.3, 1) };
  const WORN = CLOTHS, skin = tone8(ownTone(P)), told = (tone) => hex(aside(tone8(tone), skin)), top = told(of(WORN)), bot = told(of(WORN)), mats = ['cloth', 'cloth', 'knit', 'denim'], pr = () => (chance(0.22) ? { kind: of(['stripes', 'stripes', 'checks', 'dots', 'plaid', 'pins']), size: of([0.02, 0.03, 0.05, 0.08]), tone: of(WORN) } : undefined);
  P.wear = [];
  const dress = chance(0.16);
  if (dress) P.wear.push({ kind: 'top', name: 'dress', tone: top, sleeve: of(['none', 'cap', 'short', 'long']), hem: of([SHORT, 'knee', 'calf']), neck: of(['crew', 'scoop', 'v']), fit: between(0.2, 0.5), flare: between(0.3, 1), print: pr() });
  else {
    const kind = chance(0.2) ? 'skirt' : 'legs'; P.wear.push({ kind, name: 'bottom', tone: bot, matter: of(mats), hem: of([kind === 'skirt' ? SHORT : 'thigh', 'knee', 'calf', 'ankle', 'ankle', 'ankle']), fit: between(0.1, 0.6), flare: between(0, 0.6) });
    P.wear.push({ kind: 'top', name: 'top', tone: top, matter: of(mats), sleeve: of(['none', 'short', 'short', 'elbow', 'long', 'long']), hem: of(['waist', 'hip', 'hip', 0.84]), neck: of(['crew', 'crew', 'v', 'scoop', 'high']), fit: between(0.15, 0.8), print: pr(), trim: chance(0.2) ? of(WORN) : undefined, hood: chance(0.12) ? 'down' : undefined });
  }
  
  if (P.beard !== undefined && (P.body.bust !== 0 || dress || P.wear[0].kind === 'skirt')) delete P.beard;
  P.wear.push({ kind: 'shoes', tone: of(CLOTHS), tone2: of(['#f4f2ec', '#f4f2ec', '#2a2a2e', '#c9a57a']), top: of(['ankle', 'ankle', 'ankle', 'calf']), matter: of(['leather', 'cloth', 'rubber']) });
  P.also = [];
  if (chance(0.2)) { const c = of(CLOTHS); P.also.push(of([
    { name: 'cap', on: 'crown', tone: c, matter: 'cloth', shapes: [{ shape: 'ball', at: [0, -0.075, 0], r: [0.12, 0.085, 0.125] }, { shape: 'box', at: [0, -0.13, 0.14], size: [0.075, 0.006, 0.06], round: 0.006 }] },
    { name: 'beanie', on: 'crown', tone: c, matter: 'knit', shapes: [{ shape: 'ball', at: [0, -0.06, -0.005], r: [0.122, 0.1, 0.127] }, { shape: 'ball', at: [0, 0.05, -0.005], r: 0.03, tone: of(CLOTHS) }] },
    { name: 'sun hat', on: 'crown', tone: c, matter: 'paper', shapes: [{ shape: 'ball', at: [0, -0.06, 0], r: [0.118, 0.085, 0.122] }, { shape: 'tube', at: [0, -0.075, 0], to: [0, -0.066, 0], r: [0.24, 0.235] }] },
  ])); }
  if (chance(0.1)) P.face.glasses = { shape: of(['round', 'round', 'square']), tone: of(['#1b1b1f', '#7a4a2c', '#d23a34', '#b9c0c8']) };
  return P;
}

;$run.rule=2;$module("avatar/dice.js",$m,{});
