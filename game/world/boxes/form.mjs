import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./form.mjs";$run.rule=3;






export const WORDS = ["", "auto", "none", "normal", "content", "min-content", "max-content", "fit-content"], EXPR = 16;
export const NONE = 2, MIN_CONTENT = 5, MAX_CONTENT = 6, Z_AUTO = -0x80000000;







export const INK = 1, SIZE = 2, FLOW = 4, SHAPED = 8, ORDER = 16, HAND = 32, PLACED = 128, UNDER = 256, LETTERS = 512, FADE = 1024, HUE = 2048, MOVE = 4096;


export const MEDIA = "@media", CURRENT = -1, HOLE = "\ue000", SPAN = 0x10000;

const ALIGN = "normal stretch center start end flex-start flex-end self-start self-end baseline left right space-between space-around space-evenly auto";
const LINE = "none hidden solid dashed dotted double groove ridge inset outset";



const sides = (pre, post, how, where, init, reach, words) => ["top", "right", "bottom", "left"].map((s) => [pre + s + post, how, where, init, 0, reach, words]);
const corners = ["top-left", "top-right", "bottom-right", "bottom-left"];
export const TABLE = [
  ["display", "K", 0, "block", 0, SIZE | FLOW | ORDER, "none block inline inline-block flex inline-flex grid inline-grid flow-root"],
  
  ["position", "K", 0, "static", 0, SIZE | FLOW | ORDER, "static relative absolute fixed"],
  
  ["will-change", "I", 0, 0, 0, PLACED],
  ["box-sizing", "K", 0, "border-box", 0, SIZE | FLOW, "border-box content-box"],
  
  ["overflow-x", "K", 1, "visible", 0, SIZE | FLOW | INK | UNDER | HAND, "visible hidden clip scroll auto"],
  ["overflow-y", "K", 1, "visible", 0, SIZE | FLOW | INK | UNDER | HAND, "visible hidden clip scroll auto"],
  ...sides("", "", "L", 0, "auto", FLOW),
  ["width", "L", 0, "auto", 0, SIZE | FLOW], ["height", "L", 0, "auto", 0, SIZE | FLOW],
  ["min-width", "L", 0, "auto", 0, SIZE | FLOW], ["min-height", "L", 0, "auto", 0, SIZE | FLOW],
  ["max-width", "L", 0, "none", 0, SIZE | FLOW], ["max-height", "L", 0, "none", 0, SIZE | FLOW],
  
  ["margin-top", "L", 0, 0, 0, FLOW], ["margin-right", "L", 0, 0, 0, SIZE | FLOW], ["margin-bottom", "L", 0, 0, 0, FLOW], ["margin-left", "L", 0, 0, 0, SIZE | FLOW],
  ...sides("padding-", "", "L", 0, 0, SIZE | FLOW),
  
  ...sides("border-", "-width", "N", 1, 3, SIZE | FLOW | INK | UNDER),
  ...sides("border-", "-style", "K", 1, "none", SIZE | FLOW | INK, LINE),
  ["row-gap", "L", 0, "normal", 0, SIZE], ["column-gap", "L", 0, "normal", 0, SIZE],
  ["flex-direction", "K", 0, "row", 0, SIZE, "row row-reverse column column-reverse"],
  ["flex-wrap", "K", 0, "nowrap", 0, SIZE, "nowrap wrap wrap-reverse"],
  ["flex-grow", "N", 0, 0, 0, FLOW], ["flex-shrink", "N", 0, 1, 0, FLOW], ["flex-basis", "L", 0, "auto", 0, FLOW],
  ["order", "I", 0, 0, 0, FLOW | ORDER], ["z-index", "Z", 0, Z_AUTO, 0, ORDER], ["aspect-ratio", "N", 0, 0, 0, SIZE | FLOW],
  ["align-items", "K", 0, "normal", 0, SIZE, ALIGN], ["align-self", "K", 0, "auto", 0, FLOW, ALIGN], ["align-content", "K", 0, "normal", 0, SIZE, ALIGN],
  ["justify-items", "K", 0, "normal", 0, SIZE, ALIGN], ["justify-self", "K", 0, "auto", 0, FLOW, ALIGN], ["justify-content", "K", 0, "normal", 0, SIZE, ALIGN],
  ["grid-template-columns", "S", 0, "none", 0, SIZE], ["grid-template-rows", "S", 0, "none", 0, SIZE],
  ["grid-auto-columns", "S", 0, "auto", 0, SIZE], ["grid-auto-rows", "S", 0, "auto", 0, SIZE],
  ["grid-auto-flow", "K", 0, "row", 0, SIZE, "row"],
  
  ["grid-column-start", "I", 0, 0, 0, FLOW], ["grid-column-end", "I", 0, 0, 0, FLOW], ["grid-row-start", "I", 0, 0, 0, FLOW], ["grid-row-end", "I", 0, 0, 0, FLOW],
  
  ["font-family", "S", 0, "sans-serif", 1, SHAPED | SIZE | FLOW], ["font-size", "N", 0, 16, 1, SHAPED | SIZE | FLOW],
  ["font-style", "K", 0, "normal", 1, SHAPED | SIZE | FLOW, "normal italic oblique"], ["font-weight", "N", 0, 400, 1, SHAPED | SIZE | FLOW],
  
  ["line-height", "L", 0, "normal", 1, SHAPED | SIZE | FLOW], ["letter-spacing", "N", 0, 0, 1, SHAPED | SIZE | FLOW], ["word-spacing", "N", 0, 0, 1, SHAPED | SIZE | FLOW],
  ["white-space", "K", 0, "normal", 1, SHAPED | SIZE | FLOW, "normal nowrap pre pre-wrap pre-line"],
  ["word-break", "K", 0, "normal", 1, SHAPED | SIZE | FLOW, "normal break-all keep-all break-word"],
  ["overflow-wrap", "K", 0, "normal", 1, SHAPED | SIZE | FLOW, "normal break-word anywhere"],
  ["text-align", "K", 0, "start", 1, SHAPED, "start end left right center"],
  
  ["direction", "K", 0, "ltr", 1, SHAPED | SIZE | FLOW, "ltr rtl"],
  ["text-transform", "K", 0, "none", 1, SHAPED | SIZE | FLOW, "none uppercase lowercase capitalize"],
  ["text-overflow", "K", 0, "clip", 0, SHAPED, "clip ellipsis"],
  
  ["-webkit-text-stroke", "S", 0, "none", 1, 0],
  
  ["color", "C", 1, 0xffffffff, 1, HUE], ["background-color", "C", 1, 0, 0, HUE],
  
  ["background-image", "S", 1, "none", 0, INK | ORDER],
  ...sides("border-", "-color", "C", 1, CURRENT, HUE),
  ...corners.flatMap((c) => [["border-" + c + "-radius", "L", 1, [0, 0], 0, INK | UNDER], ["border-" + c + "-radius-y", "L", 1, null, 0, INK | UNDER]]),
  ["border-image-source", "S", 1, "none", 0, INK | ORDER],
  ["box-shadow", "S", 1, "none", 0, INK | ORDER], ["text-shadow", "S", 1, "none", 1, LETTERS | ORDER],
  
  ["clip-path", "S", 1, "none", 0, INK | UNDER | HAND],
  
  ["filter", "S", 1, "none", 0, INK | ORDER],
  
  ["hued", "S", 1, "none", 1, INK | LETTERS],
  
  ["backdrop-filter", "S", 1, "none", 0, INK | ORDER],
  
  ["caret-color", "C", 1, CURRENT, 0, HUE],
  ["text-decoration-line", "I", 1, 0, 0, SHAPED | LETTERS | ORDER], ["text-decoration-color", "C", 1, CURRENT, 0, HUE],
  
  ["image-rendering", "K", 0, "auto", 1, INK, "auto pixelated crisp-edges"],
  ["opacity", "N", 1, 1, 0, FADE], ["visibility", "K", 1, "visible", 1, INK | LETTERS | HAND, "visible hidden collapse"],
  ["pointer-events", "K", 1, "auto", 1, HAND, "auto none"], ["cursor", "S", 1, "auto", 1, HAND],
  ["user-select", "K", 1, "auto", 0, HAND, "auto none text all"], ["touch-action", "K", 1, "auto", 0, HAND, "auto none manipulation pan-x pan-y"],
  ["transform-origin", "L", 1, [["%", 50], ["%", 50]], 0, MOVE], ["transform-origin-y", "L", 1, null, 0, MOVE],
  
  ["translate", "L", 1, [0, 0], 0, MOVE], ["translate-y", "L", 1, null, 0, MOVE], ["rotate", "N", 1, 0, 0, MOVE], ["scale", "N", 1, [1, 1], 0, MOVE], ["scale-y", "N", 1, null, 0, MOVE],
  
  ["transform", "T", 1, [], 0, MOVE],
  ["backface-visibility", "K", 1, "visible", 0, INK | LETTERS | UNDER | HAND, "visible hidden"],
  ["transform-style", "K", 1, "flat", 0, INK | UNDER | HAND, "flat preserve-3d"],
  ["transition", "S", 1, "none", 0, 0], ["animation", "S", 1, "none", 0, INK],
];



export const TURNS = 4, TURN_WORDS = 5, TURN = { none: 0, translate: 1, rotate: 2, scale: 3, skew: 4, matrix: 5, rotatex: 6, rotatey: 7, translatez: 8, perspective: 9 };
const WIDE = { K: 1, N: 1, I: 1, Z: 1, C: 1, S: 1, L: 2, T: TURNS * TURN_WORDS };


export const LAY_FACE = 0, INK_BITS = 0, INK_PARTS = 1;


const SUMS = TABLE.reduce((all, r, i) => { const b = [...all[i]]; b[r[2]] += WIDE[r[1]]; b[2] += r[1] === "C"; all.push(b); return all; }, [[1, 2, 0]]);


export const EVERY = TABLE.map(([name, how, where, starts, inherits, reach, words], i) => ({ name, nth: i, how, where, w: SUMS[i][where], y: how === "L" && TABLE[i + 1]?.[0] === name + "-y" ? SUMS[i + 1][where] : 0, wide: WIDE[how], ci: how === "C" ? SUMS[i][2] : 0, words: words ? words.split(" ") : null, starts: how === "K" ? words.split(" ").indexOf(starts) : starts, inherits: !!inherits, reach }));

const strangers = Object.getOwnPropertyDescriptors(Object.prototype); let bridge = null; for (const k of Reflect.ownKeys(strangers)) if (strangers[k].get !== undefined && k !== "__proto__") Object.defineProperty((bridge ??= { __proto__: null }), k, strangers[k]);
export const NOUGHT = bridge, P = ((all) => { for (const p of EVERY) all[p.name] = p; return all; })({ __proto__: NOUGHT });
export const LAID = EVERY.filter((p) => p.where === 0), INKED = EVERY.filter((p) => p.where === 1);

export const LAY_WORDS = SUMS[TABLE.length][0], INK_WORDS = Math.ceil(SUMS[TABLE.length][1] / 4) * 4;
export const BIT_TURNS = 1, BIT_CLIPS_X = 2, BIT_CLIPS_Y = 4, BIT_HIDDEN = 8, BIT_ROUND = 16, BIT_FADES = 32, BIT_SHAPED = 64, BIT_CASTS = 128;



export const PART_LAYERS = [0, 4], PART_SHADOWS = [4, 4], PART_INSIDE = [8, 8], PART_WORD_SHADOWS = [16, 4], PART_SOFT = [20, 8], PART_FILL = [28, 1], PART_BORDER = [29, 1], PART_FRAME = [30, 1];
export const part = (word, field) => (word >>> field[0]) & ((1 << field[1]) - 1);






export const SHADOW_HEAD = 2, SHADOW_WORDS = 6, WORD_SHADOW_WORDS = 5, SHADOWS_MOST = 8;



export const HUES_HEAD = 4, HUE_WORDS = 16;








export const LAYER = { none: 0, linear: 1, radial: 2, conic: 3, picture: 4 }, FIT = { auto: 0, cover: 1, contain: 2 }, REACH = { "closest-side": 0, "closest-corner": 1, "farthest-side": 2, "farthest-corner": 3, said: 4 };

export const AGAIN = { "no-repeat": 0, repeat: 1, space: 2, round: 3 };
export const LAYER_HEAD = 2, LAYER_WORDS = 20, L_HOW = 0, L_STOPS = 1, L_N = 2, L_TURN = 3, L_SPOT = 4, L_FIT = 8, L_MID = 12, L_REACH = 16, STOP_WORDS = 3, LAYERS_MOST = 15;



export const FRAME_WORDS = 12, F_CELL = 2, F_MIDDLE = 3, F_SLICE = 4;




export const SHAPE = { polygon: 1, inset: 2, circle: 3, ellipse: 4, evenodd: 5 }, SHAPE_HEAD = 3;

export const sided = (kind) => kind !== SHAPE.inset && kind !== SHAPE.circle;







export const CELL_WORDS = 4, C_SPOT = 0, C_WIDE = 1, C_LEAD = 2, C_HOW = 3, CELL_COLORS = 1, CELL_WHOLE = 2, C_BOX = 4, CAST_WORDS = 6;








export const MOVE_HEAD = 12, M_NEXT = 0, M_START = 1, M_LONG = 2, M_RUNS = 3, M_HOW = 4, M_STOPS = 5, M_PLACE = 6, M_STOP = 12, M_EACH = 6, MOVE_PLACED = 16, MOVE_CUT = 32;









export const BOX_WORDS = 12, X = 0, Y = 1, W = 2, H = 3, UP = 4, INKS = 5, MOVES = 6, BITS = 7, SX = 8, SY = 9, WORDS_AT = 10, WORDS_N = 11;


export const BIT_FIXED = 256;



export const BIT_PLACED = 2048, BIT_HOLDS = 4096, BIT_WILLS = 8192;

export const BIT_CUTS = 1024;

export const GLASS_WIDE = 0, GLASS_HIGH = 1, GLASS_DENSE = 2;





export const GLYPH_WORDS = 4, G_X = 0, G_Y = 1, G_LETTER = 2, G_CELL = 3, RULE = 0x80000000, THROUGH = 0x40000000;



















export const Q = 0, MID = 4, TEX = 6, MAP = 10, EYE = 16, SEEN = 19, CUT_A = 20, CUT_B = 26, HOW = 32, TINT = 36, ROUND = 40, CUTS = 44, MORE = 48, HALF = 52, CH = 56;


export const PLAIN = 1 << 23, HANDED = 1 << 29, MOVING = 2 ** 31, SLOPE = 1 << 16, ONE = 1 << 17, FILLED = 1 << 18, TONED = 1 << 19, FROST = 1 << 20, SQUARE = 1 << 22;

export const longer = (a, n) => { const all = new a.constructor(n); all.set(a); return all; };

export const FAR = 1000000, FARTHER = 1000000000;


export const DRAWN = { none: 0, panel: 1, shadow: 2, inside: 3, letter: 4, frame: 5, cast: 6 }, LIST_WORDS = 2, PIECE_WORDS = 64, PIECE_TO = 60, PIECE_AT = 61, PIECE_SLIDE = 62, PIECE_HUES = 63, GROUPS = 8, GROUPED = 1 << 12;

export const FRAME_PART = 2;

export function boxes_ease(x, e0, e1, e2, e3) {
  if (e0 < 0) return Math.min(1, Math.max(0, (Math.floor(x * -e0) + e1) / (e2 - e0)));
  if (e0 === e1 && e2 === e3) return x;
  const cx = 3 * e0, bx = 3 * (e2 - e0) - cx, ax = 1 - cx - bx, cy = 3 * e1, by = 3 * (e3 - e1) - cy, ay = 1 - cy - by;
  let t = x;
  for (let i = 0; i < 8; i++) { const d = (3 * ax * t + 2 * bx) * t + cx; if (Math.abs(d) < 0.00001) break; t = Math.min(1, Math.max(0, t - (((ax * t + bx) * t + cx) * t - x) / d)); }
  return ((ay * t + by) * t + cy) * t;
}

;$run.rule=2;$module("boxes/form.mjs",$m,{});
