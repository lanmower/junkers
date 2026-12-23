import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./airlock.js";$run.rule=3;export const local=true
export const schema='f32'


export function leaf(){
 const sheet=new OffscreenCanvas(128,256),c=sheet.getContext('2d');c.scale(2,2)
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const disc=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 const dark='#241719',edge='#713418',gold='#d68935',shine='#ffce74'
 box(0,0,64,128,dark);box(4,1,59,126,'#9d3724');box(7,4,54,120,'#dc5530');box(9,6,52,118,'#ac3821')
 for(const [y,h] of [[10,61],[75,41]]){
 box(15,y,41,h,'#e8703c');box(14,y-2,41,h,dark);box(17,y+1,36,h-3,'#72291f');box(17,y+4,34,h-7,'#922f1d')}
 box(4,39,57,13,dark);box(4,41,57,9,gold);box(4,41,57,2,shine)
 box(57,0,6,128,edge);box(58,0,3,128,gold);box(58,0,1,128,shine)
 for(let i=0;i<5;i++){box(25,83+i*5,21,4,'#dc5b2a');box(24,82+i*5,22,3,dark)}
 for(const y of [24,66,91]){box(8,y,13,8,dark);box(9,y,10,6,gold);box(9,y,10,2,shine)}
 for(const [r,k] of [[30,dark],[27,edge],[25,shine],[24,gold],[19,edge],[17,dark],[14,'#0b6c73'],[12,'#26c5bc']])disc(64,45,r,k)
 disc(64,49,11,'#125365');box(55,38,5,4,'#baffeb')
 for(let i=0;i<6;i++){let a=(i+.5)*Math.PI/6,x=64-22*Math.sin(a),y=45+22*Math.cos(a);disc(x,y,2.4,dark);disc(x,y-1,1.6,shine)}
 box(61,0,3,128,dark);box(61,0,1,128,edge)
 for(let i=0;i<160;i++)box((i*71)%61,(i*i*43+i*31)%127,1+i%3,1,i%2?'#1b0c0840':'#ffc37242')
 return sheet
}

export function hardware(){
 const a=new OffscreenCanvas(768,512),c=a.getContext('2d');c.drawImage(leaf(),0,0);c.scale(2,2)
 c.translate(256,128)
 function disc(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 for(const [r,col] of [[128,'#352630'],[124,'#866247'],[121,'#42292a'],[116,'#d49858'],[114,'#653929'],[111,'#2f2326'],[108,'#997051'],[96,'#cc955a'],[94,'#412825'],[91,'#dfae70'],[89,'#8b502e'],[86,'#35252a']])disc(0,0,r,col)
 for(let i=0;i<16;i++){
 c.rotate(Math.PI/8);c.fillStyle='#402828';c.fillRect(-1,93,2,23);c.fillStyle='#d59859';c.fillRect(1,96,1,12)
 c.save();c.rotate(Math.PI/16)
 for(const [r,col] of [[8,'#523633'],[7,'#30262a'],[5,'#784628'],[4,'#d79c56'],[2,'#613c2d']])disc(0,102,r,col)
 for(let j of [-1,1]){c.fillStyle='#53342a';c.fillRect(j*12,98,2,7);c.fillStyle='#f4c582';c.fillRect(j*12+1,98,1,6)}
 c.restore()}
 for(let i=0;i<2800;i++){c.fillStyle=i%2?'#fbb36038':'#21161944';c.rotate(2.39);c.fillRect(0,87+(i*17%38),1+i%4,1)}
 return a
}

;$run.rule=2;$module("airlock.js",$m,{"game":true});
