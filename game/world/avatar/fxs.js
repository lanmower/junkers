import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fxs.js";$run.rule=3;


export const FXS = ["gel", "steam", "smoke", "fire", "water", "bubbles", "slime", "ice", "wisps", "embers", "sparks", "frost", "snow", "leaves", "petals", "hearts", "stars", "notes", "lightning", "aura", "glow", "shadow", "dust", "rain"];
export const FX = Object.fromEntries(FXS.map((k, i) => [k, i]));

export const FXSOLID = { gel: 1, water: 1, slime: 1, ice: 1 }, FXRISES = { steam: 1, smoke: 1, dust: 1, fire: 1, embers: 1 };
export const FXWHOLE = { aura: 1, wisps: 1, glow: 1, shadow: 1, frost: 1, snow: 1, lightning: 1, rain: 1 };

function named(n) { n = n.replace(/steampunk/g, ""); return (/goggles|glasses|visor|helmet/.test(n) ? null : /lightning|electric|\barcs?\b|plasma|tesla/.test(n) ? "lightning" : /bubble|fizz/.test(n) ? "bubbles" : /slime|goo(ey)?\b|jelly|ooze|\bblob/.test(n) ? "slime" : /\bice\b|icicle|frozen|crystal/.test(n) ? "ice" : /frost|cold breath|chill/.test(n) ? "frost" : /flame|fire|blaze|burning|inferno|torch|comet/.test(n) ? "fire" : /ember|cinder/.test(n) ? "embers" : /smoke(?!d)|smog|fumes|exhaust|soot/.test(n) ? "smoke" : /steam|vapou?r|cloud|mist|\bfog\b|breath/.test(n) ? "steam" : /\brain\b|rainfall/.test(n) ? "rain" : /water|splash|fountain|stream|river|\bwave|\btears?\b|drool|drip/.test(n) ? "water" : /shadow|darkness|void/.test(n) ? "shadow" : /\baura/.test(n) ? "aura" : /stardust|sparkle|glitter|twinkle/.test(n) ? "stars" : /\bsparks?\b/.test(n) ? "sparks" : /\bsnow(flakes?|fall)?\b/.test(n) ? "snow" : /wisp|spectral|spirit|ecto|\bsoul|haunt|ghost|phantom|magic|energy|mana\b|aether/.test(n) ? "wisps" : /glow/.test(n) ? "glow" : /\bdust|sand storm/.test(n) ? "dust" : null); }

export function fxOf(name, matter, clear) {
  const hit = named(String(name).toLowerCase());
  return clear ? hit ?? "gel" : matter === "glow" && (hit === "fire" || hit === "lightning" || hit === "embers" || hit === "wisps" || hit === "glow") ? hit : null;
}

;$run.rule=2;$module("avatar/fxs.js",$m,{});
