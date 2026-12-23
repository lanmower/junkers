import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./fleet.js";$run.rule=3;export const lost=[]
for(let i=0;i<10;i++){
 const a=[];lost.push(a)
 const pin=(m,x,y,z,X,Y,Z,r,R=r)=>a.push([m,0,x,y,z,X,Y,Z,r,R]),post=(m,x,y,z,h,r,R=r)=>pin(m,x,y,z,x,y+h,z,r,R),box=(m,x,y,z,w,h,d)=>a.push([m,1,x-w/2,y-h/2,z-d/2,w,0,0,0,h,0,0,0,d])
 function wheel(x,y,z,r,n=18){pin(5,x,y,z-.4,x,y,z+.4,r*.19);for(let j=0;j<n;j++){let t=6.283*j/n,u=t+6.283/n,X=x+r*Math.cos(t),Y=y+r*Math.sin(t);pin(3,X,Y,z,x+r*Math.cos(u),y+r*Math.sin(u),z,.13*r);if(!(j%2))pin(5,x,y,z,X,Y,z,.045*r);pin(2,X,Y,z,X,Y,z+.22,.05*r)}}
 function stack(x,y,z,h){post(1,x,y,z,h,.55,.43);for(let j=0;j<5;j++)post(j===3?7:5,x,y+h*j/5,z,h*.09,.59);post(3,x,y+h,z,.4,.49,.69)}
 function windows(x,y,z,n){for(let j=0;j<n;j++){pin(5,x+j,y,z,x+j,y,z+.12,.36);pin(1,x+j,y,z+.12,x+j,y,z+.15,.27)}}
 if(i===0||i===3){let r=i?1.7:3.2,y=i?3.4:1.9;pin(4,-8,y,0,7,y,0,r);pin(3,7,y,0,10,y,0,r,.8);pin(2,-8,y,0,-11,y,0,r,.25);for(let j=-8;j<=7;j+=1.5)pin(j%2?3:5,j,y,0,j+.16,y,0,r+.12);windows(-6,y+.55,r,13)
 if(!i){box(4,-2,6,0,4,3,2);windows(-3,6.8,1,3);for(let j=0;j<3;j++){post(5,j-3,7,0,4-j,.12);pin(2,j-3,11-j,0,j-2.4,11-j,0,.18)}wheel(10,y,0,1.7)}else{box(4,-6,3,0,4,4,4);for(let z of [-2,2]){for(let x of [-8,-7,-5,-4])post(3,x,4,z,3,.115);for(let y of [2,4,5,6.85])pin(5,-8,y,z,-4,y,z,.083);for(let x=-8;x<7;x++)post(2,x,2,z,1,.066);pin(5,-8,3,z,7,3,z,.075)};box(2,-6,7,0,5,.4,5);windows(-7,6,2,3);stack(5,5,0,3);box(1,0,1.65,0,19,.65,4);for(let z of [-2,2]){for(let j=-7;j<9;j+=3)wheel(j,1.4,z,1.38,12);pin(5,-7,1,z*1.2,8,1,z*1.2,.16)}}}
 if(i===1){post(2,0,0,0,7,2,.8);for(let j=0;j<23;j++){let t=j*Math.PI/12,x=Math.cos(t),y=Math.sin(t);pin(5,0,8,0,x*7,8+y*7,3,.12);for(let q=1;q<=6;q++){let r=q+.5;pin((j+q)%5?4:3,x*q,8+y*q,q*q*.06,x*(q+1),8+y*(q+1),(q+1)**2*.06,r*.14)}if(j%6===0)pin(1,x*7,8+y*7,3,0,8,6,.09)}pin(5,0,8,5,0,8,7,.54)}
 if(i===2){pin(6,-6,0,0,2,6,0,1.1,.62);wheel(2,6,.6,1.8);for(let j=0;j<3;j++){let t=j*2.094+.1,x=Math.cos(t),y=Math.sin(t);pin(3,2,6,1,2+x*9,6+y*9,1,.44,1);pin(6,2+x*3,6+y*3,1,2+x*10,6+y*10,1,.8,.17);for(let k=3;k<9;k++)pin(1,2+x*k,6+y*k,1,2+x*k-y,6+y*k+x,1,.07)}}
 if(i===4||i===5){for(let s of [-1,1])for(let z of [-1,1]){let w=i===4?4:2;pin(3,s*w,0,z*w,s*1.5,16,z*1.5,.25);for(let j=0;j<8;j++){let b=w+(1.5-w)*j/8;pin(2,s*b,j*2,z*b,-s*b,j*2+2,z*b,.11);pin(5,s*b,j*2,z*b,s*b,j*2,-z*b,.12)}}
 if(i===5){box(4,0,7,0,3.6,14,3.6);for(let z of [-2,2]){pin(6,0,12,z,0,12,z*1.2,3.1);wheel(0,12,z*1.23,3.1,24);pin(1,0,12,z*1.4,1,14,z*1.4,.17);pin(1,0,12,z*1.4,-2,12,z*1.4,.14)}post(4,0,15,0,5,3,.1)}else{wheel(0,16,0,2);stack(-4,0,1,6);pin(1,1,16,1,1,4,1,.08);wheel(1,4,1,.6)}}
 if(i===0||i===9){const h=i?4.2:5.18;for(let z of [-.82,.82]){for(let j=-7;j<8;j++)post(2,j,h-.34,z,1.06,.048);for(let d of [.35,.7])pin(5,-7,h+d,z,7,h+d,z,.042)}
 for(let j=0;j<12;j++)pin(1,9+.38*Math.sin(j*.4),2-j*.25,1,9+.38*Math.sin(j*.4+.4),1.75-j*.25,1,.082)}
 if(i===6){pin(4,-5,4,0,5,3,0,3,2.6);pin(3,5,3,0,10,1,0,2.65,.2);for(let j=-5;j<=5;j++)pin(2,j,3.5-.1*j,0,j+.15,3.485-.1*j,0,2.99-.04*j);for(let s of [-1,1])for(let j=-3;j<=3;j+=2){const x=j*1.45,y=6+Math.sin(j+s)*2;pin(3,j,3,s*2,x,y,s*5,.65,.43);pin(4,x,y,s*5,x*1.6,-1,s*8,.62,.24);pin(5,x,y,s*4.5,x,y,s*5.6,.74);pin(2,x+.65,y,s*5,x*1.6+.65,0,s*8,.17)}}
 if(i===7){for(let z of [-2,2]){for(let x of [-9,9]){box(4,x,7,z,1.4,15,1.3);box(3,x,13,0,1.6,1.2,5);wheel(x,10,z,1.45,12)}for(let j=-14;j<14;j++){let h=x=>7+.088*x*x;pin(1,j,h(j),z,j+1,h(j+1),z,.11);let y=Math.min(6,Math.abs(j)*.84);post(2,j,y,z,h(j)-y,.052);if(j!==0)box(3,j,y,0,1,.43,4.5)}}}
 if(i===8){post(4,0,-2,0,13,3,2.46);post(5,0,11,0,3,2.5,2);post(7,0,14,0,4,2,.06);for(let j=0;j<15;j++)post(j%4?2:5,0,j,0,.125,3.05-.046*j);for(let j=0;j<8;j++){let x=Math.cos(j*.785),z=Math.sin(j*.785);pin(1,2*x,12,2*z,2.65*x,12,2.65*z,.51);pin(4,x*5,-2,z*5,x*2,7,z*2,.78,.46);pin(3,x*5,-2,z*5,x*2,3,z*2,.9)}}
 if(i===9){box(3,0,1,0,21,4,6);for(let j=0;j<3;j++){box(4,0,4+j*2,0,17-3*j,2,5);box(5,0,5+j*2,0,18-3*j,.22,5.55);windows(-7+j*1.5,4+j*2,2.52,15-3*j)}for(let x of [-4,0,4])stack(x,9,0,5);for(let z of [-3.5,3.5])wheel(-2,2,z,4,24);pin(3,9,2,0,14,5,0,3,.2);post(2,8,4,0,9,.16);pin(1,8,13,0,14,5,0,.05)}
 if(i===3){for(let j=0;j<3;j++)post(5,j*2-2,5,0,.73,.64,.4);for(let j=-4;j<=4;j++)pin(3,9,2,j*.45,11,0,j*.6,.16);box(3,-14,2,0,8,5,4);windows(-17,3,2,7)}
 if(i===4){for(let z of [-1,1])pin(4,-13,0,z,0,13,z,.68);box(2,0,16,0,5,.5,5)}
 if(i===5)for(let j=0;j<12;j++){let x=Math.sin(j*.524),y=Math.cos(j*.524);pin(1,x*2,12+y*2,2.7,x*2.6,12+y*2.6,2.7,.1)}
 for(let j=0;j<16;j++){const x=Math.cos(j*2.4)*(4+j*.27),z=Math.sin(j*2.4)*5;pin(j%2?3:2,x,-.28,z,x+1.8,.26+j%4*.2,z+.5,.28,.16)}
}

{
 const a=[];lost.push(a)
 const pin=(m,x,y,z,X,Y,Z,r,R=r)=>a.push([m,0,x,y,z,X,Y,Z,r,R]),post=(m,x,y,z,h,r,R=r)=>pin(m,x,y,z,x,y+h,z,r,R),box=(m,x,y,z,w,h,d)=>a.push([m,1,x-w/2,y-h/2,z-d/2,w,0,0,0,h,0,0,0,d])
 for(const s of [-1,1]){
 const x=s*2.35,m=s<0?4:3
 box(1,x,.46,-1.65,3,.9,.64);box(5,x,.93,-1.65,3.18,.095,.8)
 for(let i=-4;i<=4;i++)box(m,x+i*.315,.49,-1.314,.29,.69,.06)
 for(const q of [-1,1]){
 let u=x+q*1.44;post(1,u,0,-1.85,3.2,.078);for(let h of [.12,.83,2.16,2.57,3.1])post(5,u,h,-1.85,.09,.111)
 pin(5,u,2.68,-1.85,u,3.52,-3.7,.086)
 for(let i=0;i<3;i++){let v=x+q*(.78+i*.205),y=.23+.09*(i%2);post(s<0?11:5,v,1,-1.6,y,.083);post(3,v,1+y,-1.6,.09,.09,.032);post(1,v,1.09+y,-1.6,.058,.035)}
 }
 for(let i=-5;i<=5;i++){
 let u=x+i*.292,col=i%2?6:m;pin(col,u,3.37,-3.3,u,2.68,-1.29,.181);box(col,u,2.55,-1.29,.3,.31,.11);post(5,u,2.32,-1.29,.08,.03,.13)
 }
 for(let i=0;i<3;i++){let u=s*(1.62+i*1.24);post(m,u,0,-4.08,2.6,.56);post(3,u,2.6,-4.08,.53,.56,.16);post(5,u,3.13,-4.08,2.9,.128);for(let h of [.2,1.5,2.54])post(5,u,h,-4.08,.11,.61)}
 for(let z of [-3,0,3,5]){let u=s*5.45;post(1,u,0,z,4.35,.26);pin(3,u,4,z,0,5.78,z,.21);pin(5,u,2.9,z,s*3.34,4.7,z,.12);post(5,u,0,z,.48,.42);post(1,u,3.1,z,.27,.36)}
 for(let z of [-.68,2.95]){let u=s*3.5;post(1,u,3.32,z,1.26,.026);post(5,u,3.15,z,.25,.25,.07);post(12,u,2.74,z,.42,.135,.19);post(5,u,2.68,z,.1,.2)}
 for(let y of [.55,1.13,3.54])pin(3,s*5.8,y,-4,s*5.8,y,5,.134)
 for(let i=0;i<3;i++){const v=s*(4.68-i*.41),z=1+i*.63;post(3,v,0,z,1,.39);for(let y of [.09,.78,.98])post(1,v,y,z,.068,.409)}
 post(5,s*.43,0,5.63,6,.06)
 }
 for(let j=0;j<16;j++)pin(3,-.43,.24+j*.34,5.63,.43,.24+j*.34,5.63,.054)
 for(let x of [-.24,0,.24])post(11,x,.52,-4.4,3.32,.136)
 for(let y of [.12,.46,3.72,4.09])post(5,0,y,-4.4,.13,.81)
 post(3,0,0,-4.4,.49,.76);post(1,0,3.81,-4.4,.28,.74)
 for(let j=0;j<12;j++){let r=j*Math.PI/6;post(5,.61*Math.sin(r),.48,-4.4+.61*Math.cos(r),3.28,.043)}
 for(let y of [.25,1.6,3.96])pin(5,-4,y,-4.88,4,y,-4.88,.15)
}

;$run.rule=2;$module("fleet.js",$m,{"game":true});
