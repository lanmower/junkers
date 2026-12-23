

import { womanOf, young } from "./necks.js";
import { plainlyGrown } from "./person.js";
export function builtAs(how, P) { if (!how.grown) return how; const { grown, woman, man, ...all } = how; return young(P) ? all : { ...all, ...((plainlyGrown(P.raw ?? P) ? (womanOf(P) ? woman : man) : null) ?? grown) }; }

export const broadAs = (how = {}) => (said) => { const { wide = 1, bulk = 1 } = builtAs(how, { ...said, body: said.body ?? {}, raw: said }); return (wide + bulk) / 2; };
