import{files}from"../../../spawn/device/worker.mjs";



import { read, figure, dressed, overOf, notOne, shares, asStored } from "./person.js";
import { heldBy, wideAt } from "./hold.js";
import { standsAside, waistOf } from "./stances.js";
import { handRows } from "./grasp.js";
import { hangs, moves, rests } from "./rests.js";
import { places, heldAt } from "./places.js";
import { headText, bodyText } from "./headtext.js";
import { spinsOf, spunOf } from "./spun.js";
import { factsOf, farAt, holds, piecesOf, storeSays } from "./packs.js";
import { saidOf } from "./pieces.js";
let plain = null, rows = null;

const bare = (w) => { if (typeof w?.cut !== "function") return w; const { cut, ...is } = w; return is; }, crosses = (P) => (P.raw.wear.some((w) => typeof w?.cut === "function") ? { ...P, wear: P.wear.map(bare), told: P.told.map(bare), raw: { ...P.raw, wear: P.raw.wear.map(bare) } } : P);

const says = (data) => { let threw = true; try { const is = answers(data); threw = false; return is; } finally { if (threw) postMessage({ n: data.n, is: null, threw }); } };

const far = (() => { try { return typeof files.bytes === "function"; } catch { return false; } })();
const whole = async (data) => {
  for (;;) {
    const is = says(data), P = is.is?.P; if (!P) return is; const asks = (w) => files.bytes(farAt(w)).then((b) => storeSays(w, (b?.length && saidOf(b.slice().buffer)?.W) || null)).then(() => true, () => false);
    for (let list; (list = piecesOf(P).filter((w) => factsOf(w) === undefined)).length !== 0; ) if ((await Promise.all(list.map(asks))).includes(false)) break;
    const has = holds(P); if (Object.keys(has).some((w) => data.holds?.[w] === undefined)) { data = { ...data, holds: { ...data.holds, ...has } }; continue; }
    return { ...is, store: Object.fromEntries(piecesOf(P).filter((w) => factsOf(w) !== undefined).map((w) => [w, factsOf(w)])) };
  }
};
onmessage = (e) => (far ? whole(e.data).then((is) => postMessage(is)) : postMessage(says(e.data)));

const drawnBy = (own, overs, worn, dry) => {
  const base = dressed(own, [], [], null, dry), text = dressed(own, overs, worn, null, dry); if (text === base || overs.length) return text; const { put, ...is } = JSON.parse(text.slice(1)); if (put.cap || put.gloves) return text;
  const { put: _, ...was } = JSON.parse(dressed(own, [], ["", 0], null, dry).slice(1)), all = (t) => JSON.stringify({ also: [], wear: [], ...t }); return all(is) === all(was) ? base : text;
};
const answers = (data) => {
  const { n, hands, own, list, worn, grips, dry, beside, how, holds, says, place, held, drawn, heads } = data; if (hands) return { n, is: { hands: (rows ??= handRows()) } };
  const asRead = (text) => {  const P = asStored(read(text, how), (w) => holds?.[w] === 0); if (holds) P.holds = holds; return P; };
  
  let text = drawn ?? (beside ? drawnBy(own, list, worn, dry) : dressed(own, list, worn, grips, dry)), P = asRead(text); if (grips && beside) { if (drawn === undefined && heldBy(P, 1).length + heldBy(P, -1).length !== 0) P = asRead((text = dressed(own, list, worn, grips, dry))); else P.grips = grips; }
  const who = figure(P, how);
  if (place) return { n, is: places(who, (plain ??= figure(read("{}"), how)), P, ...place) };
  
  if (held) { const g = P.grips?.find(([side]) => side === held[0])?.[1]; return { n, is: g ? heldAt(P, who.sk, held[0], g, held[1]) : null }; }
  const O = !says?.own ? null : own === text ? P : read(own, how), said = says && {  aside: [...(O?.aside ?? []), ...(says.stands ? standsAside(P, who, waistOf(who.sk, wideAt(P, who.sk, 0.4))) : [])], own: O && (O === P ? who : figure(O, how)).unread.filter((w) => !O.aside.some(([, why]) => w.endsWith(`: ${why}`))), list: says.list.map((s) => { const o = overOf(s); return [o?.name ?? "", o === null ? [notOne(s)] : read(JSON.stringify({ ...o, whole: typeof o.whole === "boolean" ? undefined : o.whole, says: P.raw.says, name: P.raw.name, face: { kind: P.raw.face?.kind, age: P.raw.face?.age, ...o.face } })).unread]; }) };
  
  
  const at = rests(P, who), tones = who.glance.tones, turns = spunOf(who.things ?? []), { things: _things, stands: _stands, ...stood } = who;
  return { n, said, is: { drawn: text, headed: headText(text, heads === false), bodied: bodyText(text), P: crosses(P), who: stood, rests: at, key: String.fromCharCode(...new Uint16Array(at.buffer)), moves: moves(P, who), hang: hangs(P, who), ...(turns.length && { spins: spinsOf(who.sk, turns) }), hues: [...shares(tones, [0, 1, 2, 3, 7]), ...shares(tones, [4, 5, 6])] } };
};

postMessage({ began: true, by: self.location.href });
