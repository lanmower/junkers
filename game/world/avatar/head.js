import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./head.js";$run.rule=3;







import { neckMan, neckSlim, young } from "./necks.js";
import { backOf, rootOf } from "./built.js";
import { sinks } from "./neckend.js";
import { closesEnd, ringsIn } from "./stumps.js";
import { bodyOf, headOf as headAt, read, faceBlock, place, smooth, BI, TALL, LID, FI as F, FACE_BIT, MATTER, STD, heavyOf, neckAxis, heft, surely, held, childish, NECKZ, tintedLens } from "./person.js";

import { SENDS } from "./corner.js";
import { marked } from "./marks.js";
import { lipped } from "./teeth.js";
import { SKULL, neckOf } from "./features.js";
import { standsOn } from "./neckform.js";
import { hairNet, sharesOf } from "./dressed.js";
import { SINKS } from "./casts.js";
import { head as sizes } from "./sizes.js";
import { avatarHash } from "./prints.js";
import * as art from "./art.js";
import { BASE } from "./homes.js";
import { worn, specs, FIT, raised } from "./wears.js";
import { headLipTint, toneOf, facesOf, jawWide } from "./faces.js";
import { S, K, MARK, parts, headOf, faceOf, facing, shaped, markedAt } from "./headnet.js";
import { rested } from "./ownface.js";
import { netShown, shellShown, throat, wholeFace } from "./shell.js";
import { grownOn } from "./beards.js";
import { irised, rimLines } from "./rims.js";
import { shuts, tucked, headRim, lashes, eyes, IRIS } from "./eyes.js";
import { offBall } from "./farlids.js";
import { fanged, mouthed, mouth } from "./mouth.js";
import { lidsOf, lipsOf, mouthOf, movesOf } from "./muzzle.js";
import { moods } from "./mood.js";
import { AT } from "./feels.js";
import { FACEPAINT } from "./facepaint.js";
import { hersIn } from "./hers.js";
import { HERSKIN } from "./herskin.js";
import { FOLDS } from "./folds.js";
import { AGED } from "./aged.js";
import { earDeep } from "./eardeep.js";
import { beardOf, hairWord, wordAt, hairCut } from "./words.js";
import { neckShade, overWgsl, shadeOf } from "./overskin.js";
import { askedAs, locked } from "./packs.js";
import { avatarScalp } from "./hairline.js";
import { lacksIn } from "./pieces.js";
import { meant, freeFarface } from "./farface.js";
import { rounded } from "./skull.js";
import { paired, lensPaint } from "./glasses.js";
import { hangsOn, softens, softOf, softRow } from "./soft.js";
import { posing } from "./plans.js";
import { listed as skinned, glints, headInk } from "./skins.js";
import { listed as made_, stuffMatters } from "./stuffs.js";
void made_;
void skinned;
export { tables } from "./made.js";
import { FIRST, painted, known, faceSaid, tableHome } from "./made.js";
import { named } from "./sums.js";
import "../motion/ways.js";
export const schema = {};

const MOVE = 0.03, KIN = 2;

const HAIR = F.hairTone ?? F.browTone, BEARD = F.beardTone ?? HAIR;

function chinSurface(p, chin, hc, hs, lip, below) {
  let low = chin[1], outer = -Infinity, tip = -1;
  const w = 0.014 * hs, a = chin[2] - w, b = chin[2] + 0.02 * hs, c = low - 0.02 * hs;
  
  
  for (let o = 0; o < p.length; o += 3) {
    const x = Math.abs(p[o] - hc[0]);
    if (x >= w) continue;
    const y = p[o + 1], z = p[o + 2];
    if (z > a && z < b && y < low && y > c) low = y;
    if (lip && x <= 0.008 * hs && y < below && z >= chin[2] && !lip[o / 3] && z - y > outer) {
      outer = z - y;
      tip = o;
    }
  }
  return [(low - hc[1]) / hs - 0.005, tip < 0 ? 0 : (p[tip + 1] - hc[1]) / hs, tip < 0 ? 0 : (p[tip + 2] - hc[2]) / hs];
}

if (art.heads) painted(art.heads.list);
export const textures = art.heads ? { headSkin: { source: art.heads.sheet, cell: art.heads.cell } } : {};

const headPaint = art.heads ? art.headPaint : null;

const cellOf = (P, f) => 1 + (headPaint && f >= FIRST ? art.heads.easel(f) : 0) + (P.hair ? 64 : 0);

faceSaid.of = (t, text, P, W = worn(P, art.lacks), two = W && facesOf(P, W, art.heads)) => { if (!art.head) return; const a = t.avatar, own = W && cellOf(P, two[0]), cells = W && (a.home || !tableHome(specs(P), two[0], two[1])) ? own : 128; if (a.cells !== cells) a.cells = cells; };


export const pipeline = { depthWriteEnabled: true, cullMode: "back" };

export const ahead = art.head ? art.ahead ?? "place" : undefined;


const DOWN = 3;
export const attributes = { normal: "snorm8x4", tone: "unorm8x4", tint: "unorm8x4", move: "snorm8x4", uv: "float32x2", bones: "uint8x4", weights: "unorm8x4", more: "uint8x4", way: "snorm8x4" };

function writer(m0, xform, row64) {
  const put = m0.vertex, putR = put.r?.p ? put.r : null, putRp = putR ? putR.p : null;
  if (putR) return { r: putR, p: (w) => { if (xform) xform(putR, 0); putRp(w); } };
  const r64 = row64 ?? new Float64Array(37);
  return {
    r: r64,
    p: (w) => {
      if (xform) xform(r64, 0);
      if (w === 33) put(r64[0], r64[1], r64[2], r64[3], r64[4], r64[5], r64[6], r64[7], r64[8], r64[9], r64[10], r64[11], r64[12], r64[13], r64[14], r64[15], r64[16], r64[17], r64[18], r64[19], r64[20], r64[21], r64[22], r64[23], r64[24], r64[25], r64[26], r64[27], r64[28], r64[29], r64[30], r64[31], r64[32]);
      else put(r64[0], r64[1], r64[2], r64[3], r64[4], r64[5], r64[6], r64[7], r64[8], r64[9], r64[10], r64[11], r64[12], r64[13], r64[14], r64[15], r64[16], r64[17], r64[18], r64[19], r64[20], r64[21], r64[22], r64[23], r64[24], r64[25], r64[26], r64[27], r64[28], r64[29], r64[30], r64[31], r64[32], r64[33], r64[34], r64[35], r64[36]);
    },
  };
}
function layPiece(W, x, y, z, nx, ny, nz, piece) {
  const r = W.r, n = piece.length;
  r[0] = -x / TALL; r[1] = y / TALL - 0.5; r[2] = -z / TALL; r[3] = -nx; r[4] = ny; r[5] = -nz;
  for (let k = 0; k < n; k++) r[6 + k] = piece[k];
  W.p(6 + n);
}

function plain(W, who, P) {
  const hc = who.headC, hs = who.headS, RG = 10, SG = 14;
  if (P.hair) egg(W, [hc[0], hc[1] + 0.022 * hs, hc[2] + (FIT.back - 0.012) * hs], [SKULL[0] * FIT.narrow * P.head.wide * hs * 1.06, FIT.tall * P.head.long * hs, FIT.deep * hs * 1.04], RG, SG, pieceOf(P.hair.tone, 0.6));
  egg(W, [hc[0], hc[1] + 0.005 * hs, hc[2] + FIT.back * hs], [SKULL[0] * FIT.narrow * P.head.wide * hs, FIT.tall * P.head.long * hs, FIT.deep * hs], RG, SG, pieceOf(P.fell ?? P.skin.tone, 1));
}
function meters(p, hc, hs) { for (let o = 0; o < p.length; o += 3) { p[o] = hc[0] + hs * p[o]; p[o + 1] = hc[1] + hs * p[o + 1]; p[o + 2] = hc[2] + hs * p[o + 2]; } }



export const lods = sizes, detailRange = [0.2, 1], netOf = (lod) => (lod > 2 ? lod - 1 : lod);

function furtherOf(B, H, whole) { let last = H.own?.rows ?? H.farFaces, two = null; for (let i = whole ? 0 : 1; i < 2; i++) { const at = (last.byteOffset + last.byteLength + 3) & ~3; if (at >= B.byteLength) break; const part = parts(B, at), [a, b] = part(Uint32Array, 2); two = [part(Uint16Array, a), (last = part(Uint16Array, b))]; } return two; }

export const stands = true;
export const mesh = (m, lod, thing) => { const a = thing.avatar; return a === undefined || (a.paint && thing["avatar/headcoat"] !== undefined) || (!a.home && a.cells === 128) ? (m.none?.(), 0) : byHead(m, lod, a); };
export const byHead = (m, lod, a) => headed(m, lod, a.headed || a.drawn, a.home, a.home && a.head, a.cells, () => a.drawn);

const looks = new Map(), LOOKS = 16;
const rests = () => { looks.clear(); freeFarface(); };
export function headed(m, lod, text, home, come, cells, whole) {
  
  if (!art.head || !text) return m.none?.(); if (m.bare && netOf(lod) > 4) return;
  
  const { more } = m;
  while (home && netOf(lod) > 4) { const next = more?.(); if (!next) { if (cells > 0 && cells < 128) return; break; } lod = next; }
  if (m.same?.([], JSON.stringify([text, home, come, cells]))) return;
  const cast = lod === 3; lod = netOf(lod); const of = [cells], tab = (k) => { const n = named(k, art.heads), b = m.table(n); of.push(n, b); return b; }, lacks = lacksIn({ table: tab });
  
  let look = home && looks.get(text), P, W, hw9; if (look && (look.fn !== headed || !look.of.every((b, k, a) => (k ? k % 2 || m.table(a[k - 1]) === b : b === cells)))) look = 0;
  if (!look) { P = read(text); W = worn(P, () => cells > 0 && cells < 128); if (!W) return m.none?.();
  
  hw9 = P.hair ? hairWord(P, P.raw ?? {}, lacks) : null; const two = facesOf(P, W, art.heads), sp = specs(P), late = [...BASE, ...(hw9 === null ? [] : [askedAs(P, hw9)]), ...(two[0] < FIRST ? ["avatar/head"] : []), "avatar/face/" + (two[0] + 1), "avatar/face/" + (two[1] + 1), ...(sp < 0 ? [] : ["avatar/glasses/" + (sp + 1)])].filter((name) => !tab(name));
  
  if (home && come % 2 && come < 32 && late.length) m.waits?.(named(late[0], art.heads)); if (!home || !BASE.every(tab)) return m.none?.(); }
  if (lod > 4) return; const dye = look ? look.dye : (P.fell ?? P.skin.tone).map((v) => (v / 255) ** 2.2); const told = m.told ?? NaN; m.rests?.(rests);
  const scratch = { d: new Float32Array(0), r64: new Float64Array(37) };
  m.dye(...dye); if (!look) {
  
  
  
  
  const wg = P.hair ? 0 : -1, combed = locked(P, hw9) ? 9 + wordAt(hw9).falls || 3 + hairCut(P, hw9) : wordAt(hw9)?.mean ? 2 : 1, sp = specs(P), bones = bodyOf(P, art.body()), who = { sk: bones, headC: headAt(bones), headS: bones.S[BI.head][0], face: faceBlock(P) }, gives = who.sk.stance ? null : softOf(P, who.sk), soft = gives && (gives.whole > 0 || gives.cheeks > 0) && softens(P, who.sk, gives);
  
  const xform = who.sk.stance ? posing(who.sk, hangsOn, 21) : soft ? softRow(soft, 21, -1) : null;
  const pair = sp >= 0 ? tab("avatar/glasses/" + (sp + 1)) : null;
  const two = facesOf(P, W, art.heads), painted = two[0] >= FIRST, tA = tab("avatar/face/" + (two[0] + 1)), B = painted ? tA : tab("avatar/head"), tB = tab("avatar/face/" + (two[1] + 1));
  if (!B || !tA || !tB || !(cells & 63) || !tab("p8/body")) { const all = whole?.(); return plain(writer(m, xform, scratch.r64), who, all && all !== text ? read(all) : P); }
  const bodied = tab("p8/body");
  const H = headOf(B);
  const A = H.own ?? wholeFace(tA, H.nv), Bf = H.own ?? faceOf(tB, H.nv), { p, bare, balls, irises, mk, lip, said, shell, fa } = shaped(P, W, H.own ? who.face : rested(P, who.face, W), two, A, Bf, H), back9 = mk[MARK.lipUp][2] - 0.064, sk = who.sk, hc = who.headC, hs = who.headS, hb = BI.head, NV = H.nv, N3 = NV * 3, kind = H.kind, M = hs * K * S, fc = (cells & 63) - 1, tones = [0, 1, 2].map((k) => Math.min(1, Math.max(0, toneOf(fa, k, art.heads) / 255)));
  
  if (lip && W.own < 0) for (let v = 0, o = 0; v < NV; v++, o += 3) if (lip[v] & 4 && p[o + 2] < back9) { p[o + 2] = back9; p[o + 1] = Math.max(p[o + 1], -0.082 * P.head.long); }
  const worn2 = pair ? paired(pair, P, H, p, balls, irises, who.face, hc, hs) : null, marks = P.beard ? Object.assign(markedAt(H, p), { drawn: H.own !== null, wide: P.head.wide }) : null;
  const throat9 = W.own >= 0 ? throat(p).map((v, k) => hc[k] + hs * v) : null, Q9 = shell ? shell() : null, deep9 = Q9 ? null : shadeOf(P, hw9, tab, p, hairNet),   L9 = Q9 && lipsOf(Q9, A.more.is), M9 = L9 && movesOf(Q9, A.more, A.hung, Math.max(0, Math.min(1, who.face[F.open])), L9, (2 * 0.95 * MOVE) / hs), b9 = L9 && balls.map((b) => b.slice()); meters(p, hc, hs); const p9 = Q9 ? p.slice() : null;
  for (let e = 0; e < 2; e++) { for (let k = 0; k < 3; k++) balls[e][k] = hc[k] + hs * balls[e][k]; balls[e][3] *= hs; irises[e][0] = balls[e][0] + hs * irises[e][0]; irises[e][1] = balls[e][1] + hs * irises[e][1]; }
  if (lip && !Q9) tucked(p, balls, H, hs * 0.001, P.face.own > 0);
  
  const reach = [0, 1].map((e) => A.rows[(2 + e) * 4 + 3] / 0.12), hersR = IRIS[0] + (IRIS[1] - IRIS[0]) * (P.hers?.much ?? 0); if (lip && !Q9) irised(p, irises, reach, H, 0.12 * M * said.size, hersR);
  
  const nb = BI.neck, axis = sharesOf(bodied, P).map((f) => neckAxis(sk, f, f.goes)), yTop = axis[0].y(1.45), yLow = axis[0].y(1.36), cap = sk.stance ? 1 / 0 : Math.max(...[BI.chest, nb, hb].map((b) => place(sk, b, [0, 1.413, NECKZ])[1])), side = neckOf(neckMan(P), heavyOf(P), neckSlim(P, sk, hs, jawWide(P, two, A, Bf)), heft(P), young(P), rootOf(P)), q4 = [0, 0, 0, 0, 0, 0, 0],  in9 = held(P) && P.wear.some((w) => w.kind === "top" && w.neck === "high" && !(w.open > 0) && !w.clear) ? 0.012 : P.hers?.figure ||  rootOf(P) > 0 ? 0.018 : 0.03, Etmp = [0, 0, 0, 0], endsAt = (s, n, out) => { const E = out ?? [s, 0, 0]; E[0] = s; E[1] = axis[0].y(s - in9); E[2] = axis[1].y(s - in9); if (!n) E[3] = axis[2].y(s - in9); return E; }, endOf = (c) => (side(0, c, 1.4, q4, true), endsAt(q4[6])), ends = [endOf(1), endOf(-1)], q = [0, 0, 0, 0, 0, 0, 0, 0, 0], qs = q.slice(), stands = standsOn(axis, side), goes = new Float32Array(N3), lies = new Float32Array(NV * 4), lit = new Float32Array(NV), ease = new Float32Array(NV), low = new Uint8Array(NV), joins = new Float32Array(NV).fill(1), chinAt = throat9 ?? markedAt(H, p)[MARK.chin], chinZ = (chinAt[2] - hc[2]) / hs;
  const [under, frontY, frontZ] = chinSurface(p, chinAt, hc, hs, !Q9 && surely(P) && lip, hc[1] + hs * P.head.long * mk[MARK.lipLow][1]);
  
  
  const child9 = childish(P), nape9 = backOf(P), neck9 = (p, o, v, t9, top9, low9) => {
      
      
      
      const ahead = (p[o + 2] - hc[2]) / hs, along = Math.min(1, Math.max(0, (chinZ - ahead) / chinZ)), top = under + (-0.06 - under) * along ** 1.3 + 0.01 * smooth(0, -0.04, ahead), off = v >= 0 && p[o + 1] >= yTop + 0.03 * hs && top - (p[o + 1] - hc[1]) / hs < -0.036; if (off && p[o + 1] > cap) return;
      const y0 = Math.max(p[o + 1], yLow); axis[0].at(y0, qs); const c1 = p[o] / qs[3], c2 = (p[o + 2] - qs[2]) / qs[4], l0 = Math.sqrt(c1 * c1 + c2 * c2) || 1e-6, c = c2 / l0, s0 = Math.abs(c1) / l0; side(s0, c, qs[1], q4, true); const seam = q4[6], kb = q4[4], kh = q4[5], E = seam === ends[0][0] ? ends[0] : seam === ends[1][0] ? ends[1] : endsAt(seam, 2, Etmp), e0 = E[1], end = e0 + (kb > 0 ? (E[2] - e0) * kb : 0) + (kh > 0 ? (E[3] - e0) * kh : 0), y = Math.max(v < 0 && p[o + 1] < top9 ? (p[o + 1] = top9 - ((top9 - p[o + 1]) * (top9 - end)) / (top9 - low9)) : p[o + 1], end), high = Math.max(y, yLow), chin = hc[1] + under * hs;  
      
      if (v >= 0 && lip && lip[v] & 4) { const nape = Math.max(end, ends[1][1]); if (!(nape > chin)) return; const k = Math.min(1, Math.max(0, (3 * (chinZ - ahead)) / (chinZ - (qs[2] + q4[0] * qs[4] - hc[2]) / hs))), g = 1 - k * Math.max(0, 1 - (q4[0] - 0.017) / l0); p[o] *= g; p[o + 1] = Math.max(p[o + 1], chin + (nape + 0.004 - chin) * k); if (c2 < 0) p[o + 2] = qs[2] + (p[o + 2] - qs[2]) * g; return; }
      if (p[o + 1] < end && (v < 0 || (p[o + 1] - hc[1]) / hs < top)) { p[o + 1] = end; if (v >= 0) low[v] = 1; }
      if (off && !low[v]) return;
      const l = stands(p[o], high, p[o + 2], q, q4), sx = p[o] / q[3];
      const in_ = Math.min(0.03, Math.max(0.014, (0.3 * (l - q4[0]) * q[3]) / hs)), wide = 0.06 * smooth(1.45, 1.412, q[1]), s9 = top - (p[o + 1] - hc[1]) / hs, t = v < 0 ? t9 : low[v] ? 1 : Math.max(smooth(hc[1] + top * hs, hc[1] + (top - in_) * hs, y), smooth(yTop + 0.03 * hs, yTop, y) * smooth(0.03 + wide, 0.008 + wide, l - q4[0]));
      if (v >= 0) { ease[v] = Math.max(0, 1 - (((p[o + 1] - hc[1]) / hs - top + in_ / 2) / (in_ / 2 + 0.01)) ** 2);  joins[v] = smooth(seam + 0.009, seam + 0.046, q[1]);
        
        
        let below = s9, cover = 1;
        if (frontZ > 0) {
          below = frontY + (-0.06 - frontY) * Math.min(1, Math.max(0, 1 - ahead / frontZ)) ** 1.3 - (p[o + 1] - hc[1]) / hs;
          cover = (q4[0] / Math.max(q4[0], l - (l - q4[0]) * t)) ** 2;
        }
        lit[v] = neckShade(P, c) * (1 - joins[v]) * smooth(seam - 0.05, seam - 0.005, q[1]) +
          cover * smooth(-0.6, 0.15, c) * smooth(-0.016, 0.004, below) * (1 - 0.55 * smooth(0.014, 0.1, s9)) * joins[v];
      }
      if (!(t > 0)) return;
      const g = 1 + ((v < 0 ? q4[0] + 0.0025 - 0.0155 * smooth(seam - 0.024, seam - 0.03, q[1]) : q4[0] + 0.0002 + 0.001 * smooth(seam, seam + 0.012, q[1]) - sinks(q4, c, q[1], child9, nape9)) / l - 1) * t, nx = (Math.sign(sx) * q4[2]) / q[3], ny = -q4[1] / q[8], nz = q4[3] / q[4], nl = Math.sqrt(nx * nx + ny * ny + nz * nz), w = v * 4;
      p[o] *= g; p[o + 2] = q[2] + (p[o + 2] - q[2]) * g; if (v < 0) return; lies[w] = nx / nl; lies[w + 1] = ny / nl; lies[w + 2] = nz / nl; lies[w + 3] = t;
      goes[o] = q[5] * t; goes[o + 1] = q[6] * t; goes[o + 2] = 1 - (q[5] + q[6]) * t;
  };
  (() => { for (let v = 0; v < NV; v++) {
    const o = v * 3; goes[o + 2] = 1; if ((p[o + 1] - hc[1]) / hs <= -0.05) neck9(p, o, v);
  } })();
  easedIn(p, ease, H);
  if (!Q9 && H.own === null) earDeep(A).forEach(([v, deep]) => (lit[v] = Math.max(lit[v], deep)));
  
  if (!Q9 && lip) for (const v of (H.webs ??= [...new Set(Array.from({ length: H.faces.length / 3 }, (_, i) => [0, 1, 2].map((j) => H.corners[H.faces[i * 3 + j] * 3])).filter((V) => V.every((v) => lip[v] && !(lip[v] & 4)) && V.some((v) => lip[v] === 1) && V.some((v) => lip[v] === 2)).flat())])) lit[v] = 1;
  
  if (deep9) (() => { for (let v = 0; v < NV; v++) lit[v] = Math.max(lit[v], deep9[v] * joins[v]); })();
  
  if (wg >= 0) (() => { for (let v = 0; v < NV; v++) { const o = v * 3, y = (p[o + 1] - hc[1]) / hs, z = (p[o + 2] - hc[2]) / hs, over = y - (0.086 - 1.1 * (z >= 0.03 ? 0 : 0.03 - z)); if (!(over > 0)) continue; const x = (p[o] - hc[0]) / hs, k = smooth(0, 0.03, over) * (1 - smooth(0.068, 0.0735, Math.abs(x))), l = Math.sqrt(x * x + y * y + z * z) || 1; if (k > 0) { const d = (0.006 * k * hs) / l; p[o] -= x * d; p[o + 1] -= y * d; p[o + 2] -= z * d; } } })();
  
  const dotted = P.beard && beardOf(P) < 0 ? 1 : 0, hairy = P.beard ? grownOn(P.beard, beardOf(P), p, kind, marks, hs, hc) : null; let nr, nf, bald;
  
  const move = new Float32Array(N3), way = said.jaw, shut9 = shuts(p, balls, H), rise = shut9.subarray(2 * NV, 3 * NV); 
  (() => { for (let v = 0; v < NV; v++) {
    const e = kind[v] & 7; if (e !== 1 && e !== 2) { if (way) { way[v * 3 + 1] *= hs / MOVE; way[v * 3 + 2] *= hs / MOVE; } continue; } const ball = balls[e - 1], ax = p[v * 3] - ball[0], ay = p[v * 3 + 1] - ball[1], az = p[v * 3 + 2] - ball[2];
    const ph = Math.atan2(ay, az) + shut9[v], rad = Math.sqrt(ay * ay + az * az) + (shut9[NV + v] ?? 0), qy = rad * Math.sin(ph), qz = rad * Math.cos(ph), ln = Math.sqrt(ax * ax + qy * qy + qz * qz), g = Math.max(ln, ball[3] + 0.0012 * M) / ln;
    move[v * 3] = (ax * g - ax) / MOVE; move[v * 3 + 1] = (qy * g - ay) / MOVE; move[v * 3 + 2] = (qz * g - az) / MOVE;
  } if (!Q9) bagGoes(H, p, move, rise); })();
  
  const overs = painted ? null : [0, 1].map((e) => { const b = balls[e], r = reach[e] * 0.12 * M * said.size, top = irises[e][1] + r * (headPaint && !held(P) ? 1.36 : hersR); let rim = -1; if (!Q9) for (let v = 0; v < NV; v++) if ((kind[v] & 7) === e + 1 && Math.abs(p[v * 3] - irises[e][0]) < r / 2 && H.turn[v] < (rim < 0 ? 0 : H.turn[rim])) rim = v; const o = rim * 3, goes = rim < 0 ? 0 : -move[o + 1] * MOVE; return goes > 0 ? [1 - Math.min(0.98, (r + Math.max(0, Math.sqrt((p[o + 1] - b[1]) ** 2 + (p[o + 2] - b[2]) ** 2) - b[3]) / 2) / goes / DOWN) / 2, Math.min(1, Math.max(0, top - p[o + 1]) / goes)] : [1, 0]; }), over = overs && ((x) => overs[Math.abs(x - balls[0][0]) < Math.abs(x - balls[1][0]) ? 0 : 1]);
  
  let q9 = null, y9 = null, z9 = null, hems9 = null, n9s = null, hide9 = null, nose9 = null;
  if (Q9) {
    const X9 = A.more, is = X9.is, from9 = -0.095, on9 = P.bareNeck && !who.sk.stance;
    q9 = Q9.slice(); y9 = new Float32Array(X9.n); z9 = new Float32Array(X9.n); n9s = [];
    let foot9 = -0.14;
    if (on9) for (let i = 0; i < X9.n; i++) { const s = is[i]; if (s === 2 || s > 7) continue; const v = q9[i * 3 + 1] * (P.hangsAt ? smooth(P.hangsAt + 0.012, P.hangsAt, q9[i * 3 + 2]) : 1); if (v < foot9) foot9 = v; }
    for (let i = 0; i < X9.n; i++) {
      const o = i * 3; y9[i] = q9[o + 1]; z9[i] = q9[o + 2];
      if (P.hangsAt) y9[i] *= smooth(P.hangsAt + 0.012, P.hangsAt, z9[i]);
      const at = X9.near[i] * 3, w9 = smooth(from9, -0.13, y9[i]);
      q9[o] = hc[0] + hs * q9[o] + (on9 ? 0 : w9 * (p[at] - p9[at]));
      q9[o + 1] = hc[1] + hs * q9[o + 1] + (on9 ? 0 : w9 * (p[at + 1] - p9[at + 1]));
      q9[o + 2] = hc[2] + hs * q9[o + 2] + (on9 ? 0 : w9 * (p[at + 2] - p9[at + 2]));
      if (on9 && w9 > 0 && is[i] !== 2 && is[i] < 8) neck9(q9, o, -1, w9, hc[1] - 0.13 * hs, hc[1] + foot9 * hs);
    }
    if (!who.sk.stance) {
      const line9 = axis[0].y(1.44) + 0.01, sewn9 = [9, 9], tip9 = [9, 9];
      for (let i = 0; i < X9.n; i++) if (is[i] === 2) { const e = q9[i * 3] > hc[0] ? 1 : 0; if (q9[i * 3 + 1] < tip9[e]) tip9[e] = q9[i * 3 + 1]; }
      for (const l of X9.seams ?? []) if (l.some((i) => is[i] !== 2 && !(on9 && y9[i] < from9))) for (const i of l) if (is[i] === 2) { const e = q9[i * 3] > hc[0] ? 1 : 0; if (q9[i * 3 + 1] < sewn9[e]) sewn9[e] = q9[i * 3 + 1]; }
      for (let i = 0, o = 1; i < X9.n; i++, o += 3) { const e = q9[o - 1] > hc[0] ? 1 : 0, top = sewn9[e], long = top - tip9[e]; if (is[i] !== 2 || !(line9 < top && top < 9 && top - long < line9) || q9[o] >= top) continue; const y = top - (top - line9) * (1 - (1 - (top - q9[o]) / long) ** (long / (top - line9))); y9[i] += (y - q9[o]) / hs; q9[o] = y; }
    }
    hide9 = P.fell ?? P.skin.tone; nose9 = [who.face[F.mouthTone] & 255, (who.face[F.mouthTone] >> 8) & 255, (who.face[F.mouthTone] >> 16) & 255];
    if (!X9.hems) {
      const on = new Set();
      for (let i = 0; i < X9.n; i++) if (is[i] === 0) on.add(`${Math.round(Q9[i * 3] * 2e4)},${Math.round(Q9[i * 3 + 1] * 2e4)},${Math.round(Q9[i * 3 + 2] * 2e4)}`);
      const hm = new Uint8Array(X9.n);
      for (let i = 0; i < X9.n; i++) if (is[i] === 5 && on.has(`${Math.round(Q9[i * 3] * 2e4)},${Math.round(Q9[i * 3 + 1] * 2e4)},${Math.round(Q9[i * 3 + 2] * 2e4)}`)) hm[i] = 1;
      X9.hems = hm;
    }
    hems9 = X9.hems;
  }
  const litOwn = P.face.own && H.webs ? lit.slice() : lit, spot = lip && spotsOf(H, p, lip);
  if (litOwn !== lit) for (const v of H.webs) litOwn[v] = 0;
  look = { of, dye, fn: headed, lays(m0, lod, cast = false, sc = { d: new Float32Array(0), r64: new Float64Array(37) }) {
  const W0 = writer(m0, xform, sc.r64);
  const far = lod > 1, few = lod > 2, k9 = far ? lod - 1 : 0, C = far ? H.farCorners : H.corners, teeth = P.face.mouth.teeth ? 1 : 0, lipY = hc[1] + hs * P.head.long * (mk[MARK.lipUp][1] + mk[MARK.lipLow][1]) / 2;
  
  let faces = far ? (few && !q9 && furtherOf(B, H, P.face.own > 0)?.[lod - 3]) || H.farFaces : H.faces; if (q9) faces = netShown(faces, C, A.cover, P, M9);
  
  
  const lower = lip && !q9 ? lowersOf(H) : null, less = P.face.own ? 0 : 0.3, calm = P.face.kind === "man" && !held(P) ? 0.75 : 0, laid9 = (nr, only, cTab) => {
    const one = (v) => {
      const o = v * 3;
      if (lower) { const s = 1 - less * lower[2 * v] - calm * lower[2 * v + 1]; if (s !== 1) { const a = nr[o] * s, b = nr[o + 1] * s, c = nr[o + 2], l = Math.sqrt(a * a + b * b + c * c) || 1; nr[o] = a / l; nr[o + 1] = b / l; nr[o + 2] = c / l; } }
      const w = v * 4, k = lies[w + 3];
      if (k > 0) { const a = nr[o] + (lies[w] - nr[o]) * k, b = nr[o + 1] + (lies[w + 1] - nr[o + 1]) * k, c = nr[o + 2] + (lies[w + 2] - nr[o + 2]) * k, l = Math.sqrt(a * a + b * b + c * c) || 1; nr[o] = a / l; nr[o + 1] = b / l; nr[o + 2] = c / l; }
    };
    if (only) {
      const ls = new Uint8Array(NV);
      for (let i = 0, L = only.length; i < L; i++) { const v = cTab[only[i] * 3]; if (!ls[v]) { ls[v] = 1; one(v); } }
    } else {
      for (let v = 0; v < NV; v++) one(v);
    }
  };
  
  const says = far && !q9 && meant(H, A.pos, p, C, faces, bare, litOwn); if (says) laid9(says.nr, faces, C);
  if (!says && (!nr || nf > k9)) { let on; if ((nf = k9)) { on = new Uint8Array(N3); for (const F of [faces, ...(furtherOf(B, H, P.face.own > 0)?.slice(k9 - 1) ?? [])]) for (let i = 0; i < F.length; i++) on[C[F[i] * 3] * 3] = 1; } laid9((nr = facing(p, NV, H.faces, H.corners, 3, on, H.own === null))); }
  
  
  const [p8, move8] = far && lip && !q9 && !painted ? offBall(p, move, MOVE, balls, C, faces, ROUND(few), hs * 0.001) : [p, move];
  const net = { faces, C, p: p8, ...(says || { nr, bare, lit }), cheek: said.cheek, kind, lip, hairy, move: move8, rise, way, goes, lies, low }, skin9 = far || wg >= 0 || painted || q9 ? net : (bald ??= rounded(net, EACH, hc, hs));
  
  
  const pair9 = worn2?.at(lod), RG = few ? 4 : far ? 7 : 14, SG = few ? 6 : far ? 10 : 20, wide = 0.12 * M * said.size, NC = (2 * skin9.C.length) / 3, EY = (RG + 1) * (SG + 1), F9 = q9 ? shellShown(A.more, k9, P) : [], keyBase = 3 * pair9?.np | 0, R = rows(m0, xform, NC + 2 * EY + keyBase + F9.length, keyBase + (q9 ? 16 * A.more.n : 0), cast ? SINKS : 0, sc), sees = worn2 && tintedLens(P) ? behind(worn2.lenses) : null;
  if (worn2) {
    const g = P.face.glasses, { metal, kind } = worn2, { q, nr: gn, faces, what, uv } = pair9, piece = [pieceOf(g.tone, 1, metal || g.matter === "metal" ? 7 : 6), pieceOf(g.lens, 1, kind), pieceOf([196, 196, 204], 1, 7)], d = R.d, row = R.row;
    (() => { for (let i = 0; i < faces.length; i += 3) { const w = what[faces[i]]; if (w === 1 && g.clear) continue; for (let j = 0; j < 3; j++) { const v = faces[i + j], o = v * 3; if (R.is(o + w)) { const is = piece[w]; if (w === 1 && kind === 8) { is[13] = uv[v * 2]; is[14] = uv[v * 2 + 1]; } R.put33(R.r, -q[o] / TALL, q[o + 1] / TALL - 0.5, -q[o + 2] / TALL, -gn[o], gn[o + 1], -gn[o + 2], is); } if (row) row(d, R.r, 37); else R.lay(R.r); } } })();
  }
  
  const bites = !few && lipped(P, W); if ((lip || bites) && !q9) {
    const [up, low, ...ends] = [MARK.lipUp, MARK.lipLow, MARK.cornerA, MARK.cornerB].map((i) => [0, 1, 2].map((k) => p[H.marks[i] * 3 + k])), laid = who.face[F.open], piece = [...pieceOf([0, 0, 0], 1, 4), 0, 0, laid, 0], jaw = -0.016 * P.head.long * hs; low[1] -= laid * jaw;
    for (const { tooth, shapes } of bites ? P.also : []) if (tooth) { const one = pieceOf(shapes[0].tone, 1, 6); fanged((x, y, z, nx, ny, nz) => layPiece(W0, x, y, z, nx, ny, nz, one), tooth, up, ends, hs, lod, (x, y) => { let z = -9; const lim = 0.006 * hs, lim2 = lim * lim; for (let o = 0; o < N3; o += 3) { const dx = p[o] - x, dy = p[o + 1] - y, d2 = dx * dx + dy * dy; if (d2 < lim2) { const v = p[o + 2] - 0.5 * Math.sqrt(d2); if (v > z) z = v; } } return z; }); }
    if (lip) mouthed((x, y, z, nx, ny, nz, tooth, tongue, drop, u, v) => { piece[2] = tooth; piece[3] = tongue; piece[27] = (drop * jaw) / MOVE; piece[28] = -0.3 * piece[27]; piece[13] = u; piece[14] = v; layPiece(W0, x, y + drop * laid * jaw, z + 0.3 * drop * laid * jaw, nx, ny, nz, piece); }, up, low, ends, hs, lod);
  }
  if (lip && !q9 && !few && !(P.face.own > 0) && who.face[F.wing] >= 0.02) { const piece = pieceOf([28, 24, 22], 1, 3); piece[26] = LEAF; lashes((x, y, z, nx, ny, nz, mx, my, mz, v) => {
    
    const i = 3 * (net.own?.[v] ?? v);
    if (i >= 0) { nx = net.nr[i]; ny = net.nr[i + 1]; nz = net.nr[i + 2]; }
    const ov = over(x); piece[7] = ov[0]; piece[6] = ov[1]; piece[9] = -mx / MOVE; piece[10] = my / MOVE; piece[11] = -mz / MOVE; layPiece(W0, x, y, z, nx, ny, nz, piece); }, p, balls, H, shut9, who.face[F.wing], hs * 0.001, lod); }
  
  if (P.marks.length) { const sc = STD.headCentre, piece = pieceOf([0, 0, 0], 1); piece[16] = nb; piece[17] = BI.chest; marked(sk, sk.u, P.marks, (o) => [sc[0] + (o[0] - sc[0]) * FIT.narrow, o[1] + raised(o[1] - sc[1]), o[2]], skin9.p, skin9.nr, skin9.C, skin9.faces, (x, y, z, nx, ny, nz, tone, chest, neck, head) => { piece[1] = tone[0] / 255; piece[2] = tone[1] / 255; piece[3] = tone[2] / 255; piece[19] = head; piece[20] = neck; piece[21] = chest; layPiece(W0, x, y, z, nx, ny, nz, piece); }, skin9.goes, skin9.lies); }
  
  
  if (!painted) for (let e = 0; e < 2; e++) eyeball(R, NC + e * EY, balls[e], irises[e], RG, SG, wide, Math.min(1, reach[e]), overs[e], fc * 2 + e, sees);
  
  
  skinned9(R, { ...skin9, sees, spot, tones: painted ? tones : headLipTint(tones), lipY, teeth, skin: painted ? 5 : 1, fc, dots: dotted + (W.own >= 0 ? 4 : 0) + (headPaint ? 8 : 0), scalp: (cells >> 6) * combed, nb, eyes: lip && !q9 && !painted ? { balls, mid: hc[0], times: 1000 / hs, lines: P.face.own > 0 && rimLines(p, balls, H, hc[0], 1000 / hs) } : null, over });
  
  if (P.hide.includes("neck") && !q9) {
    const { faces, C, p, goes, low, lit } = skin9, edges = new Map(), next = new Map(), from = new Map(), at = (v) => [p[v * 3], p[v * 3 + 1], p[v * 3 + 2]];
    for (let f = 0; f < faces.length; f += 3) { const v = [0, 1, 2].map((k) => C[faces[f + k] * 3]); if (!v.every((i) => low[i])) v.forEach((i, k) => edges.set(i * 65536 + v[(k + 1) % 3], [faces[f + k] * 3, v[(k + 2) % 3]])); }
    for (const [k, is] of edges) { const a = Math.floor(k / 65536), b = k % 65536; if (!edges.has(b * 65536 + a)) { next.set(a, b); from.set(a, is); } }
    const high = (ring) => ring.reduce((s, v) => s + p[v * 3 + 1], 0) / ring.length, ring = ringsIn(next).sort((a, b) => high(a) - high(b))[0]; if (ring) { const mid = [2, 1, 0].map((e) => ring.reduce((s, v) => s + goes[v * 3 + e], 0) / ring.length), capDots = dotted + (W.own >= 0 ? 4 : 0) + (headPaint ? 8 : 0), capScalp = (cells >> 6) * combed, capSkin = painted ? 5 : 1; closesEnd(ring.map(at), ring.map((v) => { const a = at(v), b = at(from.get(v)[1]); return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }), null, far ? 2 : 4, (k, u, q, n) => { const v = ring[k], c = from.get(v)[0], r = W0.r, o = v * 3; r[0] = -q[0] / TALL; r[1] = q[1] / TALL - 0.5; r[2] = -q[2] / TALL; r[3] = -n[0]; r[4] = n[1]; r[5] = -n[2]; r[6] = 0; r[7] = 0; r[8] = tones[0]; r[9] = tones[1]; r[10] = tones[2]; r[11] = 0; r[12] = 0; r[13] = 0; r[14] = 0.5; r[15] = 0; r[16] = 0; r[17] = 0; r[18] = -lit[v]; r[19] = C[c + 1] / 65535; r[20] = C[c + 2] / 65535; r[21] = BI.head; r[22] = nb; r[23] = BI.chest; r[24] = 0; r[25] = goes[o + 2] * (1 - u) + mid[0] * u; r[26] = goes[o + 1] * (1 - u) + mid[1] * u; r[27] = goes[o] * (1 - u) + mid[2] * u; r[28] = 0; r[29] = capSkin; r[30] = fc; r[31] = capDots; r[32] = capScalp; W0.p(33); }); }
  }
  
  
  if (q9) {
    const X9 = A.more, is = X9.is, dark = X9.dark, shade = X9.shade, uv9 = X9.uv, n9 = (n9s[k9] ??= facing(q9, X9.n, X9.faces[k9], null, 1)), invKM = hs / (KIN * MOVE), stance = who.sk.stance, mLaid = M9 ? M9.laid : 0, t0 = tones[0], t1 = tones[1], t2 = tones[2];
    const putCoat = (dst, o37, i, s, hasT, tr, tg, tb, ax, ay, az, g0, g1, w1, w2, deep) => {
      let dim9 = shade ? shade[i] / 255 : 0; if (deep > dim9) dim9 = deep;
      const low = stance ? 0 : smooth(-0.1, -0.15, y9[i]), lower = low > 0 ? smooth(-0.15, -0.21, y9[i]) : 0, ni = i * 3;
      dst[o37] = -ax / TALL; dst[o37 + 1] = ay / TALL - 0.5; dst[o37 + 2] = -az / TALL;
      dst[o37 + 3] = -n9[ni]; dst[o37 + 4] = n9[ni + 1]; dst[o37 + 5] = -n9[ni + 2];
      if (hasT) {
        dst[o37 + 6] = 1 - dim9; dst[o37 + 7] = tr / 255; dst[o37 + 8] = tg / 255; dst[o37 + 9] = tb / 255; dst[o37 + 10] = 1;
        dst[o37 + 14] = 0; dst[o37 + 18] = 0; dst[o37 + 29] = 3; dst[o37 + 30] = 0; dst[o37 + 31] = 16;
      } else {
        dst[o37 + 6] = 1; dst[o37 + 7] = 0; dst[o37 + 8] = t0; dst[o37 + 9] = t1; dst[o37 + 10] = t2;
        dst[o37 + 14] = s === 6 ? 1 : s === 0 ? 0.25 + (0.75 * dark[i]) / 255 : 0.4; dst[o37 + 18] = dim9 ? -dim9 : 0; dst[o37 + 29] = 1; dst[o37 + 30] = fc; dst[o37 + 31] = 20;
      }
      dst[o37 + 11] = g0; dst[o37 + 12] = 1 - 0.49 * g1; dst[o37 + 13] = 0;
      dst[o37 + 15] = 0; dst[o37 + 16] = 0; dst[o37 + 17] = 0;
      dst[o37 + 19] = uv9[i * 2] / 65535; dst[o37 + 20] = uv9[i * 2 + 1] / 65535;
      dst[o37 + 21] = hb; dst[o37 + 22] = nb; dst[o37 + 23] = BI.chest; dst[o37 + 24] = 0;
      dst[o37 + 25] = 1 - low; dst[o37 + 26] = low - lower; dst[o37 + 27] = lower; dst[o37 + 28] = 0;
      dst[o37 + 32] = 0; dst[o37 + 33] = w1 * invKM; dst[o37 + 34] = -w2 * invKM; dst[o37 + 35] = mLaid; dst[o37 + 36] = -1;
    };
    const hr = hide9[0], hg = hide9[1], hb9 = hide9[2], nr9 = nose9[0], ng9 = nose9[1], nb9 = nose9[2];
    const muz = P.muzzle, mr = muz ? muz[0] : 0, mg = muz ? muz[1] : 0, mb = muz ? muz[2] : 0;
    if (M9) {
      const said = P.also.find((a) => a.tooth), grows = said && pieceOf(said.shapes[0].tone, 1, 6);
      mouthOf((c) => {
        const at = M9.rolls(c.p, c.w, mLaid), to = M9.rolls(at, c.w, M9.most), gw1 = to[1] - at[1], gw2 = to[2] - at[2];
        const g = c.from ? M9.up(c.from, c.w) : M9.up(c.p, c.w), g0 = g[0], g1 = c.from ? 0 : g[1];
        const ax = hc[0] + hs * at[0], ay = hc[1] + hs * at[1], az = hc[2] + hs * at[2], r = W0.r;
        if (c.k >= 0) {
          if (muz) { const d = dark[c.k], m0 = d < 76 ? d / 76 : 1, m1 = smooth(102, 170, d); putCoat(r, 0, c.k, 0, true, hr + (mr - hr) * m0 + (nr9 - (hr + (mr - hr) * m0)) * m1, hg + (mg - hg) * m0 + (ng9 - (hg + (mg - hg) * m0)) * m1, hb9 + (mb - hb9) * m0 + (nb9 - (hb9 + (mb - hb9) * m0)) * m1, ax, ay, az, g0, g1, gw1, gw2, c.deep); }
          else putCoat(r, 0, c.k, 0, false, 0, 0, 0, ax, ay, az, g0, g1, gw1, gw2, c.deep);
        } else {
          const n = c.n; r[0] = -ax / TALL; r[1] = ay / TALL - 0.5; r[2] = -az / TALL; r[3] = -n[0]; r[4] = n[1]; r[5] = -n[2];
          if (c.own) {
            r[6] = grows[0]; r[7] = grows[1]; r[8] = grows[2]; r[9] = grows[3]; r[10] = grows[4];
            r[11] = g0; r[12] = 1 - 0.49 * g1; r[13] = 0; r[14] = 0; r[15] = 0; r[16] = 0; r[17] = 0;
            for (let k = 12; k < 24; k++) r[6 + k] = grows[k];
            r[30] = 0; r[31] = 16; r[32] = 0;
          } else {
            r[6] = c.lip ? 1 : c.deep; r[7] = 0; r[8] = c.tooth ? 1 : 0; r[9] = c.tongue ? 1 : 0; r[10] = 1;
            r[11] = g0; r[12] = 1 - 0.49 * g1; r[13] = 0; r[14] = 0; r[15] = 0; r[16] = 0; r[17] = 0;
            r[18] = 0; r[19] = 0.5; r[20] = c.v ?? 0; r[21] = BI.head; r[22] = 0; r[23] = 0; r[24] = 0; r[25] = 1; r[26] = 0; r[27] = 0; r[28] = 0;
            r[29] = 4; r[30] = 0; r[31] = 20; r[32] = 0;
          }
          r[33] = gw1 * invKM; r[34] = -gw2 * invKM; r[35] = mLaid; r[36] = -1;
        }
        W0.p(37);
      }, L9, M9, two[0], said?.tooth, lod);
      if (!few) {
        const darkP = pieceOf([nose9[0] * 0.6, nose9[1] * 0.6, nose9[2] * 0.6], 0);
        lidsOf((c) => {
          const r = W0.r, cp = c.p, cn = c.n, cw = c.way;
          r[0] = -(hc[0] + hs * cp[0]) / TALL; r[1] = (hc[1] + hs * cp[1]) / TALL - 0.5; r[2] = -(hc[2] + hs * cp[2]) / TALL;
          r[3] = -cn[0]; r[4] = cn[1]; r[5] = -cn[2]; r[6] = 1; r[7] = 0; r[8] = t0; r[9] = t1; r[10] = t2;
          r[11] = 0; r[12] = 1; r[13] = 1; r[14] = c.rim ? 1 : 0.25; r[15] = -cw[0] * invKM; r[16] = cw[1] * invKM; r[17] = -cw[2] * invKM;
          r[18] = -0.6 * c.deep; r[19] = uv9[c.k * 2] / 65535; r[20] = uv9[c.k * 2 + 1] / 65535;
          r[21] = BI.head; r[22] = 0; r[23] = 0; r[24] = 0; r[25] = 1; r[26] = 0; r[27] = 0; r[28] = 0;
          r[29] = 1; r[30] = fc; r[31] = 20; r[32] = 0; r[33] = 0; r[34] = 0; r[35] = 0; r[36] = -1; W0.p(37);
        }, (c) => layPiece(W0, hc[0] + hs * c.p[0], hc[1] + hs * c.p[1], hc[2] + hs * c.p[2], c.n[0], c.n[1], c.n[2], darkP), Q9, A.more, b9, lod);
      }
    }
    const earT = P.ears?.tone ?? hide9, earT2 = P.ears?.tone2, bib = P.bib, mane = P.mane, mg9 = M9.goes, mw9 = M9.way, d = R.d, row = R.row;
    const earR = earT[0], earG = earT[1], earB = earT[2], ear2R = earT2 ? earT2[0] : 0, ear2G = earT2 ? earT2[1] : 0, ear2B = earT2 ? earT2[2] : 0;
    const bibR = bib ? bib[0] : 0, bibG = bib ? bib[1] : 0, bibB = bib ? bib[2] : 0;
    const maneR = mane ? mane[0] : 0, maneG = mane ? mane[1] : 0, maneB = mane ? mane[2] : 0;
    for (let f = 0; f < F9.length; f += 3) {
      const i0 = F9[f], s = is[i0]; if (s > 7) continue;
      const i1 = F9[f + 1], i2 = F9[f + 2];
      let mode = 0;
      if (s === 2) { if (P.ears?.tone || dark[i0] > 8 || dark[i1] > 8 || dark[i2] > 8) mode = 1; }
      else if (s === 5) { if (bib && ((hems9[i0] ? 0 : z9[i0]) > 0.012 || (hems9[i1] ? 0 : z9[i1]) > 0.012 || (hems9[i2] ? 0 : z9[i2]) > 0.012)) mode = 2; }
      else if (s === 4) { if (mane && (dark[i0] > 8 || dark[i1] > 8 || dark[i2] > 8)) mode = 3; }
      else if (s === 0) { if (muz && (dark[i0] > 8 || dark[i1] > 8 || dark[i2] > 8)) mode = 4; }
      const tag = keyBase + 2 * s + (mode === 0 ? 1 : 0);
      for (let k = 0; k < 3; k++) {
        const i = k === 0 ? i0 : k === 1 ? i1 : i2;
        if (R.is(tag + 16 * i)) {
          const o = i * 3;
          let tr = 0, tg = 0, tb = 0;
          if (mode === 1) { const t = smooth(0.25, 0.75, dark[i] / 255); tr = earR + (ear2R - earR) * t; tg = earG + (ear2G - earG) * t; tb = earB + (ear2B - earB) * t; }
          else if (mode === 2) {
            if (hems9[i]) {
              if (muz) { const dk = dark[i], m0 = dk < 76 ? dk / 76 : 1, m1 = smooth(102, 170, dk); tr = hr + (mr - hr) * m0; tr += (nr9 - tr) * m1; tg = hg + (mg - hg) * m0; tg += (ng9 - tg) * m1; tb = hb9 + (mb - hb9) * m0; tb += (nb9 - tb) * m1; }
              else { tr = hr; tg = hg; tb = hb9; }
            } else { const t = smooth(0.012, 0.04, z9[i]); tr = hr + (bibR - hr) * t; tg = hg + (bibG - hg) * t; tb = hb9 + (bibB - hb9) * t; }
          } else if (mode === 3) { const t = smooth(0.25, 0.75, dark[i] / 255); tr = hr + (maneR - hr) * t; tg = hg + (maneG - hg) * t; tb = hb9 + (maneB - hb9) * t; }
          else if (mode === 4) { const dk = dark[i], m0 = dk < 76 ? dk / 76 : 1, m1 = smooth(102, 170, dk); tr = hr + (mr - hr) * m0; tr += (nr9 - tr) * m1; tg = hg + (mg - hg) * m0; tg += (ng9 - tg) * m1; tb = hb9 + (mb - hb9) * m0; tb += (nb9 - tb) * m1; }
          if (xform) { putCoat(R.r64, 0, i, s, mode !== 0, tr, tg, tb, q9[o], q9[o + 1], q9[o + 2], mg9[i * 2], mg9[i * 2 + 1], mw9[o + 1], mw9[o + 2], 0); R.commit64(R.r); }
          else { putCoat(d, 37 * R.r, i, s, mode !== 0, tr, tg, tb, q9[o], q9[o + 1], q9[o + 2], mg9[i * 2], mg9[i * 2 + 1], mw9[o + 1], mw9[o + 2], 0); R.sink(R.r); }
        }
        if (row) row(d, R.r, 37); else R.lay(R.r);
      }
    }
  }
  } }; if (told === told) { looks.set(text, look); if (looks.size > LOOKS) looks.delete(looks.keys().next().value); } }
  look.lays(m, lod, cast, scratch); for (let l; (l = more?.()); ) if (netOf(l) < 5) { m.dye(...dye); look.lays(m, netOf(l), l === 3, scratch); }
}

function easedIn(p, ease, H) {
  const { faces, corners: C, nv } = H, m = faces.length, E = [], V = [];
  const n = new Uint16Array(nv);
  let to = H.to; if (!to) { to = new Int32Array(m + nv).fill(-1); for (let k = m - 1; k >= 0; k--) { const v = m + C[faces[k] * 3]; to[k] = to[v]; to[v] = k; } if (!H.own) H.to = to; }
  for (let v = 0; v < nv; v++) if (ease[v] > 0) for (let k = to[m + v]; k >= 0; k = to[k]) { const j = k % 3, f = k - j; E.push(v, C[faces[j === 1 ? f : f + 1] * 3], v, C[faces[j === 2 ? f : f + 2] * 3]); if (!n[v]++) V.push(v); }
  if (!V.length) return;
  const nv3 = nv * 3, sum = new Float32Array(nv3), L = E.length;
  for (let it = 0; it < 4; it++) { sum.fill(0); for (let i = 0; i < L; i += 2) { const a = E[i] * 3, b = E[i + 1] * 3; sum[a] += p[b]; sum[a + 1] += p[b + 1]; sum[a + 2] += p[b + 2]; } for (let vi = 0; vi < V.length; vi++) { const v = V[vi], o = v * 3, inv = 1 / (2 * n[v]), k = 0.6 * ease[v]; p[o] += k * (sum[o] * inv - p[o]); p[o + 1] += k * (sum[o + 1] * inv - p[o + 1]); p[o + 2] += k * (sum[o + 2] * inv - p[o + 2]); } }
}




const NONE = [0, 0, 0];
function behind(lenses) {
  const mid = (lenses[0][0] + lenses[1][0]) / 2, by = lenses.map((l) => 1 / Math.sqrt(l[3] * l[4])), says = [0, 0, 0];
  return (x, y, z) => {
    const e = x > mid ? 0 : 1, l = lenses[e], out = ((e ? -1 : 1) * (x - l[0])) / l[3], up = (y - l[1]) / l[4], deep = (l[2] - z) * by[e]; if (!(deep > 0 && deep < 4 && out > -4 && out < 4 && up > -4 && up < 4)) return NONE;
    says[0] = Math.min(255, Math.round(32 * (out + 4))); says[1] = Math.min(255, Math.round(32 * (up + 4))); says[2] = 1 + Math.round(63 * deep); return says;
  };
}

const tinted = `if (v.bones.w > 0u && v.weights.w == 0.0 && (v.more.x == 1u || v.more.x == 2u)) { let lens = avatar_face(k, ${F.lens}); if (lens > 0.0) {
  let r = avatarFacesAt(k); let ahead = avatarFaces[r + ${AT.ahead}u].xyz; let up = avatarFaces[r + ${AT.up}u].xyz; let to = -eyeWay_(c.at); let w = vec3f(dot(to, cross(up, ahead)), dot(to, up), dot(to, ahead));
  if (w.z > 0.1) { let x = c.rest.x - avatar_face(k, ${F.headX}); let side = sign(select(x, w.x, abs(x) < 0.004)); let q = vec2f(v.bones.yz) / 32.0 - 4.0 + vec2f(side * w.x, w.y) / w.z * (f32(v.bones.w) - 1.0) / 63.0; let q2 = q * q;
    let of = avatarTone(lens); let hue = 0.1 * (of - min(of.r, min(of.g, of.b))) / max(select(vec3f(1.0), avatarTone(avatar_face(k, ${F.skinTone})), v.more.x == 1u), vec3f(0.02));
    c.form = vec4f(c.form.rgb * mix(0.28 + 0.72 * of + hue, vec3f(1.0), smoothstep(0.94, 1.12, sqrt(sqrt(dot(q2, q2))))), c.form.w); } } }`;

function rows(m, xform, n, maxKeys, sinks = 0, scratch) {
  const need = 37 * n, r64 = scratch.r64;
  if (scratch.d.length < need) scratch.d = new Float32Array(need);
  const d = scratch.d.subarray(0, need), row = m.vertex.row, put = m.vertex;
  const by = maxKeys > 0 ? new Int32Array(maxKeys).fill(-1) : null;
  const sink = (i) => { if (sinks) { const o = 37 * i; d[o] -= sinks * d[o + 3]; d[o + 1] -= sinks * d[o + 4]; d[o + 2] -= sinks * d[o + 5]; } };
  const commit64 = (i) => { xform(r64, 0); const o = 37 * i; for (let k = 0; k < 37; k++) d[o + k] = r64[k]; if (sinks) { d[o] -= sinks * d[o + 3]; d[o + 1] -= sinks * d[o + 4]; d[o + 2] -= sinks * d[o + 5]; } };
  const put33 = (i, x, y, z, nx, ny, nz, piece) => {
    const dst = xform ? r64 : d, o = xform ? 0 : 37 * i;
    dst[o] = x; dst[o + 1] = y; dst[o + 2] = z; dst[o + 3] = nx; dst[o + 4] = ny; dst[o + 5] = nz;
    for (let k = 0; k < 27; k++) dst[o + 6 + k] = piece[k];
    dst[o + 33] = 0; dst[o + 34] = 0; dst[o + 35] = 0; dst[o + 36] = 0;
    if (xform) commit64(i); else if (sinks) { d[o] -= sinks * d[o + 3]; d[o + 1] -= sinks * d[o + 4]; d[o + 2] -= sinks * d[o + 5]; }
  };
  const lay = row
    ? (i) => row(d, i, 37)
    : (i) => { const o = 37 * i; put(d[o], d[o + 1], d[o + 2], d[o + 3], d[o + 4], d[o + 5], d[o + 6], d[o + 7], d[o + 8], d[o + 9], d[o + 10], d[o + 11], d[o + 12], d[o + 13], d[o + 14], d[o + 15], d[o + 16], d[o + 17], d[o + 18], d[o + 19], d[o + 20], d[o + 21], d[o + 22], d[o + 23], d[o + 24], d[o + 25], d[o + 26], d[o + 27], d[o + 28], d[o + 29], d[o + 30], d[o + 31], d[o + 32], d[o + 33], d[o + 34], d[o + 35], d[o + 36]); };
  const R = {
    r: 0, d, r64, row, xform, sinks, sink, commit64, put33,
    laid: (i) => { const o = 37 * i; if (xform) xform(d, o); if (sinks) { d[o] -= sinks * d[o + 3]; d[o + 1] -= sinks * d[o + 4]; d[o + 2] -= sinks * d[o + 5]; } },
    lay,
    is: (k) => { const got = by[k]; if (got >= 0) { R.r = got; return false; } R.r = by[k] = --n; return true; },
  };
  return R;
}


const ROUND = (few) => (few ? 1.1 : 1.034), _eyeWays = new Map();
function eyeWays(SG) {
  let w = _eyeWays.get(SG);
  if (!w) { w = new Float64Array(2 * (SG + 1)); for (let j = 0; j <= SG; j++) { const a = (2 * Math.PI * j) / SG; w[j * 2] = Math.cos(a); w[j * 2 + 1] = Math.sin(a); } _eyeWays.set(SG, w); }
  return w;
}
function eyeball(R, at, ball, iris, RG, SG, wide, reach, over, cell, sees) {
  const w = SG + 1, r = ball[3] * (RG > 7 ? 1 : ROUND(RG < 7)), ways = eyeWays(SG), bx = ball[0], by = ball[1], bz = ball[2], ix = iris[0], iy = iris[1], ov0 = over[0], ov1 = over[1], d = R.d, xform = R.xform, sinks = R.sinks, row = R.row, invW = 1 / wide, head = BI.head;
  for (let i = 0, idx = at; i <= RG; i++) {
    const s = Math.sin((Math.PI * i) / RG), c = Math.cos((Math.PI * i) / RG);
    for (let j = 0; j <= SG; j++, idx++) {
      const a = s * ways[j * 2], b = s * ways[j * 2 + 1], x = bx + r * a, y = by + r * b, z = bz + r * c, g = sees ? sees(x, y, z) : NONE;
      const dst = xform ? R.r64 : d, e = xform ? 0 : 37 * idx;
      dst[e] = -x / TALL; dst[e + 1] = y / TALL - 0.5; dst[e + 2] = -z / TALL;
      dst[e + 3] = -a * 0.45; dst[e + 4] = b * 0.45 + 0.12; dst[e + 5] = -c * 0.45 - 0.55;
      dst[e + 6] = 1; dst[e + 7] = 0; dst[e + 8] = 0; dst[e + 9] = 0; dst[e + 10] = 1;
      dst[e + 11] = reach; dst[e + 12] = ov1; dst[e + 13] = 0; dst[e + 14] = ov0;
      dst[e + 15] = 0; dst[e + 16] = 0; dst[e + 17] = 0; dst[e + 18] = 0;
      dst[e + 19] = 0.5 + (x - ix) * invW; dst[e + 20] = 0.5 - (y - iy) * invW;
      dst[e + 21] = head; dst[e + 22] = g[0]; dst[e + 23] = g[1]; dst[e + 24] = g[2];
      dst[e + 25] = 1; dst[e + 26] = 0; dst[e + 27] = 0; dst[e + 28] = 0;
      dst[e + 29] = 2; dst[e + 30] = cell; dst[e + 31] = 0; dst[e + 32] = 0;
      dst[e + 33] = 0; dst[e + 34] = 0; dst[e + 35] = 0; dst[e + 36] = 0;
      if (xform) R.commit64(idx); else if (sinks) { d[e] -= sinks * d[e + 3]; d[e + 1] -= sinks * d[e + 4]; d[e + 2] -= sinks * d[e + 5]; }
    }
  }
  if (row) {
    for (let i = 0, o = at; i < RG; i++, o++) for (let j = 0; j < SG; j++, o++) { row(d, o, 37); row(d, o + w, 37); row(d, o + w + 1, 37); row(d, o, 37); row(d, o + w + 1, 37); row(d, o + 1, 37); }
  } else {
    for (let i = 0, o = at; i < RG; i++, o++) for (let j = 0; j < SG; j++, o++) { R.lay(o); R.lay(o + w); R.lay(o + w + 1); R.lay(o); R.lay(o + w + 1); R.lay(o + 1); }
  }
}


function spotsOf(H, p, lip) {
  const { corners: C, faces, kind, marks } = H, edge = (H.edges ??= (() => { const at = new Map(); for (let i = 0; i < faces.length; i += 3) { if (kind[C[faces[i] * 3]] & kind[C[faces[i + 1] * 3]] & kind[C[faces[i + 2] * 3]] & 8) continue; for (let j = 0; j < 3; j++) { const q = faces[i + j] * 3, k = kind[C[q]], m = (0.4484 - C[q + 2] / 65535) / 0.066; if (Math.abs(m) < 2 && (k & 8 || (k & 7) === 3)) at.set(C[q], [m, (0.61 - C[q + 1] / 65535) / 0.036]); } } return at; })());
  const at = (i, k) => p[marks[i] * 3 + k], half = Math.abs(at(MARK.cornerB, 0) - at(MARK.cornerA, 0)) / 2, mid = (at(MARK.lipUp, 1) + at(MARK.lipLow, 1)) / 2, tall = at(MARK.lipTop, 1) - mid, x = at(MARK.lipUp, 0), out = [0, 0, 0, 0];
  const fill = (a, b) => { const q = Math.min(1, Math.max(0, a / 4 + 0.5)) * 255, r = Math.min(1, Math.max(0, b / 4 + 0.5)) * 255, h = Math.min(254, Math.floor(q)), k = Math.min(254, Math.floor(r)); out[0] = h / 255; out[1] = q - h; out[2] = k / 255; out[3] = r - k; return out; };
  return (v) => { const e = edge.get(v); if (e) return fill(e[0], e[1]); if (kind[v] & 8) { const y = (0.39 * (p[v * 3 + 1] - mid)) / tall; return fill((p[v * 3] - x) / half, lip[v] & 2 ? Math.min(y, 0) - 1 : Math.max(y, 0) + 0.1); } return fill(-2, -2); };
}


const EACH = { bare: 1, lit: 1, cheek: 1, kind: 1, lip: 1, hairy: 1, move: 3, rise: 1, way: 3, goes: 3, low: 1 };


const outOf = (v) => Math.abs(v - 0.4484) * 532 - 51.07, highOf = (u) => 106.18 - 347 * u;
const inBag = (u, v) => Math.abs(outOf(v) - 90.5) < 22 && highOf(u) < -169;
const lidEdge = (u, v) => { const X = outOf(v), Y = highOf(u), o = Math.max(0, X); return inBag(u, v) || (X > -6.5 && X < 11.6 && Y < (-1.5 - 0.037 * Math.min(11.5, Math.max(0, X)) ** 2 - 1.5 * Math.min(1, Math.max(0, X - 11.5)) - 0.35 * Math.max(0, X - 12.5)) + 0.4 && Y > -3.35 - 0.16 * o - 0.017 * o * o); };

const lineAt = (L, x) => { if (x <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (x <= L[i][0]) return L[i - 1][1] + ((L[i][1] - L[i - 1][1]) * (x - L[i - 1][0])) / (L[i][0] - L[i - 1][0]); return L[L.length - 1][1]; };

const inCorner = (u, v) => { const X = outOf(v), Y = highOf(u); return X > -10.6 && X < -4.9 && Y > -3.3 && Y < -1.5; };

function bagGoes(H, p, move, rise) {
  const { faces, corners: C, kind } = H, lids = (v) => (kind[v] & 7) === 1 || (kind[v] & 7) === 2;
  const sewn = (H.sewn ??= (() => { const L = [], bag = new Set(); for (let c = 0; c < C.length; c += 3) if (!lids(C[c]) && inBag(C[c + 1] / 65535, C[c + 2] / 65535)) bag.add(C[c]); for (let i = 0; i < faces.length; i++) if (bag.has(C[faces[i] * 3])) for (let k = i - (i % 3), n = k + 3; k < n; k++) if (lids(C[faces[k] * 3])) L.push(C[faces[i] * 3], C[faces[k] * 3]); return L; })()), bestQ = new Map(), bestD = new Map();
  for (let i = 0; i < sewn.length; i += 2) { const v = sewn[i], q = sewn[i + 1], dx = p[v * 3] - p[q * 3], dy = p[v * 3 + 1] - p[q * 3 + 1], dz = p[v * 3 + 2] - p[q * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < (bestD.get(v) ?? 1 / 0)) { bestD.set(v, d2); bestQ.set(v, q); } }
  for (const [v, q] of bestQ) { rise[v] = rise[q]; move[v * 3] = move[q * 3]; move[v * 3 + 1] = move[q * 3 + 1]; move[v * 3 + 2] = move[q * 3 + 2]; }
}
function laidStraight(to, u, v, x, y, [up, low]) {
  to[0] = u; to[1] = v; if (!(x > -24 && x < 58 && y > -34 && y < 60 && Math.abs(v - 0.4484) < 0.25)) return; const X = outOf(v), Y = highOf(u), end = up[up.length - 1], past = x - end[0];
  const over = past > 0 || (X < -9 ? Y > -1.4 - 0.3 * (X + 9) : X < 12.3 ? Y > headRim(X, 11) - 0.45 : y > end[1]), under = past > 0 || Y < (X < -2.2 ? -5.8 - 0.42 * (X + 2.2) : -6.4 - 0.26 * X + 0.0085 * Math.min(X, 15) ** 2); if (!over && !under) return;   
  const h = y - (past > 0 ? end[1] + 0.7 * past : x > end[0] - 5.5 ? end[1] + ((lineAt(up, end[0] - 5.5) - end[1]) * (end[0] - x)) / 5.5 : lineAt(up, x)), d = (past > 0 ? end[1] : lineAt(low, x)) - y, k = past > 0 ? smooth(-1, -6, h) : over ? 0 : 1, over_ = h + (past > 0 ? 0.55 * past : 0), a = x < 8 ? 0.72 * x - 3.2 : past > 0 ? 10.6 + 0.72 * past : 2.56 + ((x - 8) * 8.04) / (end[0] - 8), b = smooth(6, 12, over_);   
  const X9 = (1 - k) * (a + (1.073 * x - 9.87 - a) * b) + k * (0.72 * x + 0.6), Y9 = (1 - k) * ((headRim(a, 11) + 0.9 * h) * (1 - b) + (1.83 + 0.582 * y) * b) + k * (-9.7 - 0.9 * d), w = smooth(up[0][0] - 7, up[0][0] - 2, x) * smooth(58, 33, x) * smooth(60, 36, y) * smooth(18, 6, d * k);
  to[0] += w * ((106.18 - Y9) / 347 - u); to[1] += w * (0.4484 + (Math.sign(v - 0.4484) * (X9 + 51.07)) / 532 - v);
}

function lowersOf(H) {
  if (H.lowers) return H.lowers; const C = H.corners, w = new Float32Array(2 * H.nv), seen = new Uint8Array(H.nv);
  for (let c = 0; c < C.length; c += 3) { const v = C[c]; if (seen[v]) continue; seen[v] = 1; const x = Math.abs((C[c + 2] / 65535 - 0.4484) * 532), y = (0.306 - C[c + 1] / 65535) * 347, nose = (1 - smooth(0.8, 1.6, x / (17 + 0.32 * Math.max(0, -y)))) * smooth(14, -8, y) * smooth(-94, -80, y); w[2 * v] = nose; w[2 * v + 1] = (1 - nose) * (1 - smooth(0.7, 1, Math.abs(x - 44) / 44)) * smooth(-6, 4, y) * smooth(27, 13, y); }
  return (H.lowers = w);
}
function skinned9(R, { sees, faces, C, spot, p, nr, bare, cheek, tones, kind, lip, hairy, move, rise, way, lit, goes, low, lipY, teeth, skin, fc, dots, scalp, nb, eyes, over }) {
  const uv = [0, 0], n = C.length / 3, had = new Uint8Array(2 * n);
  const d = R.d, row = R.row, xform = R.xform, sinks = R.sinks, head = BI.head, none = [nb, BI.chest, 0], t0 = tones[0], t1 = tones[1], t2 = tones[2];
  const eyesBalls = eyes?.balls, eyesB0 = eyesBalls?.[0], eyesB1 = eyesBalls?.[1], eyesMid = eyes ? eyes.mid : 0, eyesTimes = eyes ? eyes.times : 0, eyesLines = eyes?.lines, eyesSign = eyesBalls ? eyesB0[0] - eyesMid : 0;
  for (let i = 0; i < faces.length; i += 3) {
    
    const f0 = faces[i], f1 = faces[i + 1], f2 = faces[i + 2], v0 = C[f0 * 3], v1 = C[f1 * 3], v2 = C[f2 * 3]; if (low[v0] && low[v1] && low[v2]) continue;
    
    const mouth = lip ? ((lip[v0] | lip[v1] | lip[v2]) & 4) !== 0 : (kind[v0] & kind[v1] & kind[v2] & 8) !== 0;
    const base = mouth ? n : 0;
    
    for (let j = 0; j < 3; j++) {
      const fi = j === 0 ? f0 : j === 1 ? f1 : f2, r = fi + base;
      if (!had[r]) {
        had[r] = 1;
        const c = fi * 3, v = C[c], o = v * 3, px = p[o], py = p[o + 1], pz = p[o + 2], h = hairy ? hairy[v] : 0, is = kind[v] & 7, s = mouth && lip ? spot(v) : null, jaw = way && is !== 1 && is !== 2;
        const u0 = C[c + 1] / 65535, v0c = C[c + 2] / 65535;
        const edge = eyes && !mouth && lidEdge(u0, v0c);
        let ball = null, bIdx = 0;
        if (eyes) { bIdx = (px - eyesMid) * eyesSign > 0 ? 0 : 1; ball = bIdx === 0 ? eyesB0 : eyesB1; }
        const eye = (is === 1 || is === 2 || edge) && over ? over(px) : null, g = sees && !mouth && goes[o + 2] === 1 ? sees(px, py, pz) : none;
        let uu = u0, vv = v0c;
        if (eyesLines && !mouth) { laidStraight(uv, u0, v0c, (Math.abs(px - eyesMid) - Math.abs(ball[0] - eyesMid)) * eyesTimes, (py - ball[1]) * eyesTimes, eyesLines[bIdx]); uu = uv[0]; vv = uv[1]; }
        
        let ox, oy, oz;
        if (edge || (eyesLines && !mouth && inCorner(uu, vv))) { const x = px - ball[0], y = py - ball[1], z = pz - ball[2], l = Math.sqrt(x * x + y * y + z * z) || 1; ox = x / l; oy = y / l; oz = z / l; } else { ox = nr[o]; oy = nr[o + 1]; oz = nr[o + 2]; }
        const o37 = 37 * r; let e = o37;
        d[e++] = -px / TALL; d[e++] = py / TALL - 0.5; d[e++] = -pz / TALL; d[e++] = -ox; d[e++] = oy; d[e++] = -oz;
        d[e++] = Math.min(1, Math.max(0, bare[v])); d[e++] = mouth ? (s ? s[0] : 0) : cheek[v];
        d[e++] = mouth ? (!lip && py > lipY ? teeth : 0) : t0; d[e++] = mouth ? 0 : t1; d[e++] = mouth ? (s ? s[2] : 0) : t2;
        d[e++] = s ? s[1] : is === 1 || is === 2 || edge ? rise[v] / 4 : 0; d[e++] = s ? s[3] : eye ? eye[1] : 0; d[e++] = eye ? eye[0] : is === 1 || is === 2 || edge ? 1 : 0; d[e++] = is === 3 || (lip && lip[v] & 4) ? 1 : is === 4 ? 0 : 0.5;
        d[e++] = -move[o]; d[e++] = move[o + 1]; d[e++] = -move[o + 2]; d[e++] = h !== 0 ? Math.min(1, Math.abs(h)) : -lit[v]; d[e++] = uu; d[e++] = vv; d[e++] = head;
        d[e++] = g[0]; d[e++] = g[1]; d[e++] = g[2]; d[e++] = goes[o + 2]; d[e++] = goes[o + 1]; d[e++] = goes[o]; d[e++] = 0; d[e++] = mouth ? 4 : skin; d[e++] = fc; d[e++] = dots; d[e++] = edge ? EDGE : scalp;
        d[e++] = jaw ? way[o + 1] : 0; d[e++] = jaw ? -way[o + 2] : 0; d[e++] = jaw ? way[o] : 0; d[e++] = h !== 0 ? 1 - 0.49 * Math.min(1, lit[v]) : 0;
        if (xform) xform(d, o37);
        if (sinks) { d[o37] -= sinks * d[o37 + 3]; d[o37 + 1] -= sinks * d[o37 + 4]; d[o37 + 2] -= sinks * d[o37 + 5]; }
      }
      if (row) row(d, r, 37); else R.lay(r);
    }
  }
}

function egg(W, c, r, RG, SG, piece) {
  const cx = c[0], cy = c[1], cz = c[2], rx = r[0], ry = r[1], rz = r[2];
  const emit = (g, h) => { const t = (Math.PI * g) / RG, f = (2 * Math.PI * h) / SG, st = Math.sin(t), dx = st * Math.cos(f), dy = Math.cos(t), dz = st * Math.sin(f); layPiece(W, cx + dx * rx, cy + dy * ry, cz + dz * rz, dx, dy, dz, piece); };
  for (let i = 0; i < RG; i++) for (let j = 0; j < SG; j++) { emit(i, j); emit(i + 1, j + 1); emit(i + 1, j); emit(i, j); emit(i, j + 1); emit(i + 1, j + 1); }
}



const LEAF = 1, EDGE = 9;
function pieceOf(tone, shade, kind = 3) { return [shade, tone[0] / 255, tone[1] / 255, tone[2] / 255, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, BI.head, 0, 0, 0, 1, 0, 0, 0, kind, 0, 0, 0]; }

const corners = (says = "", more = "") => `
diagnostic(off, derivative_uniformity);
struct VertexOutput { at: vec3f, normal: vec3f, tone: vec4f, tint: vec4f, uv: vec2f, rest: vec3f, shade: f32, beard: f32, lid: f32, @interpolate(flat, either) felt: vec4f, @interpolate(flat, either) what: vec4u${says} }
${avatarHash.wgsl}${moods}
// WHERE THEIR EYES LOOK (x to their left, y down, in irises; z: how much they attend): at the eye before them and near, one glance in five away; with nobody there, here and there, by their blinks' clock
// (stares.js works that out for each of them; who looks on is each view's own). One with no body's rows (a picture at rest) looks ahead, and at who stands there. What a game says of it (mood.js look, eyes) goes over all that by how far it is meant.
fn headGaze(v: VertexInput, k: Thing) -> vec3f {
  let r = avatarFacesAt(k); let own = avatarFaces[r + ${AT.own}u]; let ahead = avatarFaces[r + ${AT.ahead}u].xyz; let up = avatarFaces[r + ${AT.up}u]; let eye = avatarFaces[r + ${AT.eye}u]; let says = avatarFaces[r + ${AT.says}u].xy; let side = sign(v.at.x);
  let to = select(camera.at, avatarFaces[r + ${AT.sought}u].xyz, up.w > 0.0) - eye.xyz; let far = max(length(to), 1.0e-3); let w = to / far; let aim = vec2f(dot(w, cross(up.xyz, ahead)), -dot(w, up.xyz)); let roams = own.xy * vec2f(1.18, 0.52); /* (a plainly grown woman's own ball is larger behind her lids than an eye is, so its iris goes as far from their corners as an eye's would, and not as far as its own turn) */ let turns = mix(1.35, 1.12, ${hersIn(F.hers)});
  // (a ball is two irises from its middle to its front, so that is how far one goes for a place it is turned to, and the rest of the way is the head's)
  if (up.w > 0.0) { return vec3f(clamp(mix(roams, aim * turns + vec2f(side * 0.032 / max(far, 0.25), 0.0) + says, up.w), vec2f(-1.05, -0.6), vec2f(1.05, 0.6)), 1.0); }
  // (both eyes look one way from between them, and turn in toward the nose as a person's do at that distance: parallel past 1.5 m)
  let near = smoothstep(select(0.35, 0.74, abs(avatar_move(k, 0u)) > 7.5), select(0.6, 0.9, abs(avatar_move(k, 0u)) > 7.5), dot(w, ahead)) /* (who says how she stands turns her head to who looks, pass.js herSeen, and where it does not go her eyes do not either) */ * (1.0 - smoothstep(8.0, 13.0, far)); let verge = side * max(0.0, 0.032 / max(far, 0.25) - 0.0213) * 0.9;
  return vec3f(clamp(mix(mix(roams, aim * turns + vec2f(verge, 0.0) + own.xy * 0.16, near * own.z), says, eye.w), vec2f(-1.05, -0.6), vec2f(1.05, 0.6)), near);
}
// (how far a lid is shut: the text's \`lid\` past the plain one at rest, a sleepy eye a fifth more; down with a look down, y; shut at a blink; a smile's squint is the cheek's, that lifts the lower lid, and leaves this one where it was, and who laughs is awake: a lid that rests low goes half its way up)
fn headShut(v: VertexInput, y: f32, f: Feels, k: Thing) -> f32 {
  let rests = (avatar_face(k, ${F.lid}) - ${LID}) * ${(1 / (1 - LID)).toFixed(3)} + 0.2 * step(1.5, avatar_face(k, ${F.eyeShape})) * step(avatar_face(k, ${F.eyeShape}), 2.5);
  let least = -0.6 * step(0.5, avatar_face(k, ${F.own})); /* (a whole head's own lid may rest above where she was made with it: HEADS' lid) */
  if (avatar_mood_on(k) > 1.5) { let say = f.brow.w + 0.5 * sign(0.4484 - v.uv.y) * f.odd.y * f32(v.more.x == 1u); let from_ = clamp(rests, least, 1.0); return clamp(from_ + select(0.5, 1.0 - from_, say > 0.0) * say, least - 0.15, 1.0); }
  let goes_ = mix(0.19, 0.055, step(0.5, avatar_face(k, ${F.own}))) + 0.3 * max(y, 0.0) + max(f.brow.w, 0.25 * f.brow.z + 0.105 * saturate(f.jaw.y)); let s = max(avatarFaces[avatarFacesAt(k) + ${AT.own}u].w, clamp(goes_ + rests * select(1.0 - 0.55 * smoothstep(0.85, 1.25, f.jaw.y), 1.0 - saturate(goes_), rests < 0.0), least, 1.0)); let goes = 2.0 - 2.0 * select(v.tint.z, v.tint.a, v.more.x == 2u); /* (and it goes down with the iris's top: over, where a head is laid. Of an animal's none is said, its 1) */ return max(s - (0.16 * max(f.brow.x, 0.0) * (1.0 - s) - 0.2 * min(f.brow.w, 0.0)), goes * ${DOWN.toFixed(1)} * max(y, 0.0) - v.tint.y - step(goes, 0.0));
}
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  // (a lid rides a little out as it shuts, over the ball; the brows rise a little with a look up and as they attend. WHERE THEY LOOK AND HOW FAR A LID IS SHUT ARE ASKED HERE, ONCE FOR EVERY CORNER, A BALL'S TOO: asked again for the ball's paint behind its place, an Adreno 620 and a 650 lost the thing's number k, and the paint read none of the face's numbers)
  var c: VertexOutput; if (avatar_stead(k) > 0.0) { return c; }
  // (their lashes, a leaf two millimeters high in its middle: less than a pixel and a half on the glass it is a chequer of black and of the eye's white, and the line painted along the lid, which is never less, is what one sees. Asked by the head's own middle, so a leaf is there whole or not at all)
  if ((v.more.x == 3u || v.more.x == 7u) && v.more.w == ${LEAF}u) { if (isDepth_) { return c; } if (pixels(0.002 * avatar_face(k, ${F.headS}) * size_y(k) / avatarTall, toWorld(vec3f(0.0, 0.4, 0.0), k)) < 1.5) { return c; } }
  let lid = v.tint.z > 0.5; let beast = (v.more.z & 16u) != 0u; let lidded = lid && dot(v.move.xyz, v.move.xyz) > 0.004; let browed = v.more.x == 1u && v.tint.a < 0.2; var look = vec3f(0.0); let feels = headFeels(k); var lids = 0.0;
  // (A shadow has a face at rest, feels.js: no program of depth alone holds a letter of what a face does)
  if (!isDepth_) {
  if (lidded || browed || v.more.x == 2u || (v.more.x == 5u && v.uv.x < 0.625 && abs(v.uv.y - 0.25) < 0.12)) { look = headGaze(v, k); }
  if (lid || v.more.x == 2u || (v.more.x == 1u && abs(abs(v.uv.y - 0.4484) - 0.12) < 0.05 && abs(v.uv.x - 0.316) < 0.045)) { lids = headShut(v, look.y, feels, k); }
  }
  var at = v.at + select(vec3f(0.0, v.way.xy * (avatar_face(k, ${F.open}) + feels.jaw.x - v.way.z)), v.move.xyz * lids * select(1.0, 4.0 * v.tint.x, (lids < 0.0) & !beast), lid) * select(${MOVE / TALL}, ${(KIN * MOVE) / TALL}, beast) + v.normal.xyz * (max(lids, 0.0) * (1.0 - lids) * f32(lidded) * select(${0.006 / TALL}, dot(v.move.xyz, v.move.xyz) * ${(KIN * MOVE) ** 2 / 0.044 / TALL}, beast)) + vec3f(0.0, select(0.0, (0.0035 * max(-look.y, 0.0) + 0.0012 * look.z) / avatarTall, browed), 0.0);
  // (what their face does: a skin's corner, and one in the mouth, whose tone says where about it that lies. A tooth is the skull's, a tongue the jaw's; an animal's outside has its own layout. A lid that shuts ends where its eye ends, whatever the brows do: over the eye each corner leaves their way by as much as it goes with the lid, and the crease none)
  if (!isDepth_) {
  if (feels.on && (v.more.x == 1u || (v.more.x == 4u && v.tone.g + v.tone.b < 0.5)) && (v.more.z & 4u) == 0u) {
    let in_ = v.more.x == 4u; let m = select((0.4484 - v.uv.y) / 0.066, 4.0 * (v.tone.r + v.tint.x / 255.0 - 0.5), in_); let n = select((0.61 - v.uv.x) / 0.036, 4.0 * (v.tone.a + v.tint.y / 255.0 - 0.5), in_);
    let high = (0.306 - v.uv.x) * 347.0; let hung = saturate(-v.way.x * ${(MOVE / 0.016).toFixed(4)} / max(avatar_face(k, ${F.headS}), 1.0e-4)); let d = headMoves(feels, m, n, (abs(v.uv.y - 0.4484) - 0.096) * 532.0, high, sign(m), v.tone.r, hung, in_) * (avatar_face(k, ${F.headS}) / avatarTall); at += vec3f(-d.x, d.y, -d.z) * (1.0 - lids * select(f32(lid) * min(1.6 * hung, 1.0), 1.0, high < 0.0));
  }
  // (an animal's lips: their corners up, and the upper one off its teeth)
  if (feels.on && beast && !lid) { let up_ = v.tint.x * feels.jaw.y; at += vec3f(0.0, 0.009 * up_ + 0.006 * select(0.0, 2.04 * (1.0 - v.tint.y), v.tint.y > 0.5) * max(feels.jaw.w, 0.0), 0.0) * (avatar_face(k, ${F.headS}) / avatarTall); }
  // (pursed lips would leave the row's ends in the cheeks: it is as narrow as they are; and they stand ahead of the upper one, which is behind them)
  if (feels.on && v.more.x == 4u && v.tone.g > 0.5 && !beast) { let pursed = min(feels.jaw.z, 0.0); at.x *= 1.0 + 0.3 * pursed; at.y += select(0.0, 0.003 * min(-1.5 * pursed, 1.0), v.way.x == 0.0) * (avatar_face(k, ${F.headS}) / avatarTall); }
  }
  // (a shut lid lies on its ball and faces as the ball does there, its crease as it was. It goes across the ball's way: half way along, out is square to it, and its end lies half its turn further down)
  var faces = v.normal.xyz;
  if (!isDepth_) { if (lidded && !beast) { let go = v.move.yz; let long = length(go); let mid = vec2f(-go.y, go.x) / long; let half_ = asin(min(1.0, long * ${(MOVE / 0.0464).toFixed(5)} / max(avatar_face(k, ${F.headS}), 1.0e-4))); let sn = sin(half_); let cs = cos(half_);
    faces = normalize(mix(faces, vec3f(faces.x, sqrt(max(0.0, 1.0 - faces.x * faces.x)) * vec2f(mid.x * cs + mid.y * sn, mid.y * cs - mid.x * sn)), lids * smoothstep(0.03, 0.3, long))); } }
  let s = motionSkin(at, faces, v.bones, v.weights, k); c.rest = avatarRest(v.at + select(vec3f(0.0), v.move.xyz * ${(KIN * MOVE) / TALL}, beast & lid)); c.at = avatarAt(toWorld(s.at, k), k, c.rest, step(5.5, f32(v.more.x))); c.normal = rotate(s.normal, k);
  let gaze = look; let shut = lids;
  c.tone = v.tone; c.tint = v.tint;
  c.uv = v.uv; c.shade = v.normal.w; let edged = v.more.x == 1u && v.more.w == ${EDGE}u; if (edged) { c.shade = 2.0; }
  // (inside a mouth: how deep a corner lies, 1 at the most, for the dark; and what shows between two lips that stand closer than a pixel, px on their head: just behind them their own flesh in its shade, of a whole head as far as her text gives the lips a tone that tone, a tooth a third of itself)
  if (v.more.x == 4u) { let hs = max(avatar_face(k, ${F.headS}), 1.0e-4); let px = avatarTall / (size_y(k) * hs * max(pixels(1.0, c.at), 1.0e-4)); if ((v.more.z & 16u) == 0u) { c.shade = (0.104 - (c.rest.z - avatar_face(k, ${F.headZ})) / hs) / 0.044; } c.tint = vec4f(mix(avatarTone(avatar_face(k, ${F.skinTone})) * vec3f(0.5, 0.34, 0.3), avatarTone(avatar_face(k, ${F.mouthTone})) * 0.85, select(0.0, clamp((avatar_face(k, ${F.lips}) - 0.25) / 0.35, 0.0, 1.0), avatar_face(k, ${F.own}) > 0.5)), max(smoothstep(0.002, 0.005, px), ${hersIn(F.hers)}) * (1.0 - smoothstep(0.5 * px, px, 0.016 * (avatar_face(k, ${F.open}) + feels.jaw.x) + 0.0042 * (feels.jaw.w + feels.lip.x)))); }
  c.beard = v.move.w; if (feels.on) { c.felt = headFelt(feels); } c.what = vec4u(v.more.xyz, select(v.more.w, 0u, edged)); ${more} return c;
}
`;



const SCALP = (ear, at = "hh") => `headScalp(${at}, c.uv, c.what.w, ${ear})`;
const EAR_LAID = "smoothstep(0.62, 0.86, length(vec2f((abs(c.uv.y - 0.4484) * 532.0 - 138.0) / 21.0, ((0.306 - c.uv.x) * 347.0 + 33.0) / 27.0)))", EAR_OUT = "(1.0 - smoothstep(0.0735, 0.0765, abs(hh.x)))";
const SCALPED = `${glints}
${avatarScalp.wgsl}
// (a grain, 0 to 1, easy from each whole place of q to the next)
fn headGrain(q: vec2f) -> f32 { let i = floor(q); let f = q - i; let u = f * f * (3.0 - 2.0 * f); return mix(mix(avatarHash(i), avatarHash(i + vec2f(1.0, 0.0)), u.x), mix(avatarHash(i + vec2f(0.0, 1.0)), avatarHash(i + vec2f(1.0, 1.0)), u.x), u.y); }
// (the same along one line)
fn headHair(q: f32) -> f32 { let i = floor(q); return mix(avatarHash(vec2f(i, 5.0)), avatarHash(vec2f(i + 1.0, 5.0)), smoothstep(0.0, 1.0, q - i)); }
fn headScalp(hh: vec3f, uv: vec2f, how: u32, ear: f32) -> f32 {
  if (how > 2u) { let p = vec3f(hh.x, hh.y - 0.015, hh.z + 0.005); /* (which hair it is: how far round the crown, from where they all go out to the hairline) */ if (!avatarGlints()) { return ear * avatarScalp(p.x, p.y, p.z, f32(how == 4u), 0.5, 0.5); }
    let q = atan2(p.x, 0.45 * p.y + 0.89 * p.z) * 150.0; var dots = 0.5; if (how == 4u) { let d = p * 950.0; dots = mix(avatarHash(floor(d.xy + d.z)), 0.5, smoothstep(0.6, 1.6, length(fwidth(d)))); }
    return ear * avatarScalp(p.x, p.y, p.z, f32(how == 4u), 0.62 * mix(headHair(q), 0.5, smoothstep(0.5, 1.3, fwidth(q))) + 0.38 * headHair(q * 0.21), dots); }
  return smoothstep(0.0, 0.03, hh.y - (0.078 + 0.045 * f32(how > 1u) - 0.9 * (0.085 - hh.z))) * ear * f32(min(how, 1u));
}`;


const handed = (says, more) => corners(says, `c.lid = shut; if (v.more.x == 2u) { c.tone = vec4f(gaze, shut); } if (v.more.x == 1u || v.more.x == 5u) { c.tint = vec4f(max(select(avatarSaid(avatar_face(k, select(${HAIR}u, ${BEARD}u, v.way.w > 0.5))), vec3f(), v.way.w < -0.5), vec3f(1.0 / 255.0)), v.tint.a); } ${more}`);


const paint = (coat) => (headPaint ? headPaint(handed, SCALP(EAR_OUT), coat) + SCALPED : `${overWgsl}${handed(", form: vec4f, hers: f32, under: f32", `if (v.more.x == 4u) { c.hers = ${hersIn(F.hers)}; } if (v.more.x == 1u) { c.what.x |= u32(avatar_face(k, ${F.skinTone}) + 0.25) << 8u; c.what.y = (u32(avatar_face(k, ${F.bits}) + 0.5) << 2u) | ${headInk}; c.under = max(select(-v.move.w, (1.0 - v.way.w) / 0.49, v.move.w > 0.0), ${overWgsl ? "headUnder(k, c.rest)" : "0.0"}); let hers = ${hersIn(F.hers)}; c.hers = hers; let own = avatarTone(avatar_face(k, ${F.skinTone})); c.form = vec4f(vec3f(1.0), avatarSkinSays(own, (u32(avatar_face(k, ${F.bits}) + 0.5) & ${FACE_BIT.grown}u) != 0u, hers)); c.form = vec4f(herBlood(v.uv, own, hers), c.form.w - 0.1 * headSpot((v.uv.y - 0.4484) * 14.8, (v.uv.x * 347.0 - 168.0) / 18.0)); if (avatarGlints() && hers > 0.0) { c.form.w += (0.05 - 0.2 * herGlow(v.uv)) * hers; } } if (v.more.x == 2u) { c.form = vec4f(1.0); } ${tinted}`)}
${SCALPED}
${eyes}${mouth}${lensPaint}${FACEPAINT}${HERSKIN}${FOLDS}${AGED}// THE PAINT SAYS WHAT A PIXEL OF A HEAD IS, AND LIGHTS NOTHING: the world's one light falls on what shows. A kind is its triangle's, so each reads its own and no more.
${SENDS}fn fragment(c: VertexOutput) -> Painted_ {
  let k = c.thing; let kind = c.what.x & 255u; var n = normalize(c.normal);
  let v = -eyeWay_(c.at); let nv = saturate(dot(n, v));
  var tone = avatarLinear(c.tone.rgb); var soft = 0.45; var rough = 0.8; var sheen = 0.18; var open = 1.0; var metal = 0.0; var glows = vec3f(0.0);
  if (kind == 1u) {
    let own = avatarTone(f32(c.what.x >> 8u)); let bits = c.what.y >> 2u;
    // (their made hair's scalp: where it says hair, the skin is their hair's tone, which a skin's corner says, by the paint's light)
    let hh = (c.rest - vec3f(avatar_face(k, ${F.headX}), avatar_face(k, ${F.headY}), avatar_face(k, ${F.headZ}))) / max(avatar_face(k, ${F.headS}), 1.0e-4); let laid9 = ${EAR_LAID}; var scalp = ${SCALP("laid9", "hh + vec3f(0.0, 0.015 * c.hers * (1.0 - smoothstep(0.35, 0.7, c.tint.g)) * headSpot((abs(hh.x) - 0.05) / 0.02, min(hh.z, 0.0) * 40.0), 0.0)")}; /* (hair that falls has the head's and the neck's back behind it, as low as it hangs (rows.js: falls): between two locks one sees hair, and skin under its ends. Told by the place, from the neck's middle back, and an ear is skin. Told by which way each face looks, the corner of a jaw was hair in stripes, and far out in a wide world in grains) */ if (c.what.w > 9u) { scalp = max(scalp, laid9 * smoothstep(0.015, 0.032, min(-hh.z, hh.y + 0.01 * f32(c.what.w) - 0.075))); } /* (under a hair of locks it is their tone in their shade, which is deep in dark hair and next to none in white, whose stubble was a gray patch, and none on a cut one (4), whose scalp no lock stands over: brown hair cut short began at a black band, with the little of the sky's light their paint has, in its own hue: strands.js avatarTressTone) */ let own9 = avatarLinear(min(vec3f(1.0), c.tint.xyz * 0.82)); let most9 = max(max(own9.r, own9.g), max(own9.b, 0.004)); let lock = own9 * select(0.45, mix(select(0.32, 0.9, c.what.w == 4u), 1.05, smoothstep(0.02, 0.6, most9)) + 0.004 / most9, c.what.w > 2u);
    let grownTone_ = (bits & ${FACE_BIT.grown}u) != 0u; let said9 = bits >> 7u; let lawed9 = said9 < 32u && ((avatarLaw >> (said9 & 31u)) & 1u) != 0u;
    let du = dpdx(c.uv); let dv = dpdy(c.uv); let across9 = vec4f(du, dv) * vec4f(347.0, 532.0, 347.0, 532.0); let ay = min(173.5 * length(vec2f(du.x, dv.x)), 2.8 * abs(across9.x * across9.w - across9.y * across9.z) / max(length(across9), 1.0e-4)) + 0.08; /* (a face seen on its edge goes by many millimeters in one pixel and is not far off: what a pixel goes by along that edge (the smaller of its two ways over the face) says how near it is. Told by its height alone, the line of the lashes, never thinner than a pixel, lay on the fold over an old lid as a dark dash) */ let aa = max(ay, 266.0 * length(vec2f(du.y, dv.y)) + 0.08); let far = smoothstep(0.35, 1.3, aa);
    // (AN ANIMAL'S HEAD IS ITS HIDE, and its nose and its lips in their one tone: nothing of a person's face is worked out where one stands. A skin of fur lies on it as on the body, by that stuff's own picture (stuffs.js), so the head, its neck, the body and a tail are one coat and no line is seen where the head's own neck ends on the body's; a skin of leather has no picture here: on a face its lumps read as noise over the nostrils, the mouth and the eyes)
    let kin9 = (c.what.z & 4u) != 0u; var lip = 0.0; var smooth_ = 0.0; var painted = own; var edge9 = 0.0; var dull9 = 0.0;
    if (kin9) { lip = smoothstep(mix(0.55, 0.5, far), mix(0.75, 0.6, far), c.tint.a); painted = mix(own, avatarTone(avatar_face(k, ${F.mouthTone})), lip); if (said9 == ${MATTER.fur}u) { painted *= mix(1.0, avatarStuff(${stuffMatters.find(([w]) => w === "fur")[1]}u, c.rest, normalize(cross(dpdx(c.rest), dpdy(c.rest))), 0.0).light, 1.0 - lip); } }
    else { let flesh9 = select(1.0, 0.0, lawed9); var skin9 = headFace(own, k, c.uv, c.tint.a, c.tone.r, flesh9, grownTone_, ay, aa, far); /* (a plainly grown woman's form, hers.js; of flesh alone) */ if (!lawed9) { skin9.tone *= c.form.rgb; } let face = headLips(skin9, own, k, c.uv, c.tint.a, c.tone.gba, flesh9, grownTone_, ay, aa, far); lip = face.lip; smooth_ = face.smooth_; avatarFaceAt = vec2f((c.uv.y - 0.4484) * 532.0, (0.306 - c.uv.x) * 347.0); let years9 = avatar_face(k, ${F.lined});
      var crease9 = 0.0;
      if (avatarGlints()) {
        let folds = headFolded(avatarFaceAt, du, dv, years9, c.felt, 2.0 * ay, avatar_face(k, ${F.own})) * (1.0 - lip);
        n = avatarBump(n, c.at, -0.0007 * folds.yz); crease9 = folds.x;
      } else {
        // Retain age and expression without the fine normal gradients.
        crease9 = headFolds(abs(avatarFaceAt.x), avatarFaceAt.y, years9, c.felt, 2.0 * ay) * (1.0 - lip);
      }
      avatarCrease = crease9; /* (OF AN EYE OPENED WIDE THE UPPER LID'S OWN EDGE COMES OUT under the line of its lashes, which is as thick as at rest: it is painted as the lid is six millimeters over its rim, shadow and all, lies in the lid's shade, and neither it nor the line over it shows the sky. Where lashes stand on the rim it is in their shade too, deepest right under them: lit as the lid, it let their line float over the eye) */ let aside9 = abs(avatarFaceAt.x) - 51.0; let side9 = max(aside9, 0.0); let whole9 = step(0.5, avatar_face(k, ${F.own})); dull9 = smoothstep(0.0, 0.1, -c.lid) * smoothstep(1.0, 1.15, c.shade); edge9 = dull9 * smoothstep(1.2, 1.5, c.shade) * (1.0 - whole9 * (1.0 - smoothstep(-4.8, -2.0, aside9))); painted = headBrows(face.tone * (1.0 - 0.34 * crease9 * vec3f(0.77, 1.04, 1.16)), own, k, c.uv - vec2f(edge9 * (1.0 - whole9) * (6.0 - 0.02 * side9 * side9 - avatarFaceAt.y) / 347.0, 0.0), ay, aa, far, c.lid, grownTone_) * (1.0 - edge9 * select(0.28, mix(0.93, 0.75, smoothstep(1.25, 1.95, c.shade)), avatar_face(k, ${F.wing}) >= 0.02)); if (whole9 > 0.0 && avatarFaceAt.y < -165.0 && abs(aside9 - 90.5) < 22.0) { let ball9 = avatar_face(k, ${F.ball}); painted = select(vec3f(1.05, 0.95, 0.9), 1.2 * avatarTone(max(ball9, 0.0)), ball9 >= 0.0); edge9 = 0.0; /* (what the eyeball lies in is seen beside it at her lids' edges and in the corner by the nose, where the ball ends before her opening does: white as it is) */ } /* (what is painted black on her, the line and a black brow, is as black as her lashes: it mirrors the sky in its own tone alone) */ metal = 1.8 * c.hers * (1.0 - smoothstep(0.035, 0.09, avatarLuma(painted) / max(avatarLuma(own), 0.35))) * (1.0 - smoothstep(6.0, 8.0, avatarFaceAt.y)) * (1.0 - lip); }
    // (the neck under the made faces' own necks is the person's plain skin tone)
    let grown_ = clamp(c.beard, 0.0, 1.0); let dots_ = select(0.0, grown_, c.what.z == 1u); var stub = grown_ - dots_; tone = mix(own, painted, clamp(c.shade, 0.0, 1.0)); /* (where hairs stand thin they darken the skin in its own hue, and it is skin still: half hair in light is a gray patch before the ear) */ tone = mix(tone * pow(min(lock / max(tone, vec3f(1.0e-4)), vec3f(1.0)), vec3f(scalp)), lock, scalp * scalp);
    // (and its neck folds with age, as the body's under it does: aged.js)
    if (avatarGlints()) { let old9 = avatar_face(k, ${F.lined}); if (old9 > 0.0 && !kin9) { let o9 = avatarOldNeck(hh, dpdx(hh), dpdy(hh), old9) * (1.0 - clamp(c.beard, 0.0, 1.0)); tone *= 1.0 - 0.3 * max(o9.x, 0.0) * vec3f(0.77, 1.04, 1.16); n = avatarBump(n, c.at, -0.0011 * o9.yz); } }
    // (stubble: its hair's tone through the skin, close hairs in it as fine as the glass shows. A beard's roots: its hair's own under tone, whose locks lie over it (beards.js))
    if (dots_ > 0.0) {
      var density = 0.92;
      if (avatarGlints()) {
        let way = vec2f(hh.x / (abs(hh.x) + max(hh.z + 0.02, 0.0)) * 190.0, hh.y * 1100.0);
        density += 0.7 * (headGrain(way) - 0.5) * (1.0 - smoothstep(0.35, 1.0, length(fwidth(way))));
      }
      tone = mix(tone, avatarLinear(c.tint.xyz) * 0.75, dots_ * (1.0 - lip) * density);
    }
    stub = smoothstep(0.25, 1.0, stub) * (1.0 - lip); let root_ = avatarLinear(c.tint.xyz); tone = mix(tone, root_ * mix(0.3, 0.56, sqrt(avatarLuma(root_))), stub);
    // (the head's underside is in its own shade: a jaw's edge is seen by it)
    let says9 = avatarSkinSaid(c.form.w); soft = mix(says9.y, 0.45, stub); /* (and the hair on a scalp is seen on their skin and lit as it: told a lock's law from a share of it on, it ended at the nape, fair on dark, in a dark line and a step) */ rough = mix(says9.x - 0.25 * smooth_, 1.0, max(max(smoothstep(0.0, 0.3, scalp), stub), dull9)); /* (a skin as dark as its stubble shows the sky in it, gray, where it is as smooth as skin) */
    // (WHAT A SKIN IS SAID TO BE, metal, glass, ice, slime: the matter's own law, where no hair lies; none said: flesh, lit as it is. The bits over the face's own: person.js faceBlock)
    if (lawed9) { let on9 = (1.0 - scalp) * (1.0 - stub); let a9 = avatarMatter(said9, vec4f(rough, metal, sheen, 0.0)); if (avatarGlints()) { tone = mix(tone, avatarMatterTone(said9, tone, n, v), on9); } rough = mix(rough, a9.x, on9); metal = mix(metal, a9.y, on9); sheen = mix(sheen, a9.z, on9); soft = mix(soft, select(0.45, 1.0, said9 == ${MATTER.slime}u), on9); glows = tone * 1.1 * a9.w * on9; tone *= 1.0 - 0.9 * a9.w * on9; }
    // (what an ear shades of itself is of their own hue, deeper: light comes through its rim. eardeep.js)
    let deep9 = clamp(c.under, 0.0, 1.0); if (deep9 > 0.0 && !lawed9) { tone *= mix(vec3f(1.0), 0.5 * pow(own / max(max(own.r, max(own.g, own.b)), 0.001), vec3f(0.17)), deep9); }
    occlusion(1.0 - 0.5 * max(deep9, 0.5 * edge9)); if (grownTone_) { glows += headGlow(k, c.uv) * tone; }
    if ((c.what.y & 3u) != 0u) {
      let bare_ = clamp(c.shade, 0.0, 1.0); avatarTurns(n, v, sunDirection()); /* (a head faces as it is round its middle, and its neck as it stands) */ avatarLies_(c.rest, vec3f(hh.x, hh.y * smoothstep(-0.12, -0.08, hh.y), hh.z), vec2f(0.0)); let at9 = avatarOfHead(k, hh, c.rest); let o = avatarSkinned(tone, k, at9.x, at9.y, at9.z, at9.w, 0.0006, select(select(0.0, -1.0, avatar_face(k, ${F.lined}) > 0.0), 2.0, (c.what.z & 4u) != 0u)); var t = mix(tone, o.tone, 1.0 - lip * select(0.5, 1.0, kin9));
      let f = avatarPainted(t, k, (0.4484 - c.uv.y) * 532.0, (0.306 - c.uv.x) * 347.0, 1.0); t = mix(t, f.rgb, bare_ * (1.0 - lip * select(0.0, 1.0, kin9))); let keep_ = (1.0 - scalp) * (1.0 - stub) * (1.0 - lip * select(0.0, 1.0, kin9)); if (avatarGlints() && !kin9) { n = avatarBump(n, c.at, o.dh * keep_); } tone = mix(tone, t, keep_); let lights = max(o.glow, f.a) * keep_ * 0.9; let g = o.much * saturate(1.0 + o.gloss.y) * keep_; rough = mix(rough, o.gloss.x, g); metal = mix(metal, o.gloss.z, g); sheen = mix(sheen, o.gloss.w, g); soft *= 1.0 - 0.8 * g;
      glows = tone * 1.5 * lights; tone *= 1.0 - lights;
    }
  }
  else if (kind == 2u) {
    let eye = headEye(k, c.uv - vec2f(0.5), c.tone, c.tint.r, (c.what.y & 1u) == 0u); tone = eye.rgb * c.form.rgb * (1.0 - eye.a); glows = eye.rgb * c.form.rgb * eye.a; rough = 1.0; sheen = 0.0;
  }
  // (what is of one tone; inside the mouth it is dark and shows no sky, and a tooth is a tooth; a frame; one of metal or of glass no eye sees through)
  else if (kind == 3u) { sheen = 0.35; rough = 0.88; open = 0.45 + 0.55 * clamp(c.shade, 0.0, 1.0); }
  else if (kind == 8u) { tone = headLens(tone, c.uv); rough = 0.2; metal = 0.0; sheen = 0.1; }
  else if (kind >= 6u) { metal = f32(kind - 6u); rough = 0.45 - 0.15 * metal; sheen = 0.1; if (c.what.y == 1u) { rough = 1.0; sheen = 0.0; } }
  else { let deep = select(smoothstep(0.0, 1.0, c.shade), c.shade, (c.what.z & 16u) != 0u); let in_ = headMouth(k, c.tone, c.uv, deep); tone = mix(in_.rgb * mix(1.0, 0.6 + 0.4 * n.y, in_.w), c.tint.rgb, c.tint.a * max(mix(0.65, 1.0 - deep, in_.w), c.hers)); n = normalize(mix(n, v, in_.w)); metal = 2.0 * in_.w; rough = mix(0.4, 0.95, in_.w); sheen = 0.0; }
  soft_(avatarFlesh * max(soft * (1.0 - metal), 0.45), tone);
  let off = 1.0 - nv;
  let color = tone * open + off * off * off * sheen * 0.3 * (1.0 - metal) * open * (0.7 + 0.3 * n.y) * (tone + 0.15);
  return avatarPixel(color, glows, c.at, n, rough, metal, k, c.rest, nv, c.pixel.xy);
}
`);


export const shader = paint(false);
export const coat = headPaint ? paint(true) : shader;
faceSaid.common = shader === coat;
export const listed = faceSaid.common ? [] : undefined;
for (const [t, all] of known) { const text = t.avatar?.drawn, k = text && all.find((k) => k.drawn === text); if (k) faceSaid.of(t, text, k.P); }

;$run.rule=2;$module("avatar/head.js",$m,{});
