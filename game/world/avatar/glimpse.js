import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./glimpse.js";$run.rule=3;




import { TALL, TOPS } from "./outline.js";
import { CLOTHTONE, HAIRTONE, LEVELS, ownTone, suited, tone8, worn as asWorn } from "./guard.js";
import { asCalled, CALLED, plain, WEARS } from "./names.js";
export { CLOTHTONE, HAIRTONE, LEVELS, SKINTONE } from "./guard.js";
export const schema = { n: "f32[23]" };
export const local = ["n"];

export const PRINTS = ["none", "stripes", "pins", "checks", "dots", "plaid", "speckle", "camo", "flowers", "leopard", "zebra", "stars", "hearts", "argyle", "chevron", "houndstooth", "waves", "scales", "herringbone", "flames", "fade", "dye",  "", "polka", "web", "snake", "tartan"];


export const shared = (kind) => kind === "dots" ? Math.PI * 0.3 ** 2
  : kind === "plaid" ? 11 / 32
  : kind === "speckle" ? 0.65 * Math.PI * 0.16 ** 2
  : /stripes|pins|checks|zebra|chevron|houndstooth|waves|herringbone|dye/.test(kind) ? 0.5 : 0;

export function avatarDye(s, light) {
  const by = s[3] * light;
  return [1 - s[3], by * s[0], by * s[1], by * s[2]];
}

export const capes = (kind) => kind === "flames" || kind === "fade";

export const SLEEVES = { none: -0.03, cap: 0.07, short: 0.15, elbow: 0.265, long: 0.5, hand: 0.6 };

export const UNSAID = { sleeve: SLEEVES.short, top: 0.88, legs: 0.1, skirt: 0.55, cape: 0.35, socks: 0.3 };
const PLATE = { chest: "top", thighs: "legs", feet: "shoes" };
const all = (v) => [].concat(v ?? []), said = (v, words, or) => (typeof v === "number" ? v : (words[v] ?? or)), hex = (v, or) => { const c = tone8(v); return c === null ? or : (c[0] << 16) | (c[1] << 8) | c[2]; };
const mixed = (a, b, k) => [16, 8, 0].reduce((n, at) => n + (Math.round((((a >> at) & 255) ** 2.2 * (1 - k) + ((b >> at) & 255) ** 2.2 * k) ** (1 / 2.2)) << at), 0);

export function glimpse(text, broad = () => 1) {
  let p = null; try { p = JSON.parse(text?.[0] === "=" ? text.slice(1) : text); } catch {}
  if (p === null || typeof p !== "object") return { tall: 1, wide: 1, long: [0, 0, 0], tones: Array.from({ length: 18 }, (_, k) => (k > 1 && (k < 6 || k > 14) ? -1 : 0xb4b4b4)) };
  const by8 = broad(p), said1 = { ...p, wear: all(p.wear).map((w) => { const by = typeof w?.kind === "string" && !WEARS.includes(w.kind) && CALLED.get(plain(w.kind)); return by ? asCalled(w, by, w.kind) : w; }) }, own = asWorn(said1), held = own !== said1; p = own;
  const CLOTH = hex(CLOTHTONE), worn = all(p.wear).filter((w) => w?.kind), wear = worn.filter((w) => !w.under || !worn.some((o) => o.kind === w.kind && !o.under)), hid = all(p.hide), also = all(p.also), last = (kind, so = () => true) => wear.findLast((w) => (w.kind === "plate" ? PLATE[w.on ?? "chest"] : w.kind) === kind && so(w)), tone = (w, or) => { if (!w) return or; const a = hex(w.tone, CLOTH); const k = w.print?.kind; return mixed(a, hex(w.print?.tone, a), w.kind === "cape" && capes(k) ? 1 : shared(k)); }, ends = (w, or) => (w?.kind === "top" && w.hem === "hip" && !held && suited(w) ? LEVELS.crotch : said(w?.hem, LEVELS, or));
  const skin = hex(ownTone(p)),  bare = /^(?:fur|slime|stone|bone|wood|metal|scales|feathers|ice|glow)$/.test(p.skin?.matter) ? skin : CLOTH;
  const top = last("top"), low9 = (w) => ends(w, UNSAID.top) < 0.8,  gown = last("top", (w) => low9(w) && !(w.open > 0.5)) ?? last("top", low9), skirt = last("skirt") ?? gown,  suit = last("top", (w) => said(w.leg, LEVELS, 9) <= 0.5), legs = last("legs") ?? suit, socks = last("socks"), shoes = last("shoes"),  over = last("top", (w) => low9(w) && w.open > 0.5), cape = last("cape") ?? (skirt === over ? undefined : over), low = legs === undefined ? 9 : legs === suit ? said(suit.leg, LEVELS, 9) : ends(legs, UNSAID.legs), high = said(shoes?.top, LEVELS, 0) >= 0.3,  sleeved = (far) => tone(last("top", (w) => said(w.sleeve, SLEEVES, w.like ? SLEEVES.long : UNSAID.sleeve) > far), skin), plated = (on) => wear.findLast((w) => w.kind === "plate" && w.on === on), hips = tone(legs, tone(skirt, bare)), hair = Object.keys(p.hair ?? {}).length ? hex(p.hair.tone, hex(HAIRTONE)) : -1;
  const named = (a) => `${a?.like ?? a?.name}`, hat = also.find((a) => a?.on === "crown" && /\b(?:hat|cap|hood|helm|helmet|beret|beanie|turban|crown)\b/i.test(named(a)) && hex(a.tone, -1) >= 0), headless = hid.includes("head"), head = headless ? hex(also.find((a) => /^(?:head|face)$/.test(a?.on))?.tone, hat ? skin : -1) : skin, beard = p.beard?.length > 0.1 && !headless;
  const hem = skirt ? ends(skirt, UNSAID.skirt) : 9;
  return { tall: (p.body?.tall > 0 ? p.body.tall : TALL) / TALL, wide: ((p.body?.wide > 0 ? p.body.wide : 1) + (p.body?.bulk > 0 ? p.body.bulk : 1)) * by8 / 2,
  long: [skirt ? TOPS[0] - hem : 0, cape ? TOPS[1] - ends(cape, UNSAID.cape) : 0, beard ? 0.02 + p.beard.length : 0],
  tones: [head, head < 0 ? -1 : skin, headless ? -1 : hair, !headless && (p.hair?.length > 0.3 || /\blong\b/.test(p.hair?.like)) && /^(?:none|undefined)$/.test(p.hair?.tie) ? hair : -1, hat ? hex(hat.tone) : -1, hat && /\bhat\b/i.test(named(hat)) ? hex(hat.tone) : -1,
    tone(top, bare), ends(top, UNSAID.top) < 0.97 ? tone(top, bare) : hips, hips, sleeved(0.1), tone(plated("forearms"), sleeved(0.3)), tone(last("gloves"), skin),
     hem >= 0.45 ? (hem < 0.6 ? tone(skirt) : legs || !skirt ? hips : skin) : -1, tone(plated("shins"), low < 0.35 ? hips : high ? tone(shoes) : said(socks?.top, LEVELS, UNSAID.socks) >= UNSAID.socks ? tone(socks, skin) : skin), hid.includes("feet") ? -1 : tone(shoes, tone(socks, skin)), skirt ? tone(skirt) : -1, cape ? tone(cape) : -1, beard ? hex(p.beard.tone, hair) : -1]
     .map((n, k) => (hid.includes(["", "", "trunk", "arms", "legs"][(k / 3) | 0]) ? -1 : n)) };
}

;$run.rule=2;$module("avatar/glimpse.js",$m,{});
