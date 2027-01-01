import{cpu}from"../../../spawn/device/cpu.mjs";import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lays.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};





import { P, BOX_WORDS, G_LETTER, X, Y, W, H, UP, MOVES, BITS, SX, SY, WORDS_AT, WORDS_N, BIT_TURNS, BIT_CLIPS_X, BIT_CLIPS_Y, BIT_ROUND, BIT_FADES, BIT_CUTS, TURN, TURNS, TURN_WORDS, GLASS_DENSE, GLYPH_WORDS, INK_BITS, G_X, G_Y, G_CELL, DRAWN, GROUPED, GROUPS, SHADOW_HEAD, SHADOW_WORDS, WORD_SHADOW_WORDS, LAYER, FIT, AGAIN, REACH, LAYER_HEAD, LAYER_WORDS, L_HOW, L_STOPS, L_N, L_TURN, L_SPOT, L_FIT, L_MID, L_REACH, STOP_WORDS, C_SPOT, C_WIDE, C_LEAD, C_HOW, C_BOX, M_PLACE, M_NEXT, M_HOW, M_STOPS, M_STOP, M_EACH, MOVE_PLACED, EVERY, PIECE_WORDS, PIECE_TO, PIECE_AT, PIECE_SLIDE, PIECE_HUES, PLAIN, SQUARE, SLOPE, ONE, FILLED, TONED, FROST, HANDED, Q, MID, TEX, MAP, EYE, SEEN, CUT_A, CUT_B, HOW, TINT, GLASS_WIDE, GLASS_HIGH, ROUND, CUTS, MORE, HALF, CH, FAR, FARTHER, BIT_FIXED, BIT_PLACED, BIT_SHAPED, sided, INKS as B_INKS, INK_WORDS, longer, boxes_ease } from "./form.mjs";
import { INKS as STYLES, GLASS, lengthOf, isLength } from "./styles.mjs";
import { BOX, ROW, ROW_WORDS, ASKW, NEVER, up as holderOf, first as firstIn, next as nextTo } from "./rows.mjs";
import { pad, layOf } from "./layout.mjs";
import { GLYPH, LETTER, LETTER_WORDS, L_CELL, SOFT, cellOf } from "./letters.mjs";
import { coreOf, hands, OPAQUE, groupEnd, LIST, turnOf, reversed, deeps, T, nows, NOW, MP, MQ, MF, heldBy, frees, movesOf, runOf, stills, spares, shapeOf, scrolling, PARTS, KEPT } from "./paints.mjs";
import { PIECES, room, SLOTS } from "./pane.js";
import { soils } from "./dirt.mjs";

const w = (name) => P[name].w, SIDES = ["top", "right", "bottom", "left"], CORNERS = ["top-left", "top-right", "bottom-right", "bottom-left"];
const WIDTH = SIDES.map((s) => w(`border-${s}-width`)), LINE = SIDES.map((s) => w(`border-${s}-style`)), TONE = SIDES.map((s) => w(`border-${s}-color`));
const RADIUS = CORNERS.map((c) => w(`border-${c}-radius`)), RADIUS_Y = CORNERS.map((c) => w(`border-${c}-radius-y`));
const HARD = BIT_TURNS | BIT_CLIPS_X | BIT_CLIPS_Y | BIT_CUTS | BIT_SHAPED, CLIPS = BIT_CLIPS_X | BIT_CLIPS_Y;

const OPACITY = w("opacity"), VISIBILITY = w("visibility"), BACK = w("backface-visibility"), TRANSFORM = w("transform"), GROUND = w("background-color"), LAYERS = w("background-image"), SHADOWS = w("box-shadow"), FRAMED = w("border-image-source"), INKY = w("color"), UNDERLINE = w("text-decoration-color"), WORD_SHADOWS = w("text-shadow"), SHAPE = w("clip-path"), CASTS = w("filter"), HUED = w("hued"), FROSTED = w("backdrop-filter");
const whole = (v) => Math.floor(v + 0.5);

const astray = (x, y) => Math.max(Math.abs(x - whole(x)), Math.abs(y - whole(y)));


let own = 0;
const C = new Float64Array(4), CA = new Float64Array(4), CB = new Float64Array(4);
function pre(U, i, out) { const c = U[i], a = (c >>> 24) / 255; out[0] = ((c & 255) / 255) * a; out[1] = (((c >>> 8) & 255) / 255) * a; out[2] = (((c >>> 16) & 255) / 255) * a; out[3] = a; }
const byte = (v) => Math.floor(Math.min(1, Math.max(0, v)) * 255 + 0.5);

const post = (c, PU, at) => { const k = Math.max(c[3], 0.000001); PU[at] = (byte(c[0] / k) | (byte(c[1] / k) << 8) | (byte(c[2] / k) << 16) | (byte(c[3]) << 24)) >>> 0; };

function hue(i, PU, at) { if (NOW.n !== 0) post(color(i), PU, at); else { const c = STYLES.u[own + i]; PU[at] = c >>> 24 === 0 ? 0 : c; } }

function color(i) {
  const U = STYLES.u; pre(U, own + i, C); if (NOW.n === 0) return C;
  const r = C[0], g = C[1], b = C[2], a = C[3];
  for (let k = 0; k < NOW.n; k++) { pre(U, MP[k] + i, CA); pre(U, MQ[k] + i, CB); const f = MF[k]; C[0] += CA[0] + (CB[0] - CA[0]) * f - r; C[1] += CA[1] + (CB[1] - CA[1]) * f - g; C[2] += CA[2] + (CB[2] - CA[2]) * f - b; C[3] += CA[3] + (CB[3] - CA[3]) * f - a; }
  return C;
}

function word(i) { const U = STYLES.u, v = U[own + i]; let o = v; for (let k = 0; k < NOW.n; k++) { const x = U[MP[k] + i], y = U[MQ[k] + i]; if (x !== v || y !== v) o = MF[k] >= 0.5 ? y : x; } return o; }

function hidden() {
  const U = STYLES.u, at = VISIBILITY, v = U[own + at]; let o = v !== 0;
  for (let k = 0; k < NOW.n; k++) { const x = U[MP[k] + at], y = U[MQ[k] + at]; if (x !== v || y !== v) o = (x !== 0 && y !== 0) || (x !== 0 && MF[k] <= 0) || (y !== 0 && MF[k] >= 1); }
  return o;
}

const SV = new Float64Array(4), SC = new Float64Array(4), SPUN = new Float64Array(TURNS + 1), S1 = new Float64Array(8), S2 = new Float64Array(8), S3 = new Float64Array(8);
function shade1(list, k, wide, out) {
  const U = STYLES.u, F = STYLES.f; if (list === 0 || k >= U[list]) { out.fill(0); return; }
  const o = list + SHADOW_HEAD + k * wide, box = wide === SHADOW_WORDS;
  out[0] = F[o]; out[1] = F[o + 1]; out[2] = F[o + 2]; out[3] = box ? F[o + 3] : 0; pre(U, o + (box ? 4 : 3), CA); out[4] = CA[0]; out[5] = CA[1]; out[6] = CA[2]; out[7] = CA[3];
}
function shade(i, k, wide) {
  const U = STYLES.u; shade1(U[own + i], k, wide, S1);
  for (let j = 0; j < 4; j++) { SV[j] = S1[j]; SC[j] = S1[4 + j]; }
  for (let m = 0; m < NOW.n; m++) { shade1(U[MP[m] + i], k, wide, S2); shade1(U[MQ[m] + i], k, wide, S3); for (let j = 0; j < 4; j++) { SV[j] += S2[j] + (S3[j] - S2[j]) * MF[m] - S1[j]; SC[j] += S2[4 + j] + (S3[4 + j] - S2[4 + j]) * MF[m] - S1[4 + j]; } }
}

const BW = new Float64Array(4), W0 = WIDTH[0], W1 = WIDTH[1], W2 = WIDTH[2], W3 = WIDTH[3];
function widths(dense) {
  const F = STYLES.f, r = NOW.row, a = F[r + W0], b = F[r + W1], c = F[r + W2], d = F[r + W3];
  BW[0] = a > 0 ? Math.max(Math.floor(a * dense + 0.001), 1) / dense : 0; BW[1] = b > 0 ? Math.max(Math.floor(b * dense + 0.001), 1) / dense : 0;
  BW[2] = c > 0 ? Math.max(Math.floor(c * dense + 0.001), 1) / dense : 0; BW[3] = d > 0 ? Math.max(Math.floor(d * dense + 0.001), 1) / dense : 0;
}

const RX = new Float64Array(4), RY = new Float64Array(4), RW = new Uint32Array(4), r16 = (v) => (Math.trunc(Math.min(131070, Math.max(0, v * 64))) + 1) >> 1, R0 = RADIUS[0], R1 = RADIUS[1], R2 = RADIUS[2], R3 = RADIUS[3], Y0 = RADIUS_Y[0], Y1 = RADIUS_Y[1], Y2 = RADIUS_Y[2], Y3 = RADIUS_Y[3];
function radii(wide, high) {
  const r = NOW.row, x0 = Math.max(lengthOf(r + R0, wide), 0), x1 = Math.max(lengthOf(r + R1, wide), 0), x2 = Math.max(lengthOf(r + R2, wide), 0), x3 = Math.max(lengthOf(r + R3, wide), 0);
  const y0 = Math.max(lengthOf(r + Y0, high), 0), y1 = Math.max(lengthOf(r + Y1, high), 0), y2 = Math.max(lengthOf(r + Y2, high), 0), y3 = Math.max(lengthOf(r + Y3, high), 0);
  const m = Math.max(x0 + x1, x3 + x2, 0.000001), n = Math.max(y0 + y3, y1 + y2, 0.000001), f = m > wide || n > high ? Math.min(wide / m, high / n) : 1;
  RW[0] = r16((RX[0] = x0 * f)) | (r16((RX[1] = x1 * f)) << 16); RW[1] = r16((RX[2] = x2 * f)) | (r16((RX[3] = x3 * f)) << 16); RW[2] = r16((RY[0] = y0 * f)) | (r16((RY[1] = y1 * f)) << 16); RW[3] = r16((RY[2] = y2 * f)) | (r16((RY[3] = y3 * f)) << 16);
}

const lined = (line, wide) => ((line === 5 && wide < 2.5) || ((line === 6 || line === 7) && wide < 1.5) ? 2 : line);







const WK = { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0, hx: 0, hy: 0, hz: 1, deep: false, seen: 1, plain: true, still: true, turned: 0, slid: false, nx: 0, ny: 0, hard: false, out: 0 };
const cut = () => ({ n: 0, p: 0, at: 0, deep: false, sl: 0, go: 0, out: 0, open: false, gx: 0, gy: 0, a: 1, b: 0, c: 0, d: 1, vx: 0, vy: 0, x0: 0, y0: 0, x1: 0, y1: 0, r: new Float64Array(4) });
const CA1 = cut(), CB1 = cut(), CC1 = cut(), CUTS3 = [CA1, CB1, CC1], R4 = new Float64Array(4), NONE4 = new Float64Array(4), FLAT = { hx: 0, hy: 0, hz: 1 };
function slides(dx, dy) { WK.a += dx * WK.hx; WK.b += dy * WK.hx; WK.c += dx * WK.hy; WK.d += dy * WK.hy; WK.tx += dx * WK.hz; WK.ty += dy * WK.hz; }

function padding(to, a, b, c, d, dense) {
  const det = Math.abs(a * d - b * c) * dense;
  to.padx = det >= 0.000000001 ? Math.hypot(c, d) / det : 0; to.pady = det >= 0.000000001 ? Math.hypot(a, b) / det : 0;
}

const meets = (k, square, sl) => square && k.n === 1 && k.sl === sl && k.out === WK.out && k.at === WK.turned;
function cuts(x0, y0, x1, y1, r, square, sl, gx, gy, p = 0) {
  if (WK.deep && sl !== 0) return false;
  let k = CA1;
  if (k.n !== 0 && !meets(k, square, sl)) { k = CB1; if (k.n !== 0 && !meets(k, square, sl)) { if (third(x0, y0, x1, y1, r, square, sl, gx, gy, p)) return true; k = CC1; if (stripped !== 0 || (k.n !== 0 && !meets(k, square, sl))) return false; } }
  if (k.n === 0) { k.a = WK.a; k.b = WK.b; k.c = WK.c; k.d = WK.d; k.vx = WK.tx; k.vy = WK.ty; k.x0 = x0; k.y0 = y0; k.x1 = x1; k.y1 = y1; k.r.set(r); k.n = square ? 1 : p !== 0 ? 3 : 2; k.p = p; k.core = undefined; k.at = WK.turned; k.deep = WK.deep; k.sl = sl; k.go = passed; k.out = WK.out; k.gx = gx; k.gy = gy; k.open = true; return true; }
  const dx = (WK.tx - k.vx) / WK.hz, dy = (WK.ty - k.vy) / WK.hz; k.x0 = Math.max(k.x0, x0 - dx); k.y0 = Math.max(k.y0, y0 - dy); k.x1 = Math.min(k.x1, x1 - dx); k.y1 = Math.min(k.y1, y1 - dy); return true;
}



const R8 = new Float64Array(4), within = (px, py, x, y, r) => px >= x + r || py >= y + r || Math.hypot(x + r - px, y + r - py) <= r + 0.01;
const own1 = (X, Y, R, x, y, r) => (X + R < x + r && Y + R < y + r ? Math.hypot(x + r - X - R, y + r - Y - R) + R <= r + 0.01 : within(X, Y + R, x, y, r) && within(X + R, Y, x, y, r));
function rim(X, Y, R, x, y, r) {
  if (X >= x && Y >= y) return X === x && Y === y ? Math.max(R, r) : own1(X, Y, R, x, y, r) ? R : -1 - R;
  if (X <= x && Y <= y) return own1(x, y, r, X, Y, R) ? r : -1 - r;
  const ix = Math.max(X, x), iy = Math.max(Y, y); return within(ix, iy, X, Y, R) && within(ix, iy, x, y, r) ? 0 : -1;
}

function joins(k, x0, y0, x1, y1, r, any) {
  const q = k.r, w = Math.min(k.x1, x1) - Math.max(k.x0, x0), h = Math.min(k.y1, y1) - Math.max(k.y0, y0); R8[0] = rim(k.x0, k.y0, q[0], x0, y0, r[0]); R8[1] = rim(-k.x1, k.y0, q[1], -x1, y0, r[1]); R8[2] = rim(-k.x1, -k.y1, q[2], -x1, -y1, r[2]); R8[3] = rim(k.x0, -k.y1, q[3], x0, -y1, r[3]);
  let round = false; for (let i = 0; i < 4; i++) { if (R8[i] < 0) { if (!any) return false; R8[i] = -1 - R8[i]; } if (R8[i] > 0) round = true; }
  
  if (round && (R8[0] + R8[1] > w || R8[3] + R8[2] > w || R8[0] + R8[3] > h || R8[1] + R8[2] > h)) { if (!any) return false; for (let i = 0; i < 4; i++) R8[i] = Math.max(0, Math.min(R8[i], w / 2, h / 2)); }
  k.x0 = Math.max(k.x0, x0); k.y0 = Math.max(k.y0, y0); k.x1 = Math.min(k.x1, x1); k.y1 = Math.min(k.y1, y1); q.set(R8); k.n = round ? 2 : 1; return true;
}
function third(x0, y0, x1, y1, r, square, sl, gx, gy, p) {
  const a = p === 0 && CA1.n < 3 && CA1.sl === sl && CA1.at === WK.turned, b = p === 0 && CB1.n < 3 && CB1.sl === sl && CB1.at === WK.turned, at = (k, any) => { const dx = (WK.tx - k.vx) / WK.hz, dy = (WK.ty - k.vy) / WK.hz; return joins(k, x0 - dx, y0 - dy, x1 - dx, y1 - dy, r, any); };
  if ((b && at(CB1, false)) || (a && at(CA1, false))) return true;
  if (CA1.n < 3 && CB1.n < 3 && CA1.sl === CB1.sl && CA1.at === CB1.at) { const dx = (CB1.vx - CA1.vx) / WK.hz, dy = (CB1.vy - CA1.vy) / WK.hz; if (joins(CA1, CB1.x0 - dx, CB1.y0 - dy, CB1.x1 - dx, CB1.y1 - dy, CB1.r, false)) { CB1.n = 0; return cuts(x0, y0, x1, y1, r, square, sl, gx, gy, p); } }
  return stripped !== 0 && ((b && at(CB1, true)) || (a && at(CA1, true)));
}

const SO = new Float64Array(8);
function shaped(s, wide, high, sl, gx, gy) {
  if (s === 0) return true;
  if (sided(STYLES.u[s + 2])) return cuts(0, 0, wide, high, NONE4, false, sl, gx, gy, s);
  shapeOf(s, wide, high, SO); for (let i = 0; i < 4; i++) R4[i] = SO[4 + i];
  return cuts(SO[0], SO[1], SO[2], SO[3], R4, R4[0] === 0 && R4[1] === 0 && R4[2] === 0 && R4[3] === 0, sl, gx, gy);
}

function snaps(k, lx, ly, dx, dy, dense) { if (!k.open) return; k.open = false; k.x0 = whole((k.x0 + lx) * dense) / dense - lx - dx; k.y0 = whole((k.y0 + ly) * dense) / dense - ly - dy; k.x1 = whole((k.x1 + lx) * dense) / dense - lx - dx; k.y1 = whole((k.y1 + ly) * dense) / dense - ly - dy; }

function closes(segx, segy, dense) {
  let dx = 0, dy = 0; if (WK.turned) { dx = whole(segx * dense) / dense - segx; dy = whole(segy * dense) / dense - segy; slides(dx, dy); } else { WK.nx = segx; WK.ny = segy; }
  for (const k of CUTS3) if (k.n !== 0) snaps(k, segx - k.gx, segy - k.gy, dx, dy, dense);
}







const V_POSE = 0, V_NEXT = 4, V_XY = 8, V_AT = 10, V_LAYS = 12, V_OWN = 14, V_PORT = 18, V_ALL = 22, V_CLIP = 26, V_BOUND = 30, V_NEWS = 34, V_SHOWN = 38, V_LINE = 42, V_RUN = 50, VN = 57;
const V_MOVES = 1, V_RUNS = 2, V_CURVED = 4, V_PENDS = 8, V_GOES = 16, V_HID = 32, V_DARK = 64, V_DIRTY = 128;
let V = new Float64Array(VN * 16); V[V_OWN + 2] = V[V_OWN + 3] = V[V_ALL + 2] = V[V_ALL + 3] = 1; V[V_CLIP] = V[V_CLIP + 1] = -FAR; V[V_CLIP + 2] = V[V_CLIP + 3] = FAR;
const V_BOX = [0], V_IS = [0], V_LIST = [false], V_PLACE = [0], V_SLOT = [0], V_UP = [0], V_TRY = [0], V_DID = [0], V_DONE = [0], V_CLEAN = [0], V_FREE = [], LEFT = [], RANKS = [], SLIDES = [], PLACES = new Map();

let BEARS = new Uint16Array(256), LISTS = new Uint16Array(256), SL_OWN = new Uint32Array(256), SL_WORDS = new Uint32Array(256), BARE = new Uint8Array(256), bared = false, relaid = false, darks = 0, round = 0, beat = 0;
const NIL = 0xffffffff, UNSEEN = 0xfffffffe;

export let unsaid = 0; export const LOST = [];

export const FROSTS = { at: new Set(), owed: false };

export const rich = (b) => { const R = [0, 0, 0, 0]; runOf(b, R); for (let i = 0; i < 4; i += 2) for (let s = R[i], end = s + R[i + 1]; s < end; s++) if (among(s >> 5, s, s, 1)) return true; return false; };
const bearerOf = (b) => (b < BEARS.length ? BEARS[b] : 0);
export const carried = (b) => bearerOf(b) !== 0;

function carrier(b, list) {
  if (b >= BEARS.length) { const n = Math.max(b + 1, BEARS.length * 2); BEARS = longer(BEARS, n); LISTS = longer(LISTS, n); }
  let c = V_FREE.length !== 0 ? V_FREE.pop() : 0;
  if (c === 0) { c = V_BOX.length; if (((c - 1) & 15) === 0) SLIDES.push(rowsFor(1)); V_PLACE[c] = SLIDES[(c - 1) >> 4] * 16 + ((c - 1) & 15); PLACES.set(V_PLACE[c], c); if ((c + 1) * VN > V.length) V = longer(V, V.length * 2); }
  const v = c * VN, at = V_PLACE[c] * 4, F = PIECES.f; V.fill(0, v, v + VN); V[v + V_NEXT + 2] = V[v + V_NEXT + 3] = V[v + V_OWN + 2] = V[v + V_OWN + 3] = V[v + V_ALL + 2] = V[v + V_ALL + 3] = 1;
  for (const r of [V_BOUND, V_NEWS, V_SHOWN]) V[v + r] = V[v + r + 1] = Infinity, V[v + r + 2] = V[v + r + 3] = -Infinity;
  F[at] = F[at + 1] = 0; F[at + 2] = F[at + 3] = 1; LIED.push(at, 4);
  V_BOX[c] = b; V_LIST[c] = list; V_IS[c] = V_PENDS | V_DIRTY; V_SLOT[c] = V_TRY[c] = V_DID[c] = V_DONE[c] = V_CLEAN[c] = V_UP[c] = 0; relaid = true; unsaid = 1; return (list ? LISTS : BEARS)[b] = c;
}

function lets(of, b) { const c = b < of.length ? of[b] : 0; if (c === 0) return; of[b] = 0; if ((V_IS[c] & V_DARK) !== 0) darks--; V_BOX[c] = V_IS[c] = 0; LEFT.push(c); relaid = true; unsaid = 1; }
export function drops(b) { lets(BEARS, b); if (b < BARE.length) BARE[b] = 0; }
export function unslides(b) { lets(LISTS, b); }
export function halts(b) { const c = bearerOf(b); if ((V_IS[c] & (V_RUNS | V_CURVED)) !== 0) { V_IS[c] = (V_IS[c] & ~(V_RUNS | V_CURVED)) | V_DIRTY; unsaid = 1; } }
function pends(c) { const v = c * VN + V_NEWS; if ((V_IS[c] & V_PENDS) === 0) { V_IS[c] |= V_PENDS; V[v] = V[v + 1] = Infinity; V[v + 2] = V[v + 3] = -Infinity; } unsaid = 1; }

function bends(c) { if ((V_IS[c] & V_MOVES) === 0) return; V_IS[c] &= ~(V_MOVES | V_GOES); pends(c); if ((V_IS[c] & V_RUNS) !== 0) LOST.push(V_BOX[c]); }

const evenly = () => T[1] === 0 && T[2] === 0 && T[0] === T[3] && T[6] === 0 && T[7] === 0;
const rests = (k) => { const o = k * BOX_WORDS; turnOf(BOX.u[o + B_INKS] * INK_WORDS, BOX.f[o + W], BOX.f[o + H]); }, mere = (k) => { rests(k); return T[0] === 1 && evenly(); };

function level(k) {
  for (; k !== 0; k = holderOf(k)) {
    if ((BOX.u[k * BOX_WORDS + BITS] & BIT_TURNS) === 0 || (V_IS[bearerOf(k)] & V_MOVES) !== 0) continue;
    const how = movesOf(k) === 0 ? 1 : bearable(k); if (how === 0 || (how === 1 && !mere(k))) return false;
  }
  return true;
}

const STIRRED = new Uint8Array(INK_WORDS); STIRRED[w("opacity")] = STIRRED[INK_BITS] = 1; for (const p of EVERY) if (/^(transform|translate|translate-y|scale|scale-y)$/.test(p.name)) STIRRED.fill(2, p.w, p.w + p.wide);

export function stirs(p, q) { const U = STYLES.u; let is = 1; if (p !== q) for (let k = 0; k < INK_WORDS; k++) if (U[p + k] !== U[q + k]) { const s = STIRRED[k]; if (s === 0 || (k === INK_BITS && ((U[p + k] ^ U[q + k]) & ~(BIT_FADES | BIT_TURNS)) !== 0)) return 0; if (s === 2) is = 2; } return is; }
function bearable(b) {
  const o = b * BOX_WORDS, U = STYLES.u, own = BOX.u[o + B_INKS] * INK_WORDS, wide = BOX.f[o + W], high = BOX.f[o + H]; let is = 1;
  for (let m = movesOf(b); m !== 0; m = U[m + M_NEXT]) {
    if ((U[m + M_HOW] & MOVE_PLACED) !== 0) return 0;
    for (let i = 0, n = U[m + M_STOPS]; i < n; i++) { const s = stirs(U[m + M_STOP + i * M_EACH + 1] * INK_WORDS, own); if (s === 0) return 0; if (s === 2) is = 2; }
  }
  if (is === 2) for (let m = movesOf(b), q = own; ; m = U[m + M_NEXT]) {
    for (let i = 0, n = m === 0 ? 1 : U[m + M_STOPS]; i < n; i++) { if (m !== 0) q = U[m + M_STOP + i * M_EACH + 1] * INK_WORDS; for (let k = 0; k < TURNS; k++) { const kind = U[q + TRANSFORM + k * TURN_WORDS]; if (kind !== TURN.none && kind !== TURN.translate && kind !== TURN.scale) return 0; } turnOf(q, wide, high); if (!evenly() || T[0] < 0) return 0; }
    if (m === 0) break; q = own;
  }
  return is;
}

function reads(c, clock) {
  const b = V_BOX[c], o = b * BOX_WORDS, v = c * VN + V_NEXT; K = 0; now(b, clock); K = 0;
  V[v + 3] = Math.min(1, Math.max(0, STYLES.f[NOW.row + OPACITY])); if ((V_IS[c] & V_MOVES) === 0) return;
  turnOf(NOW.row, BOX.f[o + W] + NOW.w, BOX.f[o + H] + NOW.h); V[v] = T[4]; V[v + 1] = T[5]; V[v + 2] = Math.max(T[0], 0.0001);
}

function poses(c) { const b = V_BOX[c], o = b * BOX_WORDS, v = c * VN + V_POSE, is = T[0] === 1; V[v] = BOX.f[o + X]; V[v + 1] = BOX.f[o + Y]; V[v + 2] = is ? T[4] : 0; V[v + 3] = is ? T[5] : 0; pends(c); }

const OFF = new Float64Array(2);
function offs(c) { const o = V_BOX[c] * BOX_WORDS, v = c * VN, d = BOX.f[GLASS_DENSE]; OFF[0] = (BOX.f[o + X] + V[v + V_NEXT] - V[v + V_POSE] - V[v + V_POSE + 2]) * d; OFF[1] = (BOX.f[o + Y] + V[v + V_NEXT + 1] - V[v + V_POSE + 1] - V[v + V_POSE + 3]) * d; return astray(OFF[0], OFF[1]) < 0.01; }

export function reposes(b, clock, stood = false) {
  const c = bearerOf(b); if (stood) V_IS[c] &= ~V_GOES; if (c === 0 || (V_IS[c] & V_RUNS) !== 0) return true;
  const v = c * VN; reads(c, clock); unsaid = 1;
  if ((V_IS[c] & V_MOVES) !== 0 && !(evenly() && (T[0] === 0 || V[v + V_NEXT + 3] === 0))) {
    const goes = (V_IS[c] & V_GOES) !== 0;
    if (!evenly() || !(T[0] > 0) || (T[0] !== 1 && !goes)) { V_IS[c] &= ~(V_MOVES | V_GOES); pends(c); return false; }
    if (T[0] === 1 && !offs(c)) { if (!goes) { poses(c); return false; } const o = V_BOX[c] * BOX_WORDS, d = BOX.f[GLASS_DENSE]; V[v + V_NEXT] = whole(OFF[0]) / d + V[v + V_POSE] + V[v + V_POSE + 2] - BOX.f[o + X]; V[v + V_NEXT + 1] = whole(OFF[1]) / d + V[v + V_POSE + 1] + V[v + V_POSE + 3] - BOX.f[o + Y]; }
  }
  seen(c); gone(c); return true;
}

export function fades(b, clock) {
  if (carried(b)) return reposes(b, clock);
  if (movesOf(b) !== 0) return false;
  
  
  if (!firstIn(b) && !BOX.u[b * BOX_WORDS + WORDS_N]) {
    runOf(b, RUN);
    if (RUN[1] && hollow(LIST.u[2 * RUN[0]], RUN[0])) return false;
  }
  carrier(b, false); reposes(b, clock); return false;
}

export function goes(b, again, clock) {
  let c = bearerOf(b); const is = V_IS[c]; if ((is & V_MOVES) !== 0) { if ((is & V_RUNS) === 0) V_IS[c] |= V_GOES; return reposes(b, clock); }
  if (!again || (is & V_RUNS) !== 0 || movesOf(b) !== 0 || holderOf(b) === 0) return false; rests(b); if (!evenly() || !(T[0] > 0) || !level(holderOf(b))) return false;
  if (c === 0) c = carrier(b, false); V_IS[c] |= V_MOVES | V_GOES; rests(b); poses(c); reposes(b, clock); return false;
}

export function bears(b, clock, how, S) {
  const kind = how < 0 ? 0 : bearable(b), o = b * BOX_WORDS; let c = bearerOf(b), is = 1;
  if (kind === 0 || (kind === 2 && (BOX.u[o + UP] === 0 || !level(BOX.u[o + UP])))) { drops(b); return 0; }
  if (c === 0) { c = carrier(b, false); is = 2; }
  
  const stands = how === 1, wasRuns = (V_IS[c] & V_RUNS) !== 0; V_IS[c] = (V_IS[c] & ~(V_CURVED | V_GOES | V_RUNS)) | (stands ? 0 : V_RUNS); if (wasRuns !== !stands) V_IS[c] |= V_DIRTY; const v = c * VN, tol = 0.125 / BOX.f[GLASS_DENSE];
  if ((V_IS[c] & V_MOVES) === 0 ? kind === 2 : !stands) {
    rests(b); const s = T[0], even = evenly(); V[v + V_NEXT] = T[4]; V[v + V_NEXT + 1] = T[5];
    if (kind === 1 && !(even && s === 1)) { V_IS[c] &= ~V_MOVES; pends(c); is = 2; } else if ((V_IS[c] & V_MOVES) === 0 || (s === 1 && STYLES.f[BOX.u[o + B_INKS] * INK_WORDS + OPACITY] > 0 && !offs(c))) { V_IS[c] |= V_MOVES; poses(c); is = 2; }
  }
  if (stands) return reposes(b, clock) ? is : 2;
  if (how === 2) {
    let bent = 0; for (let i = 0; i < 3; i++) { stills(b, i === 2 ? 0.5 : i); reads(c, clock); for (let k = 0; k < 4; k++) if (i < 2) V[v + V_LINE + i * 4 + k] = V[v + V_NEXT + k]; else bent = Math.max(bent, Math.abs(V[v + V_NEXT + k] - (V[v + V_LINE + k] + V[v + V_LINE + 4 + k]) * 0.5) / (k < 2 ? tol : 0.002)); }
    stills(0, 0); V[v + V_RUN] = S[1]; V[v + V_RUN + 1] = clock; V[v + V_RUN + 2] = S[2]; for (let k = 0; k < 4; k++) V[v + V_RUN + 3 + k] = S[3 + k]; if (bent > 1) V_IS[c] |= V_CURVED;
  } else V_IS[c] |= V_CURVED;
  runs(c, clock); if ((V_IS[c] & V_HID) !== 0) { V_IS[c] &= ~V_HID; wakes(b); } gone(c); unsaid = 1; return is;
}

function runs(c, clock) {
  if ((V_IS[c] & V_CURVED) !== 0) { reads(c, clock); return; }
  const v = c * VN, r = v + V_RUN, f = boxes_ease(Math.min(1, Math.max(0, V[r] + (clock - V[r + 1]) * V[r + 2])), V[r + 3], V[r + 4], V[r + 5], V[r + 6]);
  for (let k = 0; k < 4; k++) V[v + V_NEXT + k] = V[v + V_LINE + k] + (V[v + V_LINE + 4 + k] - V[v + V_LINE + k]) * f; V[v + V_NEXT + 2] = Math.max(V[v + V_NEXT + 2], 0.0001); V[v + V_NEXT + 3] = Math.min(1, Math.max(0, V[v + V_NEXT + 3]));
}

export function steps(clock, wrote, tells) {
  let any = false; for (let c = 1; c < V_BOX.length; c++) if ((V_IS[c] & V_RUNS) !== 0) { runs(c, clock); seen(c); gone(c); if ((V_IS[c] & V_PENDS) === 0) { owns(c); any = true; } }
  if (any) composes(wrote, tells, false);
}

export function scrolled(b) {
  const c = b < LISTS.length ? LISTS[b] : 0, d = BOX.f[GLASS_DENSE], o = b * BOX_WORDS; if ((V_IS[c] & V_MOVES) === 0) { under(b, 0); return; }
  wants(c, -Math.floor(BOX.f[o + SX] * d + 0.5) / d, -Math.floor(BOX.f[o + SY] * d + 0.5) / d); gone(c);
}
function wants(c, x, y) { const v = c * VN + V_NEXT; if (V[v] !== x || V[v + 1] !== y) { V[v] = x; V[v + 1] = y; unsaid = 1; } }

function seen(c) { if ((V_IS[c] & V_HID) !== 0 && V[c * VN + V_NEXT + 3] > 0) { V_IS[c] &= ~V_HID; wakes(V_BOX[c]); } }
function gone(c) { if (!bared || V_CLEAN[c] === walked) return; const before = owings, b = V_BOX[c]; if (!V_LIST[c]) strays(b, c, 0); under(b, c); V_CLEAN[c] = owings === before ? walked : 0; }
function wakes(b) { runOf(b, RUN); const o0 = RUN[0], on = RUN[1], w0 = RUN[2], wn = RUN[3]; if (b < SL_OWN.length) { if (on !== 0 && SL_OWN[b] === UNSEEN) owes(o0, on); if (wn !== 0 && SL_WORDS[b] === UNSEEN) owes(w0, wn); } for (let k = firstIn(b); k !== 0; k = nextTo(k)) wakes(k); }

function above(k, list) {
  if (list && BEARS[k] !== 0) return BEARS[k];
  for (let free = 0; ; ) {
    const u = holderOf(k); if (u === 0) return 0;
    free = frees(free, BOX.u[k * BOX_WORDS + BITS]); if (free !== 0 && heldBy(free, u)) free = 0;
    if (u < BEARS.length) { if (free === 0 && (V_IS[LISTS[u]] & V_MOVES) !== 0) return LISTS[u]; if (BEARS[u] !== 0) return BEARS[u]; }
    k = u;
  }
}

const borne = (c, by) => { for (; c !== 0; c = above(V_BOX[c], V_LIST[c])) if (c === by) return true; return false; };

function ranks(c) { if (V_DONE[c] === round) return; V_DONE[c] = round; const was = V_UP[c], a = (V_UP[c] = above(V_BOX[c], V_LIST[c])); if (a !== was) V_IS[c] |= V_DIRTY; if (a !== 0) ranks(a); RANKS.push(c); }

function owns(c) {
  const v = c * VN, n = v + V_NEXT, p = v + V_POSE, o = v + V_OWN; let x = 0, y = 0, s = 1, e = V[n + 3];
  if ((V_IS[c] & V_MOVES) !== 0) { s = V[n + 2]; if (s <= 0.0001) e = 0; x = V[v + V_XY] + V[n] - V[p] - V[p + 2]; y = V[v + V_XY + 1] + V[n + 1] - V[p + 1] - V[p + 3]; if (s !== 1) { x += (V[p] + V[p + 2] + V[v + V_AT]) * (1 - s); y += (V[p + 1] + V[p + 3] + V[v + V_AT + 1]) * (1 - s); } }
  if (V[o] !== x || V[o + 1] !== y || V[o + 2] !== s || V[o + 3] !== e) { V[o] = x; V[o + 1] = y; V[o + 2] = s; V[o + 3] = e; V_IS[c] |= V_DIRTY; }
}

function says(wrote, tells) {
  for (let c = 1; c < V_BOX.length; c++) {
    const b = V_BOX[c], v = c * VN, o = b * BOX_WORDS; if (b === 0) continue;
    if ((V_IS[c] & V_PENDS) !== 0) { V_IS[c] = (V_IS[c] & ~V_PENDS) | V_DIRTY; V.copyWithin(v + V_BOUND, v + V_NEWS, v + V_NEWS + 4); }
    const x = (V[v + V_AT] = V[v + V_LAYS]), y = (V[v + V_AT + 1] = V[v + V_LAYS + 1]);
    if (V_LIST[c]) {
      const x2 = x + BOX.f[o + W], y2 = y + BOX.f[o + H];
      if (V[v + V_PORT] !== x || V[v + V_PORT + 1] !== y || V[v + V_PORT + 2] !== x2 || V[v + V_PORT + 3] !== y2) { V[v + V_PORT] = x; V[v + V_PORT + 1] = y; V[v + V_PORT + 2] = x2; V[v + V_PORT + 3] = y2; V_IS[c] |= V_DIRTY; }
    } else { V[v + V_XY] = BOX.f[o + X]; V[v + V_XY + 1] = BOX.f[o + Y]; }
    owns(c);
  }
  if (relaid) { relaid = false; round++; RANKS.length = 0; for (let c = 1; c < V_BOX.length; c++) if (V_BOX[c] !== 0) ranks(c); }
  composes(wrote, tells, false); unsaid = 0;
}

const THIS4 = new Float64Array(4), THAT4 = new Float64Array(4);
function composes(wrote, tells, all) {
  beat++; let from = 0, to = -1;
  for (let i = 0; i < RANKS.length; i++) {
    const c = RANKS[i], a = V_UP[c]; if (V_BOX[c] === 0 || (!all && (V_IS[c] & V_DIRTY) === 0 && V_DID[a] !== beat)) continue;
    V_IS[c] &= ~V_DIRTY;
    const v = c * VN, u = a * VN, A = u + V_ALL, O = v + V_OWN, B = v + V_BOUND, Z = v + V_CLIP, L = v + V_ALL, k = V[A + 2];
    const x = Math.fround(V[O] * k + V[A]), y = Math.fround(V[O + 1] * k + V[A + 1]), s = Math.fround(V[O + 2] * k), e = Math.fround(V[O + 3] * V[A + 3]), other = x !== V[L] || y !== V[L + 1] || s !== V[L + 2] || e !== V[L + 3];
    let z0 = V[u + V_CLIP], z1 = V[u + V_CLIP + 1], z2 = V[u + V_CLIP + 2], z3 = V[u + V_CLIP + 3];
    if (V_LIST[c] && (V_IS[c] & V_MOVES) !== 0) {
      const q0 = V[v + V_PORT] * k + V[A], q1 = V[v + V_PORT + 1] * k + V[A + 1], q2 = V[v + V_PORT + 2] * k + V[A], q3 = V[v + V_PORT + 3] * k + V[A + 1];
      if (q0 > z0) z0 = q0; if (q1 > z1) z1 = q1; if (q2 < z2) z2 = q2; if (q3 < z3) z3 = q3;
    }
    const zOther = z0 !== V[Z] || z1 !== V[Z + 1] || z2 !== V[Z + 2] || z3 !== V[Z + 3];
    V[Z] = z0; V[Z + 1] = z1; V[Z + 2] = z2; V[Z + 3] = z3;
    V_DID[c] = other || zOther ? beat : 0;
    for (let j = 0; j < 4; j++) { THAT4[j] = V[v + V_SHOWN + j]; const q = V[B + j] * s + (j & 1 ? y : x); THIS4[j] = e === 0 ? (j < 2 ? Infinity : -Infinity) : j < 2 ? Math.max(V[Z + j], q) : Math.min(V[Z + j], q); V[v + V_SHOWN + j] = THIS4[j]; }
    if (other) {
      V[L] = x; V[L + 1] = y; V[L + 2] = s; V[L + 3] = e; const at = V_PLACE[c] * 4, F = PIECES.f; F[at] = x; F[at + 1] = y; F[at + 2] = s; F[at + 3] = e; if (at !== to) { if (to > from) wrote(from, to - from); from = at; } to = at + 4;
      const was = THAT4[2] > THAT4[0] && THAT4[3] > THAT4[1], is = THIS4[2] > THIS4[0] && THIS4[3] > THIS4[1];
      if (tells && was && is && THAT4[0] <= THIS4[2] && THAT4[2] >= THIS4[0] && THAT4[1] <= THIS4[3] && THAT4[3] >= THIS4[1]) soils(V_SLOT[c], Math.min(THAT4[0], THIS4[0]) - 1, Math.min(THAT4[1], THIS4[1]) - 1, Math.max(THAT4[2], THIS4[2]) + 1, Math.max(THAT4[3], THIS4[3]) + 1);
      else if (tells) { if (was) soils(V_SLOT[c], THAT4[0] - 1, THAT4[1] - 1, THAT4[2] + 1, THAT4[3] + 1); if (is) soils(V_SLOT[c], THIS4[0] - 1, THIS4[1] - 1, THIS4[2] + 1, THIS4[3] + 1); }
      if (gliding !== 0 && is) covers(c);
    }
    const dark = (V_IS[a] & V_DARK) !== 0 || (V[O + 3] === 0 && (V_IS[c] & V_RUNS) === 0); if (dark !== ((V_IS[c] & V_DARK) !== 0)) { V_IS[c] ^= V_DARK; darks += dark ? 1 : -1; shades(V_BOX[c]); V_DID[c] = beat; }
  }
  if (to > from) wrote(from, to - from);
}

function covers(c) {
  for (let g = 1; g < G_IS.length; g++) if (G_IS[g] === 2 && !G_ARC[g]) {
    let k = V_BOX[c]; while (k !== 0 && k !== G_BOX[g]) k = holderOf(k); if (k === 0) continue;
    const v = G_BY[g] * VN + V_ALL, o = g * 9, dx = G_SAID[o] - G_SAID[o + 4], dy = G_SAID[o + 1] - G_SAID[o + 5]; if (!(Math.abs(dx) < FAR && Math.abs(dy) < FAR)) continue;
    for (let i = 0; i < 8; i++) { const q = (THIS4[i & 3] - V[v + (i & 1)]) / V[v + 2] + (i > 3 ? 0 : i & 1 ? dy : dx); G_SAID[o + i] = (i & 2) === 0 ? Math.min(G_SAID[o + i], q) : Math.max(G_SAID[o + i], q); }
  }
}

function shades(b) {
  runOf(b, RUN); const o0 = RUN[0], on = RUN[1], w0 = RUN[2], wn = RUN[3];
  for (let r = 0; r < 2; r++) for (let s = r === 0 ? o0 : w0, end = s + (r === 0 ? on : wn); s < end; s++) { if (s >= GID.length) break; fills(s); const how = PIECES.u[s * PIECE_WORDS + HOW]; if ((how & FROST) !== 0) { if (dims(s)) FROSTS.at.delete(s); else FROSTS.at.add(s); FROSTS.owed = true; } }
  for (let k = firstIn(b); k !== 0; k = nextTo(k)) shades(k);
}
const dims = (s) => { const at = darks === 0 ? 0 : PIECES.u[s * PIECE_WORDS + PIECE_SLIDE]; return at !== 0 && (V_IS[PLACES.get(at)] & V_DARK) !== 0; };

function widened(c, slot) {
  let x0 = SPAN[0], y0 = SPAN[1], x1 = SPAN[2], y1 = SPAN[3];
  if (WK.plain) for (const k of CUTS3) { if (k.n === 0 || k.n === 3 || k.go !== 0) continue; const dx = WK.tx - k.vx, dy = WK.ty - k.vy; x0 = Math.max(x0, k.x0 + dx); y0 = Math.max(y0, k.y0 + dy); x1 = Math.min(x1, k.x1 + dx); y1 = Math.min(y1, k.y1 + dy); }
  if (x1 > x0 && y1 > y0) { V_SLOT[c] = slot; reach(c, x0, y0, x1, y1); }
}

function reach(c, x0, y0, x1, y1) { const v = c * VN + ((V_IS[c] & V_PENDS) !== 0 ? V_NEWS : V_BOUND); if (x0 < V[v]) V[v] = x0; if (y0 < V[v + 1]) V[v + 1] = y0; if (x1 > V[v + 2]) V[v + 2] = x1; if (y1 > V[v + 3]) V[v + 3] = y1; }



const BX = { b: 0, words: false, pass: -1, drawn: false, clips: false, bits: 0, dense: 1, carrier: 0, root: 0, lx: 0, ly: 0, hx: 0, hy: 0, padx: 0, pady: 0, round: 0, wx: new Float64Array(4), wy: new Float64Array(4) };

let pass = 0, walked = 1;

let K = 0, KP = 0, kn = 0, ko = 0, kr = 0, kx = 0, ky = 0, kw = 0, kh = 0;
function now(k, clock) {
  const o = k * BOX_WORDS; if (BOX.u[o + MOVES] === 0) { NOW.n = 0; NOW.own = NOW.row = BOX.u[o + B_INKS] * INK_WORDS; NOW.x = NOW.y = NOW.w = NOW.h = 0; return false; }
  if (K === k && KP === pass) { NOW.n = kn; NOW.own = ko; NOW.row = kr; NOW.x = kx; NOW.y = ky; NOW.w = kw; NOW.h = kh; }
  else { nows(k, clock); K = k; KP = pass; kn = NOW.n; ko = NOW.own; kr = NOW.row; kx = NOW.x; ky = NOW.y; kw = NOW.w; kh = NOW.h; }
  return true;
}

const PASS = new Uint16Array(132), PASSX = new Float64Array(132), PASSY = new Float64Array(132); let passed = 0, stripped = 0;

const snapped = (v, n, dense) => Math.floor((n + v) * dense + 0.5) / dense - n;


function boxed(b, words, clock) {
  if (!(BX.b === b && BX.pass === pass && (BX.words === words || !BX.clips))) box: {
    const BF = BOX.f, BU = BOX.u, F = STYLES.f, U = STYLES.u, o = b * BOX_WORDS, dense = BF[GLASS_DENSE], bits = BU[o + BITS], clips = (bits & CLIPS) !== 0 || BF[o + SX] !== 0 || BF[o + SY] !== 0;
    BX.b = b; BX.words = words; BX.pass = pass; BX.drawn = false; BX.bits = bits; BX.dense = dense; BX.clips = clips; BX.carrier = 0;
    if (b >= SL_OWN.length) { const n = Math.max(b + 1, SL_OWN.length * 2); SL_OWN = longer(SL_OWN, n); SL_WORDS = longer(SL_WORDS, n); BARE = longer(BARE, n); }
    if (!clips || words) SL_WORDS[b] = 0; if (!clips || !words) SL_OWN[b] = 0;
    now(b, clock);
    own = NOW.own; if ((NOW.n === 0 ? U[own + VISIBILITY] !== 0 : hidden()) || (GLASS.lens !== null && GLASS.lens(b, words))) { if (!clips || words) SL_WORDS[b] = NIL; if (!clips || !words) SL_OWN[b] = NIL; break box; }
    const wide = BF[o + W] + NOW.w, high = BF[o + H] + NOW.h; walked++;
    let veil = 1, far = 0, down = 0, bare = stripped !== 0; const naked = stripped;
    walks: for (;; now(b, clock), own = NOW.own) {
      WK.a = WK.d = WK.hz = WK.seen = 1; WK.b = WK.c = WK.tx = WK.ty = WK.hx = WK.hy = WK.nx = WK.ny = 0; WK.turned = 0; WK.deep = WK.slid = WK.hard = false; WK.plain = WK.still = true; WK.out = 0; CA1.n = CB1.n = CC1.n = 0; passed = far = down = 0; veil = 1; stripped = bare ? b : 0;
      
      
      let sx0 = -FAR, sy0 = -FAR, sx1 = FAR, sy1 = FAR, scissored = false, free = 0, skip = false, segx = 0, segy = 0, first = true, sl = 0, loose = false;
      for (let k = b, n = 0; n < 64; n++) {
        const o = k * BOX_WORDS, bits = BU[o + BITS];
        
        if (!first || words) {
          let l = k < LISTS.length ? LISTS[k] : 0; const lists = l !== 0 || BF[o + SX] !== 0 || BF[o + SY] !== 0 || scrolling(k);
          if (skip) { if (loose && lists && !bare) { bare = true; continue walks; } }
          else if (lists) {
            const dx = Math.floor(BF[o + SX] * dense + 0.5) / dense, dy = Math.floor(BF[o + SY] * dense + 0.5) / dense;
            if ((bits & CLIPS) !== CLIPS) { bends(l); l = 0; } else if (bare) l = 0; else { if (l === 0) l = carrier(k, true); wants(l, -dx, -dy); if ((V_IS[l] & V_MOVES) === 0 && V_TRY[l] !== pass) { V_TRY[l] = pass; if (level(k)) { V_IS[l] |= V_MOVES; pends(l); } else bared = true; } if ((V_IS[l] & V_MOVES) === 0) l = 0; }
            if (l !== 0) { PASS[passed] = l; PASSX[passed] = far; PASSY[passed++] = down; sl++; }
            else { far -= dx; down -= dy; slides(-dx, -dy); segx -= dx; segy -= dy; }
          }
        }
        const c = bare ? 0 : bearerOf(k);
        const v = c * VN, posed = (V_IS[c] & V_MOVES) !== 0, px = posed ? V[v + V_POSE] : BF[o + X] + NOW.x, py = posed ? V[v + V_POSE + 1] : BF[o + Y] + NOW.y, pw = BF[o + W] + NOW.w, ph = BF[o + H] + NOW.h;
        
        if ((bits & (first && !words ? HARD & ~CLIPS : HARD)) !== 0) WK.hard = true;
        if ((!first || words) && (bits & CLIPS) !== 0 && !skip) {
          widths(dense); let x0 = BW[3], y0 = BW[0], x1 = pw - BW[1], y1 = ph - BW[2]; R4[0] = R4[1] = R4[2] = R4[3] = 0;
          if ((bits & BIT_ROUND) !== 0) { radii(pw, ph); R4[0] = Math.max(Math.min(RX[0] - BW[3], RY[0] - BW[0]), 0); R4[1] = Math.max(Math.min(RX[1] - BW[1], RY[1] - BW[0]), 0); R4[2] = Math.max(Math.min(RX[2] - BW[1], RY[2] - BW[2]), 0); R4[3] = Math.max(Math.min(RX[3] - BW[3], RY[3] - BW[2]), 0); }
          if ((bits & BIT_CLIPS_X) === 0) { x0 = -FAR; x1 = FAR; }
          if ((bits & BIT_CLIPS_Y) === 0) { y0 = -FAR; y1 = FAR; }
          if (!cuts(x0, y0, x1, y1, R4, R4[0] === 0 && R4[1] === 0 && R4[2] === 0 && R4[3] === 0, sl, segx, segy) && !bare) { bare = true; continue walks; }
        }
        if ((bits & BIT_SHAPED) !== 0 && !shaped(word(SHAPE), pw, ph, sl, segx, segy) && !bare) { bare = true; continue walks; }
        if ((bits & BIT_CUTS) !== 0) { const c = BU[o + MOVES] + M_PLACE; sx0 = Math.max(sx0, F[c]); sy0 = Math.max(sy0, F[c + 1]); sx1 = Math.min(sx1, F[c] + F[c + 2]); sy1 = Math.min(sy1, F[c + 1] + F[c + 3]); scissored = true; }
        if (c !== 0) { if ((V_IS[c] & V_RUNS) === 0) veil *= V[v + V_NEXT + 3]; } else if ((bits & BIT_FADES) !== 0) { const f = Math.min(1, Math.max(0, F[NOW.row + OPACITY])); WK.seen *= f; if (f <= 0 && bare && carried(k)) V_IS[bearerOf(k)] |= V_HID; }
        if (posed) { const gx = V[v + V_POSE + 2], gy = V[v + V_POSE + 3]; slides(gx, gy); far += gx; down += gy; if (astray(gx * dense, gy * dense) > 0.001) WK.slid = true; if (gx * 64 !== whole(gx * 64) || gy * 64 !== whole(gy * 64)) WK.still = false; }
        else if ((bits & BIT_TURNS) !== 0) {
          WK.still = false;
          turnOf(NOW.row, pw, ph); const gdeep = deeps(NOW.row, 0);
          const ga = T[0], gb = T[1], gc = T[2], gd = T[3], gx = T[4], gy = T[5];
          if (!WK.deep && !gdeep && ga === 1 && gb === 0 && gc === 0 && gd === 1) {
            
            WK.tx += gx; WK.ty += gy; far += gx; down += gy; if (astray(gx * dense, gy * dense) > 0.001) WK.slid = true;
          } else {
            
            if (sl !== 0) { for (let i = 0; i < passed; i++) bends(PASS[i]); continue walks; }
            closes(segx, segy, dense); WK.turned++; segx = segy = 0;
            const a = WK.a, b0 = WK.b, c = WK.c, d = WK.d, tx = WK.tx, ty = WK.ty;
            
            if (WK.deep && gdeep) for (const k of CUTS3) if (k.deep) k.n = 0;
            const hx = WK.hx, hy = WK.hy, hz = WK.hz, ex = T[6], ey = T[7], ez = T[8];
            WK.a = ga * a + gc * b0 + gx * hx; WK.b = gb * a + gd * b0 + gy * hx; WK.c = ga * c + gc * d + gx * hy; WK.d = gb * c + gd * d + gy * hy; WK.tx = ga * tx + gc * ty + gx * hz; WK.ty = gb * tx + gd * ty + gy * hz;
            WK.hx = ex * a + ey * b0 + ez * hx; WK.hy = ex * c + ey * d + ez * hy; WK.hz = ex * tx + ey * ty + ez * hz; WK.deep ||= gdeep;
            WK.plain = false;
          }
        }
        slides(px, py);
        segx += px; segy += py;
        far += px; down += py; if (c !== 0) { PASS[passed] = c; PASSX[passed] = far; PASSY[passed++] = down; if (posed) sl++; if (free !== 0) loose = true; }
        if (U[NOW.own + BACK] && reversed(k, clock, now)) WK.seen = 0;
        const u = BU[o + UP]; if (u === 0) { BX.root = k; break; }
        free = (bits & BIT_FIXED) !== 0 ? 2 : (bits & BIT_PLACED) !== 0 && free === 0 ? 1 : free; skip = false;
        if (free !== 0) { if (heldBy(free, u)) free = 0; else skip = true; }
        if (k === ending) WK.out = 1; k = u; first = false;
        if (now(k, clock) && (bare || bearerOf(k) === 0)) WK.still = false;
        own = NOW.own;
      }
      if (WK.turned) closes(segx, segy, dense); else { WK.nx = segx; WK.ny = segy; }
      
      if (scissored && !cuts(sx0, sy0, sx1, sy1, NONE4, true, sl, 0, 0) && !bare) { bare = true; continue walks; }
      
      if (WK.plain) for (const k of CUTS3) if (k.n !== 0) snaps(k, WK.tx - k.vx, WK.ty - k.vy, 0, 0, dense);
      break;
    }
    stripped = naked; if (bare && b < BARE.length) { BARE[b] = 1; bared = true; } if (veil <= 0) for (let i = 0; i < passed; i++) { const c = PASS[i]; if ((V_IS[c] & V_RUNS) === 0 && !V_LIST[c] && V[c * VN + V_NEXT + 3] <= 0) V_IS[c] |= V_HID; }
    if (WK.seen * veil <= 0 && !ending) { const by = veil <= 0 || bare ? UNSEEN : NIL; if (!clips || words) SL_WORDS[b] = by; if (!clips || !words) SL_OWN[b] = by; break box; }
    now(b, clock);
    own = NOW.own;
    const nx = WK.nx, ny = WK.ny;
    BX.lx = snapped(0, nx, dense); BX.ly = snapped(0, ny, dense); BX.hx = snapped(wide, nx, dense); BX.hy = snapped(high, ny, dense);
    BX.padx = BX.pady = 0;
    
    if (WK.turned || WK.slid || ending) padding(BX, WK.a, WK.b, WK.c, WK.d, dense);
    PASS[passed] = 0; BX.carrier = PASS[0]; const by = BARE[b] !== 0 ? 0 : PASS[0]; if (!clips || words) SL_WORDS[b] = by; if (!clips || !words) SL_OWN[b] = by;
    for (let i = 0; i < passed; i++) { const v = PASS[i] * VN + V_LAYS; V[v] = far - PASSX[i]; V[v + 1] = down - PASSY[i]; }
    BX.drawn = true;
  }
  return BX.drawn;
}

function rounds(U, at, r) {
  U[at] = (r16(r[0]) | (r16(r[1]) << 16)) >>> 0; U[at + 1] = (r16(r[2]) | (r16(r[3]) << 16)) >>> 0;
}




const clears = (k, o, x0, y0, x1, y1) => {
  if (k.n !== 2) return true; if (k.sl !== 0) { x0 = y0 = -Infinity; x1 = y1 = Infinity; }
  x0 = Math.max(x0 + k.vx, k.x0); y0 = Math.max(y0 + k.vy, k.y0); x1 = Math.min(x1 + k.vx, k.x1); y1 = Math.min(y1 + k.vy, k.y1);
  if (o.n !== 0 && o.sl === k.sl) { const dx = k.vx - o.vx, dy = k.vy - o.vy; x0 = Math.max(x0, o.x0 + dx); y0 = Math.max(y0, o.y0 + dy); x1 = Math.min(x1, o.x1 + dx); y1 = Math.min(y1, o.y1 + dy); }
  const l = x0 - k.x0, t = y0 - k.y0, r = k.x1 - x1, b = k.y1 - y1, q = k.r; return x1 <= x0 || y1 <= y0 || !((l < q[0] && t < q[0]) || (r < q[1] && t < q[1]) || (r < q[2] && b < q[2]) || (l < q[3] && b < q[3]));
};
const trims = (x0, y0, x1, y1) => WK.plain && !WK.slid && !ending && ka.n < 3 && kb.n < 3 && clears(ka, kb, x0, y0, x1, y1) && clears(kb, ka, x0, y0, x1, y1);

let ka = CA1, kb = CB1; const NOCUT = cut();
function spares3(x0, y0, x1, y1) {
  if (WK.plain) for (let i = 0; i < 3; i++) {
    const k = i === 0 ? CC1 : i === 1 ? CA1 : CB1, dx = WK.tx - k.vx, dy = WK.ty - k.vy, g = BX.root * BOX_WORDS, F = BOX.f; if (k.n > 2) continue;
    if ((k.go === 0 && x0 + k.vx >= k.x0 && y0 + k.vy >= k.y0 && x1 + k.vx <= k.x1 && y1 + k.vy <= k.y1 && clears(k, NOCUT, x0, y0, x1, y1)) || (k.go === passed && k.n === 1 && k.x0 + dx <= 0 && k.y0 + dy <= 0 && k.x1 + dx >= F[GLASS_WIDE] && k.y1 + dy >= F[GLASS_HIGH] && F[g + W] === F[GLASS_WIDE] && F[g + H] === F[GLASS_HIGH])) { ka = i === 1 ? CB1 : CA1; kb = i === 0 ? CB1 : CC1; return true; }
  }
  return false;
}


const stamp = new Uint32Array(PIECE_WORDS), stampF = new Float32Array(stamp.buffer);
let stamped = -1;
function glyphRow(PU, at) {
  if (stamped !== walked) { stamp.fill(0); mapBox(stampF, stamp, 0, CA1, CB1); stamped = walked; }
  
  if (at + PIECE_WORDS <= PU.length) PU.set(stamp, at);
}
function mapBox(PF, PU, at, ka, kb) {
  PF[at + MAP] = WK.a; PF[at + MAP + 1] = WK.b; PF[at + MAP + 2] = WK.c; PF[at + MAP + 3] = WK.d; PF[at + MAP + 4] = WK.tx; PF[at + MAP + 5] = WK.ty;
  if (WK.deep) { PF[at + EYE] = WK.hx; PF[at + EYE + 1] = WK.hy; PF[at + EYE + 2] = WK.hz; } else { if (ka.n !== 0) PU[at + EYE] = V_PLACE[PASS[ka.go]]; if (kb.n !== 0) PU[at + EYE + 1] = V_PLACE[PASS[kb.go]]; } PF[at + SEEN] = WK.seen;
  
  PF[at + CH] = PF[at + CH + 1] = PF[at + CH + 2] = PF[at + CH + 3] = FARTHER;
  if (ka.n !== 0) mapCut(PF, PU, at + CUT_A, at + CH, at + CUTS, ka); if (kb.n !== 0) mapCut(PF, PU, at + CUT_B, at + CH + 2, at + CUTS + 2, kb);
}
function mapCut(PF, PU, m, half, round, k) { const mx = (k.x0 + k.x1) * 0.5, my = (k.y0 + k.y1) * 0.5, h = k.deep ? WK : FLAT; PF[m] = k.a - mx * h.hx; PF[m + 1] = k.b - my * h.hx; PF[m + 2] = k.c - mx * h.hy; PF[m + 3] = k.d - my * h.hy; PF[m + 4] = k.vx - mx * h.hz; PF[m + 5] = k.vy - my * h.hz; const hx = (k.x1 - k.x0) * 0.5, hy = (k.y1 - k.y0) * 0.5; PF[half + 1] = hy; if (k.n === 3) { PF[half] = -hx; PU[round] = k.p; PU[round + 1] = ending ? 0 : (k.core ??= coreOf(k.p, hx, hy)); } else { if (hx >= 0) PF[half] = hx; else { PF[half] = 0; PF[half + 1] = Math.min(hy, hx); } if (k.n === 1 && WK.plain && !WK.slid && !ending) { PU[round] = PU[round + 1] = 65537; } else rounds(PU, round, k.r); } }



let LIE = new Uint32Array(512), layNext = 0, layEnd = 0; const LAIN = new Map(); export const LIED = [];

function lieOf(row, n) {
  const k = row * 2; if (k >= LIE.length) LIE = longer(LIE, Math.max(k + 2, LIE.length * 2));
  if (LIE[k + 1] >= n) return LIE[k];
  if (LIE[k + 1] !== 0) { const was = LAIN.get(LIE[k + 1]); if (was === undefined) LAIN.set(LIE[k + 1], [LIE[k]]); else was.push(LIE[k]); }
  let at = LAIN.get(n)?.pop();
  if (at === undefined) {
    if (layEnd - layNext < n) { const rows = Math.ceil(n / 16), first = rowsFor(rows); layNext = first * 16; layEnd = layNext + rows * 16; }
    at = layNext; layNext += n;
  }
  LIE[k] = at; LIE[k + 1] = n; return at;
}





const G = new Float64Array(4), GAP = new Float64Array(2), LINE2 = new Float64Array(2), LINE3 = new Float64Array(2), PADS = new Float64Array(4); let SPAN1 = 1;

function pads(b) { const l = layOf(b), aw = ROW.i[b * ROW_WORDS + ASKW]; for (let i = 0; i < 4; i++) PADS[i] = pad(l, i, aw === NEVER ? 0 : aw) / 64; }
function lies(y, halfx, halfy, cell, dense, origin, morex = 0, morey = 0) {
  const U = STYLES.u, F = STYLES.f, how = U[y + L_HOW], what = how & 15, picture = what === LAYER.picture, rim = origin === 1 ? 0 : 1, in2 = origin === 2 ? 1 : 0;
  const ax = -halfx + BW[3] * rim + PADS[3] * in2, ay = -halfy + BW[0] * rim + PADS[0] * in2, rx = halfx - BW[1] * rim - PADS[1] * in2 - ax, ry = halfy - BW[2] * rim - PADS[2] * in2 - ay;
  let ox = rx, oy = ry;
  
  if (picture) { const nat = U[cell + C_LEAD]; ox = nat & 0xffff; oy = nat >>> 16; }
  let tx = ox, ty = oy; const fit = (how >>> 8) & 3, saidx = fit === FIT.auto && isLength(y + L_FIT), saidy = fit === FIT.auto && isLength(y + L_FIT + 2);
  
  if (fit === FIT.cover || fit === FIT.contain) { const k = (fit === FIT.cover ? Math.max : Math.min)((rx + morex) / Math.max(ox, 0.0001), (ry + morey) / Math.max(oy, 0.0001)); tx = ox * k; ty = oy * k; }
  else {
    if (saidx) tx = lengthOf(y + L_FIT, rx); if (saidy) ty = lengthOf(y + L_FIT + 2, ry);
    if (picture) { if (saidx && !saidy) ty = (tx * oy) / Math.max(ox, 0.0001); if (saidy && !saidx) tx = (ty * ox) / Math.max(oy, 0.0001); }
  }
  tx = Math.max(tx, 0.0001); ty = Math.max(ty, 0.0001);
  
  let x0 = ax + lengthOf(y + L_SPOT, rx - tx), y0 = ay + lengthOf(y + L_SPOT + 2, ry - ty);
  
  const againx = (how >>> 16) & 3, againy = (how >>> 18) & 3, unit = dense * 64, wholex = againx === AGAIN.round && rx > 0, wholey = againy === AGAIN.round && ry > 0;
  const fillx = Math.floor((rx * unit) / Math.max(Math.floor(rx / tx + 0.5), 1)) / unit, filly = Math.floor((ry * unit) / Math.max(Math.floor(ry / ty + 0.5), 1)) / unit, wasx = tx, wasy = ty;
  if (wholex) { if (!saidy && !wholey) ty = (wasy * fillx) / wasx; tx = fillx; }
  if (wholey) { if (!saidx && !wholex) tx = (wasx * filly) / wasy; ty = filly; }
  const nx = Math.floor(rx / tx + 0.0001), ny = Math.floor(ry / ty + 0.0001), roomyx = againx === AGAIN.space && nx > 1, roomyy = againy === AGAIN.space && ny > 1;
  GAP[0] = roomyx ? Math.floor(((rx - nx * tx) * unit) / Math.max(nx - 1, 1)) / unit : 0; GAP[1] = roomyy ? Math.floor(((ry - ny * ty) * unit) / Math.max(ny - 1, 1)) / unit : 0;
  if (roomyx) x0 = ax; if (roomyy) y0 = ay;
  const laid = (roomyx || againx === AGAIN.repeat || againx === AGAIN.round ? 32 : 0) | (roomyy || againy === AGAIN.repeat || againy === AGAIN.round ? 64 : 0);
  
  if (picture) { tx += GAP[0]; ty += GAP[1]; GAP[0] = GAP[1] = 0; }
  G[0] = x0; G[1] = y0; G[2] = tx; G[3] = ty; SPAN1 = 1;
  if (what === LAYER.linear) {
    
    const turn = F[y + L_TURN]; let dx = Math.sin(turn), dy = -Math.cos(turn);
    if ((how & 1024) !== 0) { dx = F[y + L_REACH] * ty; dy = F[y + L_REACH + 1] * tx; const n = Math.hypot(dx, dy); dx /= n; dy /= n; }
    LINE2[0] = dx; LINE2[1] = dy; SPAN1 = LINE3[0] = Math.max(Math.abs(tx * dx) + Math.abs(ty * dy), 0.0001); LINE3[1] = 0;
  } else if (picture) {
    const sp = U[cell + C_SPOT], cw = U[cell + C_WIDE], part = PARTS.get(cell); LINE2[0] = sp & 0xffff; LINE2[1] = sp >>> 16; LINE3[0] = cw & 0xffff; LINE3[1] = cw >>> 16;
    
    if (part !== undefined) { G[0] += (tx * part[0]) / part[2]; G[1] += (ty * part[1]) / part[3]; G[2] = (tx * LINE3[0]) / part[2]; G[3] = (ty * LINE3[1]) / part[3]; }
  }
  else {
    const cx = lengthOf(y + L_MID, tx), cy = lengthOf(y + L_MID + 2, ty); LINE2[0] = cx; LINE2[1] = cy; LINE3[0] = F[y + L_TURN]; LINE3[1] = 0;
    if (what === LAYER.radial) {
      const x0 = Math.abs(cx), x1 = Math.abs(tx - cx), y0 = Math.abs(cy), y1 = Math.abs(ty - cy), reach = (how >>> 12) & 7, far = reach >= 2, ring = (how & 2048) !== 0;
      let a = far ? Math.max(x0, x1) : Math.min(x0, x1), b = far ? Math.max(y0, y1) : Math.min(y0, y1);
      if (reach === REACH.said) { a = lengthOf(y + L_REACH, tx); b = ring ? a : lengthOf(y + L_REACH + 2, ty); }
      
      else if (reach === REACH["closest-corner"] || reach === REACH["farthest-corner"]) { if (ring) a = b = Math.hypot(a, b); else { a *= Math.SQRT2; b *= Math.SQRT2; } }
      else if (ring) a = b = far ? Math.max(a, b) : Math.min(a, b);
      SPAN1 = Math.max(a, 0.0001); LINE3[0] = SPAN1 / Math.max(b, 0.0001);
    }
  }
  return ((how & 0xff) | laid | (!picture && origin !== 2 && tx === rx && ty === ry && x0 === ax && y0 === ay ? 128 : 0)) << 8;
}

export function layerAt(b, y, cell, dense, out) { NOW.n = 0; NOW.own = NOW.row = own = BOX.u[b * BOX_WORDS + B_INKS] * INK_WORDS; widths(dense); const origin = (STYLES.u[y + L_HOW] >>> 20) & 3; if (origin === 2) pads(b); const how = lies(y, BOX.f[b * BOX_WORDS + W] / 2, BOX.f[b * BOX_WORDS + H] / 2, cell, dense, origin); for (let i = 0; i < 4; i++) out[i] = G[i]; BX.pass = -1; return how; }
const LINES = new Uint32Array(4), L4 = new Float64Array(4);

function letterAt(PF, at, cell, penx, peny) {
  const U = STYLES.u, sp = U[cell + C_SPOT], cw = U[cell + C_WIDE], ld = U[cell + C_LEAD], ch = U[cell + C_HOW], per = Math.max((ch >>> 2) / 4096, 0.0001), tw = (cw & 0xffff) - 1, th = (cw >>> 16) - 1;
  L4[0] = penx + ((ld & 0xffff) - 32767.5) / per; L4[1] = peny + ((ld >>> 16) - 32767.5) / per; L4[2] = L4[0] + tw / per; L4[3] = L4[1] + th / per;
  PF[at + TEX] = (sp & 0xffff) + 0.5; PF[at + TEX + 1] = (sp >>> 16) + 0.5; PF[at + TEX + 2] = tw; PF[at + TEX + 3] = th; return DRAWN.letter | ((ch & 1) << 4) | ((ch & 2) << 5);
}




export const LACKED = new Map(), RELAYS = new Set(); const lacks = (b, cell) => { LACKED.get(cell)?.add(b); return (STYLES.u[cell + C_WIDE] & 0xffff) === 0; };
let PENX = 0;
function standsAt(b, id, cell, x, n, dense) {
  const parts = GLASS.parts, at = Math.floor(x * dense * parts + 0.5), k = at - Math.floor(at / parts) * parts; let c = k === 0 || id === 0 ? cell : LETTER.u[id * LETTER_WORDS + L_CELL + k] || cellOf(id, k); if (c !== cell && lacks(b, c)) c = cell;
  PENX = (Math.floor(n * dense + 0.5) + (c === cell && k !== 0 ? x * dense : Math.floor(at / parts))) / dense - n; return c;
}


export function ready(b) {
  const parts = GLASS.parts; if (parts === 1) return;
  const o = b * BOX_WORDS, first = BOX.u[o + WORDS_AT], n = BOX.u[o + WORDS_N], dense = BOX.f[GLASS_DENSE]; let head = 0; for (let m = SOFT[b] | 0; m !== 0; m &= m - 1) head++;
  for (let i = head; i < n; i++) { const g = (first + i) * GLYPH_WORDS, id = GLYPH.u[g + G_LETTER], cell = GLYPH.u[g + G_CELL]; if (id === 0 || cell === 0 || cell >>> 31 !== 0) continue; const at = Math.floor(GLYPH.f[g + G_X] * dense * parts + 0.5), k = at - Math.floor(at / parts) * parts; if (k !== 0 && !LETTER.u[id * LETTER_WORDS + L_CELL + k]) cellOf(id, k); }
}


const hollow = (e, s) => (e >>> 26) === DRAWN.panel * 4 + 1 && !(LIST.u[s * 2 + 1] & 4);
const CORNER = 1 - Math.SQRT1_2;


function lay(slot, clock, at) {
  const e0 = LIST.u[slot * 2], e1 = LIST.u[slot * 2 + 1], kind = e0 >>> 28, which = (e0 >>> 24) & 15, b = e0 & 0xffffff;
  const none = kind === 0 || b === 0 || (kind === DRAWN.letter && e1 >= BOX.u[b * BOX_WORDS + WORDS_N]) || !boxed(b, kind === DRAWN.letter, clock);
  
  const letters = !none && kind === DRAWN.letter && CC1.n === 0 && BOX.u[b * BOX_WORDS + WORDS_N] > 1;
  let PF = PIECES.f, PU = PIECES.u; if (!letters) PU.fill(0, at, at + PIECE_WORDS); FROM[slot * 3 + 2] = 0; const frost = kind === DRAWN.panel && e1 === 8; if (at === slot * PIECE_WORDS) { if (frost && !none && (V_IS[BX.carrier] & V_DARK) === 0) { FROSTS.at.add(slot); FROSTS.owed = true; } else if (FROSTS.at.delete(slot)) FROSTS.owed = true; } if (none) return;
  const U = STYLES.u, dense = BX.dense, bits = BX.bits, lx = BX.lx, ly = BX.ly, hx = BX.hx, hy = BX.hy, padx = BX.padx, pady = BX.pady;
  let strip = 0, mx0 = 0, my0 = 0, mx1 = 0, my1 = 0;
  let qx0 = lx, qy0 = ly, qx1 = hx, qy1 = hy, mx = (lx + hx) * 0.5, my = (ly + hy) * 0.5, halfx = (hx - lx) * 0.5, halfy = (hy - ly) * 0.5, sigma = 0, how = kind, rx = RX, ry = RY, inset = false;
  if (kind < DRAWN.letter && BX.round !== walked) { BX.round = walked; if ((bits & BIT_ROUND) !== 0) radii(BOX.f[b * BOX_WORDS + W] + NOW.w, BOX.f[b * BOX_WORDS + H] + NOW.h); else RX[0] = RX[1] = RX[2] = RX[3] = RY[0] = RY[1] = RY[2] = RY[3] = 0; }
  if (kind === DRAWN.panel) {
    widths(dense); how = kind | ((e1 & 7) << 4); qx0 = lx - padx; qy0 = ly - pady; qx1 = hx + padx; qy1 = hy + pady;
    
    if (frost) { how |= 16 | FROST; PU[at + HOW + 3] = 0xffffffff; }
    if ((e1 & 1) !== 0) { if (NOW.n !== 0) post(color(GROUND), PU, at + HOW + 3); else { const c = U[own + GROUND]; if (c >>> 24 !== 0) PU[at + HOW + 3] = c; } }
    
    
    const list = (e1 & 4) !== 0 ? word(LAYERS) : 0, layer = list === 0 || which >= U[list] ? 0 : KEPT.get(b)?.get(which) ?? list + LAYER_HEAD + which * LAYER_WORDS, boxed_ = layer === 0 ? 0 : U[layer + L_HOW] >>> 20, cut = (e1 & 4) === 0 ? (which < 4 ? which : 0) : (boxed_ >>> 2) & 3, wide0 = halfx, high0 = halfy;
    let sx = 0, sy = 0; if (cut === 2 || (boxed_ & 3) === 2) pads(b);
    const round = cut === 0 && (bits & BIT_ROUND) !== 0 && (BW[0] > 0 || BW[1] > 0 || BW[2] > 0 || BW[3] > 0);
    if ((e1 & 2) !== 0 || round) for (let i = 0; i < 4; i++) LINES[i] = lined(word(LINE[i]), BW[i] * dense);
    
    if ((e1 & 2) !== 0) { let s = 0, lines = 0; while (s < 3 && !(BW[s] > 0)) s++; for (let i = 0; i < 4; i++) { const j = BW[i] > 0 || LINES[s] !== 2 ? i : s; hue(TONE[j], PU, at + TINT + i); lines |= LINES[j] << (4 * i); } PU[at + MORE + 3] = lines; }
    
    
    if (round) {
      let hides = true, sixth = false;
      for (let i = 0; i < 4; i++) { const st = LINES[i]; if (BW[i] <= 0 || color(TONE[i])[3] < 0.999 || st === 1 || st === 3 || st === 4) hides = false; if (st === 5) sixth = true; }
      how |= (hides ? 128 : 1 << 24) | (sixth ? 1 << 25 : 0);
    }
    const edge = cut === 0 ? dense : 0; let n0 = Math.floor(BW[0] * edge + 0.5), n1 = Math.floor(BW[1] * edge + 0.5), n2 = Math.floor(BW[2] * edge + 0.5), n3 = Math.floor(BW[3] * edge + 0.5);
    PU[at + MORE] = (n0 | (n1 << 16)) >>> 0; PU[at + MORE + 1] = (n2 | (n3 << 16)) >>> 0;
    if (cut !== 0) {
      const far = cut === 2 ? 1 : 0, i0 = BW[0] + PADS[0] * far, i1 = BW[1] + PADS[1] * far, i2 = BW[2] + PADS[2] * far, i3 = BW[3] + PADS[3] * far; sx = (i3 - i1) * 0.5; sy = (i0 - i2) * 0.5;
      qx0 += i3; qx1 -= i1; qy0 += i0; qy1 -= i2; mx += sx; my += sy; halfx -= (i3 + i1) * 0.5; halfy -= (i0 + i2) * 0.5; inset = true;
      if ((bits & BIT_ROUND) !== 0 && rx !== NONE4) { const X4 = RX, Y4 = RY; rx = BX.wx; ry = BX.wy; rx[0] = Math.max(0, X4[0] - i3); ry[0] = Math.max(0, Y4[0] - i0); rx[1] = Math.max(0, X4[1] - i1); ry[1] = Math.max(0, Y4[1] - i0); rx[2] = Math.max(0, X4[2] - i1); ry[2] = Math.max(0, Y4[2] - i2); rx[3] = Math.max(0, X4[3] - i3); ry[3] = Math.max(0, Y4[3] - i2); }
      if (!(halfx > 0 && halfy > 0)) { PU.fill(0, at, at + PIECE_WORDS); return; }
    }
    
    if (layer && e1 > 7 && (U[layer + L_HOW] & 15) === LAYER.picture && U[(e1 >>> 3) + C_WIDE] === 0) { if ((e1 & 3) === 0) return; }
    else if (layer) {
      const y = layer, n = U[y + L_N], groups = n === 0 ? 0 : Math.max(1, Math.ceil((n - 1) / 3)), l = lieOf(at / PIECE_WORDS, 3 + groups * 2), o = l * 4; how |= lies(y, wide0, high0, e1 >>> 3, dense, boxed_ & 3); G[0] -= sx; G[1] -= sy; PF = PIECES.f; PU = PIECES.u; PU[at + HOW + 1] = l;
      
      
      const pic = (U[y + L_HOW] & 15) === LAYER.picture;
      if (pic && (e1 & 3) === 0 && (how & (96 << 8)) === 0 && !WK.deep && !ending) {
        const g0 = G[0], g1 = G[1], g2 = G[2], g3 = G[3], wide = BOX.f[b * BOX_WORDS + W] + NOW.w, high = BOX.f[b * BOX_WORDS + H] + NOW.h, at0 = cut === 0 ? 1 : 0; lies(y, wide * 0.5, high * 0.5, e1 >>> 3, dense, boxed_ & 3, wide0 * 2 - wide, high0 * 2 - high);
        stretched(0, wide, qx0 + padx, qx1 - padx, lx, WK.nx, dense); stretched(1, high, qy0 + pady, qy1 - pady, ly, WK.ny, dense); if (!(FIT2[1] > FIT2[0] && FIT2[5] > FIT2[4])) { PU.fill(0, at, at + PIECE_WORDS); return; }
        const l0 = FIT2[0] - qx0 - padx, t0 = FIT2[4] - qy0 - pady, r0 = qx1 - padx - FIT2[1], b0 = qy1 - pady - FIT2[5];
        if (l0 >= BW[3] * at0 && t0 >= BW[0] * at0 && r0 >= BW[1] * at0 && b0 >= BW[2] * at0 && ((bits & BIT_ROUND) === 0 || rx === NONE4 || ((l0 >= rx[0] || t0 >= ry[0]) && (r0 >= rx[1] || t0 >= ry[1]) && (r0 >= rx[2] || b0 >= ry[2]) && (l0 >= rx[3] || b0 >= ry[3])))) {
          mx = (FIT2[0] + FIT2[1]) * 0.5; my = (FIT2[4] + FIT2[5]) * 0.5; halfx = (FIT2[1] - FIT2[0]) * 0.5; halfy = (FIT2[5] - FIT2[4]) * 0.5; G[0] = FIT2[2] - mx; G[1] = FIT2[6] - my; G[2] = FIT2[3]; G[3] = FIT2[7]; qx0 = FIT2[0] - padx; qx1 = FIT2[1] + padx; qy0 = FIT2[4] - pady; qy1 = FIT2[5] + pady;
          n0 = n1 = n2 = n3 = PU[at + MORE] = PU[at + MORE + 1] = 0; how &= ~(128 | (3 << 24)); if (!WK.turned && !WK.slid) how |= 1 << 27; rx = ry = NONE4; inset = true;
        } else { G[0] = g0; G[1] = g1; G[2] = g2; G[3] = g3; }
      }
      PU[at + HOW + 2] = (U[y + L_HOW] >>> 16) & 15;
      PF[o] = G[0]; PF[o + 1] = G[1]; PF[o + 2] = G[2]; PF[o + 3] = G[3]; PF[o + 4] = GAP[0]; PF[o + 5] = GAP[1]; PF[o + 6] = LINE2[0]; PF[o + 7] = LINE2[1]; PF[o + 8] = LINE3[0]; PF[o + 9] = LINE3[1]; PU[o + 10] = groups;
      
      
      
      if ((pic ? (n0 === 0 || veils(0, dense)) && (n1 === 0 || veils(1, dense)) && (n2 === 0 || veils(2, dense)) && (n3 === 0 || veils(3, dense)) : (groups === 1 || groups === 2)) && !WK.deep && (!ending || turning) && (cut === 0 || pic)) {
        const rim = (Math.max(n0, n1, n2, n3) + (pic || 0.001)) / dense, w = halfx - rim, h = halfy - rim;
        const x = G[0] <= -w && G[0] + G[2] >= w, y = G[1] <= -h && G[1] + G[3] >= h;
        if (x && y) { if (pic) how &= ~(96 << 8); how |= 1 << 21; }
        else if (pic && ((how & (32 << 8)) || (G[0] <= -halfx && G[0] + G[2] >= halfx)) && ((how & (64 << 8)) || (G[1] <= -halfy && G[1] + G[3] >= halfy))) how |= 1 << 21;
      }
      
      let s = -Infinity; for (let j = 0; groups !== 0 && j <= groups * 3; j++) {
        const k = U[y + L_STOPS] + Math.min(j, n - 1) * STOP_WORDS, g = o + 12 + ((j / 3) | 0) * 8 + (j % 3); s = Math.max(s, lengthOf(k + 1, SPAN1));
        if (j < groups * 3) { PU[g] = U[k]; PF[g + 4] = s; } if (j % 3 === 0 && j !== 0) { PU[g - 5] = U[k]; PF[g - 1] = s; }
      }
      PF[o + 11] = groups === 0 ? 0 : s; LIED.push(o, 12 + groups * 8);
    }
  } else if (kind === DRAWN.shadow || kind === DRAWN.inside) {
    shade(e1 === 5 && kind === DRAWN.shadow ? CASTS : SHADOWS, which, SHADOW_WORDS); if (e1 === 5 && kind === DRAWN.shadow) { const a = color(GROUND)[3]; for (let i = 0; i < 4; i++) SC[i] *= a; } if (SC[3] <= 0) return; sigma = SV[2] * 0.5; const grow = SV[3], ox = SV[0], oy = SV[1]; strip = e1; post(SC, PU, at + HOW + 3);
    if (kind === DRAWN.shadow) {
      
      const sx0 = lx + ox - grow, sy0 = ly + oy - grow, sx1 = hx + ox + grow, sy1 = hy + oy + grow, grown = (r) => (r <= 0 ? 0 : grow < 0 ? Math.max(r + grow, 0) : Math.max(r + grow * (r < grow ? 1 + (r / Math.max(grow, 0.0001) - 1) ** 3 : 1), 0));
      rx = BX.wx; ry = BX.wy; for (let i = 0; i < 4; i++) { rx[i] = grown(RX[i]); ry[i] = grown(RY[i]); }
      
      const under = color(GROUND)[3] >= 0.999 ? 1 : 0;
      
      PF[at + TINT] = e1 === 5 ? -FAR : Math.max(halfx - under, 0); PF[at + TINT + 1] = e1 === 5 ? -FAR : Math.max(halfy - under, 0); PF[at + TINT + 2] = mx - (sx0 + sx1) * 0.5; PF[at + TINT + 3] = my - (sy0 + sy1) * 0.5;
      for (let i = 0; i < 4; i++) { R4[i] = Math.max(RX[i] - under, 0); S1[i] = Math.max(RY[i] - under, 0); }
      halfx = Math.max((sx1 - sx0) * 0.5, 0); halfy = Math.max((sy1 - sy0) * 0.5, 0); mx = (sx0 + sx1) * 0.5; my = (sy0 + sy1) * 0.5;
      const farx = sigma * 3 + Math.max(padx, 1 / dense), fary = sigma * 3 + Math.max(pady, 1 / dense); qx0 = sx0 - farx; qy0 = sy0 - fary; qx1 = sx1 + farx; qy1 = sy1 + fary;
      
      const inx = under + Math.max(R4[0], R4[1], R4[2], R4[3]) * CORNER + Math.max(padx, 1 / dense), iny = under + Math.max(S1[0], S1[1], S1[2], S1[3]) * CORNER + Math.max(pady, 1 / dense);
      mx0 = lx + inx; my0 = ly + iny; mx1 = hx - inx; my1 = hy - iny;
    } else {
      
      widths(dense); const ix0 = lx + BW[3], iy0 = ly + BW[0], ix1 = hx - BW[1], iy1 = hy - BW[2];
      rx = BX.wx; ry = BX.wy; rx[0] = Math.max(RX[0] - BW[3], 0); rx[1] = Math.max(RX[1] - BW[1], 0); rx[2] = Math.max(RX[2] - BW[1], 0); rx[3] = Math.max(RX[3] - BW[3], 0); ry[0] = Math.max(RY[0] - BW[0], 0); ry[1] = Math.max(RY[1] - BW[0], 0); ry[2] = Math.max(RY[2] - BW[2], 0); ry[3] = Math.max(RY[3] - BW[2], 0);
      halfx = Math.max((ix1 - ix0) * 0.5, 0); halfy = Math.max((iy1 - iy0) * 0.5, 0); mx = (ix0 + ix1) * 0.5; my = (iy0 + iy1) * 0.5;
      PF[at + TINT] = Math.max(halfx - grow, 0); PF[at + TINT + 1] = Math.max(halfy - grow, 0); PF[at + TINT + 2] = ox; PF[at + TINT + 3] = oy;
      for (let i = 0; i < 4; i++) { R4[i] = Math.max(rx[i] - grow, 0); S1[i] = Math.max(ry[i] - grow, 0); }
      qx0 = ix0 - padx; qy0 = iy0 - pady; qx1 = ix1 + padx; qy1 = iy1 + pady;
      
      const inx = Math.max(R4[0], R4[1], R4[2], R4[3]) * CORNER + sigma * 3 + Math.max(padx, 1 / dense), iny = Math.max(S1[0], S1[1], S1[2], S1[3]) * CORNER + sigma * 3 + Math.max(pady, 1 / dense);
      mx0 = mx + ox - halfx + grow + inx; my0 = my + oy - halfy + grow + iny; mx1 = mx + ox + halfx - grow - inx; my1 = my + oy + halfy - grow - iny;
    }
    
    how |= RING_OWN[e1] << 4;
    
    rounds(PU, at + MORE, R4); rounds(PU, at + MORE + 2, S1);
  } else if (kind === DRAWN.frame) {
    
    
    const y = KEPT.get(b)?.get(-1) ?? word(FRAMED); if (y === 0 || (U[e1 + C_WIDE] & 0xffff) === 0) return;
    widths(dense); let f0 = BW[0] * dense, f1 = BW[1] * dense, f2 = BW[2] * dense, f3 = BW[3] * dense; const areax = (hx - lx) * dense, areay = (hy - ly) * dense;
    const fits = Math.min(areax / Math.max(f3 + f1, 0.0001), areay / Math.max(f0 + f2, 0.0001)), less = (v) => Math.floor(v * fits * 64 + 0.01) / 64;
    if (fits < 1) { f0 = less(f0); f1 = less(f1); f2 = less(f2); f3 = less(f3); }
    if (areax - f3 - f1 <= 0.02) { f3 = Math.floor(f3 + 0.5); f1 = areax - f3; } else { f3 = Math.floor(f3); f1 = Math.floor(f1); }
    if (areay - f0 - f2 <= 0.02) { f0 = Math.floor(f0 + 0.5); f2 = areay - f0; } else { f0 = Math.floor(f0); f2 = Math.floor(f2); }
    PF[at + TINT] = f0 / dense; PF[at + TINT + 1] = f1 / dense; PF[at + TINT + 2] = f2 / dense; PF[at + TINT + 3] = f3 / dense; PU[at + HOW + 1] = y; PU[at + MORE + 3] = e1;
    rx = ry = NONE4; qx0 = lx - padx; qy0 = ly - pady; qx1 = hx + padx; qy1 = hy + pady;
  } else if (kind === DRAWN.cast) {
    
    if (lacks(b, e1) || STYLES.f[e1 + C_BOX] === 0) return; shade(CASTS, which, SHADOW_WORDS); post(SC, PU, at + HOW + 3); rx = ry = NONE4;
    const far = 32768 - (U[e1 + C_LEAD] & 0xffff), o = b * BOX_WORDS, fx = (far * BOX.f[o + W]) / STYLES.f[e1 + C_BOX], fy = (far * BOX.f[o + H]) / STYLES.f[e1 + C_BOX + 1]; qx0 = lx + SV[0] - fx; qy0 = ly + SV[1] - fy; qx1 = hx + SV[0] + fx; qy1 = hy + SV[1] + fy;
    PF[at + TEX] = U[e1 + C_SPOT] & 0xffff; PF[at + TEX + 1] = U[e1 + C_SPOT] >>> 16; PF[at + TEX + 2] = U[e1 + C_WIDE] & 0xffff; PF[at + TEX + 3] = U[e1 + C_WIDE] >>> 16; how = DRAWN.letter | ((U[e1 + C_HOW] & 2) << 5);
  } else if (kind === DRAWN.letter) {
    
    const BU = BOX.u, o = b * BOX_WORDS, GU = GLYPH.u, GF = GLYPH.f;
    const row = BU[o + WORDS_AT] + e1, g = row * GLYPH_WORDS; let cell = GU[g + G_CELL];
    if (cell === 0) { PU.fill(0, at, at + PIECE_WORDS); return; }
    let penx = GF[g + G_X], peny = GF[g + G_Y]; const line = cell >>> 31 === 1;
    
    const lo = which > GROUPS ? which - GROUPS - 1 : which - 1; let hi = lo, gx0 = 0, gy0 = 0, gx1 = 0, gy1 = 0, list = 0;
    if (which > GROUPS) {
      list = word(WORD_SHADOWS); hi = NOW.n !== 0 || list === 0 ? lo : groupEnd(list, lo); gx0 = gy0 = Infinity; gx1 = gy1 = -Infinity;
      for (let k = lo; k <= hi; k++) { const s = list + SHADOW_HEAD + k * WORD_SHADOW_WORDS, x = STYLES.f[s], y = STYLES.f[s + 1]; if (x < gx0) gx0 = x; if (y < gy0) gy0 = y; if (x > gx1) gx1 = x; if (y > gy1) gy1 = y; }
    }
    if (which !== 0) {
      shade(WORD_SHADOWS, lo, WORD_SHADOW_WORDS); if (SV[2] >= 0 && hi === lo) { penx += SV[0]; peny += SV[1]; }
      
      
      
      if (SV[2] !== 0) {
        if (line) { if (SV[2] < 0) { PU.fill(0, at, at + PIECE_WORDS); return; } sigma = SV[2] * 0.5; }
        else {
          const softs = GU[BU[o + WORDS_AT] * GLYPH_WORDS + G_LETTER], bit = 1 << lo; let below = softs & (bit - 1), n = 0; while (below !== 0) { n += below & 1; below >>>= 1; }
          const table = GU[(BU[o + WORDS_AT] + n) * GLYPH_WORDS + G_CELL], id = GU[g + G_LETTER]; cell = (softs & bit) !== 0 && table !== 0 && id < U[table + 1] ? U[U[table] + id] : 0;
          if (cell === 0) { PU.fill(0, at, at + PIECE_WORDS); return; }
        }
      }
    }
    if (!line && lacks(b, cell)) { PU.fill(0, at, at + PIECE_WORDS); return; }
    if (letters) glyphRow(PU, at);
    rx = ry = NONE4;
    if (line) {
      const wide = ((cell >>> 12) & 0x3ffff) / 16, high = (cell & 0xfff) / 16; qx0 = penx; qy0 = peny; qx1 = penx + wide; qy1 = peny + high;
      if (WK.plain && ending >= 0) { const ax = WK.tx, ay = WK.ty; qx0 = whole((ax + qx0) * dense) / dense - ax; qy0 = whole((ay + qy0) * dense) / dense - ay; qx1 = Math.max(whole((ax + penx + wide) * dense), whole((ax + penx) * dense)) / dense - ax; qy1 = Math.max(whole((ay + peny + high) * dense), whole((ay + peny) * dense) + 1) / dense - ay; }
      
      if (hi !== lo) { qx0 += gx0; qy0 += gy0; qx1 += gx1; qy1 += gy1; }
      how = DRAWN.letter | 32;
    } else {
      
      if (WK.plain && ending >= 0) { peny = snapped(peny, WK.ty, dense); if (which === 0 || SV[2] === 0) { const px = GF[g + G_X]; cell = standsAt(b, GU[g + G_LETTER], cell, px, WK.tx, dense); penx += PENX - px; } }
      how = letterAt(PF, at, cell, penx, peny); qx0 = L4[0]; qy0 = L4[1]; qx1 = L4[2]; qy1 = L4[3];
      
      if (hi !== lo) {
        const per = PF[at + TEX + 2] / Math.max(L4[2] - L4[0], 0.0001); for (let i = 0; i < 4; i++) PF[at + TINT + i] = PF[at + TEX + i];
        qx0 += gx0; qy0 += gy0; qx1 += gx1; qy1 += gy1; PF[at + TEX] += gx0 * per; PF[at + TEX + 1] += gy0 * per; PF[at + TEX + 2] += (gx1 - gx0) * per; PF[at + TEX + 3] += (gy1 - gy0) * per;
        how |= GROUPED; PU[at + HOW + 1] = list; PU[at + HOW + 2] = lo | ((hi - lo + 1) << 8); PF[at + MORE] = per;
      }
    }
    FROM[slot * 3] = GU[g]; FROM[slot * 3 + 1] = GU[g + 1]; FROM[slot * 3 + 2] = GU[g + G_CELL];
    if (which !== 0) post(SC, PU, at + HOW + 3); else if (NOW.n !== 0) post(color(line ? UNDERLINE : INKY), PU, at + HOW + 3); else { const c = U[own + (line ? UNDERLINE : INKY)]; if (c >>> 24 !== 0) PU[at + HOW + 3] = c; }
  } else return;
  
  if ((how & 15) === DRAWN.letter) {
    mx = (qx0 + qx1) * 0.5; my = (qy0 + qy1) * 0.5; halfx = (qx1 - qx0) * 0.5; halfy = (qy1 - qy0) * 0.5;
    if ((how & 32) !== 0) { const x = padx + sigma * 3, y = pady + sigma * 3; qx0 -= x; qy0 -= y; qx1 += x; qy1 += y; }
  }
  
  
  
  if (hollow(e0, slot)) {
    const k = CA1.n === 3 ? CA1 : CB1;
    if (k.n === 3 && !ending && !BX.carrier && !WK.deep && WK.b === 0 && WK.c === 0 && WK.a > 0 && WK.d > 0
      && k.a === 1 && k.b === 0 && k.c === 0 && k.d === 1) {
      const hx = (k.x1 - k.x0) / 2, hy = (k.y1 - k.y0) / 2, core = k.core ??= coreOf(k.p, hx, hy);
      if (core > 0 && core < 0x80000000) {
        const pad = 1 / (dense * Math.min(WK.a, WK.d)), x = k.x0 + hx - k.vx, y = k.y0 + hy - k.vy;
        const dx = hx * (core & 32767) / 32768 - pad, dy = hy * (core >>> 16) / 32768 - pad;
        mx0 = x - dx; mx1 = x + dx; my0 = y - dy; my1 = y + dy; strip = which - 3;
      }
    }
    if (!strip && which !== 4) return;
  }
  if (strip > 0 && strip <= 4) {
    let ix0 = Math.min(Math.max(mx0, qx0), qx1), iy0 = Math.min(Math.max(my0, qy0), qy1), ix1 = Math.min(Math.max(mx1, qx0), qx1), iy1 = Math.min(Math.max(my1, qy0), qy1);
    if (ix1 <= ix0 || iy1 <= iy0) { ix0 = ix1 = qx1; iy0 = iy1 = qy1; }
    if (strip === 1) qy1 = iy0; else if (strip === 2) qy0 = iy1; else if (strip === 3) { qy0 = iy0; qy1 = iy1; qx1 = ix0; } else if (strip === 4) { qy0 = iy0; qy1 = iy1; qx0 = ix1; }
  }
  ka = CA1; kb = CB1; if (CC1.n !== 0 && !spares3(qx0, qy0, qx1, qy1)) { stripped = b; BX.pass = -1; lay(slot, clock, at); stripped = 0; BX.pass = -1; return; }
  PF[at + Q] = qx0; PF[at + Q + 1] = qy0; PF[at + Q + 2] = qx1; PF[at + Q + 3] = qy1; PF[at + MID] = mx; PF[at + MID + 1] = my;
  if (!letters) mapBox(PF, PU, at, ka, kb);
  
  
  if (WK.plain && !ending) how |= PLAIN;
  if (ka.n === 0 && kb.n === 0) how |= 1 << 26; else if (trims(qx0, qy0, qx1, qy1)) how |= SQUARE | (1 << 26); else if (WK.deep ? ka.deep : ka.n < 2 && kb.n < 2 && (!ending || turning)) how |= SQUARE;
  if (!WK.turned && !WK.slid && !ending && (bits & BIT_ROUND) === 0 && (kind === DRAWN.panel || kind === DRAWN.frame) && !inset) how |= 1 << 27;
  if (WK.deep) how |= 1 << 28;
  
  const hues = word(frost ? FROSTED : HUED);
  if (hues !== 0) {
    let from = 0; if (kind === DRAWN.cast || (kind === DRAWN.shadow && e1 === 5)) { const l = word(CASTS); if (l !== 0 && which < U[l]) from = U[l + SHADOW_HEAD + which * SHADOW_WORDS + 5] >>> 8; } else if (kind === DRAWN.letter && which !== 0) { const l = word(WORD_SHADOWS), k = which > GROUPS ? which - GROUPS - 1 : which - 1; if (l !== 0 && k < U[l]) from = U[l + SHADOW_HEAD + k * WORD_SHADOW_WORDS + 4]; }
    if (from < U[hues]) { how |= TONED; PU[at + PIECE_HUES] = (hues | (from << 24)) >>> 0; }
  }
  
  PU[at + HOW] = (how | (kind !== DRAWN.cast && WK.plain && WK.still && !ending && ka.n === 0 && kb.n === 0 && ((how & 47) === DRAWN.letter ? which === 0 : kind === DRAWN.panel && (e1 & 12) === 0 && !inset) ? 1 << 31 : 0)) >>> 0; PU[at + PIECE_SLIDE] = V_PLACE[BX.carrier]; if (kind === DRAWN.panel || kind === DRAWN.frame) PF[at + MORE + 2] = dense;
  if ((bits & BIT_ROUND) !== 0 && rx !== NONE4) { if (rx === RX) for (let i = 0; i < 4; i++) PU[at + ROUND + i] = RW[i]; else { rounds(PU, at + ROUND, rx); rounds(PU, at + ROUND + 2, ry); } }
  PF[at + HALF] = halfx; PF[at + HALF + 1] = halfy; PF[at + HALF + 2] = sigma; PF[at + HALF + 3] = FAR;
  
  if (kind === DRAWN.panel) insides(PF, PU, at, WK.deep || (ending && !turning) ? FAR : turning ? 0 : WK.turned ? padx + pady : Math.max(padx, pady, 1 / dense));
  else if ((kind === DRAWN.shadow || kind === DRAWN.inside) && (how & (PLAIN | (1 << 26))) === (PLAIN | (1 << 26)) && circles(PU, at + ROUND) && circles(PU, at + MORE)) PU[at + HOW] = (PU[at + HOW] | HANDED) >>> 0;
  if (WK.deep && kb.deep) PU[at + HOW] |= 1 << 27;
  
  const is = PU[at + HOW]; if ((is & FROST) === 0 && ((is & TONED) !== 0 || ((is & 15) !== DRAWN.letter ? (is & HANDED) === 0 : (is & (GROUPED | (1 << 26) | (1 << 28))) !== 1 << 26 || ((is & 32) !== 0 && (sigma !== 0 || ((is & PLAIN) === 0 && (ending <= 0 || WK.hard))))))) PU[at + HOW] = (is | (1 << 30)) >>> 0;
  
  
  if (!ending && kind === DRAWN.panel && (how & (1 << 21)) && OPAQUE.has(e1 >>> 3)) {
    const g = hands.screen(BX.root), area = halfx * halfy * Math.abs(WK.a * WK.d);
    if (g && (g.cover === slot || !(g.coverArea > area) || !OPAQUE.has(LIST.u[g.cover * 2 + 1] >>> 3))) {
      g.cover = slot; g.coverArea = area;
    }
  }
  
  if (BX.carrier !== 0 && raw(at)) widened(BX.carrier, slot);
}

let arc;

const equalRadii = (a, b) => a === b && (a & 0xffff) === a >>> 16;
const circles = (PU, o) => PU[o] === PU[o + 2] && PU[o + 1] === PU[o + 3] && equalRadii(PU[o], PU[o + 1]);

const same = (x, y, rx, ry) => x * y === 0 || (x === rx && y === ry);
const dots = (lines) => (lines & 15) === 3 || (lines & 15) === 4;

const FIT2 = new Float64Array(8);
function stretched(a, long, lo, hi, l, t, d) {
  const from = long * 0.5 + G[a], size = G[a + 2], begins = Math.max(from, lo - l), w = from + size - begins, o = a * 4, x0 = from < lo - l ? lo : whole((t + begins) * d) / d - t, w1 = whole(w * d) / d, k = w1 / Math.max(w, 0.0001);
  FIT2[o] = Math.max(x0, lo); FIT2[o + 1] = Math.min(x0 + w1, hi); FIT2[o + 2] = x0 + (from - begins) * k; FIT2[o + 3] = size * k;
}

const veils = (i, dense) => lined(word(LINE[i]), BW[i] * dense) === 2 && color(TONE[i])[3] > 0.999;

const once = (PF, PU, how, lay, l, hid) => (how & (1 << 21)) !== 0 && (lay === LAYER.picture || ((PU[l + 10] === 1 || PU[l + 10] === 2) && (hid || (lay === LAYER.linear && (how & (96 << 8)) === 96 << 8 && PF[l + 4] === 0 && PF[l + 5] === 0))));




function insides(PF, PU, at, reach) {
  const r0 = PU[at + ROUND], r1 = PU[at + ROUND + 1], r2 = PU[at + ROUND + 2], r3 = PU[at + ROUND + 3], x0 = r0 & 0xffff, x1 = r0 >>> 16, x2 = r1 & 0xffff, x3 = r1 >>> 16, y0 = r2 & 0xffff, y1 = r2 >>> 16, y2 = r3 & 0xffff, y3 = r3 >>> 16;
  const how = PU[at + HOW], own = (how >>> 4) & 15, n0 = PU[at + MORE] & 0xffff, n1 = PU[at + MORE] >>> 16, n2 = PU[at + MORE + 1] & 0xffff, n3 = PU[at + MORE + 1] >>> 16, lines = PU[at + MORE + 3], line = lines & 15;
  const even = (own & 2) !== 0 && PU[at + TINT] === PU[at + TINT + 1] && PU[at + TINT] === PU[at + TINT + 2] && PU[at + TINT] === PU[at + TINT + 3] && lines === line * 0x1111, one = even && (line === 2 || line === 5) && n0 > 0 && n1 > 0 && n2 > 0 && n3 > 0;
  const rim = n0 === n1 && n0 === n2 && n0 === n3, round = r0 === r2 && r1 === r3;
  let filled = false;
  if (one && !(rim && round)) {
    const per = 32 / PF[at + MORE + 2], top = n0 * per, right = n1 * per, low = n2 * per, left = n3 * per;
    filled = Math.max(x0, left) === Math.max(x3, left) && Math.max(x1, right) === Math.max(x2, right) && Math.max(y0, top) === Math.max(y1, top) && Math.max(y2, low) === Math.max(y3, low);
  }
  const circle = round && equalRadii(r0, r1), lay = (how >>> 8) & 15, over = (own & 2) !== 0;
  const sides = over && (how & (1 << 27)) !== 0;
  const rx = circle ? x0 : Math.max(x0, x1, x2, x3), ry = round ? rx : Math.max(y0, y1, y2, y3);
  let handed = false, four = false;
  if ((how & ((1 << 26) | TONED | FROST | (1 << 30))) === 1 << 26 && ((how & PLAIN) !== 0 || (ending > 0 && !WK.hard && lay === 0)) && (over ? even && line === 2 && (sides || (one && rim)) : (own & 8) === 0 || rim)) {
    
    const alike = circle || (same(x0, y0, rx, ry) && same(x1, y1, rx, ry) && same(x2, y2, rx, ry) && same(x3, y3, rx, ry));
    four = !alike && lay === 0 && round;
    handed = (alike || four) && (lay === 0 || once(PF, PU, how, lay, PU[at + HOW + 1] * 4, over ? PU[at + TINT] >>> 24 === 255 : (own & 8) !== 0 || (n0 | n1 | n2 | n3) === 0));
    if (handed && sides) { const d = PF[at + MORE + 2]; PF[at + CUTS] = n0 / d; PF[at + CUTS + 1] = n1 / d; PF[at + CUTS + 2] = n2 / d; PF[at + CUTS + 3] = n3 / d; }
    else if (handed && four) { PF[at + CUTS] = x0 / 32; PF[at + CUTS + 1] = x1 / 32; PF[at + CUTS + 2] = x2 / 32; PF[at + CUTS + 3] = x3 / 32; PF[at + TEX] = n0 / PF[at + MORE + 2]; }
    else if (handed) { PF[at + CUTS] = rx / 32; PF[at + CUTS + 1] = ry / 32; PF[at + CUTS + 2] = n0 / PF[at + MORE + 2]; PF[at + CUTS + 3] = (x0 * y0 !== 0 ? 1 : 0) + (x1 * y1 !== 0 ? 2 : 0) + (x2 * y2 !== 0 ? 4 : 0) + (x3 * y3 !== 0 ? 8 : 0); }
  }
  PU[at + HOW] = ((how & ~(SLOPE | ONE | FILLED | HANDED | (lay === 0 ? GROUPED : 0))) | (handed ? HANDED | (four ? GROUPED : 0) : 0) | (one ? ONE : 0) | (filled ? FILLED : 0) | (!circle && ((own & 5) !== 0 || filled) ? SLOPE : 0)) >>> 0;
  if ((own & 2) !== 0 && (r0 | r1 | r2 | r3) !== 0 && ((dots(lines) && n0 > 0) || (dots(lines >>> 4) && n1 > 0) || (dots(lines >>> 8) && n2 > 0) || (dots(lines >>> 12) && n3 > 0))) {
    const dense = PF[at + MORE + 2] / 32, t = Math.floor(n0 / 2 + 0.001), r = Math.floor(n1 / 2 + 0.001), b = Math.floor(n2 / 2 + 0.001), l = Math.floor(n3 / 2 + 0.001);
    arc ??= cpu("./arc.c")().arc;
    PF[at + TEX] = arc(x0 * dense - l, y0 * dense - t); PF[at + TEX + 1] = arc(x1 * dense - r, y1 * dense - t); PF[at + TEX + 2] = arc(x2 * dense - r, y2 * dense - b); PF[at + TEX + 3] = arc(x3 * dense - l, y3 * dense - b);
  }
  const none = (how & (1 << 27)) !== 0 && (own & 10) === 0; PF[at + HALF + 2] = none ? -1 : reach + (rim ? n0 : Math.max(n0, n1, n2, n3)) / PF[at + MORE + 2]; PF[at + HALF + 3] = none ? -1 : reach + Math.max(rx, ry) / 32;
  if (turning && !WK.deep) PF[at + HALF + 2] = -2 - PF[at + HALF + 2];
}


export const laying = [lay, lies, insides, lengthOf];



let OWED = new Uint16Array(64), low = 1 << 29, high = -1, gliding = 0, owings = 0;
export let owed = 0;





let FROM = new Uint32Array(3 * 1024), fromRound = 0;
let GID = new Uint16Array(1024), MEM = new Uint32Array(256), BY = new Uint16Array(256), SCRATCH = new Uint32Array(PIECE_WORDS * 16), SCRATCH_F = new Float32Array(SCRATCH.buffer);
const G_IS = [0], G_BOX = [0], G_ROW = [0], G_SIZE = [0], G_N = [0], G_CLOCK = [0], G_ASKED = [0], G_BY = [0], G_ARC = [0], G_SAID = [], blocks = [];
const C_AT = [0], C_RATE = [0], C_E = [0, 0, 0, 0], C_N = [0], C_ASK = [0], C_ASKS = [0], C_AT2 = [0], C_RATE2 = [0], C_WAS = [0];
let freeGlide = 1, freeClock = 1;


const C_NEXT = [], clocks = indexClocks();
function indexClocks() {
  const index = new Map();
  
  
  for (let c = C_N.length - 1; c > 0; c--) if (C_N[c]) clockLink(c, true, index);
  return index;
}
function clockLink(c, keep, index = clocks) {
  const key = C_AT[c] + C_RATE[c];
  let prior = 0, at = index.get(key) ?? 0;
  while (at && at < c) { prior = at; at = C_NEXT[at]; }
  if (keep) { C_NEXT[c] = at; at = c; }
  else at = C_NEXT[c];
  if (prior) C_NEXT[prior] = at;
  else if (at) index.set(key, at);
  else index.delete(key);
}
let ending = 0, turning = false, ATS = 0, atRows = 0, nowWas = 0, turn = 1;
export let broken = 0;
export const BROKE = [];



let PAIRS = new Uint32Array(64), turned0 = 1 << 29, turned1 = -1;
function fills(s) { const how = PIECES.u[s * PIECE_WORDS + HOW], w = (s >> 5) * 2, bit = 1 << (s & 31), is = how !== 0 && (how & FROST) === 0 && !dims(s) ? bit : 0, a = (PAIRS[w] & bit) ^ is, b = (PAIRS[w + 1] & bit) ^ ((how & (1 << 30)) !== 0 ? is : 0); if (!(a | b)) return; if (w >= PAIRS.length) PAIRS = longer(PAIRS, w * 2); PAIRS[w] ^= a; PAIRS[w + 1] ^= b; if (s < turned0) turned0 = s; if (s > turned1) turned1 = s; }

const among = (w, first, last, more = 0) => PAIRS[w * 2 + more] & (w === first >> 5 ? -1 << (first & 31) : -1) & (w === last >> 5 ? -1 >>> (31 - (last & 31)) : -1);
const ones = (v) => { v -= (v >>> 1) & 0x55555555; v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); return Math.imul((v + (v >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24; };

export const stretches = (g) => (g.runs ??= [0, 1, 2].map(() => ({ at: -1, n: 0, from: 0, most: 0, k: -1, is: 0 })));

export function richest(g, at, end) {
  if (stretches(g)[2].at !== at) { g.lo = Infinity; g.hi = 0; } else if (turned1 < at || turned0 >= end) return;
  for (let w = at >> 5; w * 32 < end; w++) { const m = among(w, at, end - 1, 1); if (m) { g.lo = Math.min(g.lo, w * 32 + 31 - Math.clz32(m & -m)); g.hi = Math.max(g.hi, w * 32 + 32 - Math.clz32(m)); } }
}



export function packs(G, wrote) {
  let anew = false, end = 0;
  for (const g of G) {
    if (g.k >= 0 && (turned1 < g.at || turned0 >= g.at + g.n)) continue;
    g.is = 0; for (let w = g.at >> 5, last = g.at + g.n - 1; g.n > 0 && w <= last >> 5; w++) $z(g.is += $adds(ones(among(w, g.at, last))));
    
    
    
    let most = Math.min(g.most, g.n);
    if (g.is > most) most = Math.min(g.n, Math.max(g.is, Math.ceil(most * 1.5)));
    else if ((g.is || g.k < 0) && 4 * g.is < most) most = g.is;
    if (g.from !== g.at || most !== g.most) {
      g.from = g.at; g.most = most; g.k = -1; anew = true;
      if (most) end = Math.max(end, g.from + most);
    }
  }
  if (end) room(SLOTS, end);
  const U = SLOTS.u;
  for (const g of G) {
    if (g.k >= 0 && (turned1 < g.at || turned0 >= g.at + g.n)) continue;
    const all = g.k < 0, same = g.is === g.k, last = g.at + g.n - 1, w0 = all ? g.at >> 5 : Math.max(turned0, g.at) >> 5; let k = 0, a = -1, z = 0;
    for (let w = g.at >> 5; g.n > 0 && w < w0; w++) k += ones(among(w, g.at, last));
    for (let w = w0; g.n > 0 && w <= last >> 5 && !(same && w > turned1 >> 5); w++) for (let m = among(w, g.at, last); m; m &= m - 1, k++) { const s = w * 32 + 31 - Math.clz32(m & -m), i = g.from + k; if (U[i] !== s) { U[i] = s; if (a < 0) a = i; z = i; } }
    if (!same) for (let i = g.from + g.is, end = g.from + (all ? g.most : g.k); i < end; i++) if (U[i] !== 0) { U[i] = 0; if (a < 0) a = i; z = i; }
    if (a >= 0) wrote(SLOTS, a, z - a + 1); g.k = g.is;
  }
  turned0 = 1 << 29; turned1 = -1; return anew;
}
function slots(n) { if (n <= GID.length) return; const m = Math.max(n, GID.length * 2); OWED = longer(OWED, (m + 15) >> 4); GID = longer(GID, m); FROM = longer(FROM, m * 3); }
function due(first, n) {
  if (GLASS.blind) return;
  const last = first + n - 1, a = first >> 4, z = last >> 4, tail = (2 << (last & 15)) - 1, m = (a === z ? tail : 65535) & (-1 << (first & 15)); let w = OWED[a], news = m & ~w; OWED[a] = w | m;
  if (a !== z) { for (let k = a + 1; k < z; k++) { news |= OWED[k] ^ 65535; OWED[k] = 65535; } w = OWED[z]; news |= tail & ~w; OWED[z] = w | tail; }
  if (news !== 0) { if (first < low) low = first; if (last > high) high = last; owings++; if (!owed) owed = 1; }
}

function rowsFor(n) {
  const at = spares(n); room(PIECES, (at + n) * PIECE_WORDS);
  for (let s = at; s < at + n; s++) { if (s < GID.length) GID[s] = 0; if (isOwed(s)) { OWED[s >> 4] ^= 1 << (s & 15); lay(s, 0, s * PIECE_WORDS); fills(s); LIED.push(s * PIECE_WORDS, PIECE_WORDS); } }
  return at;
}
const isOwed = (s) => ((OWED[s >> 4] >> (s & 15)) & 1) !== 0;
export function owes(first, n, keeps) {
  if (GLASS.blind || n <= 0) return;
  slots(first + n);
  if (gliding !== 0) for (let s = first; s < first + n; s++) { const g = GID[s]; if (G_IS[g] === 2 && !isOwed(s)) { if (keeps && !G_ASKED[g] && !G_ARC[g]) G_IS[g] = 1; else { G_IS[g] = 3; broken++; } } }
  due(first, n);
}


export function ridden(b) { const g = glideOf(b); return g === 0 || G_IS[g] === 3 ? -1 : G_N[g]; }
export function rode(b, k, s) { const g = glideOf(b); return k < G_N[g] && MEM[G_ROW[g] + k] === s; }
export function loses(b) { G_IS[glideOf(b)] = 3; broken++; }

export function glides(b, n, at, rate, e0, e1, e2, e3) {
  stops(b);
  let g = freeGlide, c = 0;
  while (g < G_IS.length && G_IS[g] !== 0) g++;
  freeGlide = g + 1;
  
  let row = 0, size = Math.max(16, n), best = -1; for (let i = 0; i < blocks.length; i += 2) if (blocks[i + 1] >= size && (best < 0 || blocks[i + 1] < blocks[best + 1])) best = i;
  if (best < 0) row = rowsFor(size); else { row = blocks[best]; const left = blocks[best + 1] - size; if (left >= 16) { blocks[best] += size; blocks[best + 1] = left; } else { size += left; blocks.splice(best, 2); } }
  if (b >= BY.length) BY = longer(BY, Math.max(b + 1, BY.length * 2));
  gliding++; G_BOX[g] = b; G_ROW[g] = row; G_SIZE[g] = size; G_N[g] = 0; G_SAID[g * 9] = Infinity; BY[b] = g;
  for (let k = clocks.get(at + rate); k && c === 0; k = C_NEXT[k]) { if (C_AT[k] === at && C_RATE[k] === rate && C_ASK[k] !== turn && C_E[k * 4] === e0 && C_E[k * 4 + 1] === e1 && C_E[k * 4 + 2] === e2 && C_E[k * 4 + 3] === e3) c = k; }
  if (c === 0) { c = freeClock; while (C_N[c]) c++; freeClock = c + 1; C_AT[c] = at; C_RATE[c] = rate; C_E[c * 4] = e0; C_E[c * 4 + 1] = e1; C_E[c * 4 + 2] = e2; C_E[c * 4 + 3] = e3; C_N[c] = 0; C_ASK[c] = 0; clockLink(c, true); }
  C_N[c]++;
  G_IS[g] = 1; G_CLOCK[g] = c; G_ASKED[g] = 0;
  return g;
}
const glideOf = (b) => (b < BY.length ? BY[b] : 0);

export function reglides(b, at, rate) {
  const g = glideOf(b); if (g === 0 || G_IS[g] < 2) return false;
  const c = G_CLOCK[g];
  if (C_ASK[c] !== turn) { if (C_AT[c] === at && C_RATE[c] === rate) return true; C_ASK[c] = turn; C_ASKS[c] = 0; C_AT2[c] = at; C_RATE2[c] = rate; }
  else if (C_AT2[c] !== at || C_RATE2[c] !== rate) return false;
  if (G_ASKED[g] !== turn) { G_ASKED[g] = turn; C_ASKS[c]++; }
  return true;
}


const lain = (o, e) => G_SAID[o] + (G_SAID[o + 4] - G_SAID[o]) * e;
function shows(g, e, f = e) {
  const o = g * 9, d = G_SAID[o + 8], v = G_BY[g] * VN + V_ALL, x = V[v], y = V[v + 1], s = V[v + 2]; if (G_SAID[o] === Infinity) return;
  soils(MEM[G_ROW[g]], (Math.min(lain(o, e), lain(o, f)) - d) * s + x, (Math.min(lain(o + 1, e), lain(o + 1, f)) - d) * s + y, (Math.max(lain(o + 2, e), lain(o + 2, f)) + d) * s + x, (Math.max(lain(o + 3, e), lain(o + 3, f)) + d) * s + y);
}

export function rides(first, n, g) {
  slots(first + n);
  for (let s = first, end = first + n; s < end; s++) {
    if (GID[s] !== g) { const k = G_N[g]; if (k >= G_SIZE[g]) { if (G_IS[g] !== 3) { G_IS[g] = 3; broken++; } return; } const row = G_ROW[g] + k; if (row >= MEM.length) MEM = longer(MEM, Math.max(row + 1, MEM.length * 2)); G_N[g] = k + 1; GID[s] = g; MEM[row] = s; }
    due(s, 1);
  }
}
function ends(g) {
  for (let k = 0, row = G_ROW[g]; k < G_N[g]; k++) { const s = MEM[row + k]; if (GID[s] !== g) continue; GID[s] = 0; due(s, 1); }
  
  const row = G_ROW[g]; let i = 0; while (i < blocks.length && blocks[i] < row) i += 2;
  blocks.splice(i, 0, row, G_SIZE[g]);
  if (i + 2 < blocks.length && row + G_SIZE[g] === blocks[i + 2]) { blocks[i + 1] += blocks[i + 3]; blocks.splice(i + 2, 2); }
  if (i > 0 && blocks[i - 2] + blocks[i - 1] === row) { blocks[i - 1] += blocks[i + 1]; blocks.splice(i, 2); }
  BY[G_BOX[g]] = 0; G_IS[g] = G_ARC[g] = 0; gliding--;
  while (G_IS.length > 1 && !G_IS[G_IS.length - 1]) G_IS.pop();
  const c = G_CLOCK[g];
  if (--C_N[c] === 0) {
    clockLink(c, false);
    while (C_N.length > 1 && !C_N[C_N.length - 1]) C_N.pop();
    freeClock = Math.min(c, freeClock, C_N.length);
  }
  freeGlide = Math.min(g, freeGlide, G_IS.length);
}
export function stops(b) { const g = glideOf(b); if (g === 0) return; if (G_IS[g] === 3) broken--; if (G_IS[g] >= 2) shows(g, PIECES.f[ATS * PIECE_WORDS + G_CLOCK[g]]); ends(g); }
const RUN = new Uint32Array(4);

export function owesBox(b, keeps) { runOf(b, RUN); owes(RUN[0], RUN[1], keeps); owes(RUN[2], RUN[3], keeps); }
export function owesOwn(b) { runOf(b, RUN); owes(RUN[0], RUN[1]); }
export function owesWords(b) { runOf(b, RUN); owes(RUN[2], RUN[3]); }




const hued = (at, c, tells) => {
  const w = at + HOW + 3, v = c >>> 24 === 0 ? 0 : c; if (PIECES.u[w] === v) return 0;
  PIECES.u[w] = v;
  if (tells && visibleSpan(at)) {
    const s = at / PIECE_WORDS;
    if (hollow(LIST.u[s * 2], s)) soils(s, SPAN[0], SPAN[1], SPAN[2], SPAN[3]);
    else stretchTo(IS4, SPAN[0], SPAN[1], SPAN[2], SPAN[3]);
  }
  return w;
};
export function hues(b, wrote, tells) {
  const BU = BOX.u, o = b * BOX_WORDS; runOf(b, RUN); const o0 = RUN[0], on = RUN[1], w0 = RUN[2], wn = RUN[3];
  if (BU[o + MOVES] !== 0) { owes(o0, on); owes(w0, wn); return; }
  const most = Math.max(o0 + on, w0 + wn); slots(most); room(PIECES, most * PIECE_WORDS);
  const U = STYLES.u, row = BU[o + B_INKS] * INK_WORDS, LU = LIST.u, PU = PIECES.u, GU = GLYPH.u; let a = 0, w = 0;
  IS4[0] = IS4[1] = Infinity; IS4[2] = IS4[3] = -Infinity;
  for (let s = o0, end = o0 + on; s < end; s++) {
    const at = s * PIECE_WORDS, e0 = LU[s * 2], kind = e0 >>> 28; if (kind === 0 || isOwed(s)) continue;
    if (kind !== DRAWN.panel || GID[s] !== 0) { owes(o0, on); break; }
    
    if ((LU[s * 2 + 1] & 2) !== 0 && PU[at + HOW] !== 0) { let other = false; for (let i = 0; i < 4; i++) { if (((PU[at + MORE + (i >> 1)] >>> (16 * (i & 1))) & 0xffff) === 0) continue; const c = U[row + TONE[i]]; if (PU[at + TINT + i] !== (c >>> 24 === 0 ? 0 : c)) other = true; } if (other) { owes(o0, on); break; } }
    if (PU[at + HOW] === 0 || (LU[s * 2 + 1] & 1) === 0) continue;
    a = hued(at, U[row + GROUND], tells) || a;
  }
  for (let s = w0, end = w0 + wn, words = BU[o + WORDS_AT], n = BU[o + WORDS_N]; s < end; s++) {
    const at = s * PIECE_WORDS, e0 = LU[s * 2], e1 = LU[s * 2 + 1]; if (isOwed(s) || e0 >>> 28 !== DRAWN.letter || e1 >= n || PU[at + HOW] === 0) continue;
    if (GID[s] !== 0) { owes(w0, wn); break; }
    
    if (((e0 >>> 24) & 15) !== 0) continue;
    w = hued(at, U[row + (GU[(words + e1) * GLYPH_WORDS + G_CELL] >>> 31 === 1 ? UNDERLINE : INKY)], tells) || w;
  }
  
  if (a !== 0) wrote(o0 * PIECE_WORDS + HOW + 3, a - (o0 * PIECE_WORDS + HOW + 3) + 1); if (w !== 0) wrote(w0 * PIECE_WORDS + HOW + 3, w - (w0 * PIECE_WORDS + HOW + 3) + 1);
  if ((a | w) !== 0 && tells && IS4[2] > IS4[0]) soils(a !== 0 ? o0 : w0, IS4[0], IS4[1], IS4[2], IS4[3]);
}



export function rewrites(b, own, words, wrote, tells) {
  const BU = BOX.u, BF = BOX.f, o = b * BOX_WORDS; runOf(b, RUN); const o0 = RUN[0], on = own ? RUN[1] : 0, w0 = RUN[2], wn = words ? RUN[3] : 0; if (on + wn === 0) return;
  if (BU[o + MOVES] !== 0) { owes(o0, on); owes(w0, wn); return; }
  const most = Math.max(o0 + on, w0 + wn); slots(most); room(PIECES, most * PIECE_WORDS);
  const LU = LIST.u, PU = PIECES.u, PF = PIECES.f, GU = GLYPH.u, GF = GLYPH.f, dense = BF[GLASS_DENSE], round = (BU[o + BITS] & BIT_ROUND) !== 0, R = IS4; let any = -1, cornered = false; R[0] = R[1] = Infinity; R[2] = R[3] = -Infinity;
  if (fromRound !== GLASS.round) { fromRound = GLASS.round; FROM.fill(0); }
  for (let run = 0; run < 2; run++) {
    let first = -1, last = 0;
    for (let s = run === 0 ? o0 : w0, end = s + (run === 0 ? on : wn); s < end; s++) {
      const at = s * PIECE_WORDS, e0 = LU[s * 2], how = PU[at + HOW]; if (isOwed(s) || e0 >>> 28 === 0) continue;
      let cell = 0, row = 0, turned = false;
      if (run === 1) { const e1 = LU[s * 2 + 1], g = (row = BU[o + WORDS_AT] + e1) * GLYPH_WORDS, k = s * 3; cell = e0 >>> 28 === DRAWN.letter && e1 < BU[o + WORDS_N] ? GU[g + G_CELL] : 0; if (cell === 0 || LETTER.u[GU[g + G_LETTER] * LETTER_WORDS] === 32 ? how === 0 : how !== 0 && FROM[k] === GU[g] && FROM[k + 1] === GU[g + 1] && FROM[k + 2] === cell) continue; }
      if (how >>> 31 === 0 || GID[s] !== 0 || cell >>> 31 === 1) { owes(s, 1); continue; }
      const sl = PU[at + PIECE_SLIDE] * 4, tx = PF[at + MAP + 4], ty = PF[at + MAP + 5], ss = sl !== 0 ? PF[sl + 2] : 1, ox = tx * ss + (sl !== 0 ? PF[sl] : 0), oy = ty * ss + (sl !== 0 ? PF[sl + 1] : 0);
      stretchTo(R, PF[at + Q] * ss + ox, PF[at + Q + 1] * ss + oy, PF[at + Q + 2] * ss + ox, PF[at + Q + 3] * ss + oy);
      if (first < 0) first = s; last = s;
      if (run === 0) {
        L4[0] = snapped(0, tx, dense); L4[1] = snapped(0, ty, dense); L4[2] = snapped(BF[o + W], tx, dense); L4[3] = snapped(BF[o + H], ty, dense);
        if (round) { if (!cornered) { cornered = true; NOW.n = 0; NOW.row = BU[o + B_INKS] * INK_WORDS; radii(BF[o + W], BF[o + H]); } for (let i = 0; i < 4; i++) if (PU[at + ROUND + i] !== RW[i]) { PU[at + ROUND + i] = RW[i]; turned = true; } }
      } else {
        if (cell === 0 || lacks(b, cell)) { PU.fill(0, at, at + PIECE_WORDS); FROM[s * 3 + 2] = 0; fills(s); continue; }
        const g = row * GLYPH_WORDS; FROM[s * 3] = GU[g]; FROM[s * 3 + 1] = GU[g + 1]; FROM[s * 3 + 2] = cell; cell = standsAt(b, GU[g + G_LETTER], cell, GF[g + G_X], tx, dense); PU[at + HOW] = ((how & ~80) | letterAt(PF, at, cell, PENX, snapped(GF[g + G_Y], ty, dense))) >>> 0;
      }
      PF[at + Q] = L4[0]; PF[at + Q + 1] = L4[1]; PF[at + Q + 2] = L4[2]; PF[at + Q + 3] = L4[3]; PF[at + MID] = (L4[0] + L4[2]) * 0.5; PF[at + MID + 1] = (L4[1] + L4[3]) * 0.5; PF[at + HALF] = (L4[2] - L4[0]) * 0.5; PF[at + HALF + 1] = (L4[3] - L4[1]) * 0.5; if (turned) insides(PF, PU, at, 1 / dense);
      if (sl !== 0) reach(PLACES.get(sl >> 2), L4[0] + tx, L4[1] + ty, L4[2] + tx, L4[3] + ty);
      stretchTo(R, L4[0] * ss + ox, L4[1] * ss + oy, L4[2] * ss + ox, L4[3] * ss + oy);
    }
    if (first >= 0) { wrote(first * PIECE_WORDS, (last + 1 - first) * PIECE_WORDS); any = first; }
  }
  if (tells && any >= 0 && R[2] > R[0] && R[3] > R[1]) soils(any, R[0], R[1], R[2], R[3]);
}

function strays(k, by, w) {
  runOf(k, RUN); const first = RUN[w], n = RUN[w + 1], c = k < SL_OWN.length ? (w === 0 ? SL_OWN : SL_WORDS)[k] : 0;
  if (!(n === 0 || (n === 1 && LIST.u[first * 2] >>> 28 === 0)) && c < UNSEEN && !borne(c, by)) owes(first, n);
}
function under(u, by) { strays(u, by, 2); for (let k = firstIn(u); k !== 0; k = nextTo(k)) { strays(k, by, 0); under(k, by); } }

export const SPAN = new Float64Array(4);
export function spans(at) {
  const is = raw(at), sl = PIECES.u[at + PIECE_SLIDE] * 4; if (is && sl !== 0) { const F = PIECES.f, s = F[sl + 2], x = F[sl], y = F[sl + 1]; SPAN[0] = SPAN[0] * s + x; SPAN[1] = SPAN[1] * s + y; SPAN[2] = SPAN[2] * s + x; SPAN[3] = SPAN[3] * s + y; }
  return is;
}
function raw(at) {
  const PF = PIECES.f, PU = PIECES.u, how = PU[at + HOW]; if (how === 0) return false;
  const q0 = PF[at + Q], q1 = PF[at + Q + 1], q2 = PF[at + Q + 2], q3 = PF[at + Q + 3], a = PF[at + MAP], b = PF[at + MAP + 1], c = PF[at + MAP + 2], d = PF[at + MAP + 3], tx = PF[at + MAP + 4], ty = PF[at + MAP + 5];
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  if ((how & (1 << 28)) === 0) {
    const ax = a * q0, bx = a * q2, cx = c * q1, dx = c * q3, ay = b * q0, by = b * q2, cy = d * q1, dy = d * q3;
    x0 = Math.min(ax, bx) + Math.min(cx, dx) + tx; x1 = Math.max(ax, bx) + Math.max(cx, dx) + tx; y0 = Math.min(ay, by) + Math.min(cy, dy) + ty; y1 = Math.max(ay, by) + Math.max(cy, dy) + ty;
  } else for (let n = 0; n < 4; n++) { const px = (n & 1) === 0 ? q0 : q2, py = (n >> 1) === 0 ? q1 : q3, k = Math.max(PF[at + EYE] * px + PF[at + EYE + 1] * py + PF[at + EYE + 2], 0.0001), x = (a * px + c * py + tx) / k, y = (b * px + d * py + ty) / k; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  SPAN[0] = x0; SPAN[1] = y0; SPAN[2] = x1; SPAN[3] = y1; return x1 > x0 && y1 > y0;
}



function visibleSpan(at) {
  if (!spans(at)) return false;
  const F = PIECES.f, U = PIECES.u, how = U[at + HOW];
  if ((how & (SQUARE | (1 << 26))) === (1 << 26) || (how & (1 << 28)) || U[at + PIECE_SLIDE] || U[at + PIECE_TO]) return true;
  
  
  const q = at + MAP;
  for (let k = 0; k < 2; k++) {
    const r = at + CH + 2 * k, w = F[r], h = F[r + 1];
    if (!(w >= 0 && w < FARTHER / 2 && h >= 0)) continue;
    const t = at + (k ? CUT_B : CUT_A), a = F[t], b = F[t + 1], c = F[t + 2], d = F[t + 3], det = a * d - b * c;
    if (!(Math.abs(det) > 1e-12)) continue;
    const x = (F[q] * d - F[q + 2] * b) / det, y = (F[q + 1] * d - F[q + 3] * b) / det;
    const u = (F[q + 2] * a - F[q] * c) / det, v = (F[q + 3] * a - F[q + 1] * c) / det;
    
    const scale = Math.abs(x * v - y * u);
    if (!(scale > 0)) continue;
    const pad = Math.max(1, (Math.abs(x) + Math.abs(y) + Math.abs(u) + Math.abs(v)) / scale) / BOX.f[GLASS_DENSE];
    const mx = F[q + 4] - x * F[t + 4] - u * F[t + 5], my = F[q + 5] - y * F[t + 4] - v * F[t + 5];
    const ex = Math.abs(x) * (w + pad) + Math.abs(u) * (h + pad), ey = Math.abs(y) * (w + pad) + Math.abs(v) * (h + pad);
    SPAN[0] = Math.max(SPAN[0], mx - ex); SPAN[1] = Math.max(SPAN[1], my - ey);
    SPAN[2] = Math.min(SPAN[2], mx + ex); SPAN[3] = Math.min(SPAN[3], my + ey);
  }
  return SPAN[2] > SPAN[0] && SPAN[3] > SPAN[1];
}
const showed = (s) => { if (visibleSpan(s * PIECE_WORDS)) soils(s, SPAN[0], SPAN[1], SPAN[2], SPAN[3]); };

const WAS4 = new Float64Array(4), IS4 = new Float64Array(4);

const stretchTo = (R, x0, y0, x1, y1) => { if (x0 < R[0]) R[0] = Math.floor(x0); if (y0 < R[1]) R[1] = Math.floor(y0); if (x1 > R[2]) R[2] = Math.ceil(x1); if (y1 > R[3]) R[3] = Math.ceil(y1); };



const SLOTS_STEP = 64;


function behind(first, last, x0, y0, x1, y1) {
  const g = hands.screen(BX.root), s = g?.cover;
  if (!(s > last) || !g.runs || isOwed(s) || GID[s]) return false;
  let k = 0;
  while (k < g.runs.length && !(first >= g.runs[k].at && s < g.runs[k].at + g.runs[k].n)) k++;
  if (k === g.runs.length || !(PAIRS[(s >> 5) * 2] & (1 << (s & 31)))) return false;
  const a = s * PIECE_WORDS, U = PIECES.u, F = PIECES.f, h = U[a + HOW], m = a + MAP, scale = F[m];
  if ((h & 15) !== DRAWN.panel || ((h >>> 8) & 15) !== LAYER.picture || !(h & (1 << 21))
    || (h & (TONED | FROST | (1 << 28) | (96 << 8))) || !OPAQUE.has(LIST.u[s * 2 + 1] >>> 3)
    || (k !== 1 && !(h & HANDED)) || !(h & (SQUARE | (1 << 26))) || F[a + SEEN] !== 1
    || U[a + PIECE_SLIDE] || U[a + PIECE_TO] || U[a + EYE] || U[a + EYE + 1]
    || !(scale > 0) || F[m + 1] || F[m + 2] || F[m + 3] !== scale) return false;
  const pad = 1 / BOX.f[GLASS_DENSE], inset = Math.max(pad, F[a + HALF + 2], F[a + HALF + 3]);
  const w = F[a + HALF] - inset, b = F[a + HALF + 1] - inset, x = F[a + MID], y = F[a + MID + 1];
  let left = Math.max(F[a + Q], x - w), right = Math.min(F[a + Q + 2], x + w);
  let top = Math.max(F[a + Q + 1], y - b), bottom = Math.min(F[a + Q + 3], y + b);
  if (!(h & (1 << 26))) for (let i = 0; i < 2; i++) {
    const c = a + (i ? CUT_B : CUT_A), hw = F[a + CH + i * 2], hh = F[a + CH + i * 2 + 1];
    if (hw >= FARTHER / 2) continue;
    if (!(F[c] > 0 && F[c + 3] === F[c]) || F[c + 1] || F[c + 2]) return false;
    left = Math.max(left, (-hw - F[c + 4]) / F[c]); right = Math.min(right, (hw - F[c + 4]) / F[c]);
    top = Math.max(top, (-hh - F[c + 5]) / F[c]); bottom = Math.min(bottom, (hh - F[c + 5]) / F[c]);
  }
  const l = Math.max(x0, Math.ceil(scale * left + F[m + 4] + pad)), r = Math.min(x1, Math.floor(scale * right + F[m + 4] - pad));
  const t = Math.max(y0, Math.ceil(scale * top + F[m + 5] + pad)), btm = Math.min(y1, Math.floor(scale * bottom + F[m + 5] - pad));
  if (!(l < r && t < btm)) return false;
  if (t > y0) soils(first, x0, y0, x1, t);
  if (btm < y1) soils(first, x0, btm, x1, y1);
  if (l > x0) soils(first, x0, t, l, btm);
  if (r < x1) soils(first, r, t, x1, btm);
  return true;
}
function flushSoil(first, last, A, B) {
  const was = A[2] > A[0], is = B[2] > B[0];
  if (was && is && A[0] <= B[2] && A[2] >= B[0] && A[1] <= B[3] && A[3] >= B[1]) {
    const x0 = Math.min(A[0], B[0]), y0 = Math.min(A[1], B[1]), x1 = Math.max(A[2], B[2]), y1 = Math.max(A[3], B[3]);
    if (!OPAQUE.size || !behind(first, last, x0, y0, x1, y1)) soils(first, x0, y0, x1, y1);
  }
  else { if (was) soils(first, A[0], A[1], A[2], A[3]); if (is) soils(first, B[0], B[1], B[2], B[3]); }
}
export function laysOwed(clock, wrote, tells, most = 0, ends_) {
  if (most !== 0 && owed === 0) return 0;
  if (broken !== 0 && most === 0) { for (let g = 1; g < G_IS.length; g++) if (G_IS[g] === 3) { BROKE.push(G_BOX[g]); ends(g); } broken = 0; }
  if (owed !== 0) {
    room(PIECES, (high + 1) * PIECE_WORDS); pass++;
    const A = WAS4, B = IS4, end = high >> 4; let PF = PIECES.f, PU = PIECES.u, LU = LIST.u, of = -1, first = 0, on = -1, laid = 0;
    for (let w = low >> 4, m = 0, from = -1, last = -2; ; ) {
      
      while (w <= end && (m = OWED[w]) === 0) w++;
      const s = m === 0 ? -1 : w * 16 + 31 - Math.clz32(m & -m), e0 = s < 0 ? 0 : LU[s * 2], b = e0 & 0xffffff; OWED[w] = m & (m - 1);
      if (s !== last + 1) { if (from >= 0) wrote(from * PIECE_WORDS, (last + 1 - from) * PIECE_WORDS); from = s; }
      
      
      if (of >= 0 && (s < 0 || b !== of || b === 0 || hollow(e0, s))) {
        of = -1; flushSoil(first, last, A, B);
      }
      if (s < 0) break;
      if (most !== 0 && (b !== on || laid >= SLOTS_STEP)) { on = b; laid = 0; const left = end - w + 1; if (left < most && ends_()) { OWED[w] = m; if (of >= 0) { of = -1; flushSoil(first, last, A, B); } if (s === last + 1) wrote(from * PIECE_WORDS, (s - from) * PIECE_WORDS); return left; } }
      laid++;
      const at = s * PIECE_WORDS, g = GID[s]; last = s;
      
      
      if (most !== 0 && G_IS[g] === 3 && G_ARC[g]) continue;
      
      if (G_IS[g] === 1 || (PU[at + HOW] === 0 && PU[at + PIECE_TO] === 0 && (e0 >>> 28 === 0 || b === 0 || (e0 >>> 28 === DRAWN.letter && LU[s * 2 + 1] >= BOX.u[b * BOX_WORDS + WORDS_N])))) PU[at + PIECE_TO] = 0;
      else if (!tells) { lay(s, clock, at); fills(s); PF = PIECES.f; PU = PIECES.u; LU = LIST.u; }
      else {
        if (of < 0) { of = b; first = s; A[0] = A[1] = B[0] = B[1] = Infinity; A[2] = A[3] = B[2] = B[3] = -Infinity; }
        
        for (let turn = 0; turn < 2; turn++) {
          const how = PU[at + HOW], R = turn === 0 ? A : B;
          if (how !== 0) {
            if ((how & (PLAIN | SQUARE | (1 << 26) | (1 << 28))) === (PLAIN | (1 << 26))) {
              const q0 = PF[at + Q], q1 = PF[at + Q + 1], q2 = PF[at + Q + 2], q3 = PF[at + Q + 3], sl = PU[at + PIECE_SLIDE] * 4, tx = PF[at + MAP + 4], ty = PF[at + MAP + 5];
              let x0 = Math.min(q0, q2) + tx, x1 = Math.max(q0, q2) + tx, y0 = Math.min(q1, q3) + ty, y1 = Math.max(q1, q3) + ty;
              if (sl !== 0) { const s = PF[sl + 2], x = PF[sl], y = PF[sl + 1]; x0 = x0 * s + x; x1 = x1 * s + x; y0 = y0 * s + y; y1 = y1 * s + y; }
              if (x1 > x0 && y1 > y0) stretchTo(R, x0, y0, x1, y1);
            } else if (visibleSpan(at)) stretchTo(R, SPAN[0], SPAN[1], SPAN[2], SPAN[3]);
          }
          if (turn === 0) { lay(s, clock, at); fills(s); PF = PIECES.f; PU = PIECES.u; LU = LIST.u; }
        }
      }
    }
    if (most !== 0) return 0;
    relaid = true; owed = 0; low = 1 << 29; high = -1;
    for (let g = 1; g < G_IS.length; g++) if (G_IS[g] === 1 && G_N[g]) begins(g, clock, wrote, tells);
  }
  if (V_BOX.length > 1) says(wrote, tells);
  if (LIED.length !== 0) { for (let i = 0; i < LIED.length; i += 2) wrote(LIED[i], LIED[i + 1]); LIED.length = 0; }
  while (LEFT.length !== 0) V_FREE.push(LEFT.pop());
}

const SAME = [HOW, HOW + 2, ROUND, ROUND + 1, ROUND + 2, ROUND + 3, CUTS, CUTS + 1, CUTS + 2, CUTS + 3, MORE, MORE + 1, MORE + 2, MORE + 3, EYE, EYE + 1, EYE + 2, PIECE_SLIDE, PIECE_HUES];

const MOVED = [MID, MID + 1, TEX, TEX + 1, TEX + 2, TEX + 3, HALF, HALF + 1, HALF + 2, HALF + 3, CH, CH + 1, CH + 2, CH + 3];

let MIDS = new Float32Array(1024), MIDS_U = new Uint32Array(MIDS.buffer);
function liesStraight(a, b, m, what, tol) {
  const U = PIECES.u, F = PIECES.f, M = MIDS, n = U[a + 10]; if (n !== U[b + 10] || n !== MIDS_U[m + 10]) return false;
  
  for (let i = 0; i < 12; i++) if (i !== 10) { const by = what === LAYER.linear && (i === 6 || i === 7) ? M[m + i - 4] * 0.5 : what === LAYER.radial && i === 8 ? M[m + 3] : 1; if (!(Math.abs(M[m + i] - (F[a + i] + F[b + i]) * 0.5) * by <= tol)) return false; }
  for (let i = 12; i < 12 + n * 8; i++) if ((i & 4) !== 0 ? U[a + i] !== U[b + i] || U[a + i] !== MIDS_U[m + i] : !(Math.abs(M[m + i] - (F[a + i] + F[b + i]) * 0.5) <= tol)) return false;
  return true;
}

const RING_OWN = [0, 7, 13, 1, 4, 15, 0, 0];

function straight(a, b, m, tol) {
  const U = PIECES.u, F = PIECES.f, MF = SCRATCH_F;
  for (let i = 0; i < SAME.length; i++) if (U[a + SAME[i]] !== U[b + SAME[i]]) return false;
  
  if ((U[a + HOW] & 15) === DRAWN.panel && U[a + HOW + 1] !== 0) {
    const again = U[a + HOW + 2]; if (U[b + HOW + 1] === 0 || ((again & 3) > AGAIN.repeat && F[a + HALF] !== F[b + HALF]) || (again >> 2 > AGAIN.repeat && F[a + HALF + 1] !== F[b + HALF + 1])) return false;
    if (!liesStraight(U[a + HOW + 1] * 4, U[b + HOW + 1] * 4, SCRATCH[m + HOW + 1], (U[a + HOW] >>> 8) & 15, tol)) return false;
  } else if (U[a + HOW + 1] !== U[b + HOW + 1]) return false;
  if (U[a + HOW] === 0) return true;
  if (SCRATCH[m + HOW] !== U[a + HOW]) return false;
  for (let i = 0; i < MOVED.length; i++) { const j = MOVED[i]; if (!(Math.abs(MF[m + j] - (F[a + j] + F[b + j]) * 0.5) <= tol)) return false; }
  if (!(Math.abs(MF[m + SEEN] - (F[a + SEEN] + F[b + SEEN]) * 0.5) <= 1 / 510)) return false;
  
  if ((U[a + HOW] & 47) !== DRAWN.panel + 32) for (let i = 0; i < 4; i++) if (!(Math.abs(MF[m + TINT + i] - (F[a + TINT + i] + F[b + TINT + i]) * 0.5) <= tol)) return false;
  for (let c = 0; c < 4; c++) {
    const qx = Q + (c & 1) * 2, qy = Q + 1 + (c >> 1) * 2, px = (F[a + qx] + F[b + qx]) * 0.5, py = (F[a + qy] + F[b + qy]) * 0.5, mx = MF[m + qx], my = MF[m + qy];
    for (let k = 0; k < 3; k++) {
      const o = k === 0 ? MAP : k === 1 ? CUT_A : CUT_B;
      const x = (F[a + o] + F[b + o]) * 0.5 * px + (F[a + o + 2] + F[b + o + 2]) * 0.5 * py + (F[a + o + 4] + F[b + o + 4]) * 0.5, y = (F[a + o + 1] + F[b + o + 1]) * 0.5 * px + (F[a + o + 3] + F[b + o + 3]) * 0.5 * py + (F[a + o + 5] + F[b + o + 5]) * 0.5;
      if (!(Math.abs(x - (MF[m + o] * mx + MF[m + o + 2] * my + MF[m + o + 4])) <= tol && Math.abs(y - (MF[m + o + 1] * mx + MF[m + o + 3] * my + MF[m + o + 5])) <= tol)) return false;
    }
  }
  return true;
}


const farOf = (c, now) => boxes_ease(Math.min(1, Math.max(0, C_AT[c] + now * C_RATE[c])), C_E[c * 4], C_E[c * 4 + 1], C_E[c * 4 + 2], C_E[c * 4 + 3]);
export function ticks(now, wrote) {
  nowWas = now; let first = 0, most = 0, split = false;
  for (let c = 1; c < C_N.length; c++) if (C_N[c] !== 0) {
    if (C_ASK[c] === turn) { if (C_ASKS[c] === C_N[c]) { clockLink(c, false); C_AT[c] = C_AT2[c]; C_RATE[c] = C_RATE2[c]; clockLink(c, true); } else split = true; }
    if (ATS !== 0) { const o = ATS * PIECE_WORDS + c, f = Math.fround(farOf(c, now)); C_WAS[c] = PIECES.f[o]; if (C_WAS[c] !== f) { PIECES.f[o] = f; first ||= c; most = c; } }
  }
  if (most !== 0 || broken !== 0) for (let g = 1; g < G_IS.length; g++) if (G_IS[g] >= 2) { const c = G_CLOCK[g], was = C_WAS[c], is = PIECES.f[ATS * PIECE_WORDS + c]; if (was !== is && G_ARC[g]) turns(g, is, wrote); else if (was !== is || G_IS[g] === 3) shows(g, was, is); }
  if (split) for (let g = 1; g < G_IS.length; g++) if (G_IS[g] === 2 && G_ASKED[g] === turn && C_ASKS[G_CLOCK[g]] !== C_N[G_CLOCK[g]]) { G_IS[g] = 3; broken++; }
  turn++;
  if (most !== 0) wrote(ATS * PIECE_WORDS + first, most - first + 1);
}

function fits(c) {
  if (c < atRows * PIECE_WORDS) return;
  const was = ATS, n = atRows; atRows = Math.max(1, atRows * 2); while (c >= atRows * PIECE_WORDS) atRows *= 2;
  ATS = rowsFor(atRows); PIECES.u.copyWithin(ATS * PIECE_WORDS, was * PIECE_WORDS, (was + n) * PIECE_WORDS);
  for (let h = 1; h < G_IS.length; h++) if (G_IS[h] === 2) { G_IS[h] = 3; broken++; }
}




const PAD = { padx: 0, pady: 0 }, AXES = HOW - MAP - 1; 
function around(g, angle) {
  const U = PIECES.u, F = PIECES.f, row = G_ROW[g], n = G_N[g];
  for (let k = 0; k < n; k++) {
    const a = MEM[row + k] * PIECE_WORDS, m = k * PIECE_WORDS, b = (row + k) * PIECE_WORDS;
    let end = MAP, pad = false;
    if (U[a + HOW] & FROST) return false;
    for (let i = 0; i < PIECE_WORDS; i++) if (U[a + i] !== U[b + i] || U[a + i] !== SCRATCH[m + i]) {
      if (i >= MAP && i < HOW && i !== SEEN) end = Math.max(end, i + 1);
      else if (i < MID && ((U[a + HOW] & 15) === DRAWN.panel || (U[a + HOW] & 15) === DRAWN.frame)) pad = true;
      else if (!(i === HOW + 1 && (U[a + HOW] & 15) === DRAWN.panel && U[a + i] && U[b + i] && liesStraight(U[a + i] * 4, U[b + i] * 4, SCRATCH[m + i], (U[a + HOW] >>> 8) & 15, 0))) return false;
    }
    
    
    
    if (end === MAP && spans(a)) soils(MEM[row + k], SPAN[0], SPAN[1], SPAN[2], SPAN[3]);
    F.copyWithin(b + 2 * AXES, b + MAP, b + end);
    for (let i = MAP, j = b; i < end; i++) if (i !== SEEN) {
      const x = F[a + i], y = SCRATCH_F[m + i], z = F[b + 2 * AXES + i - MAP];
      F[j] = y; F[j + AXES] = (x + z) / 2 - y; F[j + 2 * AXES] = (z - x) / 2; j++;
    }
    F[b + PIECE_WORDS - 1] = pad ? -end : end;
  }
  G_SAID[g * 9] = Infinity; G_ARC[g] = angle; return true;
}
function turns(g, f, wrote) {
  const F = PIECES.f, row = G_ROW[g], n = G_N[g], angle = G_ARC[g], half = Math.min(Math.PI, angle) / 2;
  const phase = f * angle - half, x = (Math.sin(phase / 2) / Math.sin(half / 2)) ** 2, y = Math.sin(phase) / Math.sin(half);
  for (let k = 0; k < n; k++) {
    const s = MEM[row + k], a = s * PIECE_WORDS; if (GID[s] !== g) continue;
    const b = (row + k) * PIECE_WORDS, to = F[b + PIECE_WORDS - 1], end = Math.abs(to); if (end === MAP) continue;
    showed(s);
    for (let i = MAP, j = b; i < end; i++) if (i !== SEEN) { F[a + i] = F[j] + F[j + AXES] * x + F[j + 2 * AXES] * y; j++; }
    let first = MAP;
    if (to < 0) {
      padding(PAD, F[a + MAP], F[a + MAP + 1], F[a + MAP + 2], F[a + MAP + 3], F[a + MORE + 2]);
      const x = F[a + HALF] + PAD.padx, y = F[a + HALF + 1] + PAD.pady;
      F[a + Q] = F[a + MID] - x; F[a + Q + 1] = F[a + MID + 1] - y;
      F[a + Q + 2] = F[a + MID] + x; F[a + Q + 3] = F[a + MID + 1] + y; first = Q;
    }
    wrote(a + first, end - first);
    const sl = PIECES.u[a + PIECE_SLIDE]; if (sl !== 0 && raw(a)) reach(PLACES.get(sl), SPAN[0], SPAN[1], SPAN[2], SPAN[3]);
    showed(s);
  }
}


function begins(g, clock, wrote, tells) {
  const b = G_BOX[g], row = G_ROW[g], count = G_N[g], c = G_CLOCK[g], tol = 1 / BOX.f[GLASS_DENSE];
  fits(c);
  if (SCRATCH.length < count * PIECE_WORDS) { SCRATCH = new Uint32Array(count * PIECE_WORDS * 2); SCRATCH_F = new Float32Array(SCRATCH.buffer); }
  const K = []; for (let k = 0; k < count; k++) if (!PIECES.u[MEM[row + k] * PIECE_WORDS + PIECE_TO]) K.push(k);
  ending = b; let spin = 0, word = -1, lone = true;
  for (let f = 0; f < 2; f++) {
    stills(b, f); nows(b, clock); if (NOW.n !== 1 || NOW.x || NOW.y || NOW.w || NOW.h) lone = false; turnOf(NOW.row, 0, 0); if (T[0] !== 1 || T[1] !== 0 || T[2] !== 0 || T[3] !== 1) ending = -1;
    for (let i = 0, w = NOW.row + TRANSFORM; i <= TURNS; i++, w += TURN_WORDS) {
      const k = STYLES.u[w], a = i === TURNS ? STYLES.f[NOW.row + P.rotate.w] : k === TURN.rotate || k === TURN.rotatex || k === TURN.rotatey ? STYLES.f[w + 1] : 0;
      if (f && Math.abs(a - SPUN[i]) > spin) { spin = Math.abs(a - SPUN[i]); word = i === TURNS ? P.rotate.w : w + 1 - NOW.row; }
      SPUN[i] = a;
    }
  }
  let angle = lone && word >= 0 && K.length === count ? spin : 0;
  for (let i = 0, U = STYLES.u, p = MP[0], q = MQ[0]; angle !== 0 && i < INK_WORDS; i++) if (i !== INK_BITS && i !== word && U[p + i] !== U[q + i]) angle = 0;
  turning = !!angle; const sample = angle > Math.PI ? Math.PI / angle : 1;
  stills(b, 0); pass++; for (const k of K) { const s = MEM[row + k], at = s * PIECE_WORDS; if (tells) showed(s); lay(s, clock, at); fills(s); }
  stills(b, 0.5 * sample); pass++; for (const k of K) lay(MEM[row + k], clock, (row + k) * PIECE_WORDS);
  SCRATCH.set(PIECES.u.subarray(row * PIECE_WORDS, (row + count) * PIECE_WORDS));
  
  for (let k = 0, n = 0; k < count; k++) {
    const o = k * PIECE_WORDS + HOW + 1; if ((SCRATCH[o - 1] & 15) !== DRAWN.panel || SCRATCH[o] === 0) continue;
    const from = SCRATCH[o] * 4, long = 12 + PIECES.u[from + 10] * 8; if (n + long > MIDS.length) { MIDS = longer(MIDS, (n + long) * 2); MIDS_U = new Uint32Array(MIDS.buffer); }
    MIDS_U.set(PIECES.u.subarray(from, from + long), n); SCRATCH[o] = n; n += long;
  }
  stills(b, sample); pass++; for (const k of K) lay(MEM[row + k], clock, (row + k) * PIECE_WORDS);
  stills(0, 0); ending = 0; turning = false; pass++;
  if (angle && around(g, angle)) { const f = PIECES.f[ATS * PIECE_WORDS + c] = Math.fround(farOf(c, nowWas)); turns(g, f, wrote); G_IS[g] = 2; return; }
  let holds = !angle && spin <= Math.PI; for (const k of K) holds &&= straight(MEM[row + k] * PIECE_WORDS, (row + k) * PIECE_WORDS, k * PIECE_WORDS, tol);
  if (!holds) {
    for (let k = 0; k < count; k++) { const s = MEM[row + k], at = s * PIECE_WORDS; GID[s] = 0; lay(s, clock, at); fills(s); if (tells) showed(s); }
    G_N[g] = 0; BROKE.push(-b); ends(g); return;
  }
  
  
  const o = g * 9, F = PIECES.f, by = (G_BY[g] = above(b, false)), v = by * VN + V_ALL; for (let i = 0; i < 9; i++) G_SAID[o + i] = i > 7 ? 0 : (i & 2) === 0 ? Infinity : -Infinity;
  for (let k = 0; k < count; k++) {
    const at = MEM[row + k] * PIECE_WORDS, to = (row + k) * PIECE_WORDS, how = PIECES.u[at + HOW]; let q = 0, m = 0;
    PIECES.u[at + PIECE_TO] = row + k; PIECES.u[at + PIECE_AT] = ATS * PIECE_WORDS + c; if ((how & 15) === 0) continue;
    for (let r = at, w = o; w < o + 8; r = to, w += 4) { if (PIECES.u[r + PIECE_SLIDE] === V_PLACE[by]) raw(r); else { spans(r); for (let i = 0; i < 4; i++) SPAN[i] = (SPAN[i] - V[v + (i & 1)]) / V[v + 2]; } for (let i = 0; i < 4; i++) G_SAID[w + i] = i < 2 ? Math.min(G_SAID[w + i], SPAN[i]) : Math.max(G_SAID[w + i], SPAN[i]); }
    for (let i = 0; i < 4; i++) { q = Math.max(q, Math.abs(F[to + Q + i] - F[at + Q + i])); m += Math.abs(F[to + MAP + i] - F[at + MAP + i]) / 4; }
    G_SAID[o + 8] = Math.max(G_SAID[o + 8], ((how & (1 << 28)) !== 0 ? 1e9 : m) * q);
  }
  { const d = G_SAID[o + 8]; if (by !== 0 && d > 0) for (let i = 0; i < 8; i += 4) reach(by, G_SAID[o + i] - d, G_SAID[o + i + 1] - d, G_SAID[o + i + 2] + d, G_SAID[o + i + 3] + d); }
  PIECES.f[ATS * PIECE_WORDS + c] = farOf(c, nowWas); wrote(ATS * PIECE_WORDS + c, 1); if (tells) shows(g, PIECES.f[ATS * PIECE_WORDS + c]);
  if (count !== 0) wrote(row * PIECE_WORDS, count * PIECE_WORDS);
  G_IS[g] = 2;
}

;$run.rule=2;$module("boxes/lays.mjs",$m,{});
