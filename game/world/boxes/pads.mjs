import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./pads.mjs";$run.rule=3;


export const PAD = 1024, pads = [null, null], PEN = { font: null, joined: false };
export function pen(k, wide, high) {
  let p = pads[k];
  if (p !== null && p.canvas.width === wide && p.canvas.height === high) { p.setTransform(1, 0, 0, 1, 0, 0); p.clearRect(0, 0, wide, high); return p; }
  
  if (p === null) p = pads[k] = new OffscreenCanvas(wide, high).getContext("2d", { willReadFrequently: true }); else { p.canvas.width = wide; p.canvas.height = high; }
  p.fillStyle = p.strokeStyle = "#fff"; p.lineJoin = "miter"; p.miterLimit = 4; if (k === 0) { PEN.font = null; PEN.joined = false; } return p;
}


export class Queue {
  first = null; last = null;
  push(cell) {
    cell.next = null;
    if (this.last) this.last.next = cell; else this.first = cell;
    this.last = cell;
  }
}


export function inks(owed, read, most) {
  for (; owed.first && most > 0; most--) {
    const first = owed.first;
    let end = first, wide = 0, high = 0;
    do {
      end.x = wide;
      wide += end.wide;
      if (end.high > high) high = end.high;
      end = end.next;
    } while (end && wide + end.wide <= PAD);
    const p = pen(0, wide, high);
    for (let o = first; o !== end; o = o.next) o.draws(p, o.x);
    
    let d; try { d = p.getImageData(0, 0, wide, high).data; } catch { break; }
    const D = new Uint32Array(d.buffer, d.byteOffset, wide * high);
    owed.first = end;
    if (!end) owed.last = null;
    for (let o = first; o !== end; o = o.next) o.takes(D, o.x, wide);
    
    read(D, wide); d.buffer.transfer?.(0);
  }
}


export function colors(D, o, W, wide, high, solid = false, y0 = 0, all = high) {
  const side = wide + 2, top = +(y0 === 0), to = new Uint8Array(4 * side * (top + high + +(y0 + high === all))), T = new Uint32Array(to.buffer);
  for (let y = 0; y < high; y++) {
    let k = o + y * W, q = (top + y) * side + 1; if (solid) { T.set(D.subarray(k, k + wide), q); continue; }
    for (let x = 0; x < wide; x++, k++, q++) { const w = D[k], a = w >>> 24; T[q] = a === 255 ? w : a === 0 ? 0 : (((w & 255) * a + 127) / 255) | ((((w >>> 8) & 255) * a + 127) / 255 << 8) | ((((w >>> 16) & 255) * a + 127) / 255 << 16) | (a << 24); }
  }
  return to;
}

;$run.rule=2;$module("boxes/pads.mjs",$m,{});
