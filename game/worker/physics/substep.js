import {attach} from "./core.js";
import {drain} from "./islands.js";
let rows, slot;
onmessage = ({data}) => {
  if (typeof data === "number") {
    const n=rows.claims.length;
    drain(rows,Math.floor(data/n),data%n+1,slot+1);
  } else {
    rows=data.table; slot=data.i;
    attach(data.body,data.touch,data.work);
  }
  Atomics.store(rows.ready,slot,1);
};

