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
  
  const broad = chance(0.18), tall = between(1.62, 1.89);
  
  const P = { body: { tall, head: between(0.94, 1.08), wide: between(0.91, broad ? 1.18 : 1.06), bulk: between(0.93, broad ? 1.3 : 1.09), legs: between(0.99, 1.065), belly: chance(0.3) ? between(0.15, broad ? 0.88 : 0.39) : 0, bust: chance(0.45) ? between(0.2, 0.7) : 0 }, skin: { tone: of(SKINS) } };
  
  for (let k = 0; k < 4; k++) r();
  P.head = { wide: between(0.92, 1.1), long: between(0.92, 1.1), jaw: between(0.2, 0.8), chin: between(0.2, 0.8), cheeks: between(0.2, 0.9), ears: between(0.3, 0.8), nose: between(0.3, 0.9) };
  
  
  const woman = P.body.bust > 0;
  P.face = { kind: woman ? 'woman' : 'man', age: 25 + (seed >>> 0) % 14, eyes: { size: between(0.95, 1.04), apart: between(0.97, 1.045), high: between(-0.2, 0.2), tilt: between(-0.04, 0.12), shape: of(['round', 'almond', 'almond', 'almond']), iris: of(IRISES), lash: chance(0.5) ? between(0.5, 1) : 0.1, lid: between(0.06, 0.14) }, brows: { thick: between(0.3, 1), tilt: between(-0.3, 0.3) }, mouth: { wide: between(0.35, 0.7), curve: between(0.05, 0.31), lips: between(0.32, 0.65) }, blush: between(0.1, 0.6), freckles: chance(0.15) ? between(0.4, 1) : 0 };
  P.says = 'a grown ' + P.face.kind;
  P.body.muscle = woman ? 0.29 : 0.57;
  if (woman) {
    P.body.hips = 0.46; P.body.thighs = 0.51; P.body.waist = 0.41;
    P.face.eyes.lash = 0.75 + 0.25 * P.face.eyes.lash;
    P.face.mouth.tone = '#b64c59';
  }
  const hk = r();
  if (hk > 0.06) {
    const like = of(woman
      ? ['side swept waves', 'shoulder curls', 'high tail', 'long waves', 'swept bob', 'parted shoulder braid', 'curly puff', 'flowing waves', 'pixie', 'braided bun']
      : ['fade', 'side part', 'tousled', 'fade', 'locs', 'slick back', 'parted top knot', 'cornrows']);
    P.hair = { like, tone: of(woman ? HAIRS : HAIRS.slice(0, 9)) };
  }
  if (chance(0.14)) P.beard = { length: of([0.009, 0.014, 0.022, 0.04]), moustache: between(0, 1), wide: between(0.3, 1) };
  
  const skin = tone8(ownTone(P)), told = (tone) => hex(aside(tone8(tone), skin));
  const top = told(of(CLOTHS)), bot = told(of(['#242837', '#22305a', '#34333c', '#3e3449'])), pale = told('#e9e6dd');
  
  const look = of(['sport', 'sport', 'cargo', 'rider', 'rider', woman ? 'dress' : 'street']);
  const sport = look === 'sport', rider = look === 'rider', dress = look === 'dress';
  const boots = dress || rider || look === 'cargo';
  if (woman) delete P.beard;
  P.wear = [];
  if (dress) {
    P.wear.push({ kind: 'top', name: 'dress', tone: top, sleeve: 'none', neck: of(['square','v']), hem: SHORT, fit: 0.19, flare: 0.26 });
  } else {
    P.wear.push({ kind: 'legs', name: 'bottom', tone: bot, matter: rider ? 'leather' : 'cloth',
      hem: sport ? 'thigh' : 'ankle', fit: boots ? 0.16 : 0.22, pockets: look === 'cargo' ? ['cargo'] : undefined });
    P.wear.push({ kind: 'top', name: 'top', tone: top, sleeve: rider ? 'none' : of(['none','short','none']),
      hem: woman ? of([1.11, 1.08, 'waist']) : 'hip', fit: 0.17,
      neck: of(woman ? ['square','low','v'] : ['crew','v']), trim: sport ? pale : bot });
    if (rider) P.wear.push({ kind: 'top', name: 'jacket', tone: bot, trim: top, matter: 'leather',
      sleeve: 'long', open: 0.62, hem: woman ? 'waist' : 'hip', fit: 0.49 });
  }
  P.wear.push({ kind: 'shoes', tone: boots ? bot : pale, tone2: boots ? '#22242c' : top,
    top: boots ? 'calf' : 'ankle', matter: boots ? 'leather' : 'cloth' });
  P.also = [];
  return P;
}

;$run.rule=2;$module("avatar/dice.js",$m,{});
