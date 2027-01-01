import{Worker}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./islands.js";$run.rule=3;


import { advance, attach, coefficients, find, islands, joins, DYNAMIC, KINEMATIC } from "./core.js";

let table = null, parent, load, slot, cursors, holders;
let serial = 0, threads = [];
export function release() {
  for (const t of threads) t.terminate();
  threads = []; spawn = close = table = holders = parent = load = slot = cursors = null;
}
let spawn, close;
function add(t=spawn()) {
  const i=threads.length;
  threads.push(t);
  t.onerror=()=>{ if(threads[i]===t)close(true); };
  if(holders)t.postMessage({...holders,i});
}
export function begin(t,worker,stop,current,blocks,a,m,n,jobs,fields) {
  spawn=worker; close=stop;
  add(t);
  const [body,touch,work]=current.map((b,i)=>{
    if(b===blocks[i])return b;
    new Uint8Array(blocks[i]).set(new Uint8Array(b));
    return blocks[i];
  });
  const buf=blocks[3];
  let at = fields*8;
  const list = (length) => { const v = new Int32Array(buf,at,length); at += length*4; return v; };
  table = { words:new Float64Array(buf,0,fields), counts:list(6*jobs), ready:list(n), claims:list(jobs), cuts:list(3*(jobs+1)),
    act:list(a), all:list(a), map:list(m), order:list(m), first:list(m), last:list(m) };
  parent = new Int32Array(a); load = new Float64Array(a);
  slot = new Int32Array(a); cursors = table.counts;
  holders = {body,touch,work,table};
  attach(body,touch,work);
  t.postMessage({...holders,i:0});
}
function cutsOf(S, n, lists, swift) {
  const A=S.mA,B=S.mB, {act,all,kind,na,nall,nm}=S;
  
  
  const speed = swift >= 0;
  islands(speed ? S.isl : parent, speed ? DYNAMIC : KINEMATIC);
  let floor=-1;
  for (let k=0;k<nall;k++) {
    const i=all[k]; load[i]=0; slot[i]=0;
    if (!speed) continue;
    
    
    parent[i]=S.isl[i];
    if (S.hi[i]>swift) {
      const r=find(S.isl,i);
      if (S.hi[i]>S.hi[r]) S.hi[r]=S.hi[i];
    }
    if (kind[i]===KINEMATIC) { slot[i]=floor; floor=i; }
  }
  
  
  while (floor>=0) {
    const i=floor; floor=slot[i]; slot[i]=0;
    for (let p=S.mOf[i];p;p=S.mNext[p-1]) {
      const other=(p&1 ? B : A)[(p-1)>>1];
      if (kind[other]>=KINEMATIC) joins(i,other,parent);
    }
  }
  let cost=0, groups=0;
  for(let k=0;k<nall;k++) {
    const i=all[k];
    if (kind[i]<=1) continue;
    
    const r=parent[i]=find(parent,i);
    if (!load[r]++) groups++;
    cost++;
  }
  if (groups<2) return 0;
  n=Math.min(groups,n);
  for(let m=0;m<nm;m++) {
    const k=kind[A[m]]>1?A[m]:B[m];
    
    
    if(kind[k]>1) { const w=1+S.mN[m]; load[parent[k]]+=w;cost+=w; }
  }
  let along=0;
  
  
  const links=S.joints?.links;
  if (links?.m) {
    for (let k=0;k<links.m;k++) {
      const j=links.list[k],a=links.a[j],b=links.b[j];
      slot[kind[a]>1?parent[a]:a]=slot[kind[b]>1?parent[b]:b]=-1;
    }
    for(let m=0;m<nm;m++) {
      const a=A[m],b=B[m];
      if(kind[a]<=1 && slot[a]===-1 && kind[b]>1)slot[parent[b]]=-1;
      if(kind[b]<=1 && slot[b]===-1 && kind[a]>1)slot[parent[a]]=-1;
    }
    for(let k=0;k<nall;k++){const i=all[k];if(slot[i]===-1)along+=load[i];}
    if(along===cost)return 0;
  }
  
  for(let k=0;k<nall;k++) {
    const i=all[k];
    if (slot[i]===-1) { slot[i]=0; continue; }
    if (load[i] > 0) { slot[i]=Math.floor((along+load[i]/2)*n/cost); along+=load[i]; }
  }
  const cut=table.cuts;
  cut.fill(0,0,3*(n+1));
  for(let k=0;k<nall;k++) {
    const i=all[k];
    slot[i]=kind[i]>1?slot[parent[i]]:0;
    if(kind[i]>1) cut[slot[i]*3+4]++;
  }
  for(let k=0;k<na;k++)cut[slot[act[k]]*3+3]++;
  for(let m=0;m<nm;m++)cut[slot[kind[A[m]]>1?A[m]:B[m]]*3+5]++;
  for(let i=0;i<n;i++) {
    const j=3*i, q=i*6;
    cut[j+3]+=cut[j]; cut[j+4]+=cut[j+1]; cut[j+5]+=cut[j+2];
    cursors[q]=cut[j]; cursors[q+1]=cut[j+1];
    cursors[q+2]=cursors[q+3]=cursors[q+4]=cursors[q+5]=cut[j+2];
  }
  for(let k=0;k<na;k++){const i=act[k];table.act[cursors[6*slot[i]]++]=i;}
  for(let k=0;k<nall;k++){const i=all[k];if(kind[i]>1)table.all[cursors[6*slot[i]+1]++]=i;}
  for(let k=0;k<(lists?4:2);k++){
    const from=k===0?null:k===1?S.order:k===2?S.first:S.last;
    const to=k===0?table.map:k===1?table.order:k===2?table.first:table.last;
    for(let t=0;t<nm;t++){
      const m=from?from[t]:t;
      const i=kind[A[m]]>1?A[m]:B[m];
      to[cursors[6*slot[i]+2+k]++]=m;
    }
  }
  return n;
}






export function drain(rows,epoch,n,worker) {
  const step = worker ? -1 : 1;
  
  
  let j = worker ? n-1-Math.floor((worker-1)*(n-1)/rows.ready.length) : 0;
  let count=0;
  for(let k=worker ? 1 : 0;k<n;k++) {
    if(Atomics.load(rows.claims,j)===epoch && take(rows,epoch,j)) count++;
    j += step;
    if(j===0)j=n-1;
  }
  return count;
}
function take(rows, epoch, job) {
  const claims=rows.claims;
  if(Atomics.compareExchange(claims,job,epoch,-epoch)!==epoch) return false;
  let done=-2147483648;
  try {
    const f = rows.words;
    if(f[11])coefficients(rows.cuts[job],rows.cuts[job+1],f,rows.counts,6*job);
    else advance(f[0],f[1],f[2],rows,job);
    done=0;
  } finally {
    Atomics.store(claims,job,done);
    Atomics.notify(claims,job);
  }
  return true;
}

export function divide(S,step,want,tally) {
  const cores=Worker.nativeCores;
  if(!(cores>=2))return false;
  if(!holders)return false;
  if(holders.body!==S.x.buffer || holders.touch!==S.mA?.buffer || holders.work!==S.mH?.buffer){
    close(); return false;
  }
  const {words:f,ready,claims}=table;
  let waiting=0;
  for(let i=0;i<threads.length;i++) waiting+=Atomics.load(ready,i);
  if(!waiting)return false;
  const coresNow=Math.min(cores,want,waiting+1), jobs=Math.min(claims.length,want*want);
  
  
  const n=tally?Math.min(jobs,S.nm):cutsOf(S,jobs,!!step[7],step[10]);
  if(!n)return false;
  f.set(step);
  if(tally)for(let j=0;j<=n;j++)table.cuts[j]=Math.floor(S.nm*j/n);
  serial = serial===2147483647?1:serial+1;
  const cut=table.cuts;
  let tasks=0, here=0, retire=false;
  for(let j=0;j<n;j++) {
    const k=j*3;
    if(tally || !j || cut[k+3]>cut[k] || cut[k+4]>cut[k+1] || cut[k+5]>cut[k+2]){
      tasks++;
      Atomics.store(claims,j,serial);
    }
  }
  try {
    for(let i=0,left=Math.min(coresNow,tasks)-1;i<threads.length&&left;i++) if(Atomics.exchange(ready,i,0)) {
      try { threads[i].postMessage(serial*claims.length+n-1); left--; } catch { retire=true; }
    }
    
    
    try { while (!tally && threads.length+1 < Math.min(cores,want,tasks)) add(); }
    catch { retire=true; }
    here=drain(table,serial,n,0);
  } finally {
    for(let j=0;j<n;j++) {
      Atomics.compareExchange(claims,j,serial,0);
      if(Atomics.load(claims,j)===-serial) Atomics.wait(claims,j,-serial);
    }
  }
  for(let j=0;j<n;j++) if(Atomics.load(claims,j)) throw Error("A physics substep did not finish");
  if(tally) {
    tally.fill(0);
    for(let j=0;j<n;j++){
      const i=6*j, m=cut[j];
      tally[0]+=cursors[i]; tally[1]+=cursors[i+1];
      
      if(cursors[i+2] || (m && S.key[m]<S.key[m-1]))tally[2]=1;
      tally[3]|=cursors[i+3]; tally[4]+=cursors[i+4];
      if(cursors[i+5]>tally[5])tally[5]=cursors[i+5];
    }
    S.prepared=(S.prepared||0)+tasks-here;
  } else S.helped=(S.helped||0)+tasks-here;
  if(retire)close(true);
  return true;
}


;$run.rule=2;$module("physics/islands.js",$m,{});
