import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./tiara.js";$run.rule=3;

const NAMED = /\b(?:tiara|diadem|circlet)\b/i, HEAD = [0.087, 0.107, 0.106], HAIR = 0.022, D = Math.PI / 180;

const onto = (hair) => (a, up = 0) => { const BALL = HEAD.map((v) => v + (hair ? HAIR : 0.003)), e = (44 - 12 * Math.abs(a / 90) ** 1.6) * D, x = BALL[0] * Math.cos(e) * Math.sin(a * D), y = BALL[1] * Math.sin(e), z = BALL[2] * Math.cos(e) * Math.cos(a * D) - 0.005, l = Math.hypot(x, z) || 1; return [x + (0.2 * up * x) / l, y + 0.97 * up, z + (0.2 * up * z) / l]; };
const PEAKS = [-54, -36, -18, 0, 18, 36, 54], GEM = "#eef4ff";

export const isBand = (a) => NAMED.test(a.name ?? "") && a.on === "head" && a.shapes?.[0]?.shape === "curve" && !isLoop(a);

export const isLoop = (a) => (a.on === "head" || a.on === "crown") && !!a.shapes?.some((s) => { if (s.shape !== "curve" || s.points.length < 7) return false; const p = s.points[0], q = s.points[s.points.length - 1], wide = (e) => Math.max(...s.points.map((v) => v[e])) - Math.min(...s.points.map((v) => v[e])); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.03 && wide(0) > 0.15 && wide(2) > 0.15; });

export function tiaras(t, R) {
  if (!Array.isArray(t.also) || !t.also.some((a) => a?.like === "crown" && NAMED.test(a.name ?? ""))) return t;
  const on = onto(!!t.hair), ways = [-104, -78, -52, -26, 0, 26, 52, 78, 104];
  return { ...t, also: t.also.map((a, i) => {
    if (a?.like !== "crown" || !NAMED.test(a.name ?? "")) return a;
    const { like, size, at, tone2, tone3, ...rest } = a, A = R.of(a, `also[${i}]`), k = A.num("size", 1, 0.5, 2), g = 0.55 + 0.6 * k, up = (w) => k * (0.018 + 0.034 * Math.cos(w * D * 1.5) ** 2), stone = { tone: A.tone("tone3", null) ? tone3 : GEM, matter: "glass" }, band = A.tone("tone2", null) ? { tone: tone2 } : {}; for (const w of ["like", ...Object.keys(rest)]) A.got(w);
    const scallops = PEAKS.flatMap((w, j) => [on(w, up(w)), ...(j + 1 < PEAKS.length ? [on((w + PEAKS[j + 1]) / 2, 0.3 * up(w))] : [])]);
    return { matter: "metal", ...rest, on: "head", shapes: [{ shape: "curve", points: ways.map((w) => on(w)), r: 0.0032, ...band }, { shape: "curve", points: [on(-72), ...scallops, on(72)], r: 0.0022 }, ...PEAKS.map((w) => ({ shape: "ball", at: on(w, up(w) + 0.003), r: 0.0042 + 0.0022 * k, ...stone })), { shape: "ball", at: on(0, 0.014), r: [0.0065 * g, 0.0085 * g, 0.005 * g], ...stone }] };
  }) };
}

;$run.rule=2;$module("avatar/tiara.js",$m,{});
