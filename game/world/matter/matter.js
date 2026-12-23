import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./matter.js";$run.rule=3;
export const MATTERS = ["skin", "hair", "cloth", "knit", "denim", "leather", "rubber", "plastic", "metal", "glass", "glow", "wood", "stone", "moss", "fur", "bone", "slime", "paper", "eye", "ink", "sand", "earth", "grass", "snow", "ice", "water", "brick"];
export const MATTER = Object.fromEntries(MATTERS.map((m, i) => [m, i]));



export const UNSAID = 0.2;
const kept = { water: 0.01, ice: 0.01, slime: 0.01, stone: 0.03, brick: 0.03, glass: 0.03, metal: 0.03, bone: 0.03, plastic: 0.03, rubber: 0.05, wood: 0.1, paper: 0.1, leather: 0.1, earth: 0.3, sand: 0.4, grass: 0.5, moss: 0.5, cloth: 0.5, knit: 0.5, denim: 0.5, hair: 0.5, fur: 0.5, skin: 0.5, snow: 0.9 };
export const KEEPS = Float32Array.from([UNSAID, ...MATTERS.map((m) => kept[m] ?? UNSAID)]);


export const DENSITY = 400;
export const DENSE = { snow: 100, paper: 800, leather: 900, ice: 920, water: 1000, slime: 1000, skin: 1000, plastic: 1000, rubber: 1100, earth: 1500, sand: 1600, bone: 1900, brick: 1900, glass: 2500, stone: 2600, metal: 7800 };


const YOUNG = { metal: 200, glass: 70, glow: 70, stone: 50, brick: 15, bone: 15, wood: 10, ice: 9, plastic: 2.5, paper: 2, earth: 0.05, sand: 0.05, leather: 0.1, rubber: 0.01, denim: 0.002, skin: 0.0001, snow: 0.0002, slime: 0.00001, water: 0.00001 }, LOSS = { metal: 0.0015, glass: 0.002, glow: 0.002, stone: 0.01, brick: 0.012, ice: 0.01, bone: 0.02, wood: 0.02, plastic: 0.05, paper: 0.06 };
const hardOf = (m) => Math.min(1, Math.max(0, Math.log10(((YOUNG[m] ?? 0.001) * 1e9) / 1e4) / Math.log10(2e11 / 1e4))), ringOf = (m) => 0.0022 / (LOSS[m] ?? 0.3);
export const HARD = Float32Array.from([hardOf("stone"), ...MATTERS.map(hardOf)]), RING = Float32Array.from([ringOf("stone"), ...MATTERS.map(ringOf)]);

;$run.rule=2;$module("matter/matter.js",$m,{});
