import{drop as $drop,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./says.js";$run.rule=3;

























export const names = ["rx", "ry", "rz", "yaw", "pitch", "roll", "hx", "hy", "hz", "hyaw", "hpitch", "hroll", "bow", "twist", "side", "nod", "turn", "tip", "wide", "tall", "shrug"];
export const C = Object.fromEntries(names.map((n, i) => [n, i]));
export const HAND = {}, FOOT = {};
["x", "y", "z", "px", "py", "pz", "thumb", "index", "middle", "ring", "little", "spread", "flex", "wag", "fx", "fy", "fz"].forEach((n, i) => { HAND[n] = i; });
["out", "up", "ahead", "toes", "yaw"].forEach((n, i) => { FOOT[n] = i; });
export const NH = 17, NF = 5, HL = names.length, HR = HL + NH, FL = HR + NH, FR = FL + NF, NC = FR + NF;





const FIST = [1, 1, 1], OPEN = [0.1, 0.03, 0.06, 0.09, 0.12, 0.3], SOFT = [0.25, 0.24, 0.3, 0.35, 0.4, 0], POINT = [0.9, 0, 1], LIMP = [0.25, 0.26, 0.32, 0.36, 0.4, 0], LAID = [0.2, 0.14, 0.18, 0.23, 0.28, 0], CLAW = [0.3, 0.4, 0.43, 0.46, 0.5, 0.6], THUMB = [0, 1, 1], SPREAD = [0, 0, 0, 0, 0, 1], TWO = [1, 0, 0, 1, 1, 0.9], THREE = [1, 0, 0, 0, 1, 0.7], FOUR = [1, 0, 0, 0, 0, 0.6], ROCK = [1, 0, 1, 1, 0, 0.3], AT = [-1, 0, 0], DOWN = [0, -1, 0], AHEAD = [0, 0, 1], SELF = [0, 0, -1];
export const PLACES = {
  down: { at: null }, up: { at: [0.16, 0.94, 0.12], grip: OPEN, faces: AHEAD }, high: { at: [0.42, 0.76, 0.28], grip: OPEN, faces: AHEAD }, wide: { at: [0.7, 0.62, 0.08], grip: OPEN, faces: AHEAD }, out: { at: [0.95, 0.06, 0.1], grip: OPEN, faces: [0, -1, 0.5] }, low: { at: [0.5, -0.76, 0.2], grip: OPEN, faces: [-0.3, -1, 0] },
  ahead: { at: [0.02, 0.0, 0.95], grip: OPEN, faces: DOWN }, behind: { on: ["behind"], grip: [0.3, 0.4, 0.5], pole: [1, 0, -0.25], faces: SELF }, across: { at: [-0.5, -0.1, 0.72], grip: OPEN, faces: DOWN }, stop: { at: [0.16, -0.42, 0.62], grip: OPEN, faces: AHEAD }, offer: { at: [0.3, -0.36, 0.62], grip: OPEN, faces: [0, 1, 0.1], flex: -12 },
  side: { at: [0.42, -0.2, 0.42], grip: SOFT, faces: [-0.6, -0.8, 0] }, beside: { at: [0.55, 0.5, 0.1], grip: FIST, pole: [0.8, -0.8, 0], faces: AHEAD }, flex: { at: [0.5, 0.5, 0.0], grip: FIST, pole: [0.75, -0.75, -0.1], flex: 30, faces: [-1, 0, 0.2] }, guard: { at: [0.02, -0.02, 0.48], grip: FIST, pole: [0.5, -1, 0], faces: [-1, 0, -0.3] }, wing: { on: ["armpit"], grip: FIST, pole: [1, 0.35, -0.2], faces: DOWN }, paw: { at: [0.06, -0.22, 0.42], grip: LIMP, pole: [0.3, -1, -0.1], flex: 62, faces: DOWN }, reach: { at: [0.1, 0.5, 0.82], grip: OPEN, faces: [0, -1, 0.4] },
  dangle: { at: [0.1, -0.85, 0.35], grip: LIMP, flex: 15, faces: [-0.5, 0, -1] }, zombie: { at: [0.0, 0.02, 0.94], grip: LIMP, flex: 35, faces: DOWN },
  hip: { on: ["hip"], pole: [0.8, 0.1, -0.9], grip: [0.15, 0.25, 0.3], faces: [-1, -0.2, 0.1] }, belly: { on: ["belly"], grip: LAID, pole: [1, -0.6, 0.1], faces: SELF }, chest: { on: ["chest"], grip: LAID, pole: [1, -0.5, 0.1], faces: SELF }, heart: { on: ["heart"], grip: LAID, pole: [1, -0.4, 0.1], faces: SELF }, shoulder: { on: ["shoulder"], grip: SOFT, pole: [0.2, -0.6, 1], faces: [0, -0.7, -1] }, elbow: { on: ["elbow"], grip: SOFT, pole: [0.8, -0.8, 0.2], faces: SELF }, neck: { on: ["neck"], grip: SOFT, pole: [0.7, -0.9, 0.5], faces: [-0.4, 0, -1] }, nape: { on: ["nape"], grip: SOFT, pole: [1, 0.35, 0.35], faces: [-0.5, 0, 1] }, chin: { on: ["chin"], tip: 0.1, grip: [0.1, 0.35, 0.8], pole: [0.5, -0.8, 0.9], faces: [-0.3, 0.2, -1] }, cheek: { on: ["cheek"], grip: OPEN, pole: [0.6, -0.8, 0.8], faces: [-1, 0, -0.5] }, mouth: { on: ["mouth"], grip: LAID, pole: [0.8, -0.8, 0.2], faces: SELF }, nose: { on: ["nose"], tip: 0.165, grip: POINT, pole: [0.6, -0.9, 0.3], faces: [-0.2, -0.3, -1] }, eyes: { on: ["eyes"], grip: OPEN, pole: [0.9, -0.5, 0.3], faces: SELF }, brow: { on: ["brow"], grip: OPEN, pole: [1, -0.15, 0.2], faces: [0, -0.5, 0.8] }, temple: { on: ["temple"], tip: 0.19, grip: POINT, pole: [1, -0.3, 0.3], faces: AHEAD }, ear: { on: ["ear"], grip: OPEN, pole: [1, 0.0, 0.2], faces: [-0.5, 0, 1] }, crown: { on: ["crown"], grip: SOFT, pole: [1, 0.1, 0.2], faces: [-0.3, -1, 0] }, back: { on: ["back"], grip: SOFT, pole: [1, 0, -0.5], faces: SELF }, thigh: { on: ["thigh"], grip: SOFT, faces: [-0.4, 0, -1] }, knee: { on: ["knee"], grip: SOFT, faces: [0, -0.5, -1] }, floor: { on: ["floor"], grip: OPEN, faces: DOWN },
  crossed: { on: ["crossed"], grip: SOFT, pole: [0.7, -0.75, 0.35], faces: [0, -0.2, -1] }, clasped: { on: ["clasped"], grip: [0.3, 0.26, 0.31, 0.36, 0.41, 0], pole: [1, -0.5, -0.3], faces: [-0.3, 0.1, -1] }, pray: { on: ["pray"], grip: OPEN, pole: [1, -0.5, 0], faces: AT }, met: { on: ["met"], grip: OPEN, pole: [0.8, -0.8, 0], faces: AT }, hug: { on: ["hug"], grip: SOFT, pole: [0.4, -0.5, 1], faces: [0, -0.2, -1] },
};


const LOOSE = [0.2, 0.02, 0.05, 0.1, 0.16, 0.8];
export const WAVED = { wide: { at: [0.47, 0.28, 0.28], pole: [0.452, -0.181, 0.21] }, high: { at: [0.4, 0.17, 0.3], pole: [0.385, -0.289, 0.222] }, up: { at: [0.51, 0.42, 0.23], pole: [0.496, -0.046, 0.181] }, ahead: { at: [0.175, 0.085, 0.42], pole: [0.158, -0.375, 0.34] }, beside: { at: [0.385, 0.085, 0.145], pole: [0.369, -0.375, 0.065] }, out: { at: [0.54, 0.42, 0.11], pole: [0.526, -0.046, 0.046] } };

export const SHAPES = { thumb: THUMB, point: POINT, open: OPEN, spread: SPREAD, loose: LOOSE, side: AT, ahead: AHEAD };

const AS = { hips: "hip", waist: "hip", akimbo: "hip", side: "side", sides: "down", rest: "down", relaxed: "down", overhead: "up", sky: "up", raised: "up", front: "ahead", forward: "ahead", forwards: "ahead", tummy: "belly", stomach: "belly", gut: "belly", lips: "mouth", glasses: "nose", face: "eyes", eye: "eyes", forehead: "brow", salute: "brow", visor: "brow", head: "crown", hat: "crown", top: "crown", hair: "crown", "back-of-head": "nape", throat: "neck", collar: "neck", lapels: "chest", jaw: "chin", beard: "chin", cheeks: "cheek", ears: "ear", lower: "back", rear: "back", thighs: "thigh", legs: "thigh", pockets: "thigh", pocket: "thigh", knees: "knee", ground: "floor", toes: "floor", feet: "floor", folded: "crossed", together: "clasped", prayer: "pray", palms: "pray", v: "wide", y: "wide", t: "out", level: "out", spread: "out", open: "out", muscle: "flex", biceps: "flex", bicep: "flex", flexed: "flex", boxing: "guard", fists: "guard", wings: "wing", chicken: "wing", paws: "paw", begging: "paw", limp: "dangle", hanging: "dangle", halt: "stop", "palm-out": "stop", give: "offer", present: "offer", serve: "offer", shoulders: "shoulder", elbows: "elbow", opposite: "shoulder", breast: "chest" };

const SIGNS = ["peace", "victory", "rock", "horns", "one", "two", "three", "four", "five"];
const GRIPS = { fist: FIST, fists: FIST, open: OPEN, flat: OPEN, splayed: SPREAD, spread: SPREAD, peace: TWO, victory: TWO, rock: ROCK, horns: ROCK, one: POINT, two: TWO, three: THREE, four: FOUR, five: SPREAD, palm: OPEN, palms: OPEN, point: POINT, pointing: POINT, finger: POINT, fingers: OPEN, claw: CLAW, claws: CLAW, clawed: CLAW, limp: LIMP, thumb: THUMB, thumbs: THUMB };


const num = (w) => /^x?\d+(\.\d+)?x?$/.test(w) ? parseFloat(w.replace(/x/g, "")) : NaN;

export function read(lines) {
  const beats = [], unread = [];
  for (const raw of lines) {
    let line = String(raw).toLowerCase().trim(); if (!line) continue;
    let at = NaN; const m = /^(\d*\.?\d+)\s*s?\b[:,]?\s*/.exec(line); if (m) { at = parseFloat(m[1]); line = line.slice(m[0].length); }
    const b = { at, s: 0.7, hands: {}, grips: {}, set: {}, feet: { left: {}, right: {} }, osc: [], leap: 0, spin: 0, flip: 0, quick: 0, slow: false, rest: false, last: null };
    for (const part of line.split(/[,;+]| then | and /)) { const p = part.trim(); if (p && !say(b, p)) unread.push(p); }
    beats.push(b);
  }
  
  beats.forEach((b, i) => { if (isNaN(b.at)) b.at = i === 0 ? 0 : beats[i - 1].at + 0.8; if (i > 0 && b.at < beats[i - 1].at + 0.12) b.at = beats[i - 1].at + 0.12; });
  beats.forEach((b, i) => { b.s = i + 1 < beats.length ? Math.min(4, beats[i + 1].at - b.at) : Math.max(0.7, ...b.osc.map((o) => (isNaN(o.count) ? 0.9 : Math.min(2.4, o.count / (o.rate ?? 2) + 0.15))), b.leap ? 0.85 * (b.leaps ?? 1) : 0, b.spin ? 0.8 * Math.abs(b.spin) : 0, b.fall ? 1.1 : 0, b.freeze ? 1.1 : 0, b.sits ? 3 : 0, b.slow ? 1.2 : 0); });
  
  let sits = false; for (const b of beats) { sits = b.sits === true || (sits && !(b.rest || b.leap || b.spin || b.flip || b.fall || b.go || b.set.hy !== undefined)); b.sits = sits; if (sits && b.osc.length === 0) for (const s of ["left", "right"]) if (["knee", "thigh"].includes(b.hands[s]?.place)) $drop(b.hands, s); }
  return { beats, unread };
}
const SIDE = { left: 1, right: -1 };
function amountOf(words) { let a = 1; for (let i = words.length - 1; i >= 0; i--) { const w = words[i]; let hit = true; if (w === "little" || w === "slightly" || w === "slight" || w === "bit" || w === "small" || w === "tiny" || w === "softly" || w === "gently") a = 0.5; else if (w === "lot" || w === "far" || w === "deep" || w === "deeply" || w === "big" || w === "huge" || w === "hard" || w === "wildly" || w === "full" || w === "fully") a = 1.6; else if (w === "a" || w === "the" || w === "to" || w === "on" || w === "at" || w === "in" || w === "his" || w === "her" || w === "their" || w === "its" || w === "with" || w === "of" || w === "over" || w === "very" || w === "it" || w === "into" || w === "from" || w === "behind-the") hit = true; else hit = false; if (hit) words.splice(i, 1); } return a; }
const STEPWORDS = [[/\btwo step\b/, "beat"], [/\bstep touch\b/, "touch"], [/\bgrapevine\b/, "vine"], [/\bkick steps?\b/, "kick"], [/\bhigh knees\b/, "knees"], [/\bheel steps?\b/, "heels"], [/\bbox steps?\b/, "cross"], [/\brunning man\b/, "run"], [/\btwist feet\b/, "twist"]];

function say(b, p) {
  p = p.replace(/back of (the |his |her |their )?(head|neck)/, "nape").replace(/top of (the |his |her |their )?head/, "crown").replace(/small of (the |his |her |their )?back/, "back").replace(/thumbs? up/, "thumb").replace(/\b(peace|victory|rock|horns?)( sign| fingers| on)\b/, (m, w) => `hand ${w === "horn" ? "horns" : w}`).replace(/\b([1-5]|one|two|three|four|five) fingers?\b/, (m, n) => `hand ${["one", "two", "three", "four", "five"][n - 1] ?? n}`).replace(/palm out/, "stop").replace(/jazz hands/, "both hands wide wiggle");
  const words = p.replace(/[^a-z0-9.\- ]/g, " ").split(/\s+/).filter(Boolean), whole = words.join(" "), amt = amountOf(words); let count = NaN; for (let i = words.length - 1; i >= 0; i--) { const n = num(words[i]); if (!isNaN(n)) { count = n; words.splice(i, 1); } }
  let side = null; for (let i = words.length - 1; i >= 0; i--) if (words[i] === "left" || words[i] === "right" || words[i] === "both") { if (side === null || words[i] !== "both") side = words[i]; }
  const has = (...ws) => ws.some((w) => words.includes(w)), S = side === "right" ? -1 : 1;
  const sides = side === "left" ? ["left"] : side === "right" ? ["right"] : ["left", "right"];
  let known = false; const set = (k, v) => { b.set[k] = v; known = true; }, osc = (o) => { b.osc.push({ count, amt, side, ...o }); known = true; };
  if (has("slow", "slowly")) { b.slow = true; known = true; } if (has("snap", "suddenly", "sudden", "fast", "quick", "quickly", "sharp", "sharply")) { b.quick = 1; known = true; }
  if (has("rest", "relax", "stand") && words.length <= 2 && !has("hand", "hands", "arm", "arms")) { b.rest = true; return true; }
  if (has("freeze", "hold", "pause", "still", "wait")) { b.freeze = true; known = true; }
  
  
  if (words.length === 1 && GRIPS[words[0]] && b.last) { for (const s of b.last) b.grips[s] = GRIPS[words[0]]; return true; }
  if (words.length === 0) return true;
  if (b.leap && (words[0] === "tuck" || words[0] === "tucked")) { b.tuck = true; return true; } if (b.leap && words[0] === "spread") { b.star = true; return true; }
  
  const way = STEPWORDS.find(([is]) => is.test(whole)); if (way) { osc({ kind: "steps", way: way[1] }); return true; }
  if (has("settle", "settles")) { b.settle = amt; known = true; }
  const isHand = has("hand", "hands", "arm", "arms", "fist", "fists", "palm", "palms", "finger", "fingers", "paw", "paws", "elbow", "elbows", "thumb", "thumbs", "wing", "wings");
  if (isHand) {
    let place = null, grip = null;
    for (const w of words) { const k = PLACES[w] ? w : AS[w]; if (k && !["hand", "hands", "arm", "arms", "palm", "palms", "finger", "fingers", "fist", "thumb", "thumbs"].includes(w) && !(w === "left" || w === "right")) { if (w === "fists" && place) continue; if (w === "open" || w === "limp" || w === "side" || w === "spread") { if (place) continue; } place = k; } }
    for (const w of words) if (GRIPS[w] && !["hand", "palms"].includes(w) && !(grip && /^(finger|palm)s?$/.test(w))) grip = GRIPS[w]; if (has("point", "pointing")) grip = POINT;
    if (has("point", "pointing") && place === null) place = "ahead"; if (place === null && has(...SIGNS)) place = "beside";
    for (const w of words) if (["crossed", "clasped", "pray", "hug"].includes(AS[w] ?? w)) place = AS[w] ?? w;
    const to = has("crossed", "folded", "clasped", "together", "pray", "prayer", "hug") ? ["left", "right"] : sides;
    for (const s of to) { if (place) b.hands[s] = { place, amt, mirror: has("across") }; if (grip) b.grips[s] = grip; }
    if (place || grip) { known = true; b.last = to; }
  }
  if (words.length === 1 && b.last && PLACES[words[0]] && !known) { for (const s of b.last) b.hands[s] = { place: words[0], amt }; return true; }
  const h = sides;
  
  if (has("wave", "waves", "waving") && side === null && !isHand && b.last) { osc({ kind: "wave", hands: b.last, rate: 2.6 }); }
  else if (has("wave", "waves", "waving")) { for (const s of h) if (side !== null || isHand || h.length) if (!b.hands[s] && side !== null) b.hands[s] = { place: "wide", amt }; if (side === null && !isHand) { b.hands.right ??= { place: "wide", amt }; osc({ kind: "wave", hands: ["right"], rate: 2.6 }); } else osc({ kind: "wave", hands: h, rate: 2.6 }); }
  if (has("wag", "wags", "wagging")) { const hs = side === null ? ["right"] : h; for (const s of hs) { b.hands[s] ??= { place: "high", amt }; b.grips[s] ??= POINT; } osc({ kind: "wave", hands: hs, rate: 2.2, small: 0.6 }); }
  if (has("clap", "claps", "clapping")) { for (const s of ["left", "right"]) b.hands[s] ??= { place: "met", amt: 1 }; b.grips.left ??= OPEN; b.grips.right ??= OPEN; osc({ kind: "clap", hands: ["left", "right"], rate: 3 }); }
  if (has("pump", "pumps", "pumping", "shake-fist", "punch", "punches")) { const hs = h; for (const s of hs) { b.hands[s] ??= { place: "guard", amt }; b.grips[s] ??= FIST; } osc({ kind: has("punch", "punches") ? "punch" : "pump", hands: hs, rate: 2.6, turns: hs.length === 2 && has("alternate", "alternating", "punch", "punches") }); }
  if (has("slap", "slaps", "pat", "pats", "tap", "taps", "thump", "thumps", "beat", "drum", "drums", "knock", "pound", "pounds", "bang", "scratch", "scratches", "rub", "rubs", "stroke", "strokes", "fiddle", "adjust", "polish", "wipe", "brush", "dust", "knead", "type", "typing", "massage") && !has("foot", "feet", "toe", "toes", "heel")) { const soft = has("scratch", "scratches", "rub", "rubs", "stroke", "strokes", "fiddle", "adjust", "polish", "wipe", "brush", "dust"); if (isHand || side !== null || !has("knock")) { let place = null; for (const w of words) { const k = PLACES[w] ? w : AS[w]; if (k && w !== "left" && w !== "right") place = k; } const hs = side === null && !has("hands", "both", "fists") ? ["right"] : h; if (place) for (const s of hs) b.hands[s] ??= { place, amt }; osc({ kind: soft ? "rub" : "tap", hands: hs, rate: soft ? 2.4 : 3.2, turns: has("drum", "drums", "type", "typing", "knead", "alternate") && hs.length === 2 }); } }
  if (has("flap", "flaps", "flapping")) { for (const s of h) b.hands[s] ??= { place: "wing", amt }; osc({ kind: "flap", hands: h, rate: 3.2 }); }
  if (has("circle", "circles", "swirl", "stir", "wind", "paddle", "pedal") && isHand) osc({ kind: "circle", hands: h, rate: 1.6, turns: h.length === 2 });
  const mine = !isHand && side === null && b.last ? b.last : h;
  if (has("wiggle", "wiggles", "flutter", "flutters", "jazz", "tickle") && (isHand || !has("hips", "hip", "toes"))) osc({ kind: "wiggle", hands: mine, rate: 4 });
  if (has("swing", "swings", "swinging") && (isHand || words.length === 1)) osc({ kind: "swing", hands: mine, rate: 1.3, turns: true });
  if (has("chop", "chops", "saw") && isHand) osc({ kind: "pump", hands: h, rate: 2 });
  
  if (has("look", "looks", "gaze", "stare", "head", "eyes", "chin", "nose") && !isHand) {
    if (has("up") || (has("chin") && has("up", "out", "high"))) set("nod", -0.42 * amt); if (has("down")) set("nod", 0.48 * amt); if (has("back") && has("head")) set("nod", -0.75 * amt); if (has("ahead", "forward", "front")) { set("nod", 0); set("turn", 0); } if (has("behind") || (has("back") && !has("head"))) set("turn", 1.15 * (side === "right" ? -1 : 1));
    if (has("tilt", "tilts", "tip", "cock", "cocked", "tilted")) set("tip", (side === "left" ? -1 : 1) * 0.34 * amt); else if (side !== null && side !== "both") set("turn", S * 0.75 * amt); if (has("away")) set("turn", S * 1.0 * amt);
  }
  if (has("nod", "nods", "nodding")) osc({ kind: "nod", rate: 2.2 });
  if (has("headbang", "bang") && !isHand) osc({ kind: "nod", rate: 2.4, big: 2.2 });
  if ((has("shake", "shakes", "shaking", "no") && has("head")) || (words.length === 1 && has("no"))) osc({ kind: "no", rate: 1.9 });
  if (has("roll", "rolls") && has("head", "neck")) osc({ kind: "headroll", rate: 0.8 });
  
  if (has("bow", "bows", "bend", "bends") && !has("knees", "knee")) { set("bow", 0.5 * amt); b.set.hpitch ??= 0.6 * amt; b.set.hz ??= -0.17 * amt; b.set.nod ??= 0.2; }
  if (has("double", "doubled", "fold", "folds", "slumped-over", "keel")) if (!isHand) { const a = Math.min(amt, 1.2); set("bow", 0.85 * a); b.set.hpitch ??= 0.5 * a; b.set.hz ??= -0.14 * a; b.sink = -0.1; }
  if (has("lean", "leans", "tilt", "tip", "recoil") && !has("head")) { if (has("back", "backward", "backwards", "recoil")) { set("bow", -0.42 * amt); b.set.hz ??= 0.08 * amt; } else if (has("forward", "ahead", "in", "front")) { set("bow", 0.42 * amt); b.set.hz ??= -0.05 * amt; } else if (side !== null && side !== "both") { set("side", -S * 0.36 * amt); b.set.hx ??= -S * 0.06 * amt; } }
  if (has("twist", "twists", "swivel") && !has("hips")) set("twist", S * 0.7 * amt);
  if (has("hunch", "hunched", "stoop", "stooped", "cower", "shrink", "curl", "curled")) { set("bow", 0.4 * amt); set("shrug", 0.7 * amt); b.set.nod ??= -0.05; b.sink = -0.05 * amt; }
  if (has("slump", "slumps", "sag", "sags", "droop", "deflate", "slouch", "slouched", "melt")) { set("bow", 0.32 * amt); set("nod", 0.5 * amt); b.sink = -0.07 * amt; b.set.shrug ??= -0.4; }
  if (has("puff", "puffed", "proud", "strut") || (has("chest", "belly") && has("out", "up", "puffed", "forward") && !isHand)) { set("bow", -0.2 * amt); b.set.shrug ??= 0.15; b.set.nod ??= -0.1; }
  if (has("shrug", "shrugs", "shoulders") && !isHand) { if (has("shimmy", "shake", "bounce", "roll")) osc({ kind: has("roll") ? "shrugs" : "shimmy", rate: has("roll") ? 1 : 3.2 }); else { set("shrug", has("down", "drop") ? -0.5 : 1 * amt); if (has("shrug", "shrugs")) { for (const s of ["left", "right"]) b.hands[s] ??= { place: "offer", amt: 1.15 }; } } }
  if (has("shimmy", "shimmies")) osc({ kind: "shimmy", rate: 3.2 });
  if (has("heave", "laugh", "chuckle", "giggle", "sob", "pant", "breathe", "cough", "hiccup")) osc({ kind: "heave", rate: has("giggle", "chuckle") ? 5 : has("breathe", "pant") ? 1.2 : 4 });
  if (has("shake", "shakes", "tremble", "trembles", "shiver", "quiver", "vibrate", "jitter", "shudder", "rattle", "buzz") && !has("head", "hips", "hip") && !isHand) osc({ kind: "tremble", rate: 9 });
  if (has("shake", "shakes", "shaking", "tremble", "trembling") && isHand) osc({ kind: "pump", hands: h, rate: 4 });
  if (has("wobble", "wobbles", "jiggle", "jiggles", "teeter", "totter")) osc({ kind: "wobble", rate: 2 });
  if (has("sway", "sways", "rock", "rocks") && !has("hips", "hip")) osc({ kind: "sway", rate: 0.9, fore: has("back", "heel", "forward", "heels") });
  if (has("bounce", "bounces", "bob", "bobs", "bouncing") && !isHand) osc({ kind: "bounce", rate: 2.2 });
  
  if (has("hips", "hip") && !isHand) { if (has("sway", "sways", "shake", "wiggle", "swing", "shakes", "swings", "wag")) osc({ kind: "hips", rate: has("shake", "wiggle", "wag") ? 2.6 : 1.5 }); else if (has("circle", "circles", "grind", "roll", "swirl")) osc({ kind: "hipcircle", rate: 1.1 }); else if (has("thrust", "thrusts", "pump")) osc({ kind: "thrust", rate: 2 }); else if (has("ahead", "forward", "out") && side === null) set("hz", 0.14 * amt); else if (has("back")) { set("hz", -0.16 * amt); b.set.bow ??= 0.3; } else if (side !== null && side !== "both") { set("hx", S * 0.13 * amt); b.set.hroll ??= S * 0.2 * amt; b.set.side ??= S * 0.16 * amt; } }
  if (has("thrust", "thrusts") && !has("hips", "hip") && !isHand) osc({ kind: "thrust", rate: 2 });
  
  if (has("crouch", "crouches", "duck", "dip", "sink", "sinks", "plie", "bend") && (has("crouch", "crouches", "duck", "dip", "sink", "sinks", "plie") || has("knees", "knee"))) { set("hy", -0.3 * amt); b.set.bow ??= 0.2; b.set.hz ??= -0.06; }
  if (has("squat", "squats")) { set("hy", -0.52 * Math.min(amt, 1.2)); b.set.bow ??= 0.35; b.set.hz ??= -0.14; b.feet.left.out ??= 0.1; b.feet.right.out ??= 0.1; b.feet.left.yaw ??= 0.5; b.feet.right.yaw ??= -0.5; }
  if (has("sit", "sits")) { b.sits = true; known = true; }
  if (has("kneel", "kneels", "knee") && (has("kneel", "kneels") || has("down"))) { set("hy", -0.47); const k = side === "left" ? "left" : "right", o = k === "left" ? "right" : "left"; b.feet[k].ahead ??= -0.46; b.feet[k].up ??= 0.03; b.feet[k].toes ??= 1.2; b.feet[o].ahead ??= 0.22; known = true; }
  if (has("tiptoe", "tiptoes", "tip-toe")) { set("hy", 0.1 * amt); for (const s of ["left", "right"]) { b.feet[s].up ??= 0.1 * amt; b.feet[s].toes ??= 0.75; } }
  if (has("wide") && has("stance", "feet", "legs", "stand")) { for (const s of ["left", "right"]) { b.feet[s].out ??= 0.18 * amt; b.feet[s].yaw ??= SIDE[s] * 0.3; } b.sink = -0.05 * amt; known = true; }
  if (has("feet", "heels", "legs", "knees") && has("together", "pressed") && !isHand) { for (const s of ["left", "right"]) { if (has("toes")) b.feet[s].yaw ??= -SIDE[s] * 0.4; b.feet[s].out ??= -0.07; } known = true; }
  if (/toes? in|pigeon/.test(whole)) { for (const s of ["left", "right"]) b.feet[s].yaw = -SIDE[s] * 0.5; known = true; }
  if (/toes? out/.test(whole)) { for (const s of ["left", "right"]) b.feet[s].yaw = SIDE[s] * 0.6; known = true; }
  if (has("cross", "crossed") && has("legs", "feet", "ankles")) { b.feet.left.out = -0.16; b.feet.left.ahead = 0.1; b.feet.right.out = -0.05; known = true; }
  if (has("lunge", "lunges")) { const s = side === "left" ? "left" : "right", o = s === "left" ? "right" : "left"; set("hy", -0.24 * amt); b.feet[s].ahead ??= 0.5 * amt; b.feet[o].ahead ??= -0.36 * amt; b.feet[o].toes ??= 0.7; b.feet[o].up ??= 0.06; b.set.hz ??= 0.05; }
  if (has("curtsy", "curtsey", "curtsies")) { set("hy", -0.26 * amt); b.feet.right.ahead ??= -0.36; b.feet.right.out ??= -0.2; b.feet.right.toes ??= 0.8; b.feet.right.up ??= 0.07; b.set.nod ??= 0.3; for (const s of ["left", "right"]) b.hands[s] ??= { place: "low", amt: 1 }; }
  if (has("foot", "leg", "knee") && has("up", "lift", "lifts", "raise", "raised") && !has("down")) { const s = side === "left" ? "left" : "right", o = s === "left" ? -1 : 1; b.feet[s].up = 0.36 * amt; b.feet[s].ahead ??= 0.14 * amt; b.feet[s].toes ??= 0.5; b.set.hx ??= o * 0.09; b.set.side ??= -o * 0.06; known = true; }
  if (has("kick", "kicks")) { const s = side === "left" ? "left" : "right", back = has("back", "behind"), out = has("out", "side"); osc({ kind: "kick", foot: s, back, out, once: true }); }
  if (has("stomp", "stomps", "stamp", "stamps", "march", "marches", "marching", "run", "runs", "trot") && !isHand) osc({ kind: "stomp", feet: side === "left" ? ["left"] : side === "right" ? ["right"] : ["left", "right"], rate: has("run", "runs") ? 3 : has("march", "marches") ? 1.7 : 2 });
  if (has("tap", "taps", "tapping") && has("foot", "feet", "toe", "toes", "heel")) osc({ kind: "foottap", feet: [side === "left" ? "left" : "right"], rate: 3 });
  if (has("shuffle", "shuffles", "waddle", "waddles") && !isHand) osc({ kind: "waddle", rate: 2 });
  if (has("step", "steps", "slide", "slides", "glide", "glides", "stagger", "staggers", "stumble", "scoot", "dash", "back-away", "drift", "drifts", "dart", "darts") && !isHand) { const far = 0.34 * amt * (has("dash", "dart", "darts") ? 1.8 : 1), slide = has("slide", "slides", "glide", "glides", "drift", "drifts"); const go = { x: 0, z: 0 }; if (has("back", "backward", "backwards", "away")) go.z = -far; else if (has("forward", "ahead", "forwards", "in", "closer")) go.z = far; else if (side !== null && side !== "both") go.x = S * far; else go.x = far * 0.6; b.go = { ...go, slide, steps: isNaN(count) ? 1 : count }; known = true; }
  if (has("knock", "knocks", "knocking") && has("knees", "knee")) osc({ kind: "knees", rate: 4 });
  
  if (has("jump", "jumps", "leap", "leaps", "spring", "springs", "launch", "explode", "hop", "hops")) { b.leap = (has("hop", "hops") ? 0.16 : 0.42) * amt; if (!isNaN(count)) b.leaps = count; if (has("star", "x", "spread")) b.star = true; if (has("back", "ahead", "forward", "left", "right") && !isHand) b.go ??= { x: has("left") ? 0.3 : has("right") ? -0.3 : 0, z: has("back") ? -0.35 : has("ahead", "forward") ? 0.35 : 0, slide: true, steps: 1 }; if (has("tuck", "tucked")) b.tuck = true; known = true; }
  if (has("spin", "spins", "twirl", "twirls", "pirouette", "whirl")) { b.spin = S * (isNaN(count) ? 1 : count); known = true; }
  if (has("flip", "flips", "somersault", "backflip")) { b.flip = has("back", "backflip", "backward") ? -1 : 1; b.leap = Math.max(b.leap, 0.6); known = true; }
  if (has("turn", "turns", "turned", "face", "pivot", "swivel") && !has("head", "around-the") && !isHand && !has("hips")) { set("yaw", has("around", "away", "back", "behind") ? S * 2.6 : has("sideways", "side") ? S * 1.3 : has("front", "ahead", "forward") ? 0 : S * 0.8 * amt); }
  if (has("fall", "falls", "flop", "flops", "faint", "faints", "collapse", "topple", "topples", "lie", "lies", "splat", "drop", "drops", "faceplant", "keel") && !isHand) { b.fall = has("forward", "face", "front", "faceplant") ? 1 : has("side") || (side !== null && side !== "both") ? S * 2 : -1; known = true; }
  if (has("float", "floats", "hover", "hovers", "rise", "rises", "levitate") && !isHand) { set("ry", 0.3 * amt); for (const s of ["left", "right"]) b.feet[s].toes ??= 0.7; }
  if (has("stretch", "stretches", "tall", "grow", "elongate") && !isHand) set("tall", 0.16 * amt);
  if (has("squash", "squashes", "flatten", "compress", "compresses", "squish", "shrink", "splat") && !isHand) { set("tall", -0.22 * amt); b.sink = -0.12 * amt; }
  return known;
}

;$run.rule=2;$module("avatar/says.js",$m,{});
