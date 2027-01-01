import{detail,gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./forge.js";$run.rule=3;const $s0=$site("forge.js",406,0);export const detailRange=[.25,1]
import {stock} from "./bodyStock.js"
import {heldView} from "./heldView.js"
import {coachWear,coachTextures} from "./coachWear.js"
export const textures=coachTextures

import {tooling} from "./toolStock.js"
const params=new Float32Array(82*24), blocks=new Uint32Array(1), solids=[]


function castings([name,x,y,z,size,n,mesh]){
 
 
 mesh=mesh.map(a=>{
  if(a[6]!==2||a[8]!==1)return a
  const band=mesh.find(b=>b[6]===2&&b[8]===2&&b[0]===a[0]&&b[2]===a[2]&&b[3]>=a[3]&&b[5]>=a[5]&&Math.abs(b[1]+b[4]-a[1]-a[4])<.00001)
  if(!band)return a
  const lip=Math.min(a[4]*.85,band[4]-.002),o=a.slice()
  o[1]-=lip;o[4]-=lip
  return o
 })
 
 if(mesh.some(a=>a[8]===7)&&mesh.some(a=>a[8]===5)){
  const pane=mesh.filter(a=>a[8]===7).sort((a,b)=>b[3]-a[3])[0]
  mesh=mesh.filter(a=>a[8]!==5&&(a[8]!==7||a===pane))
  if(pane[6]===1){pane[5]=.232}
 }
 
 const iron=0x392e2d,gold=0xd49a50,steel=0x8c969c
 const boss=(a,b,c,r,h,col,id,bore=0)=>mesh.push([a,b,c,r,h,r,2,col,id,bore])
 if(/^(plumbing|pipe)/.test(name)){
  const big=name.startsWith('plumbing'), [X,,Z,R]=mesh[0], H=big?.9512:1.07
  const bottom=mesh[0][1]-mesh[0][4],floor=H-.334
  mesh[0]=[X,(bottom+floor)/2,Z,R,(floor-bottom)/2,R,2,0x17151b,1]
  for(const a of mesh.slice(1))if(a[0]===X&&a[2]===Z&&a[1]+a[4]>floor){a[9]=.146/a[3]}
  const tip=big?2:5
  mesh[tip]=[X,H-.044,Z,R+.011,.044,R+.011,2,iron,1,.146/(R+.011)]
  boss(X,H-.184,Z,R,.159,iron,1,.146/R)
  boss(X,H+.002,Z,R+.024,.024,gold,2,.161/(R+.024))
  boss(X,H+.013,Z,.167,.022,steel,4,.146/.167)
  for(let i=0;i<8;i++){
   const t=i*Math.PI/4, r=big?.282:.226
   boss(X+r*Math.cos(t),H-(big?.085:.074),Z+r*Math.sin(t),.029,.046,iron,1)
   if(i%2===0)boss(X+.246*Math.cos(t),.501,Z+.246*Math.sin(t),.031,big?.111:.224,gold,2)
  }
  for(const a of mesh.slice(0,big?22:12))if(a[6]===4){
   for(const sign of [-1,1]){
    const d=a[2]+sign*(a[5]-.132),r=a[3]*1.38
    mesh.push([a[0],a[1],d,r,r,.05,4,iron,1],[a[0],a[1],d+sign*.039,r+.011,r+.011,.018,4,gold,2])
   }
  }
  if(big){
   const a=mesh[17];boss(a[0],-.009,a[2],.19,.032,iron,1);boss(a[0],.019,a[2],.143,.024,gold,2)
   boss(a[0],.062,a[2],.064,.041,steel,4)
   mesh.push([a[0],.123,a[2],.195,.034,.035,3,0xb34926,3])
  }
 }
 if(name==='crown'&&mesh.length===25){
  boss(0,.681,0,.136,.024,iron,1);boss(0,.72,0,.077,.036,steel,4)
  for(let i=0;i<12;i++){
   const t=i*Math.PI/6,X=.748*Math.cos(t),Z=.748*Math.sin(t)
   boss(X,.092,Z,.058,.021,iron,1);boss(X,.123,Z,.038,.022,steel,4)
  }
 }
 if(name==='grille'){
  
  mesh=mesh.slice(-1)
  mesh[0][5]=.106
  for(let j=-3;j<=3;j++)mesh.push([0,.107*j,.067,1.17,.019,.018,3,0x685044,1])
  for(const side of [-1,1]){
   for(let j=0;j<6;j++){
    const X=side*(.169+.183*j),Z=.135-.009*j
    mesh.push([X,0,Z,.041,.433,.062,2,0xc18a44,2])
   }
   mesh.push([0,.464*side,.139,1.273,.063,.094,3,iron,1],
    [0,.463*side,.227,1.212,.024,.023,3,gold,2],
    [1.239*side,0,.143,.093,.486,.103,2,0x993929,3])
   for(const Y of [-.407,0,.407])mesh.push([1.237*side,Y,.245,.046,.046,.035,4,steel,4])
   const X=side*.883
   mesh.push([X,-.423,.225,.139,.092,.082,0,iron,1],
    [X,-.558,.318,.163,.172,.054,4,0xba5526,3,.58],
    [X,-.408,.329,.117,.035,.035,3,steel,4])
  }
  mesh.push([0,0,.154,.069,.458,.089,2,iron,1],[0,0,.25,.17,.17,.031,4,gold,2],[0,0,.282,.119,.119,.033,4,iron,1],[0,0,.314,.067,.067,.031,4,steel,4])
 }
 if(/^intake/.test(name)){
  mesh.push([0,0,.116,.627,.627,.085,4,iron,1,.816],[0,0,.195,.555,.555,.031,4,0xb88749,2,.902])
  for(let j=0;j<8;j++)mesh.push([.592*Math.cos(j*.785398),.592*Math.sin(j*.785398),.21,.036,.036,.031,4,steel,4])
  for(const a of mesh.slice(3,8)){a[6]=3;a[3]=Math.sqrt(.515*.515-a[1]*a[1]);a[4]=.035}
 }
 
 
 if(/^fin[LR]$/.test(name)){
  const side=Math.sign(x),stock=mesh;mesh=[]
  for(let stage=0;stage<4;stage++){
   const row=stock.slice(15*stage,15*stage+15)
   const [X,Y,Z,W,H,D]=row[6],teal=row[6][7]
   const add=(u,v,w,a,b,c,k,col,id,bore=0)=>mesh.push([X+side*u,Y+v,Z+w,a,b,c,k,col,id,bore,stage])
   for(let j=0;j<5;j++){
    const [u,v,w,a,b,c]=row[3*j]
    const dx=(u-X)*side,dy=v-Y,dz=w-Z
    add(dx,dy,dz,.125,.084,c-.058,0,teal,3)
    add(dx,dy,dz+c-.042,.157,.087,.091,0,iron,1)
    add(dx,dy,dz+c+.042,.146,.075,.036,4,0xc48642,2)
    add(dx,dy,dz-c+.022,.157,.083,.095,0,iron,1)
    add(dx+.122,dy,dz-.035,.022,.043,c*.49,0,0x1b2428,1)
    add(dx+.146,dy+.036,dz-.035,.035,.018,c*.5,0,0x477d78,3)
   }
   const root=stage===0,tip=stage===3
   const r=root?.247:tip?.122:.158,L=D*.69
   add(.02,0,-L,.205,r,r,3,iron,1)
   add(.209,0,-L,.052,r*.86,r*.86,3,gold,2,.58)
   add(.216,0,-L,.061,r*.4,r*.4,3,steel,4)
   add(.188,0,L,.084,.103,.103,3,iron,1)
   add(.272,0,L,.024,.066,.066,3,gold,2)
   add(.214,0,0,.033,.033,L-.064,4,steel,4)
   add(.214,0,-L*.31,.062,.062,L*.49,4,0x83462a,2)
   for(const t of [-.67,.15])add(.214,0,L*t,.077,.077,.035,4,gold,2)
   if(root){
    add(-.12,-.17,0,.19,.104,D*.94,0,iron,1)
    for(let j=0;j<8;j++){const a=j*Math.PI/4;add(.264,.16*Math.cos(a),-L+.16*Math.sin(a),.02,.022,.022,3,steel,4)}
   }
   if(tip){add(.12,.254,-.115,.181,.061,.528,0,iron,1);add(.12,.31,-.115,.148,.027,.457,0,gold,2)}
  }
 }
 const originalCount=mesh.length
 if(name==='cab'){
  const round=originalCount>30,base=mesh[round?3:2],h=base[1]-base[4],Z=base[2]
  boss(0,h-.032,Z,.39,.054,iron,1);boss(0,h-.099,Z,.31,.029,gold,2);boss(0,h-.143,Z,.227,.027,steel,4)
  for(const side of [-1,1]){
   const X=side*.614
   mesh.push([X,h+.01,Z,.082,.092,round?.57:.945,0,iron,1],[X,h-.077,Z,.043,.028,round?.54:.912,0,gold,2])
   for(const t of [-1,0,1])boss(X,h-.114,Z+t*(round?.42:.74),.055,.036,steel,4)
  }
  for(const t of [-1,1])mesh.push([0,h-.016,Z+t*.475,.595,.055,.062,0,0x89462d,2])
 }
 if(/^(turbine|boiler)/.test(name)){
  const [X,Y,Z,R,,D]=mesh[0]
  for(const side of [-1,1]){
   const z0=Z+side*D*.49
   mesh.push([X,Y,z0,R+.043,R+.043,.095,4,iron,1],[X,Y,z0,R+.061,R+.061,.044,4,gold,2],
    [X,Y-R-.017,z0,R*.65,.088,.137,0,iron,1],[X,Y-R-.103,z0,R*.58,.034,.108,0,steel,4])
   for(const t of [-1,1])boss(X+t*R*.43,Y-R-.146,z0,.053,.04,gold,2)
  }
  for(const t of [-1,1])mesh.push([X+t*R*.32,Y-R-.05,Z,.052,.055,D*.73,4,0xab6536,2])
 }
 const roofStart=mesh.length
 
 
 if(name==='cab'&&originalCount<=30){
  const H=originalCount===10?1.06:1,Z=-.55-z
  const rail=(X,Y,D,W,T,L,col,id)=>mesh.push([X,H+Y,Z+D,W,T,L,0,col,id])
  rail(0,-.069,0,.51,.102,.453,iron,1)
  rail(0,.035,0,.448,.017,.39,0x17141b,1)
  for(let j=-3;j<=3;j++){
   const d=j*.101
   mesh.push([0,H+.078,Z+d,.386,.044,.029,3,0x796358,4])
  }
  for(const sign of [-1,1]){
   rail(sign*.461,.055,0,.056,.073,.45,0xa65a2a,2)
   rail(0,.059,sign*.421,.438,.056,.046,gold,2)
   for(const d of [-.35,0,.35])boss(.463*sign,H+.138,Z+d,.037,.026,steel,4)
   
   for(const d of [-.32,.32])boss(.664*sign,H-.103,Z+d,.067,.184,iron,1)
   mesh.push([sign*.664,H+.076,Z,.039,.039,.374,4,gold,2])
  }
 }
 if(name==='prow'){
  
  for(const a of mesh.slice(2,5)){
   const u=(a[2]+.18)/1.36,k=Math.sqrt(1-u*u)
   a[1]=.395;a[3]=.84*k+.04;a[4]=.53*k+.04;a[5]=.042;a[7]=iron;a[8]=1
   for(const sign of [-1,1]){
    const X=sign*a[3]*.62,Y=.395+a[4]*.789
    mesh.push([X,Y,a[2],.054,.054,.055,4,gold,2])
   }
   boss(0,.395+a[4],a[2],.041,.025,steel,4)
  }
  for(const sign of [-1,1]){
   mesh.push([sign*.783,.482,-.129,.046,.046,.724,4,iron,1],
    [sign*.781,.516,-.129,.026,.026,.723,4,gold,2])
   for(const d of [-.83,.55])mesh.push([sign*.74,.423,d,.106,.095,.078,3,0xbb723d,2])
  }
 }
 const bins=new Map()
 for(let i=0;i<mesh.length;i++){
  const a=mesh[i],mat=a[8]
  let b=0
  if(/^(lens|lamp)/.test(name))b=mat===7||mat===5?1:(i<2?0:2)
  else if(name==='cab')b=originalCount>30?(i<4?0:i<26?1:2):(i<3?1:i>=5&&i<=8?(a[0]<0?2:3):0)
  else if(name==='cooler')b=i===0?0:i<7?1:a[0]<0?2:3
  else if(name==='bell')b=i===0?0:i<4?1:2
  else if(name==='prow'||name==='bridge')b=i===0?0:mat===7?1:2
  else if(/^boiler/.test(name))b=i===0?0:i<7?1:i<13?2:3
  else if(name==='apron'||name==='grille')b=mat===2?1:0
  else if(/^bottle/.test(name))b=i<6?0:i<8?1:i<=10?i-6:i<66?5+Math.floor((i-11)/11):i<72?10:i<74?11:i<79?12:13
  else if(/^radiator/.test(name))b=i<11?0:1
  else if(/^pipe/.test(name))b=i===0?0:i<6?1:2
  else if(/^bogie/.test(name))b=Math.floor(i/2)
  else if(/^saddle/.test(name))b=i<3?0:i-2
  else if(/^plumbing/.test(name))b=a[2]<0?1:0
  else if(/^turbine/.test(name))b=i===0?0:i<7?1:i<11?2:i<18?3:4
  else if(/^fin/.test(name))b=a[10]
  if(i>=originalCount)b=name==='cab'&&originalCount<=30?1:0
  if(i>=roofStart)b=name==='prow'?2:0
  if(!bins.has(b))bins.set(b,[])
  bins.get(b).push(a)
 }
 if(bins.size===1)return [[name,x,y,z,size,n,mesh]]
 return [...bins.values()].map(group=>{
  const mid=[0,1,2].map(k=>(Math.min(...group.map(o=>o[k]-o[k+3]))+Math.max(...group.map(o=>o[k]+o[k+3])))/2)
  const local=group.map(o=>o.map((v,i)=>i<3?v-mid[i]:v))
  const r=Math.max(...local.map(o=>Math.hypot(...mid.map((_,k)=>Math.abs(o[k])+o[k+3]))))
  const span=Math.min(size,2.06*r)
  const target=Math.min(176,Math.max(40,Math.round(n*span/size*1.14/4)*4))
  return [name,x+mid[0],y+mid[1],z+mid[2],span,target,local]
 })
}
const cabins=stock.map(list=>list.flatMap(castings).map(([name,x,y,z,size,n,mesh])=>{
 if(/hip[LR]$/.test(name))mesh=mesh.map(o=>o.map((v,i)=>i>=3&&i<=5?v*.62:v))
 const start=solids.length/12
 for(const [a,b,c,w,h,d,s,col,id,bore=0] of mesh)solids.push(a,b,c,s,w,h,d,id,(col>>16)/255,((col>>8)&255)/255,(col&255)/255,bore)
 return {name,x,y,z,size,n,start,count:mesh.length,aft:/^(firebox|cab|exhaust|radiator|saddle|boiler)/.test(name)&&z<.15,optic:/^(lens|lamp)/.test(name)}
}))





const atlasCells=21504*64
const banks=tooling.map((mesh,kind)=>{
 if(kind===3){
  mesh=mesh.slice()
  for(const side of [-1,1]){
   mesh.push([side*.302,0,0,.078,.154,.154,3,0x442c29,1],
    [side*.373,0,0,.033,.135,.135,3,0xb27435,2,.43],
    [side*.411,0,0,.038,.089,.089,3,0x7c8485,4,.62],
    [side*.445,0,0,.012,.092,.092,3,0x492f24,1,.62],
    [side*.464,0,0,.018,.114,.114,3,0xdf9245,2,.63],
    [side*.482,0,0,.006,.096,.096,3,0xffcd7e,2,.74])
   for(let j=0;j<6;j++){
    let y=.109*Math.sin(j*Math.PI/3),z=.109*Math.cos(j*Math.PI/3)
    mesh.push([side*.411,y,z,.015,.016,.016,3,0xd89f5d,2])
   }
  }
 }
 if(kind===4){
  mesh=mesh.filter(a=>!(a[6]===0&&a[2]>=.32&&a[4]>=.05))
  for(const x of [-.09,.09]){
   mesh.push([x,-.069,.331,.069,.063,.046,0,0x49352b,1],
    [x,-.086,.37,.076,.036,.036,3,0x778084,4],
    [x,-.127,.357,.072,.013,.045,0,0x281f20,1],
    [x,-.031,.355,.063,.023,.027,0,0xbd7a33,2],
    [x,.001,.296,.053,.018,.044,0,0x9c4827,3])
   for(const side of [-1,1])mesh.push([x+side*.041,-.067,.402,.012,.012,.008,4,0xe1aa55,2])
  }
 }
 const first=solids.length/12
 for(const [a,b,c,w,h,d,s,col,id,bore=0] of mesh)solids.push(a,b,c,s,w,h,d,id,(col>>16)/255,((col>>8)&255)/255,(col&255)/255,bore)
 return [first,mesh.length]
})

const seats=[]
export function pressLinks(links){
 if(!ready)return
 let work=dispatch/64,old=work
 
 
 let large=2,small=8
 const occupied=new Set()
 for(const p of links){
  if(p.impostor>=6||!p.rivets)continue
  const big=p.rivets.cells>10816,i=p.linkSeat
  if(i>=(big?2:8)&&i<(big?8:18)&&!occupied.has(i)){occupied.add(i)}else p.linkSeat=-1
 }
 for(const p of links){
  if(!p.rivets)continue
  const kind=p.impostor,gate=kind>=6,big=p.rivets.cells>10816,last=gate?2:big?8:18
  let i=gate?kind-6:p.linkSeat
  if(i===-1){
   if(big){while(occupied.has(large))large++;i=large++}
   else{while(occupied.has(small))small++;i=small++}
   p.linkSeat=i
  }
  if(i>=last){p.rivets.die=0;continue}
  const a=p.captureVector,dist=Math.max(.0001,Math.hypot(...a)),scale=p.size.y
  const n=Math.round(Math.sqrt(p.rivets.cells)),slot=64+i,b=slot*24
  const slope=Math.min(1.65,scale/dist),prev=seats[i]
  const X=a[0]/dist,Y=a[1]/dist,Z=a[2]/dist
  p.rivets.die=slot
  if(prev&&prev.p===p&&prev.kind===kind&&prev.n===n&&prev.epoch===23&&prev.buf===params&&prev.X*X+prev.Y*Y+prev.Z*Z>(gate?.9998:.9991)&&Math.abs(prev.slope-slope)<(gate?.033:.07))continue
  seats[i]={p,kind,n,epoch:23,buf:params,X,Y,Z,slope}
  const az=Math.atan2(X,Z),ca=Math.cos(az),sa=Math.sin(az),ce=Math.hypot(X,Z)
  const offset=14304*64+Math.min(i,8)*43712+Math.max(0,i-8)*11072
  params.set([...banks[kind],n,1,X,Y,Z,0,ca,0,-sa,slope,-sa*Y,ce,-ca*Y,1/Math.sqrt(1-.24*slope*slope),0,0,0,100,0,n,0,offset],b)
  appendCoach(slot,work);work+=Math.ceil((n+1)*(n+1)/64)
 }
 if(work>old){blocks[0]=work;dispatch=work*64;publishCoach(work);gpu.writeBuffer(params)}
}

const ranges=new Uint32Array(128)
function appendCoach(slot,first){
 if(!first)ranges[1]=0
 ranges[2+ranges[1]++]=slot*65536+first
}
function publishCoach(count){ranges[0]=count;gpu.writeBuffer(ranges,0,ranges[1]+2)}
export const buffers={dieList:()=>atlasCells*4,dieTotals:()=>64*4,dieStock:new Float32Array(solids),packedCoachJobs:params,packedCoachQueue:()=>21504*4,coachRanges:ranges,packedCoachDone:()=>4,packedCoachHits:()=>atlasCells*16,coachBevels:()=>atlasCells*8,coachCenters:()=>atlasCells*8,packedCoachInk:()=>atlasCells*8}
let submitted=-1
let ready=false,revision=65536,dispatch=0,reset=true
on('gpu',()=>{ready=true;reset=true;gpu.writeBuffer(buffers.dieStock)})
const pieces=[],empty=[]
let stableScale=1,nextScale=0,rest={}




function scissor(q,t,n,base){
 const a=t[base+4],b=t[base+5],c=t[base+6],r=t[base+8],s=t[base+10]
 const u=-t[base+12],v=-t[base+13],w=-t[base+14]
 const d=t[base+11]/t[base+3],span=n/(t[base+3]*t[base+15]),mid=n*.5
 const src=buffers.dieStock,end=(q.start+q.count)*12
 let x0=n,x1=0,y0=n,y1=0
 for(let k=q.start*12;k<end;k+=12){
  const x=src[k],y=src[k+1],z=src[k+2],h=src[k+4]*1.002,j=src[k+5]*1.002,l=src[k+6]*1.002
  const Z=1-d*(a*x+b*y+c*z),D=d*(Math.abs(a)*h+Math.abs(b)*j+Math.abs(c)*l)
  if(Z-D<.01){x0=y0=0;x1=y1=n;break}
  const far=span/(Z+D),near=span/(Z-D)
  const X=r*x+s*z,H=Math.abs(r)*h+Math.abs(s)*l,Y=u*x+v*y+w*z,J=Math.abs(u)*h+Math.abs(v)*j+Math.abs(w)*l
  x0=Math.min(x0,mid+(X-H)*(X<H?near:far));x1=Math.max(x1,mid+(X+H)*(X> -H?near:far))
  y0=Math.min(y0,mid+(Y-J)*(Y<J?near:far));y1=Math.max(y1,mid+(Y+J)*(Y> -J?near:far))
 }
 const x=Math.max(0,Math.floor(x0-.5)),y=Math.max(0,Math.floor(y0-.5))
 const width=Math.max(1,Math.min(n,Math.ceil(x1+.5))-x),height=Math.max(1,Math.min(n,Math.ceil(y1+.5))-y)
 t[base+21]=width;t[base+22]=y*n+x
 return width*height
}
export function forge(hull,cam){const $r=$run.rule,$t=$run.thing;try{
 if(dispatch&&submitted!==blocks[0])reset=true
 
 
 if(reset)seats.length=0
 dispatch=0;submitted=-1
 if(!ready)return
 const m=hull?.livery||0,list=hull?cabins[m]:empty,r=hull?.rotation,wire=!!mainCamera?.eye?.wire
 if(!hull){
  if(!pieces.length&&!reset)return
  $run.rule=2;while(pieces.length){const p=pieces.pop();if(p.at)destroy(p)}
  rest.hull=null;params[20]=0;gpu.writeBuffer(params,0,24);reset=false
  return
 }
 if(time.now>=nextScale||nextScale-time.now>1){
  stableScale=detail<(stableScale===.6?.68:.58)?.6:detail<(stableScale===1?.8:.91)?.79:1
  nextScale=time.now+.65
 }
 
 
 let work=0,dirty=0,extent=0
 const dx0=cam.x-(hull?.at.x||0),dy0=cam.y-(hull?.at.y||0),dz0=cam.z-(hull?.at.z||0)
 if(!reset&&rest.hull===hull&&rest.jobs===params&&pieces.length===list.length&&rest.list===list&&rest.scale===stableScale&&rest.wire===wire&&rest.x===cam.x&&rest.y===cam.y&&rest.z===cam.z&&rest.h===hull.at.x&&rest.k===hull.at.y&&rest.l===hull.at.z&&rest.a===r.x&&rest.b===r.y&&rest.c===r.z)return
 rest.hull=hull;rest.jobs=params;rest.list=list;rest.scale=stableScale;rest.wire=wire
 rest.x=cam.x;rest.y=cam.y;rest.z=cam.z;rest.h=hull.at.x;rest.k=hull.at.y;rest.l=hull.at.z;rest.a=r.x;rest.b=r.y;rest.c=r.z
 const range2=dx0*dx0+dy0*dy0+dz0*dz0
 const long=cam.space===1&&range2>(list.long?81:100)
 const front=dx0*Math.sin(r?.y||0)+dz0*Math.cos(r?.y||0)
 if(hull)hull.faceDetail=range2<(hull.faceDetail?28:21)&&front>(hull.faceDetail?.3:.42)*Math.sqrt(range2)
 const facial=!!hull?.faceDetail
 const rear=!!hull&&range2<(list.rear?32:24)&&front<-(list.rear?.34:.5)*Math.sqrt(range2)
 const macro=!!hull&&range2<(list.macro?56:42)
 if(list.length&&(list.macro!==macro||list.long!==long||list.rear!==rear||list.budget!==stableScale||list.facial!==facial||list.opticsRev!==4)){
  list.macro=macro;list.long=long;list.rear=rear;list.opticsRev=4;list.budget=stableScale;list.facial=facial
  let excess=-Math.floor(224000*stableScale*stableScale*(long?.44:1)/64)
  for(const q of list){
   const base=Math.max(24,Math.round(q.n*stableScale/4)*4)
   q.pixels=rear&&q.aft?Math.min(176,Math.round(q.n*1.18*Math.sqrt(stableScale)/4)*4):facial&&q.optic?Math.min(176,Math.round(q.n*1.47*Math.sqrt(stableScale)/4)*4):base
   excess+=Math.ceil(q.pixels*q.pixels/64)
  }
  while(excess>0){
   let best=null,score=0
   for(const q of list){
    if(q.pixels<=24)continue
    const value=q.pixels*q.pixels/q.n*(rear?(q.aft?.29:q.z>.2?3.2:1.15):facial?(q.optic?.55:q.z<0?1.9:1):1)
    if(value>score){best=q;score=value}
   }
   if(!best)break
   const w=best.pixels;best.pixels-=4
   excess-=Math.ceil(w*w/64)-Math.ceil(best.pixels*best.pixels/64)
  }
 }
 
 let area=0,texels=0
 for(const q of list)if(q.aft){area+=q.size*q.size;texels+=q.pixels*q.pixels}
 hull.aftDensity=area?Math.sqrt(texels/area)*(macro?2:1):104/hull.size.y*(macro?2:1)
 
 const cy=Math.cos(r?.y||0),sy=Math.sin(r?.y||0),cp=Math.cos(r?.x||0),sp=Math.sin(r?.x||0),cr=Math.cos(r?.z||0),sr=Math.sin(r?.z||0)
 $run.rule=2;for(let i=0;i<list.length;i++){
  const q=list[i],size=q.size
  
  const n=q.pixels*(macro?2:1)

  const a=q.x*cr-q.y*sr,b=q.x*sr+q.y*cr,c=sp*b+cp*q.z
  const x=hull.at.x+a*cy+c*sy,y=hull.at.y+b*cp-q.z*sp,z=hull.at.z+c*cy-a*sy
  const dx=cam.x-x,dy=cam.y-y,dz=cam.z-z,xx=dx*cy-dz*sy,zz=dx*sy+dz*cy,yy=dy*cp+zz*sp
  const X=xx*cr+yy*sr,Y=yy*cr-xx*sr,Z=zz*cp-dy*sp
  let p=pieces[i]
  if(p?.at&&p.heldDie===undefined){destroy(p);p=null}
  if(!p?.at)p=pieces[i]=$spawnAt($s0, {at:[cam.space,x,y,z],heldDie:i,passable:true,rotation:[r.x,r.y,r.z],size:[size,size,size],velocity:[0,0,0],color:[.8125,0,0],rivets:{cells:n*n},plateAngle:1})
  if(p.windowSource!==q){
   p.windowSource=q
   const dual=m===0||m===2, sign=q.x<0?-1:1
   const X0=dual?sign*(m===0?.696:.73):0
   p.portView=q.name.startsWith('lens')?[q.x-X0,q.y-[0,0,.59,1.27][m],q.z-[2.15,3.62,1.99,2.26][m],(dual?sign:1)*[.5104,.3078,.3969,.6156][m]]:[0,0,0,0]
  }
  p.at.space=cam.space;p.at.x=x;p.at.y=y;p.at.z=z;p.rotation.x=r.x;p.rotation.y=r.y;p.rotation.z=r.z
  
  
  const dist2=X*X+Y*Y+Z*Z
  const fine=dist2<(p.tight?25:20.25)
  const tight=fine?2:1
  const rowCount=fine?24:11,cols=32*tight
  const yaw=Math.atan2(X,Z)*cols/(2*Math.PI),pitch=(Math.atan2(Y,Math.hypot(X,Z))/Math.PI+.5)*rowCount
  const prev=p.pattern===q&&p.tight===fine?p.plateAngle-1:null
  let view
  if(!fine)view=heldView(prev,yaw,pitch)
  else{
   const old=prev==null?-1:prev>>6
   const row=old>=0&&Math.abs(pitch-old)<.66?old:Math.round(pitch)
   const last=prev&63,d=yaw-last
   const col=old>0&&old<24&&Math.abs(d-64*Math.round(d/64))<.67?last:Math.round(yaw)&63
   view=row*64+(row===0||row===24?0:col)
  }
  
  
  const parallax=Math.min(1.65,size/Math.max(.001,Math.sqrt(dist2)))
  const lens=p.pattern===q&&Math.abs(p.focusStep-parallax*8)<.7?p.focusStep:Math.round(parallax*8)
  
  
  const offset=work*64,count=Math.ceil((n+1)*(n+1)/64),base=i*24
  work+=count
  if(!reset&&params[base+23]===offset&&params[base+2]===n&&p.pattern===q&&p.plateAngle===view+1&&p.tight===fine&&p.focusStep===lens&&p.packedVersion===24&&(!fine||(params[base+4]*X+params[base+5]*Y+params[base+6]*Z)>.99935*Math.sqrt(dist2)&&Math.abs(params[base+11]-parallax)<.05)&&p.castSource===params){
   const cells=wire?1:p.clippedCells
   if(p.rivets.cells!==cells)p.rivets.cells=cells
   continue
  }
  appendCoach(i,dirty)
  dirty+=count;extent=base+24
  p.tight=fine;p.focusStep=lens;p.packedVersion=24;p.castSource=params
  p.pattern=q;p.plateAngle=view+1;p.size.x=p.size.y=p.size.z=size
  const slope=parallax,guard=1/Math.sqrt(1-.24*slope*slope)
  const az=Math.atan2(X,Z),el=Math.atan2(Y,Math.hypot(X,Z)),ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el)
  params[base]=q.start;params[base+1]=q.count;params[base+2]=n;params[base+3]=size
  params[base+4]=sa*ce;params[base+5]=se;params[base+6]=ca*ce;params[base+7]=m
  params[base+8]=ca;params[base+9]=0;params[base+10]=-sa;params[base+11]=slope
  params[base+12]=-sa*se;params[base+13]=ce;params[base+14]=-ca*se;params[base+15]=guard
  params[base+16]=q.x;params[base+17]=q.y;params[base+18]=q.z;params[base+19]=100/hull.size.y
  params[base+23]=offset
  p.clippedCells=scissor(q,params,n,base);p.rivets.cells=wire?1:p.clippedCells
 }
 while(pieces.length>list.length){const p=pieces.pop();if(p.at)destroy(p)}
 if(dirty){
  
  
  revision=revision%16777214+1;params[20]=revision;blocks[0]=dirty
  publishCoach(dirty);gpu.writeBuffer(params,0,extent)
  dispatch=dirty*64
 }
 reset=false;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

const scheduled=()=>dispatch
export const casts=[{label:'Expand changed walker ranges',shader:'expandCoach',count:()=>dispatch/64},{label:'Cast held coach views',shader:'pressDies',count:scheduled},{label:'Finish held coach views',shader:'enamelDies',count:scheduled},{label:'Cache walker bevels',shader:'filterCoach',count:scheduled},{label:'Weld held coach views',shader:'weldDies',count:()=>{submitted=blocks[0];return dispatch}},{label:"Publish opaque hull spans",shader:"publishDieList",count:()=>dispatch?64:0}]
export const shader=`
${coachWear}
struct DieJob { data:vec4f,axis:vec4f,side:vec4f,up:vec4f,offset:vec4f,pad:vec4f }
struct DieSolid { o:vec4f,h:vec4f,dye:vec4f }
var<storage,read> dieStock:array<DieSolid>;
var<storage,read> packedCoachJobs:array<DieJob>;
var<storage,read_write> packedCoachQueue:array<u32>;
var<storage,read> coachRanges:array<u32>;
var<storage,read_write> dieTotals:array<atomic<u32>>;
var<storage,read_write> dieList:array<u32>;
fn publishDieList(i:u32){
 if(i>=coachRanges[1]){return;}
 let part=coachRanges[i+2u]>>16u;if(part>=64u){return;}
 dieList[u32(packedCoachJobs[part].pad.w)]=atomicLoad(&dieTotals[part]);
}
fn expandCoach(i:u32){
 if(i>=coachRanges[0]){return;}
 if(i==0u){packedCoachQueue[0]=coachRanges[0];}
 var lo=0u;var hi=coachRanges[1];
 while(hi>lo+1u){let mid=(lo+hi)/2u;if((coachRanges[mid+2u]&65535u)<=i){lo=mid;}else{hi=mid;}}
 let entry=coachRanges[lo+2u];
 if((entry&65535u)==i&&(entry>>16u)<64u){atomicStore(&dieTotals[entry>>16u],0u);}
 packedCoachQueue[i+1u]=(entry>>16u)*131072u+(i-(entry&65535u))*64u;
}
var<storage,read_write> packedCoachHits:array<vec4f>;
var<storage,read_write> packedCoachInk:array<vec2u>;
var<storage,read_write> packedCoachDone:array<u32>;
fn castReady(model:f32)->bool{
 let head=packedCoachJobs[0];
 return head.axis.w==model&&head.pad.x>0.&&packedCoachDone[0]==u32(head.pad.x);
}
fn diePoint(j:DieJob,id:u32)->vec3f{
 let n=u32(j.data.z);let xy=(vec2f(vec2u(id%n,id/n))+.5)/j.data.z-.5;
 return (xy.x*j.side.xyz-xy.y*j.up.xyz)*(j.data.w*j.up.w);
}
fn pressDies(i:u32){
 if(i/64u>=packedCoachQueue[0]){return;}
 let token=packedCoachQueue[1u+i/64u]+i%64u;let j=packedCoachJobs[token/131072u];let id=token%131072u;let addr=u32(j.pad.w)+id;if(id>=u32(j.data.z*j.data.z)){return;}
 let p=diePoint(j,id);let dir=j.axis.xyz-p*(j.side.w/j.data.w)+vec3f(1e-8);
 var front=-100.;var key=0u;var normal=vec3f(0.);
 for(var u=u32(j.data.x);u<u32(j.data.x+j.data.y);u++){
  let s=dieStock[u];let w=(p-s.o.xyz)/s.h.xyz;let v=dir/s.h.xyz;
  let boxT=(sign(v)-w)/v;let cap=min(boxT.x,min(boxT.y,boxT.z));
  if(cap<=front+.00002||any(abs(w+cap*v)>vec3f(1.0002))){continue;}
  var t=cap;var n=vec3f();
  if(s.o.w<.5){let b=w+v*t;let b2=b*b;let b4=b2*b2;n=b*b4*b4*b4/s.h.xyz;}
  else{
   let a=select(vec3f(0.),select(vec3f(0,1,0),select(vec3f(1,0,0),vec3f(0,0,1),s.o.w>3.5),s.o.w>2.5),s.o.w>1.5);
   let d=v*(1.-a);let q=w*(1.-a);let A=dot(d,d);let B=dot(q,d);let C=dot(q,q)-1.;let disc=B*B-A*C;
   if(disc<0.){continue;}
   let curved=(-B+sqrt(disc))/max(A,1e-20);t=min(t,curved);
   let z=w+v*t;let side=z*(1.-a);
   if(t<=front+.00002||abs(dot(a,z))>1.0002||dot(side,side)>1.001){continue;}
   n=select(side/s.h.xyz,a*sign(v),s.o.w>1.5&&dot(a,abs(z))>.9999);
  }
  if(s.dye.w>0.){
   let axial=select(select(vec3f(0,1,0),vec3f(1,0,0),s.o.w>2.5),vec3f(0,0,1),s.o.w>3.5);
   let radial=1.-axial;let h=(w+v*t)*radial;let r2=s.dye.w*s.dye.w;
   if(dot(h,h)<r2){
    let dv=v*radial;let A=dot(dv,dv);let B=dot(h,dv);
    if(A<1e-14){continue;}
    t-=(B+sqrt(B*B+A*(r2-dot(h,h))))/A;
    let q=w+t*v;if(t<=front+.00002||abs(dot(q,axial))>1.){continue;}
    n=-q*radial/s.h.xyz;
   }
  }
  front=t;key=u;normal=normalize(n);
 }
 // Keep the normal in two exactly representable halfwords, not float bits.
 let oct=pack2x16snorm(normal.xy);
 packedCoachHits[addr]=vec4f(front,f32(key),f32(oct&65535u),f32(oct>>16u)+select(0.,65536.,normal.z<0.));
}
fn enamelDies(i:u32){
 if(i/64u>=packedCoachQueue[0]){return;}
 let token=packedCoachQueue[1u+i/64u]+i%64u;let j=packedCoachJobs[token/131072u];let id=token%131072u;let addr=u32(j.pad.w)+id;if(id>=u32(j.data.z*j.data.z)){return;}
 let hit=packedCoachHits[addr];if(hit.x< -90.){packedCoachInk[addr]=vec2u();return;}
 let s=dieStock[u32(hit.y)];let xy=unpack2x16snorm(u32(hit.z)|(u32(hit.w)<<16u));
 let n=vec3f(xy,select(1.,-1.,hit.w>=65536.)*sqrt(max(0.,1.-dot(xy,xy))));
 let p=(j.offset.xyz+diePoint(j,id)*(1.-hit.x*j.side.w/j.data.w)+hit.x*j.axis.xyz)*j.offset.w;
 var edge=0.;var pit=0.;var cav=0.;let width=i32(j.data.z);
 for(var k=0;k<4;k++){
  let off=array<i32,4>(-3,3,-3*width,3*width)[k];let next=i32(id)+off;
  if(next<0||next>=width*width||abs(next%width-i32(id)%width)>3){continue;}
  let z=packedCoachHits[u32(i32(addr)+off)].x;if(z< -90.){continue;}
  let diff=(z-hit.x)*j.offset.w;
  edge+=saturate((-diff*2.4-5.)/13.);pit+=saturate((diff*2.4-5.)/12.)*saturate((55.-diff*2.4)/24.);
  cav+=saturate((diff-1.7)/4.)*saturate((25.-diff)/12.);
 }
 // Wear follows the actual turned rim, including inner edges of bored collars.
 let point=p/j.offset.w-j.offset.xyz;
 let rel=(point-s.o.xyz)/s.h.xyz;
 var rim=0.;var groove=0.;var tool=0.;
 if(s.o.w>1.5){
  let axis=select(vec3f(0,1,0),select(vec3f(1,0,0),vec3f(0,0,1),s.o.w>3.5),s.o.w>2.5);
  let radial=length(rel*(1.-axis));let along=abs(dot(rel,axis));
  let cap=abs(dot(n,axis));
  let d=select(1.-radial,min(radial-s.dye.w,1.-radial),s.dye.w>0.);
  rim=1.-smoothstep(.008,.095,mix(1.-along,d,cap));
  groove=cap*(1.-smoothstep(.014,.06,abs(d-.123)));
  tool=sin(mix(along,radial,cap)*93.)*.5+.5;
 }else{
  let b=abs(rel);rim=smoothstep(.82,.992,max(min(b.x,b.y),min(b.z,max(b.x,b.y))));
 }
 let coat=coachPatina(p,n,s.dye.xyz*(1.-.103*cav),u32(s.h.w),u32(j.axis.w),edge,pit,vec3f(rim,groove,tool));
 packedCoachInk[addr]=vec2u(pack4x8unorm(vec4f(coat.rgb,clamp((127.5+240.*hit.x/j.data.w)/255.,.004,1.))),pack4x8unorm(vec4f(.5+.5*n,(s.h.w*32.+coat.w*21.)/255.)));
}
var<storage,read_write> coachBevels:array<vec2u>;
var<storage,read_write> coachCenters:array<vec2u>;
fn dieCenter(addr:u32)->vec3f{
 let xyZ=coachCenters[addr];return vec3f(unpack2x16float(xyZ.x),unpack2x16float(xyZ.y).x);
}
fn filterCoach(i:u32){
 if(i/64u>=packedCoachQueue[0]){return;}
 let token=packedCoachQueue[1u+i/64u]+i%64u;
 let j=packedCoachJobs[token/131072u];let id=token%131072u;
 let edge=u32(j.data.z);if(id>=edge*edge){return;}
 let page=u32(j.pad.w);let cell=packedCoachInk[page+id];if(cell.x>>24u==0u){return;}
 // Local lighting receiver belongs to the held print. Rebuild it once
 // per occupied texel instead of six times every draw, even at rest.
 let uv=(vec2f(vec2u(id%edge,id/edge))+.5)/j.data.z-.5;
 let dz=(f32(cell.x>>24u)-127.5)/240.;
 let ctr=(j.side.xyz*uv.x-j.up.xyz*uv.y)*(j.up.w*(1.-dz*j.side.w))+j.axis.xyz*dz;
 coachCenters[page+id]=vec2u(pack2x16float(ctr.xy),pack2x16float(vec2f(ctr.z,0.)));
 let coat=unpack4x8unorm(cell.y);let code=round(coat.a*255./32.);
 let base=coat.rgb*2.-1.;let z=unpack4x8unorm(cell.x).a;
 var sum=base*3.;var weight=3.;var pit=0.;
 let pos=vec2i(i32(id%edge),i32(id/edge));
 for(var k=0;k<9;k++){
  if(k==4){continue;}
  let q=vec2u(clamp(pos+vec2i(k%3,k/3)-1,vec2i(),vec2i(i32(edge)-1)));
  let sample=packedCoachInk[page+q.y*edge+q.x];let other=unpack4x8unorm(sample.y);let h=unpack4x8unorm(sample.x).a;
  pit+=smoothstep(.009,.039,h-z)*(1.-smoothstep(.06,.16,h-z));
  if(h>.002&&abs(z-h)<.045&&round(other.a*255./32.)==code){
   let dir=other.rgb*2.-1.;let w=smoothstep(.25,.85,dot(dir,base))*select(.55,1.,k%2==1);sum+=dir*w;weight+=w;
  }
 }
 let mean=sum/weight;coachBevels[page+id]=vec2u(pack2x16float(mean.xy),pack2x16float(vec2f(mean.z,pit)));
}
fn weldDies(i:u32){
 if(i/64u>=packedCoachQueue[0]){return;}
 // The draw sees the epoch only after the whole pass completes.
 if(i==0u&&packedCoachQueue[1]<64u*131072u){packedCoachDone[0]=u32(packedCoachJobs[0].pad.x);}
 let token=packedCoachQueue[1u+i/64u]+i%64u;let j=packedCoachJobs[token/131072u];
 let id=token%131072u;let n=u32(j.data.z);let stride=n+1u;
 if(id>=stride*stride){return;}
 let xy=vec2u(id%stride,id/stride);
 let hi=min(xy,vec2u(n-1u));let lo=max(xy,vec2u(1u))-1u;
 let top=u32(j.pad.w)+lo.y*n;let bottom=u32(j.pad.w)+hi.y*n;
 let depths=vec4u(packedCoachInk[top+lo.x].x,packedCoachInk[bottom+lo.x].x,packedCoachInk[top+hi.x].x,packedCoachInk[bottom+hi.x].x)>>vec4u(24u);
 // Each top-left corner owns one face. Use the guard row for the count.
 let part=token/131072u;
 if(part<64u&&depths.w!=0u&&all(xy<vec2u(n))){
  let ticket=atomicAdd(&dieTotals[part],1u);
  dieList[u32(j.pad.w)+1u+ticket]=xy.y*n+xy.x;
 }
 if(all(depths==vec4u(0u))){return;}
 let dz=(seamDepth(vec4f(depths),260./j.data.z)-127.5)/240.;
 let off=vec2f(xy)/j.data.z-.5;
 let hit=(j.side.xyz*off.x-j.up.xyz*off.y)*(j.up.w*(1.-dz*j.side.w))+j.axis.xyz*dz;
 packedCoachHits[u32(j.pad.w)+id]=vec4f(hit,dz);
}
`

;$run.rule=2;$module("forge.js",$m,{"game":true});
