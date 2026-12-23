import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./grid.mjs";$run.rule=3;


import { P, SPAN, longer } from "./form.mjs";
import { LAY, KEPT, HELD, exprTo, grown } from "./styles.mjs";
import { ROW, ROW_WORDS as RW, FIRST, LAST, NEXT, PREV, FB, LB, KNOWS, ASKW, NEVER, SY as K_Y, SP as K_P, SQ as K_Q, SB as K_B, SR as K_R, SL, SH, CR, S_HAS, S_ALL } from "./rows.mjs";
import { A, O, I_, ST, drops, stacks, unstacks, OLD, SHRINK, APART, PROBE, KP, HASOUT, TWICE, G_PLAIN, AUTO_, INF, goSlid, stands, slides, lies, high, lay, intrinsic, own, shifts, layOf, inkOf, isOut, len, dim, wordOf, parted, marg, autoM, rimX, rimY, clips, part2, across2, reads, hasWords, place, far, hide, unsaid, stays } from "./layout.mjs";
import { runWants } from "./lines.mjs";
import { spread, SPREAD } from "./flex.mjs";

const max = Math.max, min = Math.min, LINES = 10000;
let RI = ROW.i, RU = ROW.u, LF = LAY.f, LU = LAY.u, LI = LAY.i;
grown.grid = () => { RI = ROW.i; RU = ROW.u; LF = LAY.f; LU = LAY.u; LI = LAY.i; };






const G_ONE = 1 << 17;


let placed = false, grew = false;
const DISPLAY = P.display.w, SIZING = P["box-sizing"].w, WIDTH = P.width.w, HEIGHT = P.height.w, MINWIDTH = P["min-width"].w, RATIO = P["aspect-ratio"].w, RGAP = P["row-gap"].w, CGAP = P["column-gap"].w, DIR = P.direction.w;
const COLS = P["grid-template-columns"].w, ROWS = P["grid-template-rows"].w, AUTOC = P["grid-auto-columns"].w, AUTOR = P["grid-auto-rows"].w, C0 = P["grid-column-start"].w, C1 = P["grid-column-end"].w, R0 = P["grid-row-start"].w, R1 = P["grid-row-end"].w;
const AITEMS = P["align-items"].w, ASELF = P["align-self"].w, ACONTENT = P["align-content"].w, JITEMS = P["justify-items"].w, JSELF = P["justify-self"].w, JCONTENT = P["justify-content"].w;



const MINK = 0, MAXK = 3, CAPK = 6, SIZE = 9, LIM = 10, FR = 11, START = 12, OFF = 13, S1 = 14, L1 = 15, TW = 16;



const IK = 0, IC0 = 1, IC1 = 2, IR0 = 3, IR1 = 4, RWD = 5, AWD = 6, FWD = 7, MX = 8, MY = 9, TALL = 10, JS = 11, IL = 12, LO = 13, HI = 14, BL = 15, BH = 16, IW = 17;
let G = new Float64Array(8192), gp = 0, fit0 = -1, fit1 = -1; drops.push(() => { gp = 0; });
const room = (n) => { if (gp + n > G.length) G = longer(G, max(G.length * 2, gp + n)); };

let taken = new Uint8Array(1024), across = 0, deep = 0;
const CELLS = 1 << 22;
const even = (a) => a === 0 || a === 1;
const gapOf = (l, w, base) => { const v = len(l, w, base); return v === AUTO_ ? 0 : v; };

function bound(o, t) {
  G[o] = G[o + 1] = G[o + 2] = 0;
  if (typeof t === "string") G[o] = t === "min-content" ? 2 : t === "max-content" ? 3 : 1;
  else if (t[0] === "fr") { G[o] = 5; G[o + 1] = t[1]; }
  else if (t[0] === "expr") { G[o] = 4; G[o + 1] = t[1]; }
  else { G[o + 1] = t[0]; G[o + 2] = t[1]; }
}
function one(t) {
  room(TW); const o = gp; gp += TW;
  G[o + CAPK] = -1; G[o + SIZE] = G[o + LIM] = G[o + FR] = G[o + START] = G[o + OFF] = 0;
  if (typeof t !== "string" && t[0] === "minmax") { bound(o + MINK, t[1]); bound(o + MAXK, t[2]); if (G[o + MINK] === 5) G[o + MINK] = 1; }
  else if (typeof t !== "string" && t[0] === "fit") { G[o + MINK] = 1; G[o + MAXK] = 6; bound(o + CAPK, t[1]); }
  else { bound(o + MAXK, t); if (G[o + MAXK] === 5) { G[o + MINK] = 1; G[o + MINK + 1] = G[o + MINK + 2] = 0; } else { G[o + MINK] = G[o + MAXK]; G[o + MINK + 1] = G[o + MAXK + 1]; G[o + MINK + 2] = G[o + MAXK + 2]; } }
}

function fixed(o, avail) {
  const kind = G[o]; let v;
  if (kind === 0) { if (G[o + 2] !== 0) { if (avail < 0) return -1; v = G[o + 1] * 64 + G[o + 2] * avail; } else v = G[o + 1] * 64; }
  else if (kind === 4) { if (avail < 0) return -1; HELD[0] = avail / 64; exprTo(G[o + 1]); v = HELD[1] * 64; }
  else return -1;
  return v > 0 ? v | 0 : 0;
}

function expand(list, avail, gap) {
  let n = 0; fit0 = fit1 = -1;
  if (!list) return 0;
  for (let i = 0; i < list.length; i++) {
    const t = list[i];
    if (typeof t === "string" || t[0] !== "repeat") { if (n < LINES) { one(t); n++; } continue; }
    const sub = t[2], how = t[1]; let c = typeof how === "number" ? how : 1;
    if (typeof how !== "number") {
      
      let each = 0;
      for (let j = 0; j < sub.length; j++) { const at = gp; one(sub[j]); const hi = fixed(at + MAXK, avail), lo = fixed(at + MINK, avail); each += (G[at + MAXK] === 0 || G[at + MAXK] === 4 ? max(hi, 0) : max(lo, 0)) + gap; gp = at; }
      c = avail < 0 || each === 0 ? 1 : max(1, Math.floor((avail + gap + 0.64) / each));
      if (how === "auto-fit") fit0 = n;
    }
    for (; c > 0 && n < LINES; c--) for (let j = 0; j < sub.length; j++) { one(sub[j]); n++; }
    if (how === "auto-fit") fit1 = n;
  }
  return n;
}

const SP = new Int32Array(2);
function span(a, b, many) {
  
  const la = a < SPAN ? max(-LINES, min(LINES, a)) : 0, lb = b < SPAN ? max(-LINES, min(LINES, b)) : 0, sa = a >= SPAN ? min(LINES, a - SPAN) : 0, sb = b >= SPAN ? min(LINES, b - SPAN) : 0;
  const pa = la > 0 ? la - 1 : max(0, many + la + 1), pb = lb > 0 ? lb - 1 : max(0, many + lb + 1), long = sa || sb || 1;
  if (la !== 0 && lb !== 0) { SP[0] = pa; SP[1] = max(1, pb - pa); }
  else if (la !== 0) { SP[0] = pa; SP[1] = long; } else if (lb !== 0) { SP[0] = max(0, pb - long); SP[1] = long; } else { SP[0] = -1; SP[1] = long; }
}
function fits(r, c, h, w) {
  if (c + w > across) return false;
  for (let y = r; y < r + h && y < deep; y++) for (let x = c; x < c + w; x++) if (taken[y * across + x] !== 0) return false;
  return true;
}
function takes(r, c, h, w) {
  if ((r + h) * across > taken.length) taken = longer(taken, max(taken.length * 2, (r + h) * across));
  if (r + h > deep) { taken.fill(0, deep * across, (r + h) * across); deep = r + h; }
  for (let y = r; y < r + h; y++) taken.fill(1, y * across + c, y * across + c + w);
}

const ARR = new Int32Array(6);
function arrange(n, l, cw, gc) {
  const no = n * RW, tc = gp, nce = expand(KEPT[LU[l + COLS]], cw, gc), f0 = fit0, f1 = fit1, tr = gp, nre = expand(KEPT[LU[l + ROWS]], -1, 0), ti = gp;
  let many = 0, nc = max(1, nce);
  if (hasWords(n)) { room(IW); const it = gp; gp += IW; many++; G[it + IK] = 0; G[it + IC0] = -1; G[it + IC1] = 1; G[it + IR0] = -1; G[it + IR1] = 1; G[it + RWD] = -1; G[it + IL] = 0; }
  for (let c = RI[no + FIRST]; c !== 0; c = RI[c * RW + NEXT]) {
    const cl = layOf(c); if (LU[cl + DISPLAY] === 0 || isOut(cl)) continue;
    room(IW); const it = gp; gp += IW; many++;
    span(LI[cl + C0], LI[cl + C1], nce); G[it + IC0] = SP[0]; G[it + IC1] = SP[1];
    span(LI[cl + R0], LI[cl + R1], nre); G[it + IR0] = SP[0]; G[it + IR1] = SP[1];
    G[it + IK] = c; G[it + RWD] = -1; G[it + IL] = cl;
    nc = max(nc, (SP[0], G[it + IC0] >= 0 ? G[it + IC0] + G[it + IC1] : G[it + IC1]));
  }
  
  across = nc; for (let i = 0; i < many; i++) { const it = ti + i * IW; if (G[it + IC0] < 0 && G[it + IR0] >= 0) across += G[it + IC1]; }
  deep = 0; placed = true;
  let cr = 0, cc = 0;
  for (let i = 0; i < many; i++) {
    const it = ti + i * IW, w = G[it + IC1]; let h = G[it + IR1], c = G[it + IC0], r = G[it + IR0];
    if (r >= 0 || c >= 0 || w !== 1 || h !== 1) placed = false;
    if (r < 0 && c < 0) { for (;;) { if (cc + w > nc) { cc = 0; cr++; } if (fits(cr, cc, h, w)) break; cc++; } r = cr; c = cc; }
    else if (r < 0) { if (c < cc) cr++; while (!fits(cr, c, h, w)) cr++; r = cr; cc = c; }
    else if (c < 0) { c = 0; while (!fits(r, c, h, w)) { c++; if (c + w > across) { const wider = across + w + 8, to = new Uint8Array(max(taken.length, deep * wider)); for (let y = 0; y < deep; y++) for (let x = 0; x < across; x++) to[y * wider + x] = taken[y * across + x]; taken = to; across = wider; } } }
    { const rows = max(1, (CELLS / across) | 0); if (r >= rows) r = rows - 1; if (r + h > rows) h = rows - r; }
    takes(r, c, h, w);
    G[it + IC0] = c; G[it + IC1] = c + w; G[it + IR0] = r; G[it + IR1] = r + h; nc = max(nc, c + w);
  }
  
  const fc = gp; let k = 0;
  for (let i = 0; i < nc; i++) {
    let held = i < f0 || i >= f1;
    if (!held) for (let j = 0; j < many && !held; j++) held = G[ti + j * IW + IC0] <= i && i < G[ti + j * IW + IC1];
    G[tc + i * TW + OFF] = k;
    if (held && i < nce) { room(TW); G.copyWithin(gp, tc + i * TW, tc + i * TW + TW); G[gp + OFF] = 0; gp += TW; k++; }
    else if (held) k++;
  }
  
  if (f0 >= 0) for (let j = 0; j < many; j++) { const it = ti + j * IW, a = G[it + IC0], b = G[it + IC1]; G[it + IC0] = a < nce ? G[tc + a * TW + OFF] : k - (nc - a); G[it + IC1] = b < nce ? G[tc + b * TW + OFF] : k - (nc - b); }
  const saidC = (gp - fc) / TW, ncs = max(1, k);
  more(KEPT[LU[l + AUTOC]], ncs - saidC);
  const fr = gp; room(nre * TW); G.copyWithin(gp, tr, tr + nre * TW); gp += nre * TW;
  more(KEPT[LU[l + AUTOR]], deep - nre);
  ARR[0] = ti; ARR[1] = many; ARR[2] = fc; ARR[3] = ncs; ARR[4] = fr; ARR[5] = max(deep, nre);
}
function more(list, n) {
  for (let i = 0; i < n; i++) { if (!list || list.length === 0) one("auto"); else { const t = list[i % list.length]; one(typeof t !== "string" && t[0] === "repeat" ? "auto" : t); } }
}



function sizeTracks(t0, N, avail, gap, ti, many, a0, stretch, wide, keep = false) {
  let flex = 0, sum = gap * (N - 1), longest = 1, fr1 = 0;
  grew = false;
  for (let i = 0; i < N; i++) { const o = t0 + i * TW, lo = fixed(o + MINK, avail), hi = fixed(o + MAXK, avail); G[o + SIZE] = lo < 0 ? 0 : lo; G[o + LIM] = hi < 0 ? -1 : max(hi, G[o + SIZE]); flex += G[o + FR] = G[o + MAXK] === 5 ? G[o + MAXK + 1] : 0; G[o + OFF] = 0; }
  for (let j = 0; j < many; j++) longest = max(longest, G[ti + j * IW + a0 + 1] - G[ti + j * IW + a0]);
  
  for (let long = 1; long <= longest; long++) { for (let j = 0; j < many; j++) {
    const it = ti + j * IW, i0 = G[it + a0], i1 = G[it + a0 + 1];
    if (i1 - i0 !== long) continue;
    let b = gap * (long - 1), nb = 0, nl = 0, f = 0;
    for (let i = i0; i < i1; i++) { const o = t0 + i * TW; b += G[o + SIZE]; f += G[o + FR]; if (fixed(o + MINK, avail) < 0) nb++; if (fixed(o + MAXK, avail) < 0 && G[o + FR] === 0) nl++; }
    if (f !== 0 && long > 1) continue;
    const lo = G[it + LO], hi = G[it + HI];
    for (let i = i0; i < i1; i++) { const o = t0 + i * TW; if (fixed(o + MINK, avail) < 0) G[o + SIZE] += max(0, (G[o + MINK] === 3 ? hi : lo) - b) / nb; }
    let lim = gap * (long - 1);
    for (let i = i0; i < i1; i++) { const o = t0 + i * TW; lim += G[o + LIM] = max(G[o + LIM], G[o + SIZE]); }
    for (let i = i0; i < i1; i++) { const o = t0 + i * TW; if (fixed(o + MAXK, avail) < 0 && G[o + FR] === 0) G[o + LIM] += max(0, (G[o + MAXK] === 2 ? lo : hi) - lim) / nl; }
  }
    if (keep && long === 1) for (let i = 0; i < N; i++) { const o = t0 + i * TW; G[o + S1] = G[o + SIZE]; G[o + L1] = G[o + LIM]; } }
  for (let i = 0; i < N; i++) {
    const o = t0 + i * TW;
    if (G[o + CAPK] >= 0) { const cap = fixed(o + CAPK, avail); G[o + LIM] = min(G[o + LIM], max(G[o + SIZE], cap < 0 ? Infinity : cap)); }
    if (G[o + LIM] < G[o + SIZE]) G[o + LIM] = G[o + FR] !== 0 ? Infinity : G[o + SIZE];
    sum += G[o + SIZE];
  }
  if (avail < 0) { if (wide !== 0) for (let i = 0; i < N; i++) { const o = t0 + i * TW; if (G[o + LIM] < Infinity) G[o + SIZE] = G[o + LIM]; } }
  else for (let free = avail - sum, live = N; free > 0.64 && live !== 0; ) {
    live = 0;
    for (let i = 0; i < N; i++) { const o = t0 + i * TW; if (G[o + SIZE] < G[o + LIM] - 0.64 && G[o + LIM] < Infinity) live++; }
    const each = free / live;
    for (let i = 0; i < N && live !== 0; i++) { const o = t0 + i * TW; if (G[o + SIZE] < G[o + LIM] - 0.64 && G[o + LIM] < Infinity) { const add = min(each, G[o + LIM] - G[o + SIZE]); G[o + SIZE] += add; free -= add; } }
  }
  if (flex !== 0) {
    
    if (avail < 0) {
      for (let i = 0; i < N; i++) { const o = t0 + i * TW; if (G[o + FR] !== 0) fr1 = max(fr1, G[o + SIZE] / max(1, G[o + FR])); }
      if (wide !== 0) for (let j = 0; j < many; j++) { const it = ti + j * IW; let f = 0; for (let i = G[it + a0]; i < G[it + a0 + 1]; i++) f += G[t0 + i * TW + FR]; if (f !== 0) fr1 = max(fr1, G[it + HI] / max(1, f)); }
    } else for (;;) {
      let left = avail - gap * (N - 1), f = 0, again = false;
      for (let i = 0; i < N; i++) { const o = t0 + i * TW; if (G[o + FR] !== 0 && G[o + OFF] === 0) f += G[o + FR]; else left -= G[o + SIZE]; }
      fr1 = max(0, left) / max(1, f);
      for (let i = 0; i < N; i++) { const o = t0 + i * TW; if (G[o + FR] !== 0 && G[o + OFF] === 0 && G[o + SIZE] > G[o + FR] * fr1 + 0.64) { G[o + OFF] = 1; again = true; } }
      if (!again) break;
    }
    for (let i = 0; i < N; i++) { const o = t0 + i * TW; if (G[o + FR] !== 0) G[o + SIZE] = max(G[o + SIZE], G[o + FR] * fr1); }
  }
  if (stretch && avail >= 0) {
    let free = avail - gap * (N - 1), autos = 0;
    for (let i = 0; i < N; i++) { const o = t0 + i * TW; free -= G[o + SIZE]; if (G[o + MAXK] === 1) autos++; }
    if (free > 0 && autos !== 0) { grew = true; for (let i = 0; i < N; i++) { const o = t0 + i * TW; if (G[o + MAXK] === 1) G[o + SIZE] += free / autos; } }
  }
  if (keep) stands_(t0, avail, ti, many, a0, wide, fr1);
  let all = gap * (N - 1);
  for (let i = 0; i < N; i++) { const o = t0 + i * TW; G[o + SIZE] = Math.round(G[o + SIZE]); all += G[o + SIZE]; }
  return all;
}

function stands_(t0, avail, ti, many, a0, wide, fr1) {
  for (let j = 0; j < many; j++) {
    const it = ti + j * IW, i0 = G[it + a0], i1 = G[it + a0 + 1], lo = G[it + LO], hi = G[it + HI];
    let bl = G[it + BL], bh = G[it + BH], f = 0;
    for (let i = i0; i < i1; i++) {
      const o = t0 + i * TW, s = fixed(o + MINK, avail) < 0, y = fixed(o + MAXK, avail) < 0 && G[o + FR] === 0; f += G[o + FR];
      if (i1 - i0 !== 1) { if (s || y) bl = bh = -1; continue; }
      if (s) { if (G[o + MINK] === 3) bh = hi < G[o + S1] ? min(bh, G[o + S1]) : -1; else bl = lo < G[o + S1] ? min(bl, G[o + S1]) : -1; }
      if (y) { if (G[o + MAXK] === 2) bl = lo < G[o + L1] ? min(bl, G[o + L1]) : -1; else bh = hi < G[o + L1] ? min(bh, G[o + L1]) : -1; }
    }
    
    if (avail < 0 && wide !== 0 && f !== 0) { const F = max(1, f); let H = Math.floor(fr1 * F); while (H / F > fr1) H--; bh = hi / F < fr1 ? min(bh, H) : -1; }
    G[it + BL] = bl; G[it + BH] = bh;
  }
}
function starts(t0, N, free, how, gap) {
  spread(how, free, N, gap);
  const between = SPREAD[1]; let p = SPREAD[0];
  for (let i = 0; i < N; i++) { const o = t0 + i * TW; G[o + START] = Math.round(p); p += G[o + SIZE] + between; }
}


function asked(ti, many, n, l) {
  for (let j = 0; j < many; j++) {
    const it = ti + j * IW, c = G[it + IK], cl = G[it + IL];
    if (G[it + RWD] >= 0) { G[it + LO] = G[it + HI] = G[it + RWD]; continue; }
    if (c === 0) { runWants(n, l, 0, 0, 1); G[it + LO] = I_[0]; G[it + HI] = I_[1]; continue; }
    G[it + LO] = least(c, cl); G[it + HI] = I_[1];
  }
}

function least(c, cl) {
  const ck = inkOf(c), e = rimX(cl, ck, -1), m = marg(cl, 1, -1) + marg(cl, 3, -1), nw = dim(cl, MINWIDTH, -1, e, LU[cl + SIZING] === 0);
  intrinsic(c, 0); I_[1] += m;
  return (nw >= 0 ? nw : clips(ck) ? e : I_[0]) + m;
}
export function wants(n, l) {
  const g0 = gp, gc = gapOf(l, CGAP, -1);
  arrange(n, l, -1, gc);
  const ti = ARR[0], many = ARR[1], fc = ARR[2], nc = ARR[3];
  asked(ti, many, n, l);
  for (let j = 0; j < many; j++) G[ti + j * IW + BL] = G[ti + j * IW + BH] = Infinity;
  const lo = sizeTracks(fc, nc, -1, gc, ti, many, IC0, false, 0, true), hi = sizeTracks(fc, nc, -1, gc, ti, many, IC0, false, 1, true);
  
  for (let j = 0; j < many; j++) {
    const it = ti + j * IW, c = G[it + IK]; if (c === 0) continue;
    const cl = G[it + IL], ck = inkOf(c), m = marg(cl, 1, -1) + marg(cl, 3, -1), bl = G[it + BL], bh = G[it + BH];
    RI[c * RW + SL] = dim(cl, MINWIDTH, -1, rimX(cl, ck, -1), LU[cl + SIZING] === 0) >= 0 || clips(ck) ? INF : bl < 0 ? 0 : bl >= INF ? INF : max(0, Math.floor(bl - m) + 1);
    RI[c * RW + SH] = bh < 0 ? 0 : bh >= INF ? INF : max(0, Math.floor(bh - m) + 1);
  }
  gp = g0; I_[0] = lo; I_[1] = hi;
}
const areaOf = (t0, a, b) => G[t0 + (b - 1) * TW + START] + G[t0 + (b - 1) * TW + SIZE] - G[t0 + a * TW + START];
export function lays(n, l, k, fp, cw, ch, bh, lo, hi, mode, x0, y0, go) {
  if (go !== 0) {
    const s0 = ST[fp], s1 = ST[fp + 1], s2 = ST[fp + 2], s3 = ST[fp + 3], hc = (go < 0 || goSlid || !lain(go) ? lists : goes)(n, l, fp, bh, lo, hi, y0, go);
    if (hc >= 0) return hc;
    ST[fp] = s0; ST[fp + 1] = s1; ST[fp + 2] = s2; ST[fp + 3] = s3; OLD[7] = -1;
  }
  const no = n * RW, g0 = gp, gc = gapOf(l, CGAP, cw), gr = gapOf(l, RGAP, bh), jc = LU[l + JCONTENT], ac = LU[l + ACONTENT], ji = LU[l + JITEMS], ai = LU[l + AITEMS];
  RU[no + KNOWS] &= ~KP;
  if (!hasWords(n)) unsaid(n);
  for (let c = RI[no + FIRST]; c !== 0; c = RI[c * RW + NEXT]) { const cl = layOf(c); if (LU[cl + DISPLAY] === 0) hide(c); else if (isOut(cl)) stays(n, c, x0 + LU[l + DIR] * cw, y0); else if (reads(c)) RU[no + KNOWS] |= KP; }
  arrange(n, l, cw, gc);
  const ti = ARR[0], many = ARR[1], fc = ARR[2], nc = ARR[3], fr = ARR[4], nr = ARR[5];
  let U = 0, plain = placed && !hasWords(n), ratio = false;
  for (let pass = 0; ; pass++) {
    asked(ti, many, n, l);
    const wsum = sizeTracks(fc, nc, cw, gc, ti, many, IC0, even(jc), 1);
    starts(fc, nc, cw - wsum, jc, gc);
    for (let j = 0; j < many; j++) {
      const it = ti + j * IW, c = G[it + IK], cl = G[it + IL], aw = areaOf(fc, G[it + IC0], G[it + IC1]);
      G[it + AWD] = aw;
      
      if (c === 0) { let w = aw; if (!even(ji)) { runWants(n, l, 0, 0, 1); w = max(I_[0], min(I_[1], aw)); } own(n, l, k, w, -1); G[it + MX] = G[it + MY] = 0; G[it + FWD] = w; G[it + TALL] = G[it + LO] = G[it + HI] = O[1]; continue; }
      spans(cl, ji, aw, l); const { 0: js, 1: mx, 2: my, 3: fw } = AT;
      G[it + JS] = js; G[it + MX] = mx; G[it + MY] = my; G[it + FWD] = fw;
      probes(c, aw, fw);
      G[it + TALL] = G[it + LO] = G[it + HI] = O[1] + my;
    }
    if (pass !== 0) break;
    const hsum = sizeTracks(fr, nr, bh, gr, ti, many, IR0, even(ac), 1);
    U = bh >= 0 ? bh : max(lo, min(hsum, hi));
    if (bh < 0 ? U !== hsum : grew || hsum < bh || ac === 2 || ac === 4 || ac === 6 || ac === 8 || ac === 11) plain = false;
    
    for (let i = 0; i < nc && plain; i++) { const o = fc + i * TW; if (!(fixed(o + MINK, cw) >= 0 && fixed(o + MAXK, cw) >= 0) && !(G[o + MAXK] === 5 && G[o + OFF] === 0 && G[o + CAPK] < 0)) plain = false; }
    
    for (let i = 0; i < nr && plain; i++) { const o = fr + i * TW; if (G[o + MINK] !== 1 || G[o + MAXK] !== 1 || G[o + CAPK] >= 0 || G[o + SIZE] <= 0) plain = false; }
    starts(fr, nr, U - hsum, ac, gr);
    
    
    let again = false;
    for (let j = 0; j < many; j++) {
      const it = ti + j * IW, c = G[it + IK], cl = G[it + IL];
      if (c === 0) continue;
      const ar = LF[cl + RATIO], asl = LU[cl + ASELF];
      if (!(ar > 0) || wordOf(cl, HEIGHT) === 0 || (wordOf(cl, WIDTH) === 0 && !parted(cl, WIDTH)) || !even(asl === 15 ? ai : asl)) continue;
      const ck = inkOf(c), e = LU[cl + SIZING] === 0 ? 0 : 1, aw = G[it + AWD];
      G[it + RWD] = min(INF, (areaOf(fr, G[it + IR0], G[it + IR1]) - G[it + MY] - rimY(cl, ck, aw) * e) * ar + rimX(cl, ck, aw) * e + G[it + MX]);
      again = ratio = true;
    }
    if (!again) break;
  }
  for (let j = 0; j < many; j++) {
    const it = ti + j * IW, c = G[it + IK], cl = G[it + IL], aw = G[it + AWD], ah = areaOf(fr, G[it + IR0], G[it + IR1]), a0 = G[fc + G[it + IC0] * TW + START], ax = x0 + (LU[l + DIR] !== 0 ? cw - a0 - aw : a0), ay = y0 + G[fr + G[it + IR0] * TW + START];
    if (c === 0) { const x = ax + Math.round(((aw - G[it + FWD]) * across2(ji, l)) / 2), y = ay + Math.round(((ah - G[it + TALL]) * part2(ai)) / 2); shifts(n, x, y); far(fp, x + G[it + FWD], y + G[it + TALL]); continue; }
    const y = seats(fp, c, cl, ai, G[it + JS], ax, ay, aw, ah, G[it + MX], G[it + MY], G[it + FWD]);
    if (RI[no + FB] < 0) RI[no + FB] = RI[no + LB] = y;
    
    if (j === 0 && RI[no + FB] < 0) plain = false;
    const co = c * RW;
    RU[co + KNOWS] = (RU[co + KNOWS] & ~S_ALL) | S_HAS; RI[co + K_Y] = ay; RI[co + K_P] = ah; RI[co + K_Q] = G[it + TALL]; RI[co + K_B] = ax; unstacks(co + K_R, fp);
  }
  RU[no + KNOWS] = (RU[no + KNOWS] & ~(G_PLAIN | G_ONE | TWICE)) | (plain && !ratio ? G_PLAIN | (nc === 1 ? G_ONE : 0) : 0) | (ratio ? TWICE : 0);
  
  if (nc > 0) ST[fp + 2] = x0 + G[fc + (nc - 1) * TW + START] + G[fc + (nc - 1) * TW + SIZE];
  if (nr > 0) ST[fp + 3] = y0 + G[fr + (nr - 1) * TW + START] + G[fr + (nr - 1) * TW + SIZE];
  gp = g0;
  return U;
}

function sets(l, fp, c, cl, ai, ji, ax, ay, aw, ah) {
  spans(cl, ji, aw, l); const { 0: js, 1: mx, 2: my, 3: fw } = AT;
  return seats(fp, c, cl, ai, js, ax, ay, aw, ah, mx, my, fw);
}

function seats(fp, c, cl, ai, js, ax, ay, aw, ah, mx, my, fw) {
  const asl = LU[cl + ASELF], as = asl === 15 ? ai : asl;
  
  const fh = even(as) && wordOf(cl, HEIGHT) !== 0 && !autoM(cl, 0) && !autoM(cl, 2) && (!(LF[cl + RATIO] > 0) || (fw < 0 && wordOf(cl, WIDTH) !== 0)) ? max(0, ah - my) : -1;
  A[0] = aw; A[1] = ah; A[2] = fw; A[3] = fh; lay(c, fw < 0 ? SHRINK | APART : APART);
  const w = O[0], h = O[1], fb = O[2], rx = aw - w - mx, ry = ah - h - my;
  const x = ax + marg(cl, 3, aw) + (autoM(cl, 3) ? max(0, rx) / (autoM(cl, 1) ? 2 : 1) : autoM(cl, 1) ? 0 : (rx * js) / 2);
  const y = ay + marg(cl, 0, aw) + (autoM(cl, 0) ? max(0, ry) / (autoM(cl, 2) ? 2 : 1) : autoM(cl, 2) ? 0 : (ry * part2(as)) / 2);
  place(fp, c, Math.round(x), Math.round(y), aw, ah, 0, w, h);
  return Math.round(y) + (fb < 0 ? h : fb);
}


const AT = new Float64Array(4);
function spans(cl, ji, aw, l) {
  const jsl = LU[cl + JSELF], js = jsl === 15 ? ji : jsl, mx = marg(cl, 1, aw) + marg(cl, 3, aw);
  AT[0] = across2(js, l); AT[1] = mx; AT[2] = marg(cl, 0, aw) + marg(cl, 2, aw);
  AT[3] = even(js) && wordOf(cl, WIDTH) !== 0 && !autoM(cl, 1) && !autoM(cl, 3) && !(LF[cl + RATIO] > 0 && wordOf(cl, HEIGHT) === 0) ? max(0, aw - mx) : -1;
}

const probes = (c, aw, fw) => { A[0] = aw; A[1] = -1; A[2] = fw; A[3] = -1; lay(c, (fw < 0 ? SHRINK | APART : APART) | PROBE); };
const isItem = (c) => { const cl = layOf(c); return LU[cl + DISPLAY] !== 0 && !isOut(cl); };

const lain = (c) => (RU[c * RW + KNOWS] & S_HAS) !== 0 && RI[c * RW + ASKW] !== NEVER;

const itemBy = (c) => { while (c !== 0 && !isItem(c)) c = RI[c * RW + PREV]; return c; };

const flows = (c, cl) => isItem(c) && !(LF[cl + RATIO] > 0) && LI[cl + C0] === 0 && LI[cl + C1] === 0 && LI[cl + R0] === 0 && LI[cl + R1] === 0;

function tallIn(c, cl, l, aw) {
  if (least(c, cl) > aw) return -1;
  spans(cl, LU[l + JITEMS], aw, l); const my = AT[2]; probes(c, aw, AT[3]);
  return O[1] + my;
}

const misfits = (rows, bh, lo, hi) => (bh >= 0 ? rows < bh : max(lo, min(rows, hi)) !== rows);



function goes(n, l, fp, bh, lo, hi, y0, c) {
  const no = n * RW, co = c * RW, was = OLD[6], cl = layOf(c);
  if ((was & G_PLAIN) === 0 || (was & HASOUT) !== 0 || !flows(c, cl)) return -1;
  const ai = LU[l + AITEMS], ji = LU[l + JITEMS], tall = tallIn(c, cl, l, RI[co + ASKW]), tallWas = RI[co + K_Q], ay = RI[co + K_Y], ahWas = RI[co + K_P];
  
  if (tall < 0 || ahWas <= 0) return -1;
  let ah = ahWas, first = c, last = c;
  
  for (let p = RI[co + PREV]; p !== 0; p = RI[p * RW + PREV]) { if (!isItem(p)) continue; if ((RU[p * RW + KNOWS] & S_HAS) === 0) return -1; if (RI[p * RW + K_Y] !== ay) break; first = p; }
  for (let q = RI[co + NEXT]; q !== 0; q = RI[q * RW + NEXT]) { if (!isItem(q)) continue; if ((RU[q * RW + KNOWS] & S_HAS) === 0) return -1; if (RI[q * RW + K_Y] !== ay) break; last = q; }
  if (tall > ahWas) ah = tall;
  else if (tallWas === ahWas && tall < tallWas) { ah = tall; for (let q = first; ; q = RI[q * RW + NEXT]) { if (q !== c && isItem(q) && RI[q * RW + K_Q] > ah) ah = RI[q * RW + K_Q]; if (q === last) break; } }
  if (ah <= 0) return -1;
  const dy = ah - ahWas, rows = RI[no + CR + 3] - y0 + dy;
  if (misfits(rows, bh, lo, hi)) return -1;
  
  const from = dy !== 0 ? first : c, pv = itemBy(RI[from * RW + PREV]);
  if (pv !== 0) stacks(fp, pv * RW + K_R);
  const r0 = RI[co + K_R], r1 = RI[co + K_R + 1];
  let base = -1;
  for (let q = from; ; q = RI[q * RW + NEXT]) {
    if (isItem(q)) {
      const qo = q * RW, f = sets(l, fp, q, layOf(q), ai, ji, RI[qo + K_B], ay, RI[qo + ASKW], ah);
      
      if (pv === 0 && q === from && (base = f) < 0) return -1;
      RI[qo + K_P] = ah; if (q === c) RI[qo + K_Q] = tall;
      unstacks(qo + K_R, fp);
    }
    if (q === last || (dy === 0 && q === c)) break;
  }
  
  const end = dy !== 0 ? last : c;
  let stop = dy === 0 && ST[fp] === r0 && ST[fp + 1] === r1;
  for (let s = RI[end * RW + NEXT]; s !== 0 && !stop; s = RI[s * RW + NEXT]) {
    if (!isItem(s)) continue;
    const so = s * RW;
    if ((RU[so + KNOWS] & S_HAS) === 0) continue;
    const sy = RI[so + K_Y] === ay ? 0 : dy;
    slides(fp, s, 0, sy, RI[so + ASKW]);
    if (dy === 0 && ST[fp] === RI[so + K_R] && ST[fp + 1] === RI[so + K_R + 1]) stop = true;
    else { RI[so + K_Y] += sy; unstacks(so + K_R, fp); }
  }
  RU[no + KNOWS] |= G_PLAIN | (was & KP);
  if (reads(c)) RU[no + KNOWS] |= KP;
  if (stop) stands(fp, no, false); else { RI[no + FB] = OLD[0]; RI[no + LB] = OLD[1]; ST[fp + 2] = RI[no + CR + 2]; ST[fp + 3] = RI[no + CR + 3] + dy; }
  if (base >= 0) RI[no + FB] = RI[no + LB] = base;
  return bh >= 0 ? bh : rows;
}


function lists(n, l, fp, bh, lo, hi, y0, c) {
  const no = n * RW, was = OLD[6];
  if ((was & (G_PLAIN | G_ONE)) !== (G_PLAIN | G_ONE) || (was & HASOUT) !== 0) return -1;
  
  const pv = itemBy(c < 0 ? RI[no + LAST] : RI[c * RW + PREV]);
  if (pv !== 0 && !lain(pv)) return -1;
  const gr = gapOf(l, RGAP, bh), ai = LU[l + AITEMS], ji = LU[l + JITEMS], rowsWas = RI[no + CR + 3] - y0, co = c * RW, top = pv !== 0 ? RI[pv * RW + K_Y] + RI[pv * RW + K_P] + gr : y0;
  let dy = 0, rows = top - (pv !== 0 ? gr : 0) - y0, base = -1, fresh = false, aw = 0, ax = 0, tall = 0;
  if (c > 0) {
    const cl = layOf(c); if (!flows(c, cl)) return -1;
    if ((fresh = !lain(c))) {
      
      let nx = RI[co + NEXT]; while (nx !== 0 && !(isItem(nx) && lain(nx))) nx = RI[nx * RW + NEXT];
      const by = pv !== 0 ? pv : nx; if (by === 0) return -1;
      aw = RI[by * RW + ASKW]; ax = RI[by * RW + K_B]; tall = tallIn(c, cl, l, aw);
      
      if (tall <= 0) return -1;
      dy = tall + gr; rows = rowsWas + (rowsWas === 0 && pv === 0 && nx === 0 ? tall : dy);
    } else {
      
      dy = top - RI[co + K_Y]; if (dy === 0) return -1;
      rows = rowsWas + dy;
    }
  }
  if (misfits(rows, bh, lo, hi)) return -1;
  if (pv !== 0) stacks(fp, pv * RW + K_R);
  if (fresh) {
    const f = sets(l, fp, c, layOf(c), ai, ji, ax, top, aw, tall);
    
    if (pv === 0 && (base = f) < 0) return -1;
    RU[co + KNOWS] = (RU[co + KNOWS] & ~S_ALL) | S_HAS; RI[co + K_Y] = top; RI[co + K_P] = tall; RI[co + K_Q] = tall; RI[co + K_B] = ax; unstacks(co + K_R, fp);
    if (reads(c)) RU[no + KNOWS] |= KP;
  } else if (c > 0 && pv === 0) { lies(c, RI[co + ASKW], RI[co + K_P]); if ((base = O[1] + dy + (RI[co + FB] < 0 ? high(c) : RI[co + FB])) < 0) return -1; }
  for (let s = fresh ? RI[co + NEXT] : c; s > 0; s = RI[s * RW + NEXT]) {
    const so = s * RW;
    if (!isItem(s) || !lain(s)) continue;
    slides(fp, s, 0, dy, RI[so + ASKW]);
    RI[so + K_Y] += dy; unstacks(so + K_R, fp);
  }
  RU[no + KNOWS] |= G_PLAIN | G_ONE | (was & KP);
  
  if (pv !== 0) { RI[no + FB] = OLD[0]; RI[no + LB] = OLD[1]; } else if (c > 0) RI[no + FB] = RI[no + LB] = base;
  ST[fp + 2] = RI[no + CR + 2]; ST[fp + 3] = y0 + rows;
  return bh >= 0 ? bh : rows;
}

;$run.rule=2;$module("boxes/grid.mjs",$m,{});
