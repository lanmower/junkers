import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./names.js";$run.rule=3;

export const WEARS = ['top', 'legs', 'skirt', 'shoes', 'gloves', 'cape', 'scarf', 'belt', 'socks', 'plate', 'own', 'veil', 'band'];

const single = (w) => (!w.endsWith("s") || /(?:ss|us|is)$/.test(w) ? w : /(?:[cs]h|x|z|ss)es$/.test(w) ? w.slice(0, -2) : w.length > 3 ? w.slice(0, -1) : w);
export function plain(s) {
  const k = s.toLowerCase().replaceAll("armour", "armor");
  if (!/[^a-z0-9]/.test(k)) return single(k);
  return k.split(/[^a-z0-9]+/).filter(Boolean).map(single).join(" ").replace(/^(?:an? |the |some )?(?:pair of )?/, "");
}


export const CALLED = new Map([
  ["legs", "legs, trousers, pants, jeans, slacks, bottoms, sweatpants"], ["legs", "leggings", { fit: 0.1 }], ["legs", "tights", { fit: 0 }], ["legs", "shorts", { hem: "knee" }], ["legs", "overalls, dungarees", { top: "chest", straps: ["overall"] }], ["legs", "chaps", { open: "seat" }],
  ["top", "top, shirt, t-shirt, tshirt, tee, blouse"], ["top", "polo, polo shirt", { collar: "shirt" }], ["top", "sweater, jumper, sweatshirt, cardigan, jacket", { sleeve: "long" }], ["top", "hoodie", { sleeve: "long", hood: "down" }], ["top", "turtleneck", { sleeve: "long", neck: "high" }],
  ["top", "blazer", { sleeve: "long", neck: "v", open: 0.3, collar: "notch", close: "buttons" }], ["top", "vest, waistcoat, tank, tank top", { sleeve: "none" }], ["top", "tunic", { hem: "thigh" }], ["top", "coat", { sleeve: "long", hem: "knee" }],
  ["top", "robe", { sleeve: "long", hem: "ankle" }], ["top", "dress", { hem: "knee", flare: 0.5 }], ["top", "gown", { hem: "floor", flare: 0.5 }], ["top", "jumpsuit, coverall, boiler suit", { sleeve: "long", leg: "ankle" }],
  ["skirt", "skirt"], ["skirt", "apron", { slit: { at: "back", to: "waist" } }], ["shoes", "shoes"], ["shoes", "boots", { top: "calf" }], ["gloves", "gloves, gauntlets, mittens"], ["plate", "plate, armor, breastplate, chestplate, cuirass"],
  ["cape", "cape"], ["cape", "cloak", { front: 0.7 }], ["scarf", "scarf, shawl"], ["belt", "belt"], ["socks", "socks"], ["veil", "veil"], ["band", "band"],
].flatMap(([kind, names, is]) => names.split(", ").map((s) => [plain(s), { kind, ...is }])));

export const asCalled = (w, by, name, cut = w) => ({ ...by, ...cut, kind: by.kind, name: w.name ?? name });

;$run.rule=2;$module("avatar/names.js",$m,{});
