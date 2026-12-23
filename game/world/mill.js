import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./mill.js";$run.rule=3;
export const mill=[]
for(let bay=0;bay<6;bay++){
 const a=[];mill.push(a)
 const pin=(m,x,y,z,X,Y,Z,r,R=r)=>a.push([m,0,x,y,z,X,Y,Z,r,R]),post=(m,x,y,z,h,r,R=r)=>pin(m,x,y,z,x,y+h,z,r,R),box=(m,x,y,z,w,h,d)=>a.push([m,1,x-w/2,y-h/2,z-d/2,w,0,0,0,h,0,0,0,d])
 const wheel=(x,y,z,r,m)=>{
  pin(1,x,y,z-.24,x,y,z,r*1.14);pin(m,x,y,z,x,y,z+.13,r);pin(1,x,y,z+.13,x,y,z+.19,r*.82)
  for(let i=0;i<8;i++){let t=Math.PI*i/4,u=x+r*.93*Math.sin(t),v=y+r*.93*Math.cos(t);pin(m,x,y,z+.22,u,v,z+.22,.075);pin(6,u,v,z+.21,u,v,z+.28,.055)}
  pin(5,x,y,z+.19,x,y,z+.42,.24,.17)
 }
 function lamp(x,y,z,h){post(1,x,y,z,h,.055);post(4,x,y,z,.38,.59,.16);post(5,x,y-.08,z,.1,.61);post(12,x,y-.38,z,.33,.22,.33);post(5,x,y-.44,z,.09,.23)}
 if(bay===5){
  
  const pt=(i,y)=>[7.09*Math.sin(i*Math.PI/16),y,7.09*Math.cos(i*Math.PI/16)]
  for(let j=-2;j<2;j++){
   let [x,y,z]=pt(j,1.26)
   pin(5,...pt(j,2.07),...pt(j+1,2.07),.065)
   post(1,x,y,z,.84,.048);post(5,x,y,z,.26,.109,.073);post(5,x,1.96,z,.175,.088)
  }
  let [x,y,z]=pt(0,2.07)
  post(1,x,y,z,.52,.066);post(5,x,2.47,z,.13,.11,.175);post(12,x,2.6,z,.46,.123,.172)
  for(let s of [-1,1])for(let t of [-1,1])pin(1,x+.096*s,2.6,z+.096*t,x+.13*s,3.05,z+.13*t,.022)
  post(5,x,3.06,z,.07,.23);post(1,x,3.13,z,.19,.216,.042);post(5,x,3.29,z,.1,.065)
  continue
 }
 if(bay===4){
  for(let x of [-5.21,5.21])for(let i=0;i<13;i++){
    let y=8.99-i*.43,z=-.2
    for(let j=0;j<8;j++){
      let pt=t=>[x+(i%2?.061:.166)*Math.cos(t),y+.32*Math.sin(t),z+(i%2?.16:-.059)*Math.cos(t)]
      pin(1,...pt(j*Math.PI/4),...pt((j+1)*Math.PI/4),.078)
    }
  }
  for(let s of [-1,1]){
   for(let y of [9.32,10.42]){box(1,0,y,s*.7,23,.28,.29);box(5,0,y,s*.7,23,.14,.41)}
   for(let i=-10;i<=10;i++){pin(5,i,9.36,s*.7,i+(i%2?1:-1),10.4,s*.7,.095);pin(6,i,9.32,s*.5,i,9.32,s*.96,.074)}
   for(let x of [-9,-6,6,9]){pin(3,x,10.5,0,x,15,0,.11);lamp(x,9,s*.69,.32)}
   box(3,0,10,s*.71,3.4,1.36,.6);wheel(0,10,s, .66,5)
   pin(1,s*.54,10,0,s*.54,8.43,0,.068)
  }
  box(5,0,8.55,0,1.38,.46,.64);for(let i=-2;i<=2;i++)pin(1,i*.25-.08,8.34,.33,i*.25+.08,8.77,.33,.071)
  for(let i=0;i<11;i++){let t=i*.41;pin(5,-.34*Math.sin(t),7.91+.38*Math.cos(t),0,-.34*Math.sin(t+.41),7.91+.38*Math.cos(t+.41),0,.128,.12)}
  continue
 }
 if(bay===3){
  
  box(1,0,.19,0,.97,.16,.65)
  for(let s of [-1,1]){let x=.21*s;post(s>0?3:4,x,.26,0,.87,.18);post(5,x,1.13,0,.15,.18,.073);post(1,x,1.28,0,.16,.055);post(7,x,1.43,0,.05,.127);for(let y of [.41,.91])post(1,x,y,0,.063,.192);pin(1,x,.15,.31,x,.15,.42,.143);pin(5,x,.15,.42,x,.15,.44,.07)}
  pin(1,.22,1.32,0,.49,.18,.2,.047);pin(1,.49,.18,.2,1,.07,.24,.051);pin(1,1,.07,.24,1.18,1.24,.24,.046);pin(5,1.18,1.22,.24,1.47,1.33,.27,.079,.04);for(let i=0;i<8;i++){let a=i*2.4;pin(13,1.47,1.33,.27,1.47+.31*Math.cos(a),1.33+.27*Math.sin(a),.27,.041,.018)}continue
 }
 
 const x=-4.58
 post(1,x,1.22,.87,7.74,.43);post(3,x,1.32,.87,6.68,.36)
 for(let j of [-.21,.21])post(5,x+j,1.44,1.23,6.68,.073)
 for(let y of [1.33,1.66,5.63,7.95])post(5,x,y,.87,.19,.53)
 pin(3,x,7.91,.87,-3,11.6,5,.39);pin(5,x,6.29,.87,-3,11.34,5,.13);pin(1,-3,11.6,5,0,14,13,.32)
 for(let y of [5.6,6,8.1])pin(y===6?5:3,-5.1,y,.23,5.1,y,.23,.17)
 for(let s of [-1,1])pin(5,4*s,5.63,.23,2.87*s,8.1,.23,.15)
 lamp(0,5.14,2.13,4.2);pin(1,-4.6,6.1,1,0,6.12,2.13,.11);pin(1,0,6.12,2.13,4.6,6.1,1,.11)
 box(1,0,1.55,1.9,8.8,.32,.72);box(5,0,1.68,2.19,8.8,.16,.21)
 if(bay===0){
  for(let s of [-1,1]){let u=s*2.48;post(4,u,1.36,.69,3.19,.84);post(3,u,4.55,.69,.65,.84,.32);post(1,u,5.19,.69,4,.28);for(let y of [1.53,2.2,4.26,5.11,6.74])post(5,u,y,.69,.14,y<5?.89:.36);wheel(u,3.37,1.52,.56,7)}
  for(let i=-2;i<=2;i++){post(5,i*.44,1.65,.86,3.05,.19);post(12,i*.44,2,.99,2.35,.103)}
 }else if(bay===1){
  box(1,0,3.41,.2,7.4,4.1,.43);wheel(0,3.6,.76,1.73,3);wheel(-2.6,2.55,.67,.91,5);wheel(2.59,4.4,.61,.85,5)
  for(let s of [-1,1])for(let j=0;j<7;j++)box(12,s*2.81,3.55-s*.86+j*.16,.56,1.19,.073,.14)
 }else{
  box(4,0,3.87,.54,7.3,2.83,.19);box(3,0,2.13,.9,6.91,1.55,1.52);box(5,0,2.93,.95,7.3,.18,1.64)
  for(let j=-3;j<=3;j++){box(1,j,2.27,1.7,.92,.88,.12);for(let y of [2.07,2.46])box(5,j,y,1.79,.47,.081,.12)
   let y=4.23+.22*Math.cos(j*4);pin(6,j,y-1,.88,j,y,.88,.067);if(j%2)pin(2,j-.31,y,.88,j+.24,y,.88,.16);else for(let s of [-1,1])pin(5,j,y,.88,j+.18*s,y+.31,.88,.09)}
  for(let j=0;j<5;j++)post(j%2?3:6,2.91-.3*j,3.01,1.36,.29+.23*(j%2),.119)
 }
}

;$run.rule=2;$module("mill.js",$m,{"game":true});
