import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./flex.mjs";$run.rule=3;


import { P, longer } from "./form.mjs";
import { LAY, grown } from "./styles.mjs";
import { ROW, ROW_WORDS as RW, FIRST, LAST, NEXT, PREV, FB, LB, T0, T1, B0, B1, MINW, MAXW, KNOWS, ASKW, ASKFW, NEVER, SY, SP, SQ, SB, SR, SL, SH as SA, HC, CR, KA, KB, KC, KD, PW, S_HAS, S_OPEN, S_FB, S_ALL, F_WRAP } from "./rows.mjs";
import { A, O, I_, ST, stacks, unstacks, OLD, SHRINK, LOOSE, APART, NOH, PROBE, KP, HASOUT, ST_F, AUTO_, INF, goSlid, goAll, drops, lay, intrinsic, content, own, shifts, stands, slides, lies, wide, high, layOf, inkOf, isOut, len, dim, wordOf, pad, marg, autoM, rimX, rimY, clips, part2, reads, hasWords, place, far, hide, unsaid, stood, firm, parted } from "./layout.mjs";
import { runWants } from "./lines.mjs";

const max = Math.max, min = Math.min;
let RI = ROW.i, RU = ROW.u, LF = LAY.f, LU = LAY.u;
grown.flex = () => { RI = ROW.i; RU = ROW.u; LF = LAY.f; LU = LAY.u; };









const F_PLAIN = 1 << 16, F_GROW = 1 << 17, F_SHRINK = 1 << 18, F_AUTOS = 1 << 19, F_DEP = 3 << 20, F_LINE = 1 << 22, F_ALL = F_PLAIN | F_GROW | F_SHRINK | F_AUTOS | F_DEP | F_LINE | F_WRAP, UNKNOWN = -0x80000000;
const DISPLAY = P.display.w, SIZING = P["box-sizing"].w, WIDTH = P.width.w, HEIGHT = P.height.w, MINWIDTH = P["min-width"].w, MINHEIGHT = P["min-height"].w, MAXWIDTH = P["max-width"].w, MAXHEIGHT = P["max-height"].w;
const RGAP = P["row-gap"].w, CGAP = P["column-gap"].w, FDIR = P["flex-direction"].w, FWRAP = P["flex-wrap"].w, GROW = P["flex-grow"].w, SHRINKS = P["flex-shrink"].w, BASIS = P["flex-basis"].w, ORDER = P.order.w;
const AITEMS = P["align-items"].w, ASELF = P["align-self"].w, ACONTENT = P["align-content"].w, JCONTENT = P["justify-content"].w, DIR = P.direction.w;




const IK = 0, BASE = 1, HYP = 2, MN = 3, CAP = 4, MM = 5, MC = 6, E = 7, AL = 8, STRETCH = 9, FW = 10, FL = 11, G = 12, SH = 13, T_ = 14, Z = 15, F = 16, V = 17, C = 18, UPB = 19, TALL = 20, IL = 21, ORD = 22, RD = 23, IW = 24;

const L0 = 0, LN = 1, SUM = 2, LC = 3, LUP = 4, LAT = 5, LW_ = 6;
let T = new Float64Array(0), tp = 0; drops.push(() => { tp = 0; });
const room = (n) => { if (tp + n > T.length) T = longer(T, max(T.length * 2, tp + n)); };
const even = (a) => a === 0 || a === 1, MOST = 3.4028234663852886e38;

const SPR = new Float64Array(2);
export function spread(how, free, many, gap) {
  SPR[0] = 0; SPR[1] = gap;
  if (how === 4 || how === 6 || how === 8 || how === 11) SPR[0] = free;
  else if (how === 2) SPR[0] = free / 2;
  else if (free > 0 && many > 0) {
    if (how === 12) SPR[1] = gap + (many > 1 ? free / (many - 1) : 0);
    else if (how === 13) { SPR[0] = free / many / 2; SPR[1] = gap + free / many; }
    else if (how === 14) { SPR[0] = free / (many + 1); SPR[1] = gap + free / (many + 1); }
  }
}
export const SPREAD = SPR;
const gapOf = (l, w, base) => { const v = len(l, w, base); return v === AUTO_ ? 0 : v; };

export function wants(n, l) {
  const dir = LU[l + FDIR], row = dir < 2, wrap = LU[l + FWRAP] !== 0;
  let lo = 0, hi = 0, many = 0;
  if (hasWords(n)) { runWants(n, l, 0, 0, 1); many = 1; lo = I_[0]; hi = I_[1]; }
  for (let c = RI[n * RW + FIRST]; c !== 0; c = RI[c * RW + NEXT]) {
    const cl = layOf(c); if (LU[cl + DISPLAY] === 0 || isOut(cl)) continue;
    intrinsic(c, 0);
    const m = marg(cl, 1, -1) + marg(cl, 3, -1), i0 = I_[0] + m, i1 = I_[1] + m;
    if (row) { hi += i1; lo = wrap ? max(lo, i0) : lo + i0; many++; } else { lo = max(lo, i0); hi = max(hi, i1); }
  }
  const g = row && many > 1 ? gapOf(l, CGAP, -1) * (many - 1) : 0;
  I_[0] = lo + (wrap ? 0 : g); I_[1] = hi + g;
}

function tall(it, n, l, k, cw, ch, sized) {
  if (T[it + TALL] >= 0) return T[it + TALL];
  const c = T[it + IK];
  if (c === 0) { own(n, l, k, T[it + FW], ch); T[it + UPB] = O[2]; }
  else { A[0] = cw; A[1] = ch; A[2] = T[it + FW]; A[3] = -1; lay(c, (sized < 0 ? T[it + FL] : T[it + FL] | NOH) | PROBE); }
  return (T[it + TALL] = O[1]);
}

function item(n, l, k, c, cw, ch, main, row, wrap, ai) {
  const no = n * RW, mine = c < 0, cl = mine ? 0 : layOf(c);
  room(IW); const it = tp; tp += IW;
  const ck = mine ? 0 : inkOf(c), bb = mine || LU[cl + SIZING] === 0;
  const ex = mine ? 0 : rimX(cl, ck, cw), ey = mine ? 0 : rimY(cl, ck, cw), mx = mine ? 0 : marg(cl, 1, cw) + marg(cl, 3, cw), my = mine ? 0 : marg(cl, 0, cw) + marg(cl, 2, cw);
  const e = row ? ex : ey, mc = row ? my : mx, as = mine ? 15 : LU[cl + ASELF], al = as === 15 ? ai : as;
  const stretch = even(al) && (mine || (row ? !autoM(cl, 0) && !autoM(cl, 2) && wordOf(cl, HEIGHT) !== 0 : !autoM(cl, 1) && !autoM(cl, 3) && wordOf(cl, WIDTH) !== 0));
  
  const fw = !row && stretch && !wrap ? max(0, cw - mc) : -1, fl = row || fw >= 0 ? APART : APART | SHRINK;
  const sized = mine ? -1 : dim(cl, row ? WIDTH : HEIGHT, main, e, bb), fb = mine ? 1 : wordOf(cl, BASIS);
  T[it + IK] = mine ? 0 : c; T[it + IL] = cl; T[it + MM] = row ? mx : my; T[it + MC] = mc; T[it + E] = e; T[it + AL] = al; T[it + STRETCH] = stretch ? 1 : 0; T[it + FW] = fw; T[it + FL] = fl; T[it + TALL] = -1; T[it + RD] = 0;
  
  T[it + G] = mine ? 0 : min(LF[cl + GROW], MOST); T[it + SH] = mine ? 1 : min(LF[cl + SHRINKS], MOST); T[it + ORD] = mine ? 0 : LAY.i[cl + ORDER];
  if (!mine && reads(c)) RU[no + KNOWS] |= KP;
  if (mine && !row && fw < 0) { runWants(n, l, 0, 0, 1); T[it + FW] = max(I_[0], min(I_[1], cw)); }
  let base = fb === 1 ? sized : fb !== 0 ? -1 : dim(cl, BASIS, main, e, bb);
  if (base < 0) {
    if (!row) base = tall(it, n, l, k, cw, ch, sized);
    else if (mine) { runWants(n, l, 0, 0, 1); base = I_[1]; }
    else if (fb === 4) { content(c); base = RI[c * RW + MAXW]; T[it + RD] = 2; } else { intrinsic(c, 1); base = I_[1]; if (sized < 0) T[it + RD] = 2; }
  }
  let mn = mine ? -1 : dim(cl, row ? MINWIDTH : MINHEIGHT, row ? cw : ch, e, bb), cap = mine ? -1 : dim(cl, row ? MAXWIDTH : MAXHEIGHT, row ? cw : ch, e, bb);
  if (cap < 0) cap = INF;
  
  if (mn < 0) {
    if (!mine && clips(ck)) mn = e;
    else {
      let least;
      if (!row) least = tall(it, n, l, k, cw, ch, sized);
      else if (mine) { runWants(n, l, 0, 0, 1); least = I_[0]; }
      else if (sized < 0) { intrinsic(c, 1); least = I_[0]; T[it + RD] = 2; } else { content(c); least = RI[c * RW + MINW]; if (T[it + RD] === 0) T[it + RD] = base >= sized ? 3 : 1; }
      mn = min(sized >= 0 ? min(least, sized) : least, cap);
    }
  }
  T[it + BASE] = base; T[it + MN] = mn; T[it + CAP] = cap; T[it + HYP] = T[it + T_] = max(mn, min(base, cap), e);
  return it;
}


const slack = (it, grows) => (T[it + RD] === 2 ? 0 : T[it + RD] === 0 ? INF : (T[it + RD] === 3 || T[it + MN] < T[it + HYP]) && (grows || T[it + SH] === 0 || T[it + BASE] <= T[it + E]) ? (T[it + RD] === 3 ? INF : T[it + HYP]) : 0);

function laysItem(it, b, row, t, lc, cw, ch) {
  const across = T[it + STRETCH] !== 0 ? max(0, lc - T[it + MC]) : row ? -1 : T[it + FW];
  A[0] = cw; A[1] = ch; A[2] = row ? t : across; A[3] = row ? across : t; lay(b, row ? APART : T[it + STRETCH] !== 0 ? T[it + FL] & ~SHRINK : T[it + FL]);
}
export function lays(n, l, k, fp, cw, ch, bh, lo, hi, mode, x0, y0, go) {
  
  ST[fp + 2] = x0 + cw;
  if (go !== 0) { const hc = go === -3 ? relines(n, l, fp, cw, ch, bh, lo, hi, y0) : goAll === n ? -1 : goes(n, l, k, fp, cw, ch, bh, lo, hi, x0, y0, go); if (hc >= 0) return hc; OLD[7] = -1; }
  const no = n * RW, dir = LU[l + FDIR], row = dir < 2, rtl = LU[l + DIR], rev = (dir & 1) !== (row ? rtl : 0), wr = LU[l + FWRAP], wrap = wr !== 0, back2 = (wr === 2) !== (!row && rtl !== 0);
  const main = row ? cw : bh, gm = gapOf(l, row ? CGAP : RGAP, main), gx = gapOf(l, row ? RGAP : CGAP, row ? bh : cw);
  const ai = LU[l + AITEMS], jc0 = LU[l + JCONTENT], jc = row && rev && (jc0 === 10 || jc0 === 11) ? 21 - jc0 : jc0, ac = LU[l + ACONTENT], said = hasWords(n), i0 = tp;
  let many = 0, ordered = false;
  let flexed = false, anyG = false, anyS = false, base9 = false, deps = 0, m1 = -INF, b1 = 0, m2 = -INF, left0 = 0, autos0 = 0, packed = false;
  RU[no + KNOWS] &= ~KP;
  if (!said) unsaid(n);
  for (let c = said ? -1 : RI[no + FIRST]; c !== 0; c = c < 0 ? RI[no + FIRST] : RI[c * RW + NEXT]) {
    
    if (c > 0) { const cl = layOf(c); if (LU[cl + DISPLAY] === 0) { hide(c); RU[c * RW + KNOWS] &= ~S_HAS; continue; } if (isOut(cl)) { RU[c * RW + KNOWS] &= ~S_HAS; continue; } }
    const it = item(n, l, k, c, cw, ch, main, row, wrap, ai); many++;
    if (T[it + ORD] !== 0) ordered = true;
  }
  
  if (ordered) { room(IW); for (let a = 1; a < many; a++) for (let b = i0 + a * IW; b > i0 && T[b - IW + ORD] > T[b + ORD]; b -= IW) { T.copyWithin(tp, b, b + IW); T.copyWithin(b, b - IW, b); T.copyWithin(b - IW, tp, tp + IW); } }
  const l0 = tp; let lines = 0, M = main;
  for (let i = 0, ln = -1; i < many; i++) {
    const it = i0 + i * IW, w = T[it + HYP] + T[it + MM];
    if (ln < 0 || (wrap && main >= 0 && T[ln + SUM] + gm + w > main + 0.64)) { room(LW_); ln = tp; tp += LW_; lines++; T[ln + L0] = it; T[ln + LN] = 0; T[ln + SUM] = -gm; T[ln + LC] = T[ln + LUP] = T[ln + LAT] = 0; }
    T[ln + LN]++; T[ln + SUM] += gm + w;
  }
  if (M < 0) { M = 0; for (let i = 0; i < lines; i++) M = max(M, T[l0 + i * LW_ + SUM]); M = max(lo, min(M, hi)); }
  for (let i = 0; i < lines; i++) {
    const ln = l0 + i * LW_, a0 = T[ln + L0], a1 = a0 + T[ln + LN] * IW, grow = T[ln + SUM] < M;
    let init = 0, first = true;
    for (let it = a0; it < a1; it += IW) { const f = grow ? T[it + G] : T[it + SH]; T[it + F] = f; T[it + Z] = f === 0 || (grow ? T[it + BASE] > T[it + HYP] : T[it + BASE] < T[it + HYP]) ? 1 : 0; }
    
    for (let round = T[ln + LN]; round >= 0; round--) {
      let rem = M - gm * (T[ln + LN] - 1), sf = 0, ss = 0, left = 0, tot = 0;
      for (let it = a0; it < a1; it += IW) { rem -= T[it + MM] + (T[it + Z] !== 0 ? T[it + T_] : T[it + BASE]); if (T[it + Z] === 0) { left++; sf += T[it + F]; ss += T[it + SH] * (T[it + BASE] - T[it + E]); } }
      if (left === 0) break;
      if (first) { init = rem; first = false; }
      if (sf < 1 && Math.abs(init * sf) < Math.abs(rem)) rem = init * sf;
      for (let it = a0; it < a1; it += IW) if (T[it + Z] === 0) {
        const t = T[it + BASE] + (grow ? (rem * T[it + F]) / sf : ss !== 0 ? (rem * T[it + SH] * (T[it + BASE] - T[it + E])) / ss : 0), c = max(T[it + MN], min(t, T[it + CAP]), T[it + E]);
        T[it + V] = c - t; tot += c - t; T[it + T_] = c;
      }
      for (let it = a0; it < a1; it += IW) if (T[it + Z] === 0 && (tot === 0 || (tot > 0 ? T[it + V] > 0 : T[it + V] < 0))) T[it + Z] = 1;
    }
    for (let it = a0; it < a1; it += IW) { T[it + T_] = Math.round(T[it + T_]); if (T[it + T_] !== T[it + HYP]) flexed = true; if (T[it + G] > 0) anyG = true; if (T[it + SH] > 0 && T[it + BASE] - T[it + E] > 0 && T[it + HYP] > T[it + MN]) anyS = true; }
  }
  const cross = row ? bh : cw;
  let sum = gx * (lines - 1);
  for (let i = 0; i < lines; i++) {
    const ln = l0 + i * LW_, a0 = T[ln + L0], a1 = a0 + T[ln + LN] * IW;
    let c = 0, up = 0, dn = 0;
    for (let it = a0; it < a1; it += IW) {
      const b = T[it + IK], cl = T[it + IL];
      if (!row && main < 0 && (b === 0 || dim(cl, HEIGHT, ch, 0, true) < 0)) T[it + FL] |= LOOSE;
      let w, h, fb;
      if (b === 0) { if (row || T[it + TALL] < 0) { own(n, l, k, row ? T[it + T_] : T[it + FW], ch); T[it + TALL] = O[1]; T[it + UPB] = O[2]; } w = row ? T[it + T_] : T[it + FW]; h = row ? T[it + TALL] : T[it + T_]; fb = T[it + UPB]; }
      else { A[0] = cw; A[1] = ch; if (row) { A[2] = T[it + T_]; A[3] = -1; lay(b, APART | PROBE); } else { A[2] = T[it + FW]; A[3] = T[it + T_]; lay(b, T[it + FL] | PROBE); } w = O[0]; h = O[1]; fb = O[2]; }
      T[it + C] = (row ? h : w) + T[it + MC];
      { const v = T[it + C]; if (v > m1) { m2 = m1; m1 = v; b1 = b; } else if (v > m2) m2 = v; }
      if (row && T[it + AL] === 9) { base9 = true; const u = (b === 0 ? 0 : marg(cl, 0, cw)) + (fb < 0 ? h : fb); T[it + UPB] = u; up = max(up, u); dn = max(dn, T[it + C] - u); }
      else c = max(c, T[it + C]);
    }
    T[ln + LC] = max(c, up + dn); T[ln + LUP] = up;
    if (!wrap) T[ln + LC] = cross >= 0 ? cross : max(lo, min(T[ln + LC], hi));
    sum += T[ln + LC];
  }
  const U = cross >= 0 ? cross : max(lo, min(sum, hi));
  let free = U - sum, lead = 0, gap = gx;
  if (wrap && free > 0 && even(ac)) { for (let i = 0; i < lines; i++) T[l0 + i * LW_ + LC] += Math.floor(free / lines); free = 0; }
  if (wrap) { spread(ac, free, lines, gx); lead = SPR[0]; gap = SPR[1]; }
  for (let i = 0; i < lines; i++) { const ln = l0 + i * LW_; T[ln + LAT] = back2 ? U - lead - T[ln + LC] : lead; lead += T[ln + LC] + gap; }
  let back = 0, first = -1, firstY = 0;
  for (let i = 0; i < lines; i++) {
    const ln = l0 + i * LW_, a0 = T[ln + L0], count = T[ln + LN], a1 = a0 + count * IW, lc = T[ln + LC];
    let left = M - gm * (count - 1), autos = 0;
    for (let it = a0; it < a1; it += IW) { const cl = T[it + IL]; left -= T[it + T_] + T[it + MM]; if (T[it + IK] !== 0) autos += row ? (autoM(cl, 1) ? 1 : 0) + (autoM(cl, 3) ? 1 : 0) : (autoM(cl, 0) ? 1 : 0) + (autoM(cl, 2) ? 1 : 0); }
    const share = autos !== 0 && left > 0 ? left / autos : 0;
    if (share !== 0) { SPR[0] = 0; SPR[1] = gm; } else spread(jc, left, count, gm);
    const between = SPR[1]; let at = SPR[0];
    if (i === 0) { left0 = left; autos0 = autos; packed = share === 0 && SPR[0] === 0 && between === gm; } else if (autos !== 0 || SPR[0] !== 0 || between !== gm) packed = false;
    for (let it = a0; it < a1; it += IW) {
      const b = T[it + IK], cl = T[it + IL], t = T[it + T_], mine = b === 0;
      const s0 = row ? (rev ? 1 : 3) : rev ? 2 : 0, s1 = row ? (rev ? 3 : 1) : rev ? 0 : 2, c0 = row ? 0 : 3, c1 = row ? 2 : 1;
      const before = mine ? 0 : autoM(cl, s0) ? share : marg(cl, s0, cw), after = mine ? 0 : autoM(cl, s1) ? share : marg(cl, s1, cw);
      let mp = at + before;
      at = mp + t + after + between;
      if (rev) { mp = M - mp - t; if (mp - after < back) back = mp - after; }
      let w, h, fb;
      if (mine) { w = row ? t : T[it + FW]; h = row ? T[it + TALL] : t; fb = T[it + UPB]; if (T[it + STRETCH] !== 0) { if (row) h = max(h, lc); else w = max(0, lc); } }
      else {
        laysItem(it, b, row, t, lc, cw, ch); w = O[0]; h = O[1]; fb = O[2];
      }
      const space = lc - (row ? h : w) - T[it + MC], a0m = !mine && autoM(cl, c0), a1m = !mine && autoM(cl, c1);
      let off = a0m ? max(0, space) / (a1m ? 2 : 1) : a1m ? 0 : T[it + AL] === 9 && row ? T[ln + LUP] - T[it + UPB] : (space * part2(T[it + AL])) / 2;
      if (back2) off = space - off;
      const cp = Math.round(T[ln + LAT] + off) + (mine ? 0 : marg(cl, c0, cw)), mpi = Math.round(mp), x = x0 + (row ? mpi : cp), y = y0 + (row ? cp : mpi);
      if (mine) { shifts(n, x, y); far(fp, x + w, y + h); }
      else {
        place(fp, b, x, y, cw, ch, 1, w, h);
        const co = b * RW, dep = T[it + STRETCH] !== 0 || part2(T[it + AL]) !== 0 || a0m || a1m;
        if (dep) deps++;
        RU[co + KNOWS] = (RU[co + KNOWS] & ~S_ALL) | S_HAS | (dep ? S_OPEN : 0) | (it === a0 ? S_FB : 0);
        RI[co + SY] = Math.round(at); RI[co + SP] = T[it + BASE]; RI[co + SQ] = T[it + MN]; RI[co + SL] = slack(it, T[ln + SUM] < M); RI[co + SB] = T[it + C]; unstacks(co + SR, fp);
        if (wrap && it === a0) { RI[co + SA] = T[ln + LAT]; RI[co + SP] = lc; }
      }
      if (first < 0 || (i === 0 && row && T[it + AL] === 9 && T[first + AL] !== 9)) { first = it; firstY = y + (fb < 0 ? h : fb); }
    }
  }
  
  if (back < 0 && clips(k)) far(fp, row ? x0 + cw + pad(l, 1, 0) - back : 0, row ? 0 : y0 + M + pad(l, 2, 0) - back);
  if (first >= 0) RI[no + FB] = RI[no + LB] = firstY;
  
  for (let c = RI[no + FIRST]; c !== 0; c = RI[c * RW + NEXT]) {
    const cl = layOf(c); if (LU[cl + DISPLAY] === 0 || !isOut(cl)) continue;
    const pj = part2(jc), pm = rev ? 2 - pj : pj, as = LU[cl + ASELF], p2 = part2(as === 15 ? ai : as), pc = back2 ? 2 - p2 : p2, co = c * RW;
    RI[co + T0] = x0; RI[co + T1] = y0; RI[co + B0] = cw; RI[co + B1] = row ? U : M;
    RU[co + KNOWS] = (RU[co + KNOWS] & ~0xf00) | ST_F | ((row ? pm : pc) << 8) | ((row ? pc : pm) << 10); RU[no + KNOWS] |= HASOUT;
    stood(c);
  }
  const line = lines === 1 && !wrap && !rev && !back2 && !ordered && !said && !base9;
  const wrapt = row && wr === 1 && !rev && !ordered && !said && !base9 && !flexed && packed && autos0 === 0 && cross < 0 && U === sum;
  RU[no + KNOWS] = (RU[no + KNOWS] & ~F_ALL) | (line ? F_LINE : 0) | (wrapt ? F_WRAP : 0) | (line && !flexed && packed ? F_PLAIN : 0) | (anyG ? F_GROW : 0) | (anyS ? F_SHRINK : 0) | (autos0 !== 0 ? F_AUTOS : 0) | (min(deps, 2) << 20);
  RI[no + KA] = m1; RI[no + KB] = b1; RI[no + KC] = m2; RI[no + KD] = left0;
  tp = i0;
  return row ? U : M;
}

function widened(n, cw, old) {
  for (let pass = 0; pass < 2; pass++) for (let c = RI[n * RW + FIRST]; c !== 0; c = RI[c * RW + NEXT]) {
    const cl = layOf(c), co = c * RW; if (LU[cl + DISPLAY] === 0 || isOut(cl) || RI[co + ASKW] === NEVER) continue;
    if (pass === 0) { if (!firm(c) || parted(cl, BASIS)) return false; } else { if (RI[co + ASKW] === old) RI[co + ASKW] = cw; if (RI[co + PW] === old) RI[co + PW] = cw; }
  }
  return true;
}

const quits = (fp, a, b) => { ST[fp] = a; ST[fp + 1] = ST[fp + 3] = 0; ST[fp + 2] = b; return -1; };

const needs = (need, was) => (need === -1 || need === was ? was : -2), held = (need, lc) => need === -1 || need === lc;



function wraps(n, l, k, fp, cw, ch, bh, lo, hi, x0, y0, c) {
  const no = n * RW, was = OLD[6], jc = LU[l + JCONTENT], gm = gapOf(l, CGAP, cw), gx = gapOf(l, RGAP, bh), i0 = tp, st0 = ST[fp], co = c * RW;
  if (bh >= 0 || cw !== OLD[7] || (was & F_GROW) !== 0 || jc === 2 || jc === 4 || jc === 6 || jc === 8 || (jc >= 11 && jc <= 14)) return -1;
  
  
  let pv = c < 0 ? RI[no + LAST] : RI[co + PREV], hb = 0, lat = 0, lc = 0, at = 0, need = -1, hung = 0;
  while (pv !== 0 && (RU[pv * RW + KNOWS] & S_HAS) === 0) pv = RI[pv * RW + PREV];
  for (let s = pv; s !== 0; s = RI[s * RW + PREV]) {
    const so = s * RW, kn = RU[so + KNOWS]; if ((kn & S_HAS) === 0) continue;
    lc = max(lc, RI[so + SB]); hung |= kn & S_OPEN;
    if ((kn & S_FB) !== 0) { hb = s; lat = RI[so + SA]; break; }
  }
  
  let any = pv !== 0, prev = 0, lato = lat, lco = hb !== 0 ? RI[hb * RW + SP] : 0, shrinks = (was & F_SHRINK) !== 0, first = UNKNOWN, sees = false;
  if (any) at = prev = RI[pv * RW + SY];
  if (hung !== 0) need = lco;
  if (c > 0) {
    const cl = layOf(c), kn = RU[co + KNOWS], had = (kn & S_HAS) !== 0;
    if (isOut(cl) || (LU[cl + DISPLAY] === 0 && had && pv === 0)) return -1;
    if (had) { prev = RI[co + SY]; if ((kn & S_FB) !== 0) { lato = RI[co + SA]; lco = RI[co + SP]; } }
    if (LU[cl + DISPLAY] === 0) { hide(c); RU[co + KNOWS] = kn & ~S_HAS; }
    else {
      const it = item(n, l, k, c, cw, ch, cw, true, true, LU[l + AITEMS]), hyp = T[it + HYP], mc = T[it + MC], ml = marg(cl, 3, cw), w = ml + hyp + marg(cl, 1, cw);
      const stretch = T[it + STRETCH] !== 0, a0m = autoM(cl, 0), a1m = autoM(cl, 2), half = part2(T[it + AL]);
      if (T[it + ORD] !== 0 || T[it + AL] === 9 || T[it + G] > 0 || autoM(cl, 3) || autoM(cl, 1)) { tp = i0; return -1; }
      if (T[it + SH] > 0 && T[it + BASE] - T[it + E] > 0 && hyp > T[it + MN]) shrinks = true;
      
      if (any && at + w > cw + 0.64) { if (!held(need, lc)) { tp = i0; return -1; } RI[hb * RW + SP] = lc; lat += lc + gx; lc = 0; at = 0; any = false; need = -1; hb = c; }
      if (hb === 0) hb = c;
      A[0] = cw; A[1] = ch; A[2] = hyp; A[3] = -1; lay(c, APART | PROBE);
      const across = O[1] + mc, head = hb === c;
      
      let end = at + w + gm, lcl = max(lc, across), need2 = need, p2 = prev, lc2 = lco;
      for (let s = RI[co + NEXT]; s !== 0; s = RI[s * RW + NEXT]) {
        const so = s * RW, k2 = RU[so + KNOWS]; if ((k2 & S_HAS) === 0) continue;
        const sy = RI[so + SY], ws = sy - ((k2 & S_FB) !== 0 ? 0 : p2) - gm;
        if (end + ws > cw + 0.64) break;
        if ((k2 & S_FB) !== 0) lc2 = RI[so + SP];
        if ((k2 & S_OPEN) !== 0) need2 = needs(need2, lc2);
        end += ws + gm; p2 = sy; lcl = max(lcl, RI[so + SB]);
      }
      if (!held(need2, lcl)) { tp = i0; return -1; }
      if (pv !== 0) { const e = pv * RW; stacks(fp, e + SR); }
      sees = true;
      laysItem(it, c, true, hyp, lcl, cw, ch);
      const h = O[1], space = lcl - h - mc, off = a0m ? max(0, space) / (a1m ? 2 : 1) : a1m ? 0 : (space * half) / 2, y = y0 + Math.round(lat + off) + marg(cl, 0, cw);
      if (pv === 0) first = y + (O[2] < 0 ? h : O[2]);
      place(fp, c, x0 + Math.round(at + ml), y, cw, ch, 1, O[0], h);
      at += w + gm; lc = max(lc, across); any = true;
      RU[co + KNOWS] = (RU[co + KNOWS] & ~S_ALL) | S_HAS | (stretch || half !== 0 || a0m || a1m ? S_OPEN : 0) | (head ? S_FB : 0);
      RI[co + SA] = lat; RI[co + SY] = at; RI[co + SP] = T[it + BASE]; RI[co + SQ] = T[it + MN]; RI[co + SL] = slack(it, end - gm < cw); RI[co + SB] = across;
      unstacks(co + SR, fp);
      tp = i0;
    }
  }
  if (!sees && pv !== 0) { const e = pv * RW; stacks(fp, e + SR); }
  for (let s = c > 0 ? RI[co + NEXT] : 0; s !== 0; s = RI[s * RW + NEXT]) {
    const so = s * RW, kn = RU[so + KNOWS]; if ((kn & S_HAS) === 0) continue;
    const sy = RI[so + SY], heado = (kn & S_FB) !== 0, ato = heado ? 0 : prev, w = sy - ato - gm, sb = RI[so + SB];
    if (heado) { lato = RI[so + SA]; lco = RI[so + SP]; }
    prev = sy;
    if (any && at + w > cw + 0.64) { if (!held(need, lc) || (shrinks && at - gm > cw)) return quits(fp, st0, x0 + cw); RI[hb * RW + SP] = lc; lat += lc + gx; lc = 0; at = 0; any = false; need = -1; }
    if (!any) hb = s;
    if ((kn & S_OPEN) !== 0) need = needs(need, lco);
    slides(fp, s, at - ato, lat - lato, cw);
    
    if (!any && heado && lat === lato && ST[fp] === RI[so + SR] && ST[fp + 1] === RI[so + SR + 1] && ST[fp + 2] === RI[so + SR + 2] && ST[fp + 3] === RI[so + SR + 3]) {
      if (shrinks) RU[no + KNOWS] |= F_SHRINK;
      const hc = stands(fp, no, false); if (first !== UNKNOWN) RI[no + FB] = RI[no + LB] = first;
      return hc;
    }
    RU[so + KNOWS] = any ? kn & ~S_FB : kn | S_FB; RI[so + SA] = lat;
    at += w + gm; lc = max(lc, sb); any = true;
    RI[so + SY] = at; unstacks(so + SR, fp);
  }
  const end = lat + lc;
  if (!held(need, lc) || (shrinks && at - gm > cw) || end !== max(lo, min(end, hi))) return quits(fp, st0, x0 + cw);
  if (hb !== 0) RI[hb * RW + SP] = lc;
  if (any) { RI[no + FB] = OLD[0]; RI[no + LB] = OLD[1]; }
  if (first !== UNKNOWN) RI[no + FB] = RI[no + LB] = first;
  RU[no + KNOWS] = (RU[no + KNOWS] & ~F_ALL) | F_WRAP | (shrinks ? F_SHRINK : 0) | F_DEP | (was & KP);
  return end;
}





function goes(n, l, k, fp, cw, ch, bh, lo, hi, x0, y0, c) {
  const no = n * RW, was = OLD[6];
  if ((was & HASOUT) !== 0) return -1;
  if ((was & F_WRAP) !== 0) return wraps(n, l, k, fp, cw, ch, bh, lo, hi, x0, y0, c);
  if ((was & F_LINE) === 0) return -1;
  const dir = LU[l + FDIR], row = dir < 2, main = row ? cw : bh, cross = row ? bh : cw, gm = gapOf(l, row ? CGAP : RGAP, main), ai = LU[l + AITEMS], jc = LU[l + JCONTENT], i0 = tp;
  const plain = (was & F_PLAIN) !== 0, Mold = row ? OLD[7] : RI[no + HC], sumOld = Mold - RI[no + KD], turn = row && cw !== Mold;
  
  if (turn ? !plain || c < 0 || (was & KP) !== 0 || parted(l, CGAP) || !widened(n, cw, Mold) : !row && cw !== OLD[7]) return -1;
  const class2 = jc === 2 || jc === 4 || jc === 6 || jc === 8 || jc === 11, class1 = jc === 12 || jc === 13 || jc === 14;
  let grows = (was & F_GROW) !== 0, shrinks = (was & F_SHRINK) !== 0;
  
  const flexes = (left) => (left < 0 ? shrinks : left > 0 && (grows || class1 || (was & F_AUTOS) !== 0)) || (class2 && left !== 0);
  if (c < 0) {
    
    if (!plain || cross < 0) return -1;
    let last = RI[no + LAST];
    for (; last !== 0; last = RI[last * RW + PREV]) { const pl = layOf(last); if (LU[pl + DISPLAY] !== 0 && !isOut(pl)) break; }
    if (last !== 0 && (RU[last * RW + KNOWS] & S_HAS) === 0) return -1;
    const sum = last === 0 ? 0 : RI[last * RW + SY] - gm, M = main >= 0 ? main : max(lo, min(sum, hi)), left = M - sum;
    if (flexes(left)) return -1;
    if (last !== 0) { const e = last * RW; stacks(fp, e + SR); RI[no + FB] = OLD[0]; RI[no + LB] = OLD[1]; }
    RU[no + KNOWS] = (RU[no + KNOWS] & ~F_ALL) | (was & F_ALL & ~F_DEP) | F_DEP | (was & KP);
    
    RI[no + KD] = left; RI[no + KA] = RI[no + KC] = UNKNOWN; RI[no + KB] = 0;
    return row ? cross : M;
  }
  const co = c * RW, cl = layOf(c), fresh = (RU[co + KNOWS] & S_HAS) === 0 || RI[co + ASKW] === NEVER, moved = fresh || goSlid === 2;
  if (LU[cl + DISPLAY] === 0 || isOut(cl) || (moved && (!plain || cross < 0))) return -1;
  
  let pv = RI[co + PREV];
  for (; pv !== 0; pv = RI[pv * RW + PREV]) { const pl = layOf(pv); if (LU[pl + DISPLAY] !== 0 && !isOut(pl)) break; }
  if (pv !== 0 && (RU[pv * RW + KNOWS] & S_HAS) === 0) return -1;
  const it = item(n, l, k, c, cw, ch, main, row, false, ai), base = T[it + BASE], mn = T[it + MN], hyp = T[it + HYP], mc = T[it + MC];
  if (T[it + ORD] !== 0 || (row && T[it + AL] === 9)) { tp = i0; return -1; }
  const s0 = row ? 3 : 0, s1 = row ? 1 : 2, c0 = row ? 0 : 3, c1 = row ? 2 : 1, stretch = T[it + STRETCH] !== 0, a0m = autoM(cl, c0), a1m = autoM(cl, c1), half = part2(T[it + AL]);
  const tOld = row ? wide(c) : high(c), same = !moved && goSlid === 0 && base === RI[co + SP] && mn === RI[co + SQ];
  const afterWas = fresh ? 0 : RI[co + SY], r0 = RI[co + SR], r1 = RI[co + SR + 1], r2 = RI[co + SR + 2], r3 = RI[co + SR + 3], depWas = !fresh && (RU[co + KNOWS] & S_OPEN) !== 0;
  let t = tOld, M = Mold, left = RI[no + KD], at = pv !== 0 ? RI[pv * RW + SY] : 0, slid = 0, mp = 0;
  if (!same) {
    if (!plain || (!moved && tOld !== max(RI[co + SQ], min(RI[co + SP], T[it + CAP]), T[it + E]))) { tp = i0; return -1; }
    t = hyp; mp = at + marg(cl, s0, cw);
    const after = Math.round(mp + t + marg(cl, s1, cw) + gm);
    slid = after - (fresh ? at : afterWas); at = after;
    
    let lone = fresh && pv === 0;
    for (let s = RI[co + NEXT]; s !== 0 && lone; s = RI[s * RW + NEXT]) { const sl = layOf(s); if (LU[sl + DISPLAY] !== 0 && !isOut(sl) && (RU[s * RW + KNOWS] & S_HAS) !== 0 && RI[s * RW + ASKW] !== NEVER) lone = false; }
    const sum = lone ? after - gm : sumOld + slid;
    M = main >= 0 ? main : max(lo, min(sum, hi)); left = M - sum;
    if (T[it + G] > 0) grows = true;
    if (T[it + SH] > 0 && base - T[it + E] > 0 && hyp > mn) shrinks = true;
    
    if (flexes(left) || autoM(cl, s0) || autoM(cl, s1)) { tp = i0; return -1; }
  } else if (turn) { M = cw; left = M - sumOld; if (flexes(left)) { tp = i0; return -1; } }
  if (!row && main < 0 && dim(cl, HEIGHT, ch, 0, true) < 0) T[it + FL] |= LOOSE;
  A[0] = cw; A[1] = ch; if (row) { A[2] = t; A[3] = -1; lay(c, APART | PROBE); } else { A[2] = T[it + FW]; A[3] = t; lay(c, T[it + FL] | PROBE); }
  const across = (row ? O[1] : O[0]) + mc, wasAcross = RI[co + SB];
  let top1 = RI[no + KA], box1 = RI[no + KB], top2 = RI[no + KC], lc = cross, lcOld = cross;
  
  if (top1 !== UNKNOWN) {
    let lost = false;
    
    if (moved) { if (!fresh) lost = true; else if (across > top1) { top2 = top1; top1 = across; box1 = c; } else if (top2 !== UNKNOWN && across > top2) top2 = across; }
    else if (c === box1) { if (top2 === UNKNOWN && across < top1) lost = true; else if (across >= top2) top1 = across; else { top1 = top2; box1 = 0; top2 = UNKNOWN; } }
    else if (across > top1) { top2 = top1; top1 = across; box1 = c; }
    
    else if (box1 === 0 && wasAcross === top1 && across < top1) lost = true;
    else if (top2 !== UNKNOWN) { if (across >= top2) top2 = across; else if (wasAcross === top2) top2 = UNKNOWN; }
    if (lost) { if (cross < 0) { tp = i0; return -1; } top1 = top2 = UNKNOWN; box1 = 0; }
  } else if (cross < 0) { tp = i0; return -1; }
  if (cross < 0) {
    lcOld = max(lo, min(max(0, RI[no + KA]), hi));
    lc = max(lo, min(max(0, top1), hi));
    
    if (lc !== lcOld) { const d = (was >>> 20) & 3; if (d > 1 || (d === 1 && !depWas)) { tp = i0; return -1; } }
  }
  
  const spaceOld = lcOld - wasAcross, offOld = a0m ? max(0, spaceOld) / (a1m ? 2 : 1) : a1m ? 0 : (spaceOld * half) / 2;
  
  if (turn) for (let s = RI[no + FIRST]; s !== c; s = RI[s * RW + NEXT]) { const sl = layOf(s), so = s * RW; if (LU[sl + DISPLAY] === 0 || isOut(sl) || (RU[so + KNOWS] & S_HAS) === 0) continue; slides(fp, s, 0, 0, cw); unstacks(so + SR, fp); }
  else if (pv !== 0) { const e = pv * RW; stacks(fp, e + SR); }
  laysItem(it, c, row, t, lc, cw, ch);
  const w = O[0], h = O[1], fbNew = O[2] < 0 ? h : O[2], space = lc - (row ? h : w) - mc;
  const off = a0m ? max(0, space) / (a1m ? 2 : 1) : a1m ? 0 : (space * half) / 2, by = Math.round(off) - Math.round(offOld);
  let first = 0;
  if (same) { lies(c, cw, ch); first = O[1] + (row ? by : 0) + fbNew; slides(fp, c, row ? 0 : by, row ? by : 0, cw); }
  else { const cp = Math.round(off) + marg(cl, c0, cw), mpi = Math.round(mp), x = x0 + (row ? mpi : cp), y = y0 + (row ? cp : mpi); place(fp, c, x, y, cw, ch, 1, w, h); first = y + fbNew; }
  const dep = stretch || half !== 0 || a0m || a1m;
  RU[co + KNOWS] = (RU[co + KNOWS] & ~S_ALL) | S_HAS | (dep ? S_OPEN : 0);
  if (!same) RI[co + SY] = at;
  RI[co + SP] = base; RI[co + SQ] = mn; RI[co + SL] = slack(it, left > 0); RI[co + SB] = across; unstacks(co + SR, fp);
  let d = (was >>> 20) & 3; if (moved) d = 2; else if (d < 2) d = max(0, d - (depWas ? 1 : 0)) + (dep ? 1 : 0);
  RU[no + KNOWS] = (RU[no + KNOWS] & ~F_ALL) | F_LINE | (plain ? F_PLAIN : 0) | (grows ? F_GROW : 0) | (shrinks ? F_SHRINK : 0) | (was & F_AUTOS) | (min(d, 2) << 20) | (was & KP);
  RI[no + KA] = top1; RI[no + KB] = box1; RI[no + KC] = top2; RI[no + KD] = left;
  const hc = row ? (cross >= 0 ? cross : lc) : M;
  tp = i0;
  
  let stop = !turn && !fresh && slid === 0 && ST[fp] === r0 && ST[fp + 1] === r1 && ST[fp + 2] === r2 && ST[fp + 3] === r3;
  for (let s = RI[co + NEXT]; s !== 0 && !stop; s = RI[s * RW + NEXT]) {
    const sl = layOf(s), so = s * RW;
    
    if (LU[sl + DISPLAY] === 0 || isOut(sl) || (RU[so + KNOWS] & S_HAS) === 0) continue;
    slides(fp, s, row ? slid : 0, row ? 0 : slid, cw);
    if (!turn && slid === 0 && ST[fp] === RI[so + SR] && ST[fp + 1] === RI[so + SR + 1] && ST[fp + 2] === RI[so + SR + 2] && ST[fp + 3] === RI[so + SR + 3]) stop = true;
    else { RI[so + SY] += slid; unstacks(so + SR, fp); }
  }
  
  if (stop) stands(fp, no, false); else { RI[no + FB] = OLD[0]; RI[no + LB] = OLD[1]; }
  if (pv === 0) RI[no + FB] = RI[no + LB] = first;
  return hc;
}


export function across(n, l, lo, hi) {
  const no = n * RW;
  if ((RU[no + KNOWS] & F_LINE) === 0 || LU[l + FDIR] >= 2 || RI[no + KA] === UNKNOWN) return -1;
  for (let c = RI[no + FIRST]; c !== 0; c = RI[c * RW + NEXT]) { const cl = layOf(c); if (LU[cl + DISPLAY] === 0 || isOut(cl)) continue; if ((RU[c * RW + KNOWS] & (S_HAS | S_OPEN)) !== S_HAS) return -1; break; }
  return max(lo, min(max(0, RI[no + KA]), hi));
}


function relines(n, l, fp, cw, ch, bh, lo, hi, y0) {
  const no = n * RW, was = OLD[6], top = RI[no + KA];
  if ((was & F_LINE) === 0 || (was & HASOUT) !== 0 || LU[l + FDIR] >= 2 || (bh < 0 && top === UNKNOWN)) return -1;
  
  let pv = 0, from = 0;
  for (let c = RI[no + FIRST]; c !== 0; c = RI[c * RW + NEXT]) {
    const cl = layOf(c); if (LU[cl + DISPLAY] === 0 || isOut(cl)) continue;
    const kn = RU[c * RW + KNOWS]; if ((kn & S_HAS) === 0 || RI[c * RW + ASKW] === NEVER) return -1;
    if (from === 0) { if ((kn & S_OPEN) !== 0) from = c; else pv = c; }
  }
  const lc = bh >= 0 ? bh : max(lo, min(max(0, top), hi)), ai = LU[l + AITEMS];
  
  if (lc === RI[no + HC]) return stands(fp, no, false);
  RI[no + FB] = OLD[0]; RI[no + LB] = OLD[1];
  
  if (from === 0) { stacks(fp, no + CR); return lc; }
  if (pv !== 0) { const e = pv * RW; stacks(fp, e + SR); }
  for (let c = from; c !== 0; c = RI[c * RW + NEXT]) {
    const cl = layOf(c), co = c * RW; if (LU[cl + DISPLAY] === 0 || isOut(cl)) continue;
    if ((RU[co + KNOWS] & S_OPEN) !== 0) {
      const as = LU[cl + ASELF], al = as === 15 ? ai : as, mt = marg(cl, 0, cw), mc = mt + marg(cl, 2, cw), a0m = autoM(cl, 0), a1m = autoM(cl, 2);
      const stretch = even(al) && !a0m && !a1m && wordOf(cl, HEIGHT) !== 0;
      A[0] = cw; A[1] = ch; A[2] = RI[co + ASKFW]; A[3] = stretch ? max(0, lc - mc) : -1; lay(c, APART);
      const w = O[0], h = O[1], fb = O[2], space = lc - h - mc, off = a0m ? max(0, space) / (a1m ? 2 : 1) : a1m ? 0 : (space * part2(al)) / 2;
      lies(c, cw, ch);
      const y = y0 + Math.round(off) + mt;
      place(fp, c, O[0], y, cw, ch, 1, w, h);
      if (pv === 0 && c === from) RI[no + FB] = RI[no + LB] = y + (fb < 0 ? h : fb);
    } else slides(fp, c, 0, 0, cw);
    unstacks(co + SR, fp);
  }
  return lc;
}

;$run.rule=2;$module("boxes/flex.mjs",$m,{});
