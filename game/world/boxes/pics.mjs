import{module as $module,time}from"../../../spawn/core/world.mjs";import{createImageBitmap}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./pics.mjs";$run.rule=3;






export const asks = { bytes: null, nears: () => {}, came: null, lacked: null, held: () => 0 };
import { SIDE } from "./pane.js";
const STORE = /^(\.?\/)?cdn\/[^?]*\.(png|jpe?g|webp|avif|gif)(\?|$)/i, DATA = /^data:[^,]*?(; *base64)?,/i;

const data = (s, base64) => { const is = s.replace(/[^\0-\x7f]+/g, encodeURIComponent).replace(/%([\da-f]{2})/gi, (e, x) => String.fromCharCode(parseInt(x, 16))); return Uint8Array.from(base64 ? atob(is) : is, (c) => c.charCodeAt(0)); };


export const most = { side: SIDE - 2 }; const LADDER = 2048; export const formed = (pic, room) => (pic.lines || pic.ask?.plain !== false || 2 * pic.wide * pic.high <= room ? Infinity : LADDER);


const of = (pic) => { const q = (pic.ask ??= { want: 0, got: 0, holds: 0, tried: 0, side: 0, asking: 0, far: 0, loose: 0, plain: !STORE.test(pic.address.split("#")[0]), bytes: null, given: undefined, lack: false }); q.out ??= new Set(); return q; };

const anew = (pic, bytes) => { const q = pic.ask; if (q === undefined) return; pic.ask = undefined; pic.wide = pic.high = 0; pic.lines = pic.shape = false; of(pic).given = bytes; if (bytes === null) asks.came?.(pic, null); wants(pic, q.want, null); };
const bytesOf = async (pic, q, name) => { const m = DATA.exec(name); if (q.bytes !== null) return q.bytes; if (q.given !== undefined) { const b = q.given; q.given = undefined; return b; } if (!m) return asks.bytes(name, q.plain ? (pic.saved ??= (bytes) => anew(pic, bytes)) : undefined, q.far); return data(name.slice(m[0].length), m[1]); };


export function wants(pic, texels, fit, seen = true) {
  if (!(texels > 0)) return;
  const q = of(pic); if (!seen && !q.want) q.far = Infinity; else if (seen && q.far) { q.far = 0; for (const name of q.out) asks.nears(name); }
  
  if (fit) q.loose = !q.want && !pic.address.includes("?") ? fit : 16; else if (q.loose) q.loose = 16;
  if (texels > q.want) { q.want = texels; goes(pic); }
}

export function again(pic) { const q = pic.ask; if (q === undefined || q.got === Infinity) return; q.got = q.tried = 0; goes(pic); }

const spans = (pic, q, wide, high) => { pic.wide = wide; pic.high = high; if (q.want === Infinity) q.want = Math.max(wide, high) || q.want; };
function sizeOf(pic, q) { const own = Math.max(pic.wide, pic.high), by = Math.max(1, Math.min(q.bytes !== null ? most.side : own, most.side, q.want)) / own; return [Math.max(1, Math.round(pic.wide * by)), Math.max(1, Math.round(pic.high * by))]; }
function goes(pic) {
  const q = of(pic), own = Math.max(pic.wide, pic.high), need = own ? Math.max(...sizeOf(pic, q)) + (q.want === Infinity) : q.loose && !q.tried ? 1 : Math.max(1, Math.round(Math.min(LADDER, q.want)));
  
  if (q.asking || !q.want || q.got >= need || need === q.tried) return;
  const first = !own, side = q.plain || need > Math.min(LADDER, own || LADDER) ? 0 : q.holds >= need ? q.side : (first && !q.tried && q.loose) || Math.max(16, need);
  q.tried = need;
  
  ask(pic, q, side, first).catch((none) => { if (q.holds >= need) { q.got = q.holds; q.tried = 0; return; } q.got = Infinity; if (!q.lack) { q.lack = true; asks.lacked?.(pic, none === 0 ? "no file" : "no picture this device can draw"); } });
  if (first && side && side !== 16) ask(pic, q, 16, true).catch(() => 0);
}
const HAND = 1 << 22, line = new Set(); let making = 0;
export const decodes = () => { for (const w of line) { const n = making + asks.held(); if (n === 0 || n + w.n <= HAND) { line.delete(w); making += w.n; w.begins(); } } };
const turn = (n) => new Promise((begins) => { line.add({ n, begins }); decodes(); });

const solid = (b) => (b[0] === 0xff && b[1] === 0xd8) || (b[0] === 82 && b[1] === 73 && b[8] === 87 && b[9] === 69 && b[12] === 86 && b[13] === 80 && b[14] === 56 && (b[15] === 32 || (b[15] === 88 ? (b[20] & 16) === 0 : b[15] === 76 && (b[24] & 16) === 0)));


function ask(pic, q, s, first) {
  const name = pic.address.split("#")[0], as = s ? name + (name.includes("?") ? "&" : "?") + (s > 0 ? "side=" + s : s) : name; if (q.asking++ === 0) q.since = time.now; q.out.add(as);
  return bytesOf(pic, q, as).then((bytes) => {
    if (pic.ask !== q) return; if (!bytes) throw 0; if (!bytes.length) { if (s) return; throw 1; }
    
    if (s && !pic.wide) spans(pic, q, bytes[0] | (bytes[1] << 8), bytes[2] | (bytes[3] << 8));
    
    
    const tag = !s && q.bytes === null && "<\n\r\t \xEF".includes(String.fromCharCode(bytes[0])) && /<svg[^>]*>/.exec(new TextDecoder().decode(bytes))?.[0];
    if (tag) {
      const px = (word) => +(RegExp(`\\s${word}=["']([\\d.]+)(px)?["']`).exec(tag)?.[1] ?? 0), w = px("width"), h = px("height"), box = /viewBox=["']([^"']+)/.exec(tag)?.[1].trim().split(/[\s,]+/), r = box?.[2] / box?.[3] || 2;
      q.bytes = bytes; pic.lines = true; pic.shape = !w && !h && box !== undefined; const high = h || (w ? w / r : +box?.[3] || 150); spans(pic, q, w || high * r, high);
    }
    
    const laid = q.bytes !== null && sizeOf(pic, q), by = s > 0 ? Math.min(1, s / Math.max(pic.wide, pic.high)) : 1, texels = laid ? laid[0] * laid[1] : Math.ceil(pic.wide * by) * Math.ceil(pic.high * by) || HAND / 4;
    return turn(texels).then(() => (pic.ask === q ? createImageBitmap(new Blob([bytes.subarray(s && 4)], { type: laid ? "image/svg+xml" : "" }), laid ? { resizeWidth: laid[0], resizeHeight: laid[1], premultiplyAlpha: "premultiply" } : { premultiplyAlpha: "premultiply" }) : null)).then((bitmap) => {
      if (bitmap === null) return;
      
      const long = Math.max(bitmap.width, bitmap.height) + (!s && !laid), same = long === q.holds; if (pic.ask !== q || long <= q.got || long < q.holds) { bitmap.close(); return; }
      pic.wide ||= bitmap.width; pic.high ||= bitmap.height; pic.solid = !laid && solid(bytes.subarray(s && 4)); q.holds = long; q.side = s; q.got = long;
      return asks.came?.(pic, bitmap, same);
    }).finally(() => { making -= texels; decodes(); });
  }).finally(() => { q.out.delete(as); if (--q.asking === 0) { if (!pic.wide) q.got = Infinity; goes(pic); } });
}

;$run.rule=2;$module("boxes/pics.mjs",$m,{});
