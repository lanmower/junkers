import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./far.js";$run.rule=3;
import { ALONG, BI, v3, place, MATTER, A45, farTone, figure, fy, held, madeWorn, mixedOf, slightOf, SLIGHTLEG, unplated, yf, PLATE, J0, STD, TALL, GLANCE, shares } from "./person.js";
import { HELD, HOLDS, SHAPED, TUTU, bellOut, capeCut, goesOf, hung, hungShares, leftShare, legShare, lowShare, nearShare, orderOf, underOf } from "./fall.js";
import { brawnOf, rowOf } from "./built.js";
import { garmentOf, shoeWord, wordAt } from "./words.js";
import { panelIn } from "./cuts.js";
import { SAG, opensRound, sleeveOf } from "./hangs.js";

const LIMBS = { UpperLeg: [0.074, 0.0595, 0.12, 0.06, SLIGHTLEG], LowerLeg: [0.06, 0.031, 0.06, 0.0265, SLIGHTLEG], Arm: [0.066, 0.03, 0.038, 0.0195, 1] },  MEN = [[0.91, 0.85], [0.89, 0.86], [1.12, 0.98], [1.15, 0.87]];


 const ARM = [0.045, 0.032, 0.56];
const LOW = [0.05, 0.08, 0.12], BOOT = [0.049, 0.053, 0.053], OVER = ["cape", "socks", "shoes", "legs", "top", "plate", "own"];
function coversOf(P, stands) {
  const leg = [], arm = [], trunk = [], child = held(P), order = orderOf(P);
  P.wear.forEach((w, i) => {
    if (w.under && !w.fit) return;
     const put = (to, a, b) => b > a && to.push({ a, b, hang: hangs(w), loose: w.kind === "cape", out: w.kind === "shoes" ? (b < 0.17 ? LOW : BOOT) : null, tone: farTone(P, w),  r: (w.under ? 0 : 1000) + (w.kind === "top" || w.kind === "skirt" ? 100 * OVER.indexOf("top") + order[i] : 100 * OVER.indexOf(w.kind) + i) });
    if (w.kind === "legs") { if (!w.leg?.cut) put(leg, fy(w.ends ?? w.hem), 1.4); } else if (w.kind === "skirt") put(leg, lowOf(w), 1.4); else if (w.kind === "socks") put(leg, -1, fy(w.ends ?? w.top));
    else if (w.kind === "top") { if (w.leg ? w.leg.to !== undefined : hung(w)) put(leg, fy(w.leg ? w.leg.to : w.ends ?? w.hem), 1.4);  if (child && w.sleeve < 0) put(arm, -1, 0.019); }
    else if (w.kind === "shoes") { const t = P.told?.[i], made = wordAt((!child && garmentOf(t)) || shoeWord(t, undefined, child)); put(leg, -1, Math.max(w.top > 0.34 ? fy(w.top) : 0, made && (child || !made.skin) && !made.open ? made.top ?? 0.1 : 0.1)); }
    else if (w.kind === "cape") { if (!child && w.front > 0.5) { put(trunk, -1, 1.4); put(leg, fy(w.hem), 1.4); put(arm, -1, Math.min(1, 1.335 - fy(w.hem))); } }
    else if (w.kind === "plate" && !unplated(P, w, stands)) { const Q = PLATE[w.on]; if (Q.leg) put(leg, fy(Q.y[0]), fy(Q.y[1])); if (Q.a) put(arm, Q.a[0] * ALONG, Q.a[1] * ALONG); }
    else if (w.kind === "own") { const most = (part, at) => [0, 90, 180, 270].filter((round) => { const a = (round * Math.PI) / 180; return w.cut({ part, side: 1, round, along: 0, ...at(0.05 * Math.sin(a), 0.05 * Math.cos(a)) }) > 0; }).length > 2; for (let q = 0.02; q < 0.9; q += 0.04) { if (most("leg", (x, z) => ({ x: 0.107 + x, y: yf(q), z }))) put(leg, q - 0.02, q + 0.02); if (q < 0.46 && most("arm", (x, z) => ({ x: 0.148 + q * A45 + x, y: yf(1.335 - q * A45), z, along: q / ALONG }))) put(arm, q - 0.02, q + 0.02); } }
  });
  for (const l of [leg, arm]) l.sort((x, y) => x.r - y.r); return { leg, arm, trunk, hang: leg.filter((g) => g.hang) };
}

const hangs = (w) => hung(w) || (w.kind === "skirt" && !w.under), lowOf = (w) => (w.shape === "tutu" ? fy(w.top) - TUTU : fy(w.ends ?? w.hem)), topOf = (w) => (lowOf(w) < HELD ? HELD : Math.min(1.4, fy(w.top)));

const over = (on, y) => on.filter((g) => g.a <= y && y <= g.b).pop();


export function figured(m, P, ratios, _small) {
  const F = figure(P, ratios), sk = F.sk, child = held(P), { tones } = F.glance,  mask = child ? null : F.glance.mask, bits = F.glance.bits | (mask ? GLANCE.head : 0), sides = 5, { w } = mixedOf(P), men = w[1] + w[2], slight = slightOf(P), built = rowOf(P, MEN), arm = rowOf(P, MEN, brawnOf(P)), [skin, hair, top, sleeve, hips, shin, , hat] = tones;
  
  const bare = (of, t) => { const L = LIMBS[of]; return (men * (L[0] + (L[1] - L[0]) * t) + (1 - men) * (L[2] + (L[3] - L[2]) * t)) * (built ? (of === "Arm" ? arm[0] : built[1]) : 1 - L[4] * slight); };
  
  const panels = P.wear.filter((g) => g.panel), paneled = (tone) => panels.find((g) => farTone(P, g) === tone), cut9 = (v0, v1, len, bits) => { const n = Math.ceil(len / 0.03), o = []; for (let q = 0, was = 0, moved = false; q < n; q++) { const b = bits(v0 + ((v1 - v0) * (q + 0.5)) / n), now = q > 0 && b !== was; if (now && !moved) o.push(v0 + ((v1 - v0) * q) / n); moved = now; was = b; } return o; };
  
  const solid = (bone, a, b, ra, rb, tone, has, matter = MATTER.cloth, to = bone, limb = { on: [], from: 0, till: 1 }) => {
    if (has && (bits & has) !== has) return;
    const bi = BI[bone], bj = BI[to], d = v3.sub(b, a), ax = v3.norm(d),  X = limb.level ? [-1, 0, 0] : v3.norm(v3.cross(Math.abs(ax[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], ax)), Z = limb.level ? [0, 0, 1] : v3.cross(ax, X), face = matter === 0 && has === GLANCE.head ? 1 : 0, bands = [], long = limb.till - limb.from;
    const at = [0, 1]; for (const g of limb.on) for (const e of [g.a, g.b]) { const t = (e - limb.from) / long; if (t > 0.01 && t < 0.99) at.push(t); } at.sort((p, q) => p - q);
    for (let k = 0; k + 1 < at.length; k++) { const g = over(limb.on, limb.from + long * (at[k] + at[k + 1]) / 2), l = bands[bands.length - 1], on = g && !(g.loose && tone !== skin) ? g : null, is = on ? on.tone : tone, out = on ? on.out : null; if (l && ((l.is === is && l.out === out) || (is === skin && l.is !== skin && Math.abs(long) * (at[k + 1] - at[k]) < 0.02))) l.t1 = at[k + 1]; else bands.push({ t0: at[k], t1: at[k + 1], is, out,  mat: on?.matter ?? matter }); }
    const thick = (t, is, out) => { const own = is === skin && limb.of ? bare(limb.of, t) : 9; return [0, 1].map((k) => Math.max(out ? out[2 * k] : 0, Math.min(own, ra[k] + (rb[k] - ra[k]) * t))); };
    const ring = (t, is, out) => { const r = thick(t, is, out), c = t < 1 ? v3.add(a, v3.mul(d, t)) : b; return Array.from({ length: sides }, (_, i) => {
      const u = (i / sides) * Math.PI * 2, x = Math.cos(u), z = Math.sin(u), p = v3.add(c, v3.add(v3.mul(X, x * r[0]), v3.mul(Z, z * r[1]))), q = place(sk, t < 1 ? bi : bj, p);
      return { t, p: t > 0 && t < 1 && bi !== bj ? v3.add(v3.mul(q, 1 - t), v3.mul(place(sk, bj, p), t)) : q, n: v3.norm(v3.add(v3.mul(X, x / r[0]), v3.mul(Z, z / r[1]))) };
    }); };
    bands.forEach(({ t0, t1, is, out, mat }, k) => {
      const of = paneled(is), arm = of && /Arm/.test(limb.of ?? "") ? 1 : 0, hem = of ? fy(of.hem ?? 0) : 0,  in9 = (t) => { const r = thick(t, is, out), s = { x: 0, y: 0, z: 0, arm, leg: /Leg/.test(limb.of ?? "") ? 1 : 0, a: arm ? limb.from + long * t : 9, hem: 9, held: held(P),  mid: [arm ? (Math.abs(a[0] + d[0] * t) + a[1] + d[1] * t - 1.483) * Math.SQRT1_2 : Math.abs(a[0] + d[0] * t), a[2] + d[2] * t] }; let on = 0; for (let i = 0; i < sides; i++) { const u = ((i + 0.5) / sides) * Math.PI * 2, x = Math.cos(u) * r[0], z = Math.sin(u) * r[1]; s.x = a[0] + d[0] * t + X[0] * x + Z[0] * z; s.y = a[1] + d[1] * t + X[1] * x + Z[1] * z; s.z = a[2] + d[2] * t + X[2] * x + Z[2] * z; if (!arm) s.hem = s.y - hem; if (panelIn(of.panel.at, s) > 0) on |= 1 << i; } return on; };
      const cuts = of ? [t0, ...cut9(t0, t1, Math.hypot(...d) * (t1 - t0), in9), t1] : [t0, t1], R = cuts.map((t) => ring(t, is, out)), A = R[0], B = R[R.length - 1], lay = ({ t, p }, n, tn = is) => { const two = t > 0 && t < 1 && bi !== bj; m.vertex(-p[0] / TALL, p[1] / TALL - 0.5, -p[2] / TALL, -n[0], n[1], -n[2], 1, tn[0] / 255, tn[1] / 255, tn[2] / 255, mat / 255, tn[0] / 255, tn[1] / 255, tn[2] / 255, 0, 0, 0, t < 1 ? bi : bj, two ? bj : 0, 0, 0, two ? 1 - t : 1, two ? t : 0, 0, 0, 200, 20, face, bi, tn === skin ? 1 : 0); };
      for (let c = 0; c + 1 < R.length; c++) { const A = R[c], B = R[c + 1], on = of ? in9((cuts[c] + cuts[c + 1]) / 2) : 0; for (let i = 0; i < sides; i++) { const j = (i + 1) % sides, tn = (on >> i) & 1 ? farTone(P, of, true) : is; lay(A[i], A[i].n, tn); lay(A[j], A[j].n, tn); lay(B[j], B[j].n, tn); lay(A[i], A[i].n, tn); lay(B[j], B[j].n, tn); lay(B[i], B[i].n, tn); } }
      
      const down = v3.mul(ax, -1), ends = (x, t) => !x || thick(t, is, out)[0] > thick(t, x.is, x.out)[0] + 0.001, low = limb.low !== false && ends(bands[k - 1], t0), high = limb.high !== false && ends(bands[k + 1], t1);
      for (let i = 1; i + 1 < sides; i++) { if (low) { lay(A[0], down); lay(A[i + 1], down); lay(A[i], down); } if (high) { lay(B[0], ax); lay(B[i], ax); lay(B[i + 1], ax); } }
    });
  };
  const C = STD.headCentre, { long: LONG, skirt: SKIRT, hat: HAT, legs: LEGS, arms: ARMS, head: HEAD } = GLANCE, all = coversOf(P, F.stands),  low = all.hang[all.hang.length - 1]?.tone ?? hips, trunk = (from, till) => ({ on: all.trunk, from, till }); m.dye(...shares(tones));
  
  const worn = F.glance.worn, cm = worn ? worn.far.map((v) => v / 100) : null, sized = (v, about) => about + (v - about) * worn.size, on = worn && cm[1] > cm[0] ? [{ a: sized(cm[0], cm[2]), b: sized(cm[1], cm[2]), tone: hat, matter: worn.matter, out: null }] : [], head = (a, b, ra, rb, tone, matter) => solid("head", a, b, ra, rb, tone, HEAD, matter, undefined, { on, from: a[1], till: b[1] });
  head([0, C[1] - 0.11, C[2] + 0.004], [0, C[1] - 0.02, C[2]], [0.07, 0.078], [0.108, 0.114], mask ?? skin, 0); head([0, C[1] - 0.02, C[2]], [0, C[1] + 0.05, C[2]], [0.108, 0.114], [0.106, 0.112], mask ?? skin, 0);
  head([0, C[1] + 0.035, C[2] - 0.006], [0, C[1] + 0.128, C[2] - 0.006], [0.114, 0.12], [0.07, 0.074], mask ?? hair, 1);
  solid("head", [0, 1.22, -0.085], [0, 1.52, -0.085], [0.1, 0.035], [0.118, 0.05], hair, HEAD | LONG, 1);
  if (!worn) solid("head", [0, C[1] + 0.09, C[2]], [0, C[1] + 0.2, C[2]], [0.13, 0.13], [0.1, 0.1], hat, HEAD | HAT, 2);
  else { const ring = (k) => { const o = 2 + 4 * k, b = sized(cm[o + 2], C[2]), f = sized(cm[o + 3], C[2]); return [[0, sized(cm[o], cm[2]), (b + f) / 2], [Math.max(1e-3, cm[o + 1] * worn.size), Math.max(1e-3, (f - b) / 2)]]; }, n = (cm.length - 2) / 4; for (let k = 0; k + 1 < n; k++) { const [a, ra] = ring(k), [b, rb] = ring(k + 1); solid("head", a, b, ra, rb, hat, HEAD | HAT, worn.matter, undefined, { on: [], from: 0, till: 1, level: true, low: !k, high: k + 2 === n }); } }
  
  if (!P.hide.includes("trunk")) { solid("chest", [0, 1.02, 0], [0, 1.4, -0.004], [0.118, 0.085], [0.165, 0.09], top, 0, undefined, undefined, trunk(1.02, 1.4)); solid("hips", [0, 0.8, 0], [0, 1.02, 0], [0.135, 0.092], [0.118, 0.085], low, 0, undefined, undefined, trunk(0.8, 1.02)); }
  
  for (const w of P.wear) if (w.kind === "cape" && fy(w.hem) < 1.4) { const y1 = fy(w.hem), c = capeCut(w, held(P) ? 0 : w.front ?? 0, held(P), undefined, P.told?.[P.wear.indexOf(w)]?.hang === "stiff"), k = Math.cos(Math.min(c.wide, Math.PI)), ring = (t) => { const r = c.held * c.cut(t, 1.4 - y1); return [[0, 1.4 - (1.4 - y1) * t, (-r * (1 + k)) / 2], [r * (c.wide < Math.PI / 2 ? Math.sin(c.wide) : 1), (r * (1 - k)) / 2]]; }, [a, ra] = ring(0), [b, rb] = ring(1); solid("chest", a, b, ra, rb, farTone(P, w), 0, MATTER.cloth, "hips"); }
  
  if (bits & SKIRT) {
    const w = P.wear.filter((x) => hangs(x) && lowOf(x) < topOf(x)).reduce((p, x) => (p && lowOf(p) <= lowOf(x) ? p : x), null), made = w && SHAPED[w.shape] && HOLDS[w.shape] ? SHAPED[w.shape] : null, high = w ? topOf(w) : 0, long = w ? high - lowOf(w) : 0;
    const sides = 8, ys = w ? [high, ...new Set([0.85, 0.66, 0.5].filter((y) => made || y !== 0.66).concat(all.hang.map((g) => g.a)).filter((y) => y > lowOf(w) + 0.04 && y < HELD).sort((a, b) => b - a)), lowOf(w)] : [], B6 = ["hips", "leftUpperLeg", "rightUpperLeg", "leftLowerLeg", "rightLowerLeg"].map((b) => BI[b]);
    const out = (q) => (!q ? 0.135 : bellOut(w, q, long, P.hers, made ? made(q) : undefined, made ? HOLDS[w.shape] : undefined)), goes = w ? goesOf(out(1)) : 0,  at9 = (y, u) => { const q = (high - y) / long, r = out(q); return [Math.cos(u) * r * (1 + 0.1 * q), y, Math.sin(u) * r * (0.85 + 0.12 * q)]; }, in9 = (g, y, top) => { let on = 0; for (let i = 0; i < sides; i++) { const p = at9(top, ((i + 0.5) / sides) * Math.PI * 2); if (panelIn(g.panel.at, { x: p[0], y, z: p[2], arm: 0, leg: 0, a: 9, hem: y - lowOf(g), held: held(P), mid: [0, 0] }) > 0) on |= 1 << i; } return on; }, ys9 = ys.concat(w ? all.hang.flatMap((g) => { const of = paneled(g.tone), y0 = Math.min(g.b, high), y1 = Math.max(g.a, lowOf(w)); return of && y0 > y1 ? cut9(y0, y1, y0 - y1, (y) => in9(of, y, y0)) : []; }) : []).sort((a, b) => b - a), rings = ys9.map((y) => Array.from({ length: sides }, (_, i) => {
      const u = (i / sides) * Math.PI * 2, q = (high - y) / long, x = Math.cos(u), z = Math.sin(u), p = at9(y, u);
      const far = Math.hypot(p[0], p[2]), near = nearShare(Math.max(0, far - underOf(q)), y), of = hungShares(legShare(y, near, goes), leftShare(p[0], far, y, near), lowShare(y, near)).map((v, b) => [v, B6[b]]).sort((a, b) => b[0] - a[0]).slice(0, 4), sum = of.reduce((t, v) => t + v[0], 0);
      return { p: of.reduce((t, [v, b]) => v3.add(t, v3.mul(place(sk, b, p), v / sum)), [0, 0, 0]), n: [x, 0, z], b: of.map((v) => v[1]), w: of.map((v) => v[0] / sum) };
    }));
    const lay = (c, n, [x, y, z]) => m.vertex(-c.p[0] / TALL, c.p[1] / TALL - 0.5, -c.p[2] / TALL, -n[0], n[1], -n[2], 1, x / 255, y / 255, z / 255, MATTER.cloth / 255, x / 255, y / 255, z / 255, 0, 0, 0, ...c.b, ...c.w, 0, 0, 200, 20, 0, BI.hips, 0), tone = (k) => over(all.hang, (ys9[k] + ys9[k + 1]) / 2).tone;
    for (let k = 0; k + 1 < rings.length; k++) { const h9 = over(all.hang, (ys9[k] + ys9[k + 1]) / 2), of = paneled(h9.tone), on = of ? in9(of, (ys9[k] + ys9[k + 1]) / 2, Math.min(h9.b, high)) : 0; for (let i = 0; i < sides; i++) { const j = (i + 1) % sides, A = rings[k + 1], B = rings[k], tn = (on >> i) & 1 ? farTone(P, of, true) : tone(k); for (const c of [A[i], A[j], B[j], A[i], B[j], B[i]]) lay(c, c.n, tn); } }
    const end = rings[rings.length - 1]; for (let i = 1; end && i + 1 < sides; i++) for (const c of [end[0], end[i + 1], end[i]]) lay(c, [0, -1, 0], tone(rings.length - 2));
  }
  
  const bell = P.wear.reduce((p, w, i) => (w.kind === "top" && w.flareSleeve > (p ? p.w.flareSleeve : 0) && !(w.under && !w.fit) && !madeWorn(P, i) && sleeveOf(w, held(P)).opens ? { w } : p), null);
  if (bell) { const kid = held(P), { long, end, wide: D } = sleeveOf(bell.w, kid), a0 = end - 0.02, r0 = ARM[0] + ((ARM[1] - ARM[0]) * a0) / ARM[2], at = Array.from({ length: 16 }, (_, k) => { const an = (k * Math.PI) / 8, r = r0 + D * opensRound(an, 1, kid); return [Math.cos(an) * r - (kid ? SAG * D : 0), Math.sin(an) * r]; }), [u0, u1, z0, z1] = [0, 1].flatMap((e) => [Math.min(...at.map((p) => p[e])), Math.max(...at.map((p) => p[e]))]); Object.assign(bell, { a0, a1: long + (kid ? 0 : -z0 - r0), ra: [r0, r0], rb: [z1, (u1 - u0) / 2], up: (u0 + u1) / 2, tone: farTone(P, bell.w) }); }
  if (!child) solid("neck", [0, 1.39, -0.01], [0, 1.49, -0.008], [0.045, 0.045], [0.043, 0.043], skin, HEAD, 0);
  for (const [s, n] of [[1, "left"], [-1, "right"]]) {
    const j = (b) => J0[BI[n + b]], d = [s * A45, -A45, 0], x = j("UpperLeg")[0], limb = (bone, a, b, ra, rb, tone, has, on, from, till, of = bone, to = bone) => solid(n + bone, a, b, ra, rb, tone, has, undefined, n + to, { on, from, till, of });
    if (bell) solid(n + "UpperArm", v3.add(j("UpperArm"), v3.mul(d, bell.a0)), v3.add(v3.add(j("UpperArm"), v3.mul(d, bell.a1)), [s * A45 * bell.up, A45 * bell.up, 0]), bell.ra, bell.rb, bell.tone, ARMS, MATTER.cloth, n + "LowerArm", { on: [], from: bell.a0, till: bell.a1, of: "Arm", low: false });
    limb("UpperArm", j("UpperArm"), v3.add(j("Hand"), v3.mul(d, 0.1)), [ARM[0], ARM[0]], [ARM[1], ARM[1]], sleeve, ARMS, all.arm, 0, ARM[2], "Arm", "Hand");
    limb("UpperLeg", [x, 0.9, 0], [x, 0.5, 0], [0.078, 0.078], [0.052, 0.052], low, LEGS, all.leg, 0.9, 0.5); limb("LowerLeg", [x, 0.5, 0], [x, 0, 0.01], [0.052, 0.052], [0.045, 0.06], shin, LEGS, all.leg, 0.5, 0);
  }
}

;$run.rule=2;$module("avatar/far.js",$m,{});
