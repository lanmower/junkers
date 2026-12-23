import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./fronds.js";$run.rule=3;

function drawPinna(folds=false){
 const sheet=new OffscreenCanvas(256,512),ctx=sheet.getContext('2d')
 if(folds){ctx.fillStyle='#8080ff';ctx.fillRect(0,0,256,512)}
 const spine=y=>128+10*Math.sin(Math.PI*y/512)
 ctx.strokeStyle=folds?'#8080ff':'#8d693f';ctx.lineWidth=7;ctx.lineCap='round'
 ctx.beginPath();ctx.moveTo(128,512);ctx.quadraticCurveTo(148,256,128,35);ctx.stroke()
 for(let i=0;i<6;i++)for(let side of [-1,1]){
  const y=446-i*67+side*5,w=[83,109,110,98,86,63][i],h=23+5*Math.sin(i*.75+side*.52)
  ctx.save();ctx.translate(spine(y),y);ctx.scale(side,1);ctx.rotate(-.35-.065*i+.06*side)
  const g=ctx.createLinearGradient(0,-h,0,h);g.addColorStop(0,'#e2d7b8');g.addColorStop(.49,'#fff9de');g.addColorStop(.52,'#c0ad92');g.addColorStop(1,'#e5c691');ctx.fillStyle=g
  if(folds){
   
   
   const a=.35+.065*i-.06*side, tilt=.08*Math.sin(i*3+side)
   const fold=ctx.createLinearGradient(0,-h,0,h)
   for(const [pos,bend] of [[0,-.46],[.42,-.22],[.5,0],[.58,.22],[1,.46]]){
    const u=side*(Math.sin(a)*bend+Math.cos(a)*tilt),v=Math.cos(a)*bend-Math.sin(a)*tilt
    fold.addColorStop(pos,`rgb(${Math.round(128+127*u)},${Math.round(128+127*v)},255)`)
   }
   ctx.fillStyle=fold
  }
  ctx.beginPath();ctx.moveTo(-3,0);ctx.bezierCurveTo(w*.15,-h,w*.91,-h*1.3,w,-4);ctx.bezierCurveTo(w*1.02,h*.86,w*.46,h*1.27,-3,0);ctx.fill()
  ctx.strokeStyle=folds?'#8080ff':'#a59167';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(w*.45,0,w*.94,-4);ctx.stroke();ctx.restore()
 }
 return sheet
}


export function leafSheet(){
 const atlas=new OffscreenCanvas(256,1024),c=atlas.getContext('2d')
 c.drawImage(drawPinna(),0,0)
 c.drawImage(drawPinna(true),0,512)
 return {thornLeafPair:{source:atlas,cell:[256,512],format:'rgba8unorm'}}
}



export function fronds(g,p,s,l,rand,count,bush=false){
 const start=rand()*6.283
 for(let i=0;i<count;i++){
  const a=start+i*2.4+rand()*.43,x=Math.cos(a),z=Math.sin(a)
  const L=s*(.72+.46*rand()),rise=(i%3===1?.48:.04)+.42*rand(),roll=(rand()-.5)*1.36
  const at=t=>[p[0]+x*L*t,p[1]+L*(rise*t-.32*t*t),p[2]+z*L*t]
  const w=Math.min(.023,L*.025)
  g.color(.405,.064,66);g.tube([p,at(.49),at(1)],[w,w*.62,w*.22],3)
  const pairs=bush?2:s<.49?3:4
  const light=l+.14*rand()+.067*rise
  for(let j=0;j<pairs;j++)for(let sign of [-1,1]){
   const t=.14+.78*j/pairs+sign*.019,base=at(t)
   const A=a+sign*(1.23-.13*j+.13*rand()),cx=Math.cos(A),cz=Math.sin(A)
   const length=L*(.37+.19*rand())*(1-.18*j/pairs),width=length*.29
   const tilt=roll*sign+.26+rand()*.28,bank=rand()*1.4-.7
   const pt=(u,v)=>{
    const d=length*v*Math.cos(tilt),side=(2*u-1)*width
    return [base[0]+d*cx-side*cz,base[1]+length*v*Math.sin(tilt)+side*bank,base[2]+d*cz+side*cx,u,1-v]
   }
   g.roughness(.39);g.color(light+.041*j-.09*rand(),.086+rand()*.034,83+rand()*20)
   g.quad(pt(0,0),pt(1,0),pt(1,1),pt(0,1));g.roughness(1)
  }
 }
}

;$run.rule=2;$module("fronds.js",$m,{"game":true});
