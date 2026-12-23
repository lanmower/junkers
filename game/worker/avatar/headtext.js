


import { read, figure, held, headMarked, FI, FACE_BIT } from "./person.js";
import { softOf } from "./soft.js";
import { specs, worn } from "./wears.js";
import * as beards from "./beards.js";
import { wordAt, wordOf, alsoLike, PIECE } from "./words.js";

const BESIDE = ["wear", "also", "told", "unread", "aside", "raw", "holds", "grips", "cap"];

const thing = (v) => !!v && typeof v === "object";
const HUES = { eyes: ["lid", "lash", "white", "glow", "slit", "pupil", "inner", "other", "ball"], brows: ["thick", "tilt", "high", "arch", "tone"], mouth: ["lips", "tone", "inside"], makeup: 0, blush: 0, freckles: 0 }, LOCKS = ["tone2", "other", "roots", "ends", "streaks"], PLAINLY = ["iris"], SAID = ["hairTone", "beardTone", "lid", "lash", "browHigh", "browTilt", "browThick", "browArch", "browTone", "lips", "mouthTone", "blush", "freckles", "liner", "shade", "shadeTone", "pupil", "inner", "other", "ball", "inside", "brow0", "brow1", "brow2", "brow3", "brow4", "brow5", "brow6", "brow7", "brow8"], BITS = FACE_BIT.white | FACE_BIT.glow | FACE_BIT.slit;

function hueless(f, plain) { if (!thing(f)) return f; const is = { ...f }; for (const a in HUES) { if (!HUES[a]) delete is[a]; else if (thing(is[a])) { is[a] = { ...is[a] }; for (const b of HUES[a]) delete is[a][b]; if (plain && a === "eyes") delete is[a].iris; if (!Object.keys(is[a]).length) delete is[a]; } } return is; } const less = (h, words) => { if (!thing(h)) return h; const is = { ...h }; for (const b of words) delete is[b]; return is; }, lockless = (h, plain) => less(h, plain ? [...LOCKS, "tone"] : LOCKS), toneless = (b) => less(b, ["tone"]), theirs = (P) => worn(P)?.own < 0;
function ofHead(P, plain) {
  const who = figure(P), soft = softOf(P, who.sk), its = { ...P }; for (const k of BESIDE) delete its[k];
  const { wear, also, ...raw } = P.raw ?? {}; let face = who.face;
  if (theirs(P)) { its.face = hueless(its.face, plain); its.hair = lockless(its.hair, plain); its.beard = toneless(its.beard); raw.face = hueless(raw.face, plain); raw.hair = lockless(raw.hair, plain); raw.beard = toneless(raw.beard); face = Array.from(face); for (const k of plain ? [...SAID, ...PLAINLY] : SAID) if (FI[k] !== undefined) face[FI[k]] = 0; face[FI.bits] &= ~BITS; }
  return JSON.stringify([its, raw, who.sk, who.headC, who.headS, face, worn(P), soft && [soft.whole, soft.cheeks], specs(P)]);
}

function lesser(text, cut, of, kids) {
  
  const made = text[0] === "="; let t; try { t = JSON.parse(made ? text.slice(1) : text); } catch { return ""; }
  if (!t) return ""; const P = read(text), kid = held(P); if ((kid && !kids) || P.hide.includes("trunk")) return "";
  const rest = cut(t, made, P); if (!rest) return "";
  const its = (made && (rest.put || !t.put) ? "=" : "") + JSON.stringify(rest), Q = read(its);
  return held(Q) === kid && of(P) === of(Q) ? its : "";
}
export function headText(text, plain = false) { return lesser(text, (t, made, P) => { const { wear, also, ...rest } = t, hued = theirs(P), face = hued ? hueless(rest.face, plain) : rest.face, hair = hued ? lockless(rest.hair, plain) : rest.hair, beard = hued ? toneless(rest.beard) : rest.beard; if (!Array.isArray(t.wear) && !Array.isArray(t.also) && JSON.stringify([face, hair, beard]) === JSON.stringify([rest.face, rest.hair, rest.beard])) return null; if (hued) { rest.face = face; rest.hair = hair; if (thing(beard)) rest.beard = beard; } if (made && rest.put) rest.put = rest.put.gloves && { gloves: rest.put.gloves }; const wing = P.face?.makeup.wing; if (hued && (thing(t.face?.makeup) || t.face?.eyes?.lash !== undefined) && read(JSON.stringify(rest)).face?.makeup.wing !== wing) rest.face = { ...rest.face, makeup: { wing } }; return rest; }, (P) => ofHead(P, plain)); }

const PAINT = { paint: 0, lined: 0, makeup: 0, blush: 0, freckles: 0, glasses: 0, eyes: ["iris", "lash", "glow", "pupil", "white", "slit", "inner", "other", "ball"], mouth: ["tone", "inside", "lips"], brows: ["tone", "arch"] }, SPEAKS = ["open", "curve", "teeth"], HELD = { eyes: ["lid", "tilt", "wide", "shape", "apart"], mouth: [...SPEAKS, "wide", "shape"], brows: ["tilt"] }, SEAT = { eyes: ["size", "high"], brows: ["high", "thick"] }, SHAPE = ["nose", "ears", "chin", "brow", "point"], PAIR = ["shape", "matter", "size"];

const seats = (w) => PIECE.test(w) || wordAt(w)?.kind === "hat"; const fringed = (P) => !!P.hair && !!P.face?.glasses; function kept(P) { return (!(beards.hangs?.(P) < 0) || fringed(P) ? 2 : +(!!P.cap || [].concat(P.raw.wear ?? []).some((w) => seats(wordOf(w?.like))) || [].concat(P.raw.also ?? []).some((a) => seats(alsoLike(a))))); }

function unpainted(f, k, P) { const is = structuredClone(f); for (const a in PAINT) { for (const b of [...(PAINT[a] || []), ...((k > 1 && a === "mouth" ? SPEAKS : HELD[a]) || []), ...((!k && SEAT[a]) || [])]) delete is[a]?.[b]; if (!PAINT[a] || (is[a] && typeof is[a] === "object" && !Object.keys(is[a]).length)) delete is[a]; } if (fringed(P) && f.glasses) { is.glasses = thing(f.glasses) ? Object.fromEntries(PAIR.map((k) => [k, f.glasses[k]])) : f.glasses; if (f.eyes?.apart !== undefined) is.eyes = { ...is.eyes, apart: f.eyes.apart }; } return is; }
const shapeless = (h, k, of = k < 2 ? SHAPE : []) => { const is = less(h, of); return thing(is) && !Object.keys(is).length ? undefined : is; }, unruled = (s) => shapeless(s, 0, ["over"]);

function ofBody(P) { if (!worn(P)) return NaN; const { told, unread, aside, ...its } = P, who = figure(P), k = kept(P), ruled = (P.skin.tail || headMarked(P) || P.skin.over.some((o) => o.kind === 5)) && [P.skin.over, P.face?.paint]; return JSON.stringify([{ ...its, move: less(P.move, ["style"]), head: shapeless(P.head, k), skin: unruled(P.skin), face: unpainted(P.face, k, P), raw: { ...P.raw, move: void 0, head: shapeless(P.raw.head, k), skin: unruled(P.raw.skin), face: P.raw.face && unpainted(P.raw.face, k, P) } }, who.sk, who.headC, who.headS, ruled]); }
export function bodyText(text) { return lesser(text, (t, made, P) => (thing(t.face) || thing(t.skin) || thing(t.head)) && { ...t, move: shapeless(t.move, 0, ["style"]), head: shapeless(t.head, kept(P)), face: thing(t.face) ? unpainted(t.face, kept(P), P) : t.face, skin: unruled(t.skin) }, ofBody, true); }
