import{Worker}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./reader.js";$run.rule=3;

import { dry } from "./who.js";

export const outfit = (own, list, g, dries, says) => ({ own, list, worn: g?.worn, grips: g?.grips, dry: dries || undefined, beside: true, says });

export const cardJob = (who, own) => outfit(own, [], undefined, dry({ player: who }, ["", who.person || ""]), who.person ? null : { own: true, stands: true, list: [] });
const begun = (here) => new Worker("avatar/reads.js", here ? { apart: true } : { apart: true, once: "n" });
let is = null, job = null, said = [];


export const begins = () => { if (is !== null) return; is = begun(false); is.onmessage = (e) => said.push(e); is.onerror = (e) => { is = job = null; said = []; if (!e.lineno) e.preventDefault(); }; };

export const asksAhead = (who, own) => {
  if (job !== null) return; begins();
  job = cardJob(who, own); is.postMessage({ ...job, heads: false, how: {}, n: 0 });
};

export const readerOf = (here) => { if (here) is?.terminate(); const all = here ? [begun(true), [], null] : [is ?? begun(false), said, job]; is = job = null; said = []; return all; };

;$run.rule=2;$module("avatar/reader.js",$m,{});
