import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./start.js";$run.rule=3;


import * as game from "./mix.js";
import * as S from "./sound.js";
import { sentence } from "../lib/sentence.mjs";
export const groups = { sfx: { gain: 1 }, voice: { gain: 1 }, music: { gain: 0.8, near: 6, late: 0, duck: { voice: 0.5 } } },
  place = { reverb: 0.7 },
  
  MUSIC = /^cdn\/music-/, KIND = /^cdn\/(music|voice|sfx)-/;

const reach = (n, set) => {
  if (set?.near == null || set.near > 0) return set;
  const { near, ...rest } = set; Promise.reject(sentence("sound-ask", new Error(`lib/sound: sound/mix.js says near: ${near} of the group "${n}". near is the meters within which its placed sounds are whole, more than 0: it is taken as unsaid`))); return rest;
};
export const GROUPS = Object.fromEntries(Object.keys({ ...groups, ...game.groups }).map((n) => [n, { ...groups[n], ...reach(n, game.groups?.[n]) }]));
export function named(name) {
  const set = game.sounds?.[name], of = set ?? {}, file = of.file || name, group = of.group ?? KIND.exec(file)?.[1];
  
  return { file, fn: typeof set === "function" ? set : null, gain: of.gain ?? 1, group: group ?? "sfx", ungrouped: group === undefined };
}

export const SAID = [game.sounds];

S.mixed?.({ MUSIC, GROUPS, named });

;$run.rule=2;$module("sound/start.js",$m,{});
