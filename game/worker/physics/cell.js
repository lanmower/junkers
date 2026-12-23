
import { packTris } from "./celling.js";
const out = { n: 0, tris: null, ids: null, C: 0, first: null, list: null };
onmessage = (e) => {
  const [id, from, side, C] = e.data;
  packTris(from, null, 1e-9, 0, 0, 0, side, C, out);
  const hands = out.n ? [out.tris.buffer, out.first.buffer, out.list.buffer] : [];
  postMessage([id, out.n, out.tris, out.C, out.first, out.list], hands);
};
