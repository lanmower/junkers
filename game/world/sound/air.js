const $w={};
$w["sound/said.js"]=(()=>{ 
 
 
 
 
const VOICES = 48, WAYS = 8, MAIN = 3, NUMBERS = 12, CLEAR = 1e5, TURN = 1e6, RUNG = TURN + 1, ECHO = TURN + 2, BLOCK = 128, RING = 32768;
 
 
const RINGS = 7, LEAST = 0.125, LONG = 400, GONE = 1e-5;
 
function air(meters, f) { return 10 ** (-8e-11 * f * f * meters); }
 
function sounds(x, from = 0) { for (let j = from; j < from + BLOCK; j++) if (x[j] > GONE || x[j] < -GONE) return true; return false; }

return{get VOICES(){return VOICES},get WAYS(){return WAYS},get MAIN(){return MAIN},get NUMBERS(){return NUMBERS},get CLEAR(){return CLEAR},get TURN(){return TURN},get RUNG(){return RUNG},get ECHO(){return ECHO},get BLOCK(){return BLOCK},get RING(){return RING},get RINGS(){return RINGS},get LEAST(){return LEAST},get LONG(){return LONG},get GONE(){return GONE},get air(){return air},get sounds(){return sounds}};})();
$w["sound/head.js"]=(()=>{const {BLOCK:BLOCK,sounds:sounds}=$w["sound/said.js"]; 
 
 
 
 

const TAPS = 128;
const TABLE = "sAoBB@Tc|qqbIxmU?CscSIZtPGToES_hHLrhxfEl?xnZIkJo?Gs^oJb}LhVK[^zLt`@GUiJF>~Y>[D[oFQsZICsrAog{MAfNHytLCqRqTJAvqEgBOvwd_uV|whpLr>rgAAFCabD?pcYbyIwVtY@O^eRMZU``HtONyOp??Zb~GqHBmVqAD{IFZcyphAkjN?C`KQcDfH>Wwc@jmeI_GToieEaqXeucG|F>[HLEmV@h_UaHemTWYc_MiKY_^GGZNbVRwD}Av>x|ChJ~FtOsQZq]NZH[zXamBTLucqJLT>vvC]rrwOmj}Qt_OPp{i>AKE~Nqe]sw>PuwBKa??[OXL^KmqNarlKkcXOvJ^N{eFN]LHueZlJB|pYw|PbxhiU@ShpxYHoEWeBWL`BoGUK>lhACpgNIENBxsX{eLlGbo^WoRrzea]fJjTU]BErWKudU>TAqAMd[or`uVTfQLtoZ`S@[FtPXQwpshgRe>MKLEC^@UcSVHDBH{ZNToJ>^>k?wJgDg`JuuWXUKnpCy_SjRJFVfuyBG>>hy>jL_|o@HjPF@]aKSTRknNISQICuDtQDUU}|v[wSIPRW?BQ{HonEyY^i{eu@By{tap^{ZinPJZUrSnHjBTW]mfpPawjMI}dxsqYHKXSYrB|?BuV>DGcYhNUL`>V@`N`UAXwBWCiATVECqaMlLppYTCw@DPqxwOZN`CVZCbHBB^Mvhqj`VoR?Ge@`D?CDA?g?o>>VHNRQ`Zl|pCk@czHh_^[NnqaGrczDubGlHQ@chI_x}o}uwZ]aurTt?R?FqLw^uGakU[L?@EYEI_Ytvo`spE{seVZqg^~@WJhKU>RFxRnakBn>bTYqizmTX>hyN`FAMA]WLgPOu}G[Rc>fpaaao_WkOBCRQruTLZ?AqJW_wC>>pFx]jpPGp|IfeN]WVNWr_hB@Xgzut|QURo?DeKgrR?wUGa>]Veh|wVcgDoC_B>D@Z?Onc>QrwVd>oOngtRGZoBiX_G~]tGptJbsYLRNCcy]lDHQVU`b|y}PpFwbHSY_kIAIrqe`vASIJWcSf?YBQH]v[FGFIwHYZez|hQKNe?k?>>abOcvQF^rNJx^iye[LKGpuOFbGXEFSz{IGbCaYpLMyl]OxCJBaY_pHhk}LXda>FLUgTK|`PCFyCZx>y{hLdRg[WI`>SzVulXW[s`c>_LoN>p>o@oRVJjcNLxj|D[wjoMT@LsZZLhPvLRfqd_c]HetEZ?Ltfay^gHJiv?@twFuyK{bbKDSqJucufqYiypsm}cFU?riBAF>EfoQUNPP@J_D@XAX`QOW>IAsYTkLhuVRaz?P]xeadyBXgRlAVSD_I{yxsFZpVvHtfAc|af@LwHLeA[{FGpdyOtltls}H@jGaaxlC_E^gZpxa>vpdWzzJpbR{hlUA@T>_OK?la>OBqc>jb>UWRBmLOXP@{XhOMcVVmrOvgIrUMirf{lFqAW`z@AVRA`b?NhcrPkcUHDINUJZOuiyY^KTcegGNHBA]eUqN{Io`{OoS{Fsz{Gf>L_{hr@v`R?yO_P^H^j[_s>iZrXCwkynGSOhHsToRBwVGXHm^XZIX`bOGcBaZhptKAwAjXJR]EDPR[fZpdBADoCVnaoFh@Hp]@jNgNAPlZsQU`y}cF^]P?VcN_s@>g?>M?RE`SAsA[aoDSlsMFIwh>JWEHGAVhVjsogBjEMj|WzNqEQz~xNjAvK?tLPA[IzbQmCzJiolzJ`oL?~_cD~R_v_ruXjc]qA}rkJFHW_CZGHMnOhGICf?>j`Cq@ohI_LThc?[uoUHZp`>_iaWIGYr|dg[eJ?}P]^{Jm?hFJ@mhK{`QznWGOCRMaN{x}VjqNQ_wir`zED@t]@|sYhYrNBD}OkvV@QA>o[AJb[pwsXxBvxCbCLNmJMvyeQx}]ip`M~@{pDAuhJ@zpJpA`bLeQeddc`_^TZJ}p]tVzx>M>K@@}gMGulAHpD[kDgRpvwxV}fpmdWGkqqoU|JxW[>~QBpdaLBYZCmAD?j?^avIO@C@MscxA>ZBRidFzQC|ONBReOfijT`iZFQbIZSv?eNxtCvZK>[J`LLT>UEWCGWKna>PVgp>q_ASx[jhphtUiAIkK]]`IsoqBiNYKLds{sZAN_F`ZTBrBDjqaOF>Bn_Gsw[LW|QqBB>PABoFRwJUc`w||BbAgsO__ZCS{gQQSaQDKbk?{ICPKsnH?_`tOoCjOq_UL@plXetmfLL>MRT@hfzMJ>POmY]RvSYuMibPBNM>hOOdhJ^PYoA?yKPW_d_cF?e|xDpPFmbl{_FjFVg|^tyYOCRhQwEPDaNXAxuMa?eX[sQs[Fz`x?qZmCKa>h]FJ_G@>g@_A>cF>v@cAIPoC|YBIwLFd_GooiOzJ_wBu]ArE_XKZlcZk^uTFvrKbbM@?^VPPoAHFkttAtX_{>?sVq{ibMC~J@P?JaAs[gAhYeHMaqMP[oLgtx]kaI_pPRRbEi@??>RKstA{Bb>bSqfB]]nC>`wLWCCktyBY[qIRtO_kuV`NhaaUXHT@yoCAVMa`xFacnad|o@gXe_DoWxivaTr>N?J@|DjFZf{JQsOOHNMtZL>fFdT}inNKS|Gx@x]IirsnRz?J^`uogrEa{?ZMJf[P{AyNI^mJnkDkb@vfM]dvroqYjVk|_B}ldO?CImgTohoEA_PR|Y^xJhUiav]?RGC?YBYoEhz>WaNPaHW>ueDcSQNPnoFA?fJuIwdb?NZEucsaSfd{V?{Z|?VX`TXZN?qAxhpVV]Jel?tTFGM@>Zz?_JMT{IqFZox>NJ>VJ>VVOKxoRhq>VztBAY[iaROzPqb`ZldE}QVFWWdFZQF@IZXqrMXAoGel?hZHiE]K`TDjFWgOJA?lWVEDFQLVNQ>tFrHTgOi_PwuaC>wlGGkRfSwTqXEAkb]ALIUDezGbWPWIQGSUglM{?_eSscEYZBtKVOOHdJN?pMR}Jdh>T{?VRle_jHo`SYq]^_vGxNoq]I?JtD?[>AJDN_>_NG>PWWQalGc?hDbhbfIBPMmTjckZakFMfwvm>EOYYapsvVgBcL`qbz>A_Aa]IlRBj>reZZ_MCWw~jWh?hNAIxgdDQklydDJ[aWQJW]mLN@TuHUMkj|s_qfW^JhY?vXNlTVjcIeGF`Ksd}Huu@{zNfO>xOxP`VnclPLBGDcFF@swcQ_mDpi>cwjhwM[`sr[xSJgUWcN^VJ]cNcZFD_S?o>_rGVP[nE^WXObfknRkC@DXxmS>vDqRml~D>nLt^mztlmIa>IwECa_OKWIoDL`EIJ>UWpXSd@Ydn_GsmYHgBEes|GpGzLuLiu}qZBDQoDH@oLGhf`KkKKSJdwvlqTyrjn@QaQWVGWGlvIoqG?gBRw_~>RRgTGWiUv]RwQP`JI>wOtglQ@TQDQlsKRrI^J`iO{HGoG>bbFCT^ZB@_@g?>C>>@>AJ{wxFsUR@FFudfQk>uUBeyeyJVPUoK]qBHNTz{KCMZ|_jk`OHQTO[FGbGyjIJCBaqT]VrAuQd?^K^kWpGZ[pgI]jFPppIJtEKSPNqk@TLP>PdnX_ZjLMkXPKkLSCVQvdquqNPdGb}NeFv?xrK_W_qf{QhWEHQ}gNQ_s^aS}EF]MOf_f>`XeoOcy`e[dKDlRBFCoCOVn`BOjWwWFBOD@>FN";
const words = samples();
function samples() {
  const out = new Int16Array(16 * TAPS); let at = 0, have = 0, bits = 0;
  const take = (n) => { while (have < n) { const c = TABLE.charCodeAt(at++); bits = (bits << 6) | (c - 62 - (c > 92)); have += 6; } have -= n; return (bits >> have) & ((1 << n) - 1); };
  for (let i = 0; i < out.length; i += 8) { const n = take(4); for (let k = 0; k < 8; k++) { const z = take(n); out[i + k] = (z >> 1) ^ -(z & 1); } }
  return out;
}
 
 
const N = 256, Q = N / 4, COS = Float64Array.from({ length: N }, (_, k) => Math.cos((2 * Math.PI * k) / N)), SIN = Float64Array.from({ length: N }, (_, k) => Math.sin((2 * Math.PI * k) / N));
const ALL = new Float64Array(4 * N), Re = ALL.subarray(0, N), Im = ALL.subarray(N, 2 * N), Re2 = ALL.subarray(2 * N, 3 * N), Im2 = ALL.subarray(3 * N, 4 * N);
function half(x, a, b) {
  const u = Re2, v = Im2, C = COS, S = SIN;
  for (let m = 0, o = 0; m < Q; m++, o += 4) {
    const c1 = C[m], s1 = S[m], c2 = C[2 * m], s2 = S[2 * m], c3 = C[3 * m], s3 = S[3 * m], ar = x[a + m], ai = x[b + m], br = x[a + m + Q], bi = x[b + m + Q];
    const r1 = ar + bi, i1 = ai - br, r2 = ar - br, i2 = ai - bi, r3 = ar - bi, i3 = ai + br;
    u[o] = ar + br; v[o] = ai + bi; u[o + 1] = r1 * c1 + i1 * s1; v[o + 1] = i1 * c1 - r1 * s1; u[o + 2] = r2 * c2 + i2 * s2; v[o + 2] = i2 * c2 - r2 * s2; u[o + 3] = r3 * c3 + i3 * s3; v[o + 3] = i3 * c3 - r3 * s3;
  }
}
function fours(s) {
  const C = COS, S = SIN, A = ALL, f = (s & 4) << 7; s &= 21;
  for (let w = 0; w < Q; w += s) {
    const c1 = C[w], s1 = S[w], c2 = C[2 * w], s2 = S[2 * w], c3 = C[3 * w], s3 = S[3 * w];
    for (let i = f + w, o = 512 - f + 4 * w; i < f + w + s; i++, o++) {
      const xa = A[i], ya = A[i + N], xb = A[i + Q], yb = A[i + Q + N], xc = A[i + 2 * Q], yc = A[i + 2 * Q + N], xd = A[i + 3 * Q], yd = A[i + 3 * Q + N];
      const ar = xa + xc, ai = ya + yc, br = xa - xc, bi = ya - yc, cr = xb + xd, ci = yb + yd, dr = xb - xd, di = yb - yd;
      const r1 = br + di, i1 = bi - dr, r2 = ar - cr, i2 = ai - ci, r3 = br - di, i3 = bi + dr;
      A[o] = ar + cr; A[o + N] = ai + ci; A[o + s] = r1 * c1 + i1 * s1; A[o + s + N] = i1 * c1 - r1 * s1; A[o + 2 * s] = r2 * c2 + i2 * s2; A[o + 2 * s + N] = i2 * c2 - r2 * s2; A[o + 3 * s] = r3 * c3 + i3 * s3; A[o + 3 * s + N] = i3 * c3 - r3 * s3;
    }
  }
}
function ends(heard) {
  const x = Re2, y = Im2, u = Re, v = Im;
  for (let m = 0; m < Q; m++) {
    const xa = x[m], ya = y[m], xb = x[m + Q], yb = y[m + Q], xc = x[m + 2 * Q], yc = y[m + 2 * Q], xd = x[m + 3 * Q], yd = y[m + 3 * Q];
    const ar = xa + xc, ai = ya + yc, br = xa - xc, bi = ya - yc, cr = xb + xd, ci = yb + yd, dr = xb - xd, di = yb - yd;
    if (!heard) { u[m] = ar + cr; v[m] = ai + ci; u[m + Q] = br + di; v[m + Q] = bi - dr; }
    u[m + 2 * Q] = ar - cr; v[m + 2 * Q] = ai - ci; u[m + 3 * Q] = br - di; v[m + 3 * Q] = bi + dr;
  }
}
const pitches = (x, a, b) => { half(x, a, b); fours(4); fours(16); ends(false); };
 
 
const PAIRS = [[0, 2], [3, 6], [7, 8], [12, 13], [14, 15], [1, 4], [5, 9], [10, 11]].map(([a, b], k) => {
  for (let j = 0; j < TAPS; j++) { Re[j] = words[a * TAPS + j] / 32768; Im[j] = -words[b * TAPS + j] / 32768; } pitches(ALL, 0, N);
  return { a: a * BLOCK, b: b * BLOCK, odd: k >= 5, re: Float32Array.from(Re), im: Float32Array.from(Im) };
});
const now = new Float64Array(4 * N);
class Head {
  constructor() {
     
    this.was = new Float64Array(4 * (N / 2 + 1)); this.left = 0;
  }
  process(bus, left, right) {
    const was = this.was;
    let active = 0;
    if (bus !== null) for (let n = 0; n < PAIRS.length; n++) {
      const p = PAIRS[n], a = p.a, b = p.b; if (!sounds(bus, a) && !sounds(bus, b)) continue;
      if (!active) now.fill(0);
      active = 1;
      pitches(bus, a, b); takes(p.odd ? 2 * N : 0, p.re, p.im);
    }
     
     
    if (!active) { if (!this.left) return; now.fill(0); }
    this.left = active;
    const x = Re, y = Im;
    for (let j = 0, s = 1; j <= N / 2; j++, s = -s) {
      const k = (N - j) & (N - 1), h = 4 * j;
      const a = now[j] + now[k], b = now[3 * N + j] - now[3 * N + k], c = now[N + j] - now[N + k], d = now[2 * N + j] + now[2 * N + k];
      const A = was[h] + s * a, B = was[h + 1] + s * b, C = was[h + 2] + s * c, D = was[h + 3] + s * d;
      was[h] = a; was[h + 1] = b; was[h + 2] = c; was[h + 3] = d;
      x[j] = A - B; y[j] = C + D; x[k] = A + B; y[k] = D - C;
    }
    fours(1); fours(4); fours(16); ends(true);
    for (let j = 0; j < BLOCK; j++) { const e = x[j + BLOCK] / (2 * N), o = y[j + BLOCK] / (2 * N); left[j] += e + o; right[j] += e - o; }
  }
}
 
function takes(h, hr, hi) { const x = Re, y = Im; for (let j = 0; j < N; j++) { const a = x[j], b = y[j], c = hr[j], d = hi[j]; now[j + h] += a * c - b * d; now[j + h + N] -= a * d + b * c; } }

return{get Head(){return Head}};})();
$w["matter/matter.js"]=(()=>{ 
const MATTERS = ["skin", "hair", "cloth", "knit", "denim", "leather", "rubber", "plastic", "metal", "glass", "glow", "wood", "stone", "moss", "fur", "bone", "slime", "paper", "eye", "ink", "sand", "earth", "grass", "snow", "ice", "water", "brick"];
const MATTER = Object.fromEntries(MATTERS.map((m, i) => [m, i]));
 
 
 
const UNSAID = 0.2;
const kept = { water: 0.01, ice: 0.01, slime: 0.01, stone: 0.03, brick: 0.03, glass: 0.03, metal: 0.03, bone: 0.03, plastic: 0.03, rubber: 0.05, wood: 0.1, paper: 0.1, leather: 0.1, earth: 0.3, sand: 0.4, grass: 0.5, moss: 0.5, cloth: 0.5, knit: 0.5, denim: 0.5, hair: 0.5, fur: 0.5, skin: 0.5, snow: 0.9 };
const KEEPS = Float32Array.from([UNSAID, ...MATTERS.map((m) => kept[m] ?? UNSAID)]);
 
 
const DENSITY = 400;
const DENSE = { snow: 100, paper: 800, leather: 900, ice: 920, water: 1000, slime: 1000, skin: 1000, plastic: 1000, rubber: 1100, earth: 1500, sand: 1600, bone: 1900, brick: 1900, glass: 2500, stone: 2600, metal: 7800 };
 
 
const YOUNG = { metal: 200, glass: 70, glow: 70, stone: 50, brick: 15, bone: 15, wood: 10, ice: 9, plastic: 2.5, paper: 2, earth: 0.05, sand: 0.05, leather: 0.1, rubber: 0.01, denim: 0.002, skin: 0.0001, snow: 0.0002, slime: 0.00001, water: 0.00001 }, LOSS = { metal: 0.0015, glass: 0.002, glow: 0.002, stone: 0.01, brick: 0.012, ice: 0.01, bone: 0.02, wood: 0.02, plastic: 0.05, paper: 0.06 };
const hardOf = (m) => Math.min(1, Math.max(0, Math.log10(((YOUNG[m] ?? 0.001) * 1e9) / 1e4) / Math.log10(2e11 / 1e4))), ringOf = (m) => 0.0022 / (LOSS[m] ?? 0.3);
const HARD = Float32Array.from([hardOf("stone"), ...MATTERS.map(hardOf)]), RING = Float32Array.from([ringOf("stone"), ...MATTERS.map(ringOf)]);

return{get MATTERS(){return MATTERS},get MATTER(){return MATTER},get UNSAID(){return UNSAID},get KEEPS(){return KEEPS},get DENSITY(){return DENSITY},get DENSE(){return DENSE},get HARD(){return HARD},get RING(){return RING}};})();
$w["sound/ring.js"]=(()=>{const {RINGS:RINGS,LEAST:LEAST,LONG:LONG,BLOCK:BLOCK,GONE:GONE,air:air,sounds:sounds}=$w["sound/said.js"];const {UNSAID:UNSAID}=$w["matter/matter.js"]; 
 
 


 
 
 
 
const WARM = 1.2, SPEED = 343, PATH = (-Math.log(1 - UNSAID) * 4) / (0.161 * SPEED), FADE = 0.15, SLIDE = 0.3, TURNS = 0.05, LINES = 16, OVER = 0x9ac0;
let T = new Float64Array(LINES * BLOCK), X = new Float64Array(BLOCK), Y = new Float64Array(BLOCK), L = new Float64Array(BLOCK), R = new Float64Array(BLOCK);
const eases = (s, rate) => 1 - Math.exp(-BLOCK / (s * rate));
 
const least = (x) => (x < 2e-38 && x > -2e-38 ? 0 : x);
 
const SHARED = Float64Array.from({ length: RINGS }, (_, k) => 1 / Math.cosh((Math.LN2 / 2) * k));
const prime = (n) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

 
 
 
function net(k, rate) {
  const rt = LEAST * 2 ** k, way = PATH * rt * rate, n = new Int32Array(LINES), o = new Int32Array(LINES), p = new Int32Array(LINES), into = new Int32Array(LINES), mid = new Float64Array(LINES), low = new Float64Array(LINES), dull = new Float64Array(LINES), cos = Math.cos((2 * Math.PI * 4000) / rate), warm = 1 - Math.exp((-2 * Math.PI * 500) / rate);
  let all = 0, m = 0;
  for (let i = 0; i < LINES; i++) {
    m = Math.max(m + 1, Math.ceil(way * 3 ** ((i + 0.5) / LINES))); while (!prime(m)) m++;
    n[i] = m; p[i] = all; all += m; o[i] = all; into[i] = p[i] + Math.min(m - 1, Math.round(way * 0.75 * Math.cbrt((i + 1) / 2)));
    const s = m / rate, G = air(SPEED * s, 4000) ** 2, q = (1 - G * cos) / (1 - G), keep = Math.exp((-6.908 * s) / rt);
    dull[i] = q - Math.sqrt(q * q - 1); mid[i] = keep * (1 - dull[i]); low[i] = (Math.exp((-6.908 * s) / (WARM * rt)) / keep - 1) * warm;
  }
   
  const loud = Math.sqrt((13.816 * all) / ((LINES * LINES * rt * rate) / 2));
  return { n, o, into, mid, low, dull, cool: 1 - warm, d: new Float32Array(all), p, a: new Float64Array(LINES), l: new Float64Array(LINES), over: Float64Array.from({ length: LINES }, (_, i) => ((OVER >> i) & 1 ? -loud : loud)), each: into[0], last: ((WARM * rt * 100) / 60) * rate, left: 0 };
}
 
function rings(r, fed) {
  const { d, n, o, p, into: q, cool, a, l: z, dull, mid, low, over } = r, t = T, l = L, rt = R, x = X;
  for (let at = 0, m = 0; at < BLOCK; at += m) {
    m = Math.min(BLOCK - at, r.each); const end = at + m;
     
    for (let i = 0; i < LINES; i += 4) {
      const j1 = i + 1, j2 = i + 2, j3 = i + 3, u0 = dull[i], m0 = mid[i], b0 = low[i], u1 = dull[j1], m1 = mid[j1], b1 = low[j1], u2 = dull[j2], m2 = mid[j2], b2 = low[j2], u3 = dull[j3], m3 = mid[j3], b3 = low[j3];
      let c0 = p[i] - at, a0 = a[i], l0 = z[i], c1 = p[j1] - at, a1 = a[j1], l1 = z[j1], c2 = p[j2] - at, a2 = a[j2], l2 = z[j2], c3 = p[j3] - at, a3 = a[j3], l3 = z[j3];
      for (let j = at, k = i * BLOCK; j < end; ) {
        for (const to = Math.min(end, o[i] - c0, o[j1] - c1, o[j2] - c2, o[j3] - c3); j < to; j++, k++) {
          a0 = a0 * u0 + d[j + c0 | 0] * m0; a1 = a1 * u1 + d[j + c1 | 0] * m1; a2 = a2 * u2 + d[j + c2 | 0] * m2; a3 = a3 * u3 + d[j + c3 | 0] * m3; l0 = l0 * cool + a0; l1 = l1 * cool + a1; l2 = l2 * cool + a2; l3 = l3 * cool + a3;
          const A = a0 + b0 * l0, B = a1 + b1 * l1, C = a2 + b2 * l2, D = a3 + b3 * l3, e = A + C, w = B + D, h = (e + w) / 2; l[j] += e; rt[j] += w; t[k] = A - h; t[k + BLOCK] = B - h; t[k + 2 * BLOCK] = C - h; t[k + 3 * BLOCK] = D - h;
        }
        if (j + c0 === o[i]) c0 -= n[i]; if (j + c1 === o[j1]) c1 -= n[j1]; if (j + c2 === o[j2]) c2 -= n[j2]; if (j + c3 === o[j3]) c3 -= n[j3];
      }
      a[i] = a0; z[i] = l0; a[j1] = a1; z[j1] = l1; a[j2] = a2; z[j2] = l2; a[j3] = a3; z[j3] = l3;
    }
    for (let i = 0; i < 4; i++) {
      const j1 = i + 4, j2 = i + 8, j3 = i + 12, s0 = over[i], s1 = over[j1], s2 = over[j2], s3 = over[j3];
      for (let pos = p; pos; pos = fed && pos === p ? q : null) {
        let c0 = pos[i] - at, c1 = pos[j1] - at, c2 = pos[j2] - at, c3 = pos[j3] - at;
        for (let j = at, k = i * BLOCK; j < end; ) {
          const to = Math.min(end, o[i] - c0, o[j1] - c1, o[j2] - c2, o[j3] - c3);
          if (pos === p) for (; j < to; j++, k++) { const A = t[k], B = t[k + 4 * BLOCK], C = t[k + 8 * BLOCK], D = t[k + 12 * BLOCK], h = (A + B + C + D) / 2; d[j + c0 | 0] = A - h; d[j + c1 | 0] = B - h; d[j + c2 | 0] = C - h; d[j + c3 | 0] = D - h; }
          else for (; j < to; j++) { const y = x[j]; d[j + c0 | 0] += s0 * y; d[j + c1 | 0] += s1 * y; d[j + c2 | 0] += s2 * y; d[j + c3 | 0] += s3 * y; }
          if (j + c0 === o[i]) c0 -= n[i]; if (j + c1 === o[j1]) c1 -= n[j1]; if (j + c2 === o[j2]) c2 -= n[j2]; if (j + c3 === o[j3]) c3 -= n[j3];
        }
        pos[i] = end + c0; pos[j1] = end + c1; pos[j2] = end + c2; pos[j3] = end + c3;
      }
    }
    if (!fed) for (let i = 0; i < LINES; i++) if ((q[i] += m) >= o[i]) q[i] -= n[i];
  }
}
const held = (seconds, rate) => new Float32Array(2 ** Math.ceil(Math.log2(seconds * rate + 2 * BLOCK)));
 
class Place {
  constructor(rate) {
    this.rate = rate; this.fades = eases(FADE, rate); this.slides = eases(SLIDE, rate); this.turns = eases(TURNS, rate);
    this.nets = new Array(RINGS).fill(null); this.g = new Float32Array(RINGS); this.to = new Float32Array(RINGS); this.level = this.levelTo = this.late = this.lateTo = 0;
    this.pre = held(0.2, rate); this.land = null; this.at = 0; this.quiet = this.still = 1e9;
    this.echoes = [0, 1].map(() => ({ late: 0, lateTo: 0, g: 0, x: 0, z: 0, l: 0, r: 0 }));
  }
   
   
  takes(rows, r) {
    let each = 0, all = 0;
    for (let k = 0; k < RINGS; k++) { const g = (this.to[k] = rows[r + k]); each += g * g; for (let q = 0; q < RINGS; q++) all += g * rows[r + q] * SHARED[Math.abs(k - q)]; }
    if (this.lateTo === 0) this.late = rows[r + RINGS];
    this.lateTo = rows[r + RINGS]; this.levelTo = each > 0 ? rows[r + RINGS + 1] * Math.sqrt(all / each) : 0;
  }
   
  rests() {
    if (this.quiet < this.pre.length || (this.land !== null && this.still < this.land.length)) return false; for (let k = 0; k < RINGS; k++) if (this.nets[k] !== null && this.nets[k].left > 0) return false;
    this.g.set(this.to); this.late = this.lateTo; this.level = this.levelTo; return true;
  }
  echo(k, rows, r) { const e = this.echoes[k]; e.lateTo = Math.round(rows[r]); e.g = rows[r + 1]; e.x = rows[r + 2]; e.z = rows[r + 4]; }
   
  process(place, land, B, left, right) {
    const at = this.at, pre = this.pre, mask = pre.length - 1; this.at = (at + BLOCK) & 0x3fffffff;
    if (place !== null && sounds(place)) { pre.set(place, at & mask); this.quiet = 0; } else if (this.quiet < pre.length) { pre.fill(0, at & mask, (at & mask) + BLOCK); this.quiet += BLOCK; }
    const l0 = this.late, l1 = (this.late += (this.lateTo - l0) * this.slides), v0 = this.level, v1 = (this.level = least(v0 + (this.levelTo - v0) * this.fades));
    let on = false, read = false;
    for (let k = 0; k < RINGS; k++) {
      const g0 = this.g[k], g1 = (this.g[k] = least(g0 + (this.to[k] - g0) * this.fades)), fed = this.quiet < pre.length && g0 + g1 > GONE; let r = this.nets[k];
       
      if (fed) { if (r === null) r = this.nets[k] = net(k, this.rate); else if (r.left <= 0) { r.d.fill(0); r.a.fill(0); r.l.fill(0); } r.left = r.last; } else if (r === null || r.left <= 0) continue;
      if (!on) { on = true; L.fill(0); R.fill(0); }
      r.left -= BLOCK;
       
      if (fed && !read) { read = true; const step = 1 - (l1 - l0) / BLOCK; for (let j = 0, p = at - l0 + 2 * pre.length; j < BLOCK; j++, p += step) { const q = p | 0, a = pre[q & mask]; Y[j] = a + (p - q) * (pre[(q + 1) & mask] - a); } }
      if (fed) for (let j = 0, g = g0, by = (g1 - g0) / BLOCK; j < BLOCK; j++, g += by) X[j] = g * Y[j];
      rings(r, fed);
    }
    if (on) for (let j = 0, v = v0; j < BLOCK; j++, v += (v1 - v0) / BLOCK) { left[j] += v * L[j]; right[j] += v * R[j]; }
     
    const heard = land !== null && sounds(land), echoOn = this.echoes[0].g + this.echoes[1].g > 0; let far = this.land;
    if (far === null) { if (!heard || !echoOn) return; far = this.land = held((2 * LONG) / SPEED, this.rate); }
    const wide = far.length - 1;
    if (heard && (echoOn || this.still < far.length)) { far.set(land, at & wide); this.still = 0; } else if (this.still < far.length) { far.fill(0, at & wide, (at & wide) + BLOCK); this.still += BLOCK; } else return;
    for (let k = 0; k < 2; k++) {
       
      const e = this.echoes[k], same = Math.abs(e.lateTo - e.late) <= 0.02 * this.rate, g = same ? e.g : 0, pan = ((e.x * B[0] + e.z * B[2] + 1) * Math.PI) / 4, l = e.l, r = e.r;
      if (!same && l + r < 1e-3) e.late = e.lateTo;
      e.l = least(l + (g * Math.cos(pan) - l) * this.turns); e.r = least(r + (g * Math.sin(pan) - r) * this.turns);
      if (l + r + e.l + e.r < GONE) continue;
      for (let j = 0, a = l, b = r, p = at - e.late + far.length; j < BLOCK; j++, a += (e.l - l) / BLOCK, b += (e.r - r) / BLOCK) { const x = far[(p + j) & wide]; left[j] += a * x; right[j] += b * x; }
    }
  }
}

return{get Place(){return Place}};})();
$w["sound/ceiling.js"]=(()=>{const {BLOCK:BLOCK}=$w["sound/said.js"]; 
 
 

 
const KEPT = 1024, MASK = KEPT - 1, PART = 32, HALF = Math.PI / 2, db = (x) => 20 * Math.log10(x), lin = (d) => 10 ** (d / 20), UNDER = lin(-3), SLOPE = 1 / 20;
const knee = (x, k) => (x < UNDER ? x : UNDER + (1 - Math.exp(-k * (x - UNDER))) / k);
 
const K = (() => { const steep = (k) => (db(knee(1.001, k)) - db(knee(1, k))) / db(1.001); let lo = 0.1, hi = 10000, k = 5; for (let i = 0; i < 15; i++) { if (steep(k) < SLOPE) hi = k; else lo = k; k = Math.sqrt(lo * hi); } return k; })();
const TOP = db(knee(1, K)), WHOLE = lin(-0.6 * TOP - 0.6 * 3 * 0.95);
 
const [R1, R2, R3, R4] = [0.09, 0.16, 0.42, 0.98], BACK = [R1, -1.5788320352845888 * R1 + 2.3305837032074286 * R2 - 0.9141194204840429 * R3 + 0.1623677525612032 * R4, 0.5334142869106424 * R1 - 1.272736789213631 * R2 + 0.9258856042207512 * R3 - 0.18656310191776226 * R4, 0.08783463138207234 * R1 - 0.1694162967925622 * R2 + 0.08588057951595272 * R3 - 0.00429891410546283 * R4, -0.042416883008123074 * R1 + 0.1115693827987602 * R2 - 0.09764676325265872 * R3 + 0.028494263462021576 * R4];
class Ceiling {
   
  constructor(rate) {
    this.delay = Math.round(0.006 * rate); this.attack = 0.001 * rate; this.falls = 0.0025 * rate; this.back = BACK.map((x) => x * 0.1 * rate);
    this.left = new Float32Array(KEPT); this.right = new Float32Array(KEPT); this.at = 0; this.still = KEPT; this.mean = this.gain = 1; this.most = -1;
  }
   
  process(l, r, L, R) {
    let top = 0; if (l !== undefined) for (let i = 0; i < BLOCK; i++) { const a = l[i], b = r[i], x = a > 0 ? a : -a, y = b > 0 ? b : -b; if (x > top) top = x; if (y > top) top = y; }
    if (top > 0) this.still = 0; else if (this.still < KEPT) this.still += BLOCK; else if (this.gain === 1) return;
    const p = this.left, q = this.right, at = this.at; this.at = (at + BLOCK) & MASK; if (top > 0) { p.set(l, at); q.set(r, at); } else { p.fill(0, at, at + BLOCK); q.fill(0, at, at + BLOCK); }
    if (top < UNDER && this.mean === 1 && this.gain === 1) for (let i = 0, k = at - this.delay + KEPT; i < BLOCK; i++, k++) { L[i] = p[k & MASK] * WHOLE; R[i] = q[k & MASK] * WHOLE; } else this.works(at, L, R);
  }
  works(at, L, R) {
    const p = this.left, q = this.right, [A, B, C, D, E] = this.back, rise = lin(2 / this.falls) - 1; let mean = this.mean, gain = this.gain;
    for (let o = 0; o < BLOCK; o += PART) {
      if (mean - mean !== 0) mean = 1; const to = Math.asin(mean) / HALF, up = to > gain; let by = to === 0 ? (up ? -1 : 1) : db(gain / to), rate;
      if (up) { this.most = -1; if (by - by !== 0) by = -1; const x = 0.25 * (Math.max(-12, Math.min(0, by)) + 12); rate = lin(5 / (A + x * (B + x * (C + x * (D + x * E))))); }
      else { if (by - by !== 0) by = 1; if (this.most === -1 || this.most < by) this.most = by; rate = 1 - (0.25 / Math.max(0.5, this.most)) ** (1 / this.attack); }
      for (let i = o; i < o + PART; i++) {
        const k = at + i, x = Math.max(Math.abs(p[k]), Math.abs(q[k]));
        if (x < UNDER) mean += (1 - mean) * rise; else { const leaves = (x < 1 ? knee(x, K) : lin(TOP + SLOPE * db(x))) / x; mean = Math.min(1, mean + (leaves - mean) * (leaves > mean ? lin(Math.max(2, -db(leaves)) / this.falls) - 1 : 1)); } if (mean - mean !== 0) mean = 1;
        gain = rate < 1 ? gain + (to - gain) * rate : Math.min(1, gain * rate); const g = Math.sin(HALF * gain) * WHOLE, j = (k - this.delay) & MASK; L[i] = p[j] * g; R[i] = q[j] * g;
      }
    }
     
    const rests = Math.fround(mean) === 1 && Math.fround(Math.sin(HALF * gain)) === 1; this.mean = rests ? 1 : mean; this.gain = rests ? 1 : gain;
  }
}

return{get Ceiling(){return Ceiling}};})();
$w["sound/air.js"]=(()=>{const {VOICES:VOICES,WAYS:WAYS,MAIN:MAIN,NUMBERS:NUMBERS,CLEAR:CLEAR,TURN:TURN,RUNG:RUNG,ECHO:ECHO,BLOCK:BLOCK,RING:RING,GONE:GONE,sounds:sounds}=$w["sound/said.js"];const {Head:Head}=$w["sound/head.js"];const {Place:Place}=$w["sound/ring.js"];const {Ceiling:Ceiling}=$w["sound/ceiling.js"]; 
 
 
 




 
 
const MASK = RING - 1, N = VOICES * WAYS, FADE = 0.03, LATE = 0.06, REST = Math.round(sampleRate / BLOCK);
const split = (f) => 1 - Math.exp((-2 * Math.PI * f) / sampleRate), SPLIT1 = split(250), SPLIT2 = split(1000), SPLIT3 = split(4000), LEFT1 = 1 - SPLIT1, LEFT2 = 1 - SPLIT2, LEFT3 = 1 - SPLIT3;
const FADES = 1 - Math.exp(-BLOCK / (FADE * sampleRate)), LATES = 1 - Math.exp(-BLOCK / (LATE * sampleRate));
 
const numbers = (x, from, n) => { let a = 0, b = 0, c = 0, d = 0; for (let k = from; k < from + n; k += 4) { a += x[k]; b += x[k + 1]; c += x[k + 2]; d += x[k + 3]; } const all = a + b + c + d; return all - all === 0; };
const R3 = Math.sqrt(3), R15 = Math.sqrt(15), R58 = Math.sqrt(5 / 8), R38 = Math.sqrt(3 / 8);
 
let HARM = new Float32Array(16);
function harmonics(x, y, z, n) {
  HARM[0] = 1; HARM[1] = y; HARM[2] = z; HARM[3] = x; if (n === 4) return;
  if (x === 0 && y === 0 && z === 0) { HARM.fill(0, 4); return; }
  HARM[4] = R3 * x * y; HARM[5] = R3 * y * z; HARM[6] = 1.5 * z * z - 0.5; HARM[7] = R3 * x * z; HARM[8] = (R3 / 2) * (x * x - y * y);
  HARM[9] = R58 * y * (3 * x * x - y * y); HARM[10] = R15 * x * y * z; HARM[11] = R38 * y * (5 * z * z - 1); HARM[12] = 0.5 * z * (5 * z * z - 3); HARM[13] = R38 * x * (5 * z * z - 1); HARM[14] = (R15 / 2) * z * (x * x - y * y); HARM[15] = R58 * x * (x * x - 3 * y * y);
}
 
let V = new Float64Array(13);
 
function still(ring, j, t, o, end) {
  const f = V[11], h0 = ((1 - 0.5 * f) * f - 0.5) * f, h1 = (1.5 * f - 2.5) * f * f + 1, h2 = ((2 - 1.5 * f) * f + 0.5) * f, h3 = (0.5 * f - 0.5) * f * f, D0 = V[7], D1 = V[8], D2 = V[9], D3 = V[10];
  let A = ring[(j - 1) & MASK], B = ring[j & MASK], C = ring[(j + 1) & MASK], z1 = V[0], z2 = V[1], z3 = V[2], g0 = V[3], g1 = V[4], g2 = V[5], g3 = V[6];
  for (j += 2, o &= 1023, end &= 1023; o < end; o++, j++) {
    const D = ring[j & MASK], x = h0 * A + h1 * B + h2 * C + h3 * D; A = B; B = C; C = D;
    z1 = z1 * LEFT1 + x; z2 = z2 * LEFT2 + x; z3 = z3 * LEFT3 + x; t[o] = g0 * z1 + g1 * z2 + g2 * z3 + g3 * x; g0 += D0; g1 += D1; g2 += D2; g3 += D3;
  }
  V[0] = z1; V[1] = z2; V[2] = z3;
}
 
function moving(ring, j, t, o, end) {
  const by = V[12], D0 = V[7], D1 = V[8], D2 = V[9], D3 = V[10];
  let f = V[11], A = ring[(j - 1) & MASK], B = ring[j & MASK], C = ring[(j + 1) & MASK], D = ring[(j + 2) & MASK], z1 = V[0], z2 = V[1], z3 = V[2], g0 = V[3], g1 = V[4], g2 = V[5], g3 = V[6];
  for (j += 3, o &= 1023, end &= 1023; o < end; o++) {
    const m = B - C, c1 = 0.5 * (C - A), c3 = 1.5 * m + 0.5 * (D - A), x = ((c3 * f + A - B + c1 - c3) * f + c1) * f + B;
    z1 = z1 * LEFT1 + x; z2 = z2 * LEFT2 + x; z3 = z3 * LEFT3 + x; t[o] = g0 * z1 + g1 * z2 + g2 * z3 + g3 * x; g0 += D0; g1 += D1; g2 += D2; g3 += D3; f -= by;
    if (f >= 1) { f -= 1; A = C; B = D; C = ring[j & MASK]; D = ring[(j + 1) & MASK]; j += 2; } else if (f < 0) f += 1; else { A = B; B = C; C = D; D = ring[j & MASK]; j++; }
  }
  V[0] = z1; V[1] = z2; V[2] = z3;
}
function between(ring, j, t, o, end) {
  const by = V[12], D0 = V[7], D1 = V[8], D2 = V[9], D3 = V[10];
  let f = V[11], B = ring[j & MASK], C = ring[(j + 1) & MASK], z1 = V[0], z2 = V[1], z3 = V[2], g0 = V[3], g1 = V[4], g2 = V[5], g3 = V[6]; o &= 1023; end &= 1023;
  if (by === 0 && !(D0 || D1 || D2 || D3)) for (j += 2; o < end; o++, j++) { const x = B + f * (C - B); B = C; C = ring[j & MASK]; z1 = z1 * LEFT1 + x; z2 = z2 * LEFT2 + x; z3 = z3 * LEFT3 + x; t[o] = g0 * z1 + g1 * z2 + g2 * z3 + g3 * x; }
  else for (j += 2; o < end; o++) {
    const x = B + f * (C - B);
    z1 = z1 * LEFT1 + x; z2 = z2 * LEFT2 + x; z3 = z3 * LEFT3 + x; t[o] = g0 * z1 + g1 * z2 + g2 * z3 + g3 * x; g0 += D0; g1 += D1; g2 += D2; g3 += D3; f -= by;
    if (f >= 1) { f -= 1; B = ring[j & MASK]; C = ring[(j + 1) & MASK]; j += 2; } else if (f < 0) f += 1; else { B = C; C = ring[j & MASK]; j++; }
  }
  V[0] = z1; V[1] = z2; V[2] = z3;
}
 
const ROWS = 4;
class Laid {
  constructor(channels) { this.channels = channels; this.t = new Float64Array(ROWS * BLOCK); this.k = new Float64Array(ROWS * channels); this.n = 0; }
   
  room(n, bus) { if (this.n + n > ROWS) this.mixes(bus); const at = this.n; this.n += n; return at; }
  mixes(bus) {
    const t = this.t, k = this.k, m = this.channels, n = this.n; if (n === 0) return;
    k.fill(0, n * m); this.n = 0;
    for (let c = 0; c < m; c += 4) {
      const a = k[c], b = k[c + 1], d = k[c + 2], e = k[c + 3], a2 = k[m + c], b2 = k[m + c + 1], d2 = k[m + c + 2], e2 = k[m + c + 3], a3 = k[2 * m + c], b3 = k[2 * m + c + 1], d3 = k[2 * m + c + 2], e3 = k[2 * m + c + 3], a4 = k[3 * m + c], b4 = k[3 * m + c + 1], d4 = k[3 * m + c + 2], e4 = k[3 * m + c + 3];
      if (a || b || d || e || a2 || b2 || d2 || e2 || a3 || b3 || d3 || e3 || a4 || b4 || d4 || e4) for (let i = 0, o = c * BLOCK & 2047; i < BLOCK; i++) {
        const x = t[i], y = t[i + BLOCK], z = t[i + 2 * BLOCK], w = t[i + 3 * BLOCK];
        bus[o + i] += x * a + y * a2 + z * a3 + w * a4; bus[o + i + BLOCK] += x * b + y * b2 + z * b3 + w * b4; bus[o + i + 2 * BLOCK] += x * d + y * d2 + z * d3 + w * d4; bus[o + i + 3 * BLOCK] += x * e + y * e2 + z * e3 + w * e4;
      }
    }
  }
}
 
class Mix {
  constructor() { this.place = new Place(sampleRate); this.ears = new Head(); this.bus = new Float64Array(16 * BLOCK); this.held = new Float64Array(BLOCK); this.land = new Float64Array(BLOCK); this.mains = new Laid(16); this.echoes = new Laid(4); this.some = false; }
   
  begins() { if (!this.some) { this.some = true; this.bus.fill(0); this.held.fill(0); this.land.fill(0); } return this; }
  ends(head, left, right) {
    const some = this.some; this.some = false; this.mains.mixes(this.bus); this.echoes.mixes(this.bus);
    this.ears.process(some ? this.bus : null, left, right); this.place.process(some ? this.held : null, some ? this.land : null, head, left, right);
  }
  rests() { return this.ears.left === 0 && this.place.rests(); }
}
let air = null, talk = null;
 
class Air extends AudioWorkletProcessor {
  constructor(how) {
    super(how); air = this;
     
    this.rings = Array(VOICES).fill(null); this.pool = []; this.heard = new Float64Array(VOICES).fill(-1e9);
     
    this.on = new Uint8Array(2 * VOICES); this.wake = new Uint8Array(VOICES); this.late = new Float32Array(2 * N); this.lateTo = new Float32Array(2 * N); this.g = new Float32Array(8 * N); this.gTo = new Float32Array(8 * N); this.way = new Float32Array(6 * N); this.e = new Float32Array(32 * N); this.z = new Float32Array(6 * N); this.send = new Float32Array(2 * N); this.far = new Float32Array(2 * N); this.gen = new Float32Array(N); this.came = new Float64Array(6 * N);
     
     
    this.side = new Uint8Array(VOICES); this.from = new Float64Array(VOICES).fill(-1e9); this.told = new Uint8Array(VOICES); this.woke = new Float64Array(VOICES).fill(-1e9); this.slip = new Float64Array(VOICES); this.sounded = new Float64Array(VOICES).fill(-1e9); this.head = new Float64Array(typeof SharedArrayBuffer === "function" ? new SharedArrayBuffer(16496) : NUMBERS); this.at = 0; this.block = 0; this.frame = 0;
     
     
    this.calm = 0; this.mix = new Mix(); this.rung = [RUNG, ECHO, ECHO + 1].map((id) => Float64Array.of(id, ...Array(NUMBERS - 1).fill(NaN)));
    this.port.onmessage = (e) => { this.boxed(true); this.takes(e.data); this.head[10]++; }; try { this.port.postMessage(this.head); } catch {}
  }
   
  boxed(now) { const H = this.head, n = H[9]; if (n > 0 && (now || n === H[11])) { this.takes(H, NUMBERS + 1, NUMBERS + n); H[9] = 0; } H[11] = H[9]; }
   
   
  takes(rows, r = 1, n = rows[0]) {
    for (; r < n; r += NUMBERS) {
      const id = rows[r];
      if (!numbers(rows, r, NUMBERS)) continue;
      if (id === TURN) { for (let k = 0; k < 9; k++) this.head[k] = rows[r + 1 + k]; continue; }
      if (id >= RUNG) { const is = this.rung[id - RUNG]; for (let k = 1; k < NUMBERS; k++) is[k] = rows[r + k]; this.places(this.mix, is); if (talk !== null) this.places(talk.mix, is); continue; }
      if (id >= CLEAR) { const v = id - CLEAR; this.begins(v, rows[r + 1]); this.slip[v] = -rows[r + 2]; this.told[v] = 0; continue; }
       
      const of = (id / WAYS) | 0; if (this.slip[of] < 0) this.slip[of] = this.woke[of] < this.from[of] ? 0 : Math.max(0, currentFrame + BLOCK - this.woke[of] - rows[r + 2]);
      const late = Math.min(RING - 2 * BLOCK, rows[r + 2] + this.slip[of]);
      const gen = Math.abs(rows[r + 1]);
      if (this.gen[id] !== gen) {
         
        if (this.gen[id]) this.moves(id, id + N);
        this.gen[id] = gen; this.late[id] = late; this.z[3 * id] = this.z[3 * id + 1] = this.z[3 * id + 2] = 0;
        for (let b = 0; b < 4; b++) this.g[4 * id + b] = rows[r + 1] < 0 ? rows[r + 3 + b] : 0;
        this.e[16 * id] = NaN;
      }
      const bit = 1 << (id % WAYS); this.on[of] |= bit; this.wake[of] &= ~bit; this.lateTo[id] = late;
      for (let b = 0; b < 4; b++) this.gTo[4 * id + b] = rows[r + 3 + b];
      for (let k = 0; k < 3; k++) this.way[3 * id + k] = rows[r + 7 + k];
      this.send[id] = rows[r + 10]; this.far[id] = rows[r + 11];
    }
  }
  places({ place }, is) { if (is[0] === RUNG) place.takes(is, 1); else place.echo(is[0] - ECHO, is, 1); }
   
  begins(v, side) { if (this.side[v] !== side) { this.side[v] = side; this.from[v] = currentFrame; this.sounded[v] = -1e9; } this.on[v] = this.on[v + VOICES] = this.wake[v] = 0; this.gen.fill(0, v * WAYS, (v + 1) * WAYS); }
  none(v) { if (this.told[v] === 0) { this.told[v] = 1; this.port.postMessage(v); } }
  moves(a, b) {
    this.on[(b / WAYS) | 0] |= 1 << (b % WAYS); this.late[b] = this.late[a]; this.lateTo[b] = this.late[a];
    for (let k = 0; k < 4; k++) { this.g[4 * b + k] = this.g[4 * a + k]; this.gTo[4 * b + k] = 0; }
    for (let k = 0; k < 3; k++) { this.way[3 * b + k] = this.way[3 * a + k]; this.z[3 * b + k] = this.z[3 * a + k]; }
    for (let k = 0; k < 16; k++) this.e[16 * b + k] = this.e[16 * a + k];
    this.send[b] = this.send[a]; this.far[b] = this.far[a]; this.came[3 * b] = NaN;
  }
  process(inputs, outputs) {
    const at = this.at, frame = (this.frame = currentFrame), T = talk;
    this.block++; this.boxed();
    let held = 0;
    for (let v = 0; v < VOICES; v++) {
       
      const on = 2 * v + 1 - (this.side[v] & 1), mine = inputs[on][0], next = mine ?? (T === null ? null : T.is[on]); if (next && frame - this.from[v] > RING && (next[BLOCK >> 1] !== 0 || next[BLOCK - 1] !== 0)) this.begins(v, (on & 1) + (mine === undefined ? 2 : 0));
      const side = this.side[v], is = side < 2 ? inputs[2 * v + side][0] : T?.is[2 * v + side - 2] ?? undefined, from = is === undefined || numbers(is, 0, BLOCK) ? is : this.none(v); let ring = this.rings[v];
      if (from !== undefined && sounds(from)) { if (this.block - this.sounded[v] > 1) { this.woke[v] = frame; this.on[v] |= this.wake[v]; this.wake[v] = 0; } this.sounded[v] = this.heard[v] = this.block; ring ??= this.rings[v] = this.pool.pop()?.fill(0) ?? new Float32Array(RING); }
      else if (ring && this.block - this.heard[v] > RING / BLOCK) { this.pool.push(ring); ring = this.rings[v] = null; }
      if (ring !== null) { held++; if (from !== undefined) ring.set(from, at); else ring.fill(0, at, at + BLOCK); }
    }
    for (let k = 0; k < 2 * VOICES; k++) if (this.on[k]) { const X = this.side[k % VOICES] < 2 ? this.mix : T?.mix; if (X) for (let bits = this.on[k], w = k * WAYS; bits; bits >>= 1, w++) if (bits & 1) this.lays(w, X); }
    this.mix.ends(this.head, outputs[0][0], outputs[0][1]); if (T !== null) T.heard(this.head);
    this.at = (at + BLOCK) & MASK; for (let k = 0; k < 2 * VOICES; k++) held += this.on[k];
    if (held > 0 || !this.mix.rests() || (T !== null && !T.mix.rests())) this.calm = 0; else if (++this.calm % REST === 0) this.port.postMessage(-1);
    return true;
  }
  lays(w, mix) {
    const id = w < N ? w : w - N, v = (id / WAYS) | 0, g = this.g, gTo = this.gTo, q = 4 * w;
    const loud = Math.abs(g[q]) + Math.abs(g[q + 1]) + Math.abs(g[q + 2]) + Math.abs(g[q + 3]), to = Math.abs(gTo[q]) + Math.abs(gTo[q + 1]) + Math.abs(gTo[q + 2]) + Math.abs(gTo[q + 3]), gone = loud < GONE && to < GONE;
    const main = id % WAYS < MAIN, n = main ? 16 : 4;
     
    const l0 = this.late[w], far = this.lateTo[w] - l0, go = far * LATES, step = go > BLOCK / 2 ? BLOCK / 2 : go < -BLOCK / 2 ? -BLOCK / 2 : go, by = Math.fround(l0 + step) === l0 ? far : step;
    this.late[w] = l0 + by;
    if (gone || this.block - this.heard[v] > RING / BLOCK || (this.block - this.sounded[v] - 4) * BLOCK > l0) { for (let b = 0; b < 4; b++) g[q + b] = gTo[q + b]; this.e[16 * w] = NaN; if (w >= N || far === 0) { const bit = 1 << (w % WAYS); this.on[(w / WAYS) | 0] ^= bit; if (w < N && !gone) this.wake[v] |= bit; } return; }
    const ring = this.rings[v], z = this.z, zq = 3 * w, less = by / BLOCK, i = Math.max(0, Math.ceil(this.from[v] - (this.frame - l0)));
    if (i >= BLOCK) { for (let b = 0; b < 4; b++) g[q + b] = gTo[q + b]; return; }
     
    const { bus, held: place, land, mains, echoes } = mix.begins(), H = this.head, x = this.way[3 * w], y = this.way[3 * w + 1], u = this.way[3 * w + 2], e = this.e, eq = 16 * w, fresh = e[eq] !== e[eq], C = this.came, cq = 3 * w, fx = x * H[6] + y * H[7] + u * H[8], fy = -(x * H[0] + y * H[1] + u * H[2]), fz = x * H[3] + y * H[4] + u * H[5], news = fresh || fx !== C[cq] || fy !== C[cq + 1] || fz !== C[cq + 2]; let turns = false;
    if (news) { C[cq] = fx; C[cq + 1] = fy; C[cq + 2] = fz; harmonics(fx, fy, fz, n); }
    if (news && !fresh) for (let c = 0; c < n; c++) if (HARM[c] !== e[eq + c]) { turns = true; break; }
    const laid = main ? mains : echoes, row = laid.room(turns ? 2 : 1, bus), t = laid.t, r = row * BLOCK & 511, end = r + BLOCK, k = laid.k, kq = row * n;
    for (let c = 0; c < n; c++) { const was = e[eq + c], is = news ? HARM[c] : was; k[kq + c] = turns ? was : is; if (turns) k[kq + n + c] = (is - was) / BLOCK; e[eq + c] = is; }
    let g0 = g[q], g1 = g[q + 1], g2 = g[q + 2], g3 = g[q + 3], long = BLOCK - i, d0 = ((gTo[q] - g0) * FADES) / BLOCK, d1 = ((gTo[q + 1] - g1) * FADES) / BLOCK, d2 = ((gTo[q + 2] - g2) * FADES) / BLOCK, d3 = ((gTo[q + 3] - g3) * FADES) / BLOCK;
    g[q] = g0 + long * d0; g[q + 1] = g1 + long * d1; g[q + 2] = g2 + long * d2; g[q + 3] = g3 + long * d3;
     
    if (!(g[q] - g0 || g[q + 1] - g1 || g[q + 2] - g2 || g[q + 3] - g3)) d0 = d1 = d2 = d3 = 0;
    if (i > 0) t.fill(0, r, r + i);
    const p = this.at - l0 + RING + i * (1 - less), j = p | 0;
    V[0] = z[zq]; V[1] = z[zq + 1]; V[2] = z[zq + 2]; V[3] = (g0 - g1) * SPLIT1; V[4] = (g1 - g2) * SPLIT2; V[5] = (g2 - g3) * SPLIT3; V[6] = g3; V[7] = (d0 - d1) * SPLIT1; V[8] = (d1 - d2) * SPLIT2; V[9] = (d2 - d3) * SPLIT3; V[10] = d3; V[11] = p - j; V[12] = less;
    if (!main) between(ring, j, t, r + i, end); else if (less === 0) still(ring, j, t, r + i, end); else moving(ring, j, t, r + i, end);
    z[zq] = V[0]; z[zq + 1] = V[1]; z[zq + 2] = V[2];
    if (turns) for (let o = r, i = 0; o < end; i++, o++) t[o + BLOCK] = t[o] * i;
    const s = this.send[w], f = this.far[w];
    if (s !== 0) for (let i = 0; i < BLOCK; i++) place[i] += t[r + i] * s;
    if (f !== 0) for (let i = 0; i < BLOCK; i++) land[i] += t[r + i] * f;
  }
}
registerProcessor("air", Air);
 
class Talk extends AudioWorkletProcessor {
  constructor(how) { super(how); this.mix = new Mix(); this.had = Array(2 * VOICES).fill(null); this.is = Array(2 * VOICES).fill(null); this.left = new Float32Array(BLOCK); this.right = new Float32Array(BLOCK); for (const is of air?.rung ?? []) if (is[1] === is[1]) air.places(this.mix, is); talk = this; }
  process(inputs, outputs) {
    const left = outputs[0][0], right = outputs[0][1];
    for (let k = 0; k < 2 * VOICES; k++) { const x = inputs[k][0]; if (x !== undefined) (this.is[k] = this.had[k] ??= new Float32Array(BLOCK)).set(x); }
    left.set(this.left); right.set(this.right); return true;
  }
  heard(head) { this.is.fill(null); this.left.fill(0); this.right.fill(0); this.mix.ends(head, this.left, this.right); }
}
registerProcessor("talk", Talk);
 
class Own extends AudioWorkletProcessor {
  constructor(how) { super(how); this.tells = true; }
  process(inputs, outputs) {
    const is = inputs[0], on = outputs[0];
    for (let c = 0; is.length > 0 && c < on.length; c++) {
      const x = is[Math.min(c, is.length - 1)];
      if (numbers(x, 0, BLOCK)) on[c].set(x); else if (this.tells) { this.tells = false; this.port.postMessage(0); }
    }
    return true;
  }
}
registerProcessor("own", Own);
registerProcessor("ceiling", class extends AudioWorkletProcessor {
  constructor(how) { super(how); this.top = new Ceiling(sampleRate); }
  process(inputs, outputs) { const is = inputs[0], on = outputs[0]; this.top.process(is[0], is[1] ?? is[0], on[0], on[1]); return true; }
});

return{};})();
