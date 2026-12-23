import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./salvage.js";$run.rule=3;import {shadowOnly} from "./proxyInk.js"
import {build} from "./mesh/mesh.js"
import {bedHeight} from "./bedHeight.js"
export {attributes} from "./mesh/mesh.js"
export const schema={site:'u8',kind:'u8',ready:'time',batch:'bool'}
export const shader=shadowOnly()+`
fn castShadow(c:VertexOutput)->bool{return true;}
`
export const bounds=4
export function step(t){
 if(t.loose)return
 const p=t.at,s=t.salvage
 const h=bedHeight(t)-((s.kind<3||s.kind>=5)&&s.ready>time.now?4:.035)
 if(Math.abs(p.y-h)>.005)p.y=h
}
export function mesh(m,lod,t){const k=t.salvage.kind
 build(m,g=>{
 const iron=[.29,.035,31],rust=[.51,.122,40],gold=[.78,.135,75],blue=[.49,.075,202],bright=[.88,.124,91]
 
 const paint=c=>{g.color(...c);if(k<3||k>=5)g.metalness((({29:1,78:2,51:3,49:4,88:5,55:6,73:7,92:8})[Math.round(c[0]*100)]||1)/10);if(k===4)g.metalness(({29:1,78:2,51:3,74:4,99:5})[Math.round(c[0]*100)]/10||0);if(k===3)g.metalness(({63:1,78:2,88:3,29:4,48:5,94:6,72:7,51:8,21:9})[Math.round(c[0]*100)]/10)}
 const pipe=(a,b,r,c)=>{paint(c);g.cylinder(a,b,r,r,12)}
 const disk=(x,y,z,r,h,c)=>pipe([x,y,z],[x,y+h,z],r,c)
 const ring=(x,y,z,r,w,c)=>{paint(c);g.torus([x,y,z],[0,1,0],r,w,20)}
 g.metalness(.38);g.roughness(.64)
 if(k>=5){
 const enamel=[.55,.184,27],jade=[.73,.115,184],bone=[.92,.041,92]
 disk(0,0,0,.26,.1,iron);ring(0,.1,0,.24,.03,gold)
 if(k===5){disk(0,.1,0,.106,.44,rust);ring(0,.52,0,.4,.051,enamel);for(let i=0;i<6;i++){g.rotate(0,Math.PI/3,0);pipe([0,.54,0],[.39,.52,0],.028,enamel);disk(.38,.54,0,.023,.027,gold)}disk(0,.54,0,.082,.06,gold)}
 if(k===6){for(let shift of [-.16,.16]){g.save();g.translate(shift,0,0);g.scale(.71,1,.71);disk(0,.1,0,.203,.56,jade);for(let y of [.12,.58,.64])ring(0,y,0,.227,.034,rust);for(let i=0;i<6;i++){g.rotate(0,Math.PI/3,0);disk(.221,.1,0,.014,.54,gold)}disk(0,.64,0,.21,.045,iron);for(let x of [-.093,.093])disk(x,.67,0,.04,.113,gold);g.restore()}pipe([-.16,.78,0],[.16,.78,0],.033,rust)}
 if(k===7){disk(0,.07,0,.09,.26,rust);g.save();g.translate(0,.49,0);g.rotate(1.57,0,0);disk(0,-.11,0,.308,.212,iron);ring(0,.12,0,.298,.04,gold);disk(0,.11,0,.27,.012,bone);pipe([0,.14,0],[.135,.14,.132],.017,enamel);for(let i=0;i<18;i++){g.rotate(0,.349,0);pipe([.19,.13,0],[.244,.13,0],.009,iron)}g.restore()}
 return}
 if(k===4){
 const lamp=[.99,.165,83],jade=[.74,.129,184]
 disk(0,-.04,0,1.36,.17,iron);disk(0,.13,0,1.05,.018,[.12,.018,262]);ring(0,.2,0,1.23,.158,rust);ring(0,.31,0,1.17,.049,gold);ring(0,.17,0,.94,.038,jade)
 for(let j=0;j<16;j++){g.save();g.rotate(0,j*Math.PI/8,0);disk(1.29,.29,0,.053,.09,j%2?iron:gold);g.restore()}
 for(let x of [-1,1]){
 disk(x,.05,-.61,.192,.31,iron);disk(x,.36,-.61,.182,.062,rust)
 disk(x,1.46,-.61,.128,.45,jade)
 for(let y of [.47,1.42,1.91,2.11,2.59,2.82])disk(x,y,-.61,.148,.045,rust)
 pipe([x,2.04,-.61],[x*.4,2.71,-.61],.063,iron)
 for(let i of [-1,1])pipe([x,2.7,-.61],[x,2.7,-.61+i*.193],.073,gold)
 disk(x,0,-.61,.115,2.84,iron);for(let y of [.4,1.99,2.65])disk(x,y,-.61,.16,.12,gold)
 pipe([x,.3,.32],[x,1.4,-.61],.071,rust)
 pipe([x*.39,.15,.54],[x*.39,.84,.54],.05,gold)
 }
 for(let y of [.24,.52])pipe([-.39,y,.54],[.39,y,.54],.042,rust)
 pipe([-1.29,2.71,-.61],[1.29,2.71,-.61],.127,rust)
 for(let s of [-1,1])for(let x of [.21,.32,.86,1.15,1.26])pipe([s*x,2.71,-.61],[s*(x+.049),2.71,-.61],.155,gold)
 for(let y of [1.49,1.61,2.1,2.25])disk(0,y,-.61,.269,.034,gold)
 disk(0,2.23,-.61,.04,.48,gold);disk(0,1.55,-.61,.235,.65,lamp)
 for(let y of [1.51,2.17])disk(0,y,-.61,.32,.09,iron)
 for(let i=0;i<6;i++){let a=i*1.047;disk(.24*Math.sin(a),1.55,-.61+.24*Math.cos(a),.021,.64,gold)}
 return}
 if(k<3){
 for(let i=0;i<6;i++){g.save();g.rotate(0,i*2.4,.08);paint(i%2?iron:rust);g.box([-.08,.02,.07],[.1,.1,.32+i*.037],.018);g.restore()}
 g.save();g.translate(0,.14,0);g.rotate(.36,0,.14)
 if(k===0){ring(0,.09,0,.31,.068,rust);ring(0,.14,0,.31,.026,gold);for(let i=0;i<12;i++){g.rotate(0,Math.PI/6,0);paint(iron);g.box([-.042,.04,.34],[.042,.15,.42],.012);if(i%2)pipe([0,.1,0],[0,.1,.31],.032,gold)}disk(0,.04,0,.1,.21,iron);ring(0,.25,0,.09,.025,bright)}
 if(k===1){disk(0,0,0,.21,.5,blue);
 
 for(const y of [.035,.325,.42])disk(0,y,0,.216,.023,iron)
 for(let i=0;i<4;i++){
 g.save();g.rotate(0,i*Math.PI/2,0);pipe([0,.045,.21],[0,.34,.21],.015,rust)
 for(const y of [.083,.275,.386])pipe([0,y,.21],[0,y,.239],.022,bright)
 g.rotate(0,.7854,0);pipe([0,.196,.183],[0,.196,.218],.089,iron);pipe([0,.196,.218],[0,.196,.231],.071,gold);pipe([0,.196,.231],[0,.196,.236],.037,blue);g.restore()}
 disk(0,.505,0,.105,.042,gold);ring(0,.59,0,.065,.016,iron);for(const y of [0,.36,.47])ring(0,y,0,.22,.028,gold);disk(0,.5,0,.18,.02,iron);disk(0,.52,0,.06,.12,rust);pipe([-.14,.64,0],[.14,.64,0],.026,bright)}
 if(k===2){for(let i=0;i<3;i++){const x=i*.19-.19;pipe([x,.1,-.33],[x,.1,.32],.09,rust);pipe([x,.1,.31],[x,.1,.38],.103,gold);pipe([x,.1,.38],[x,.1,.39],.074,iron)}for(let i=0;i<5;i++)ring(0,.2+i*.052,0,.16,.024,i%2?gold:rust)}
 g.restore();return}
 
 const verd=[.48,.087,185],copper=[.63,.128,46],char=[.21,.022,265],nickel=[.72,.023,222],cream=[.94,.066,89]
 const spin=(c,points)=>{paint(c);g.lathe(points,32)}
 const line=(c,r,...p)=>{paint(c);g.tube(p,r,9)}
 const face=(z,r,c)=>pipe([0,.91,z],[0,.91,z+.028],r,c)
 for(let i=0;i<3;i++){
 g.save();g.rotate(0,i*2.0944,0);pipe([0,.41,.28],[0,.054,.402],.044,iron);disk(0,.018,.40,.082,.048,gold);g.restore()}
 spin(char,[[0,.08],[.32,.08],[.352,.11],[.352,.32],[.318,.37],[0,.37]])
 for(let h of [.115,.315])ring(0,h,0,.35,.022,gold)
 for(let i=0;i<18;i++){g.save();g.rotate(0,i*.349066,0);paint(iron);g.box([-.041,.147,.337],[.041,.292,.363],.012);paint(rust);g.box([-.016,.17,.36],[.016,.27,.368],.005);g.restore()}
 spin(copper,[[0,.33],[.318,.33],[.374,.38],[.414,.48],[.43,.61],[.423,.716],[.398,.775],[.365,.802],[.365,.851],[.306,.93],[.197,1.01],[.126,1.055],[.126,1.14],[0,1.14]])
 for(const [h,r,w,c] of [[.386,.372,.02,iron],[.414,.39,.014,bright],[.617,.427,.016,rust],[.776,.401,.019,iron],[.817,.391,.034,gold],[.856,.364,.012,bright],[1.06,.136,.024,gold],[1.14,.121,.037,iron],[1.17,.112,.024,gold]])ring(0,h,0,r,w,c)
 for(let i=0;i<14;i++){const a=i*Math.PI/7;disk(.397*Math.cos(a),.798,.397*Math.sin(a),.021,.065,iron)}
 for(let s of [-1,1]){
 line(iron,.026,[s*.376,.724,.092],[s*.523,.75,.092],[s*.535,.75,-.092],[s*.376,.724,-.092]);pipe([s*.53,.75,-.078],[s*.53,.75,.078],.037,verd)
 }
 
 for(let j=0;j<3;j++){
  g.save();g.rotate(0,Math.PI+j*2.0944,0)
  line(rust,.018,[0,.419,.394],[0,.49,.419],[0,.61,.431],[0,.709,.424],[0,.768,.403])
  for(const [y,z] of [[.459,.414],[.567,.432],[.675,.432],[.739,.422]]){paint(gold);g.sphere([0,y,z],.024,8)}
  g.restore()
 }
 for(let i=0;i<14;i++){g.save();g.rotate(0,i*Math.PI/7,0);paint(iron);g.sphere([0,.818,.422],.022,8);g.restore()}
 
 pipe([0,.75,.346],[0,.91,.418],.045,iron);face(.395,.174,iron);face(.419,.161,gold);face(.44,.13,char);face(.448,.117,cream)
 for(let i=-4;i<=4;i++){const a=i*.54;pipe([.088*Math.sin(a),.91+.088*Math.cos(a),.478],[.112*Math.sin(a),.91+.112*Math.cos(a),.478],.008,i>2?rust:char)}
 pipe([-.018,.892,.486],[.058,.984,.486],.011,rust);face(.465,.02,iron)
 
 disk(-.224,.902,0,.035,.265,iron);disk(-.224,1.05,0,.052,.05,gold);ring(-.224,1.167,0,.105,.019,rust)
 for(let i=0;i<3;i++)pipe([-.224,1.167,0],[-.224+.1*Math.cos(i*2.094),1.167,.1*Math.sin(i*2.094)],.012,rust)
 
 line(gold,.052,[0,1.14,0],[0,1.409,0],[.035,1.513,0],[.111,1.575,0],[.209,1.59,0],[.739,1.49,0],[.857,1.445,0],[.914,1.36,0],[.914,1.28,0]);disk(0,1.28,0,.072,.055,verd)
 for(const x of [.33,.66])pipe([x,1.63-.19*x,0],[x+.048,1.622-.19*x,0],.069,iron)
 const coil=[];for(let i=0;i<=88;i++)coil.push([.733+.181*Math.cos(i*Math.PI/11),1.28-i*.008,.181*Math.sin(i*Math.PI/11)])
 coil.push([.912,.53,.069],[.867,.492,.083],[.76,.47,.08],[.733,.44,.08],[.733,.38,.08]);paint(bright);g.tube(coil,.029,8)
 pipe([.26,.172,-.093],[.766,.172,-.093],.045,iron);pipe([.733,.035,-.196],[.733,1.32,-.196],.032,verd);disk(.733,.025,.03,.234,.06,iron);ring(.733,.086,.03,.213,.019,gold)
 disk(.733,.1,.08,.147,.204,verd);disk(.733,.305,.08,.092,.072,nickel);disk(.733,.362,.08,.081,.033,gold);ring(.733,.136,.08,.142,.014,gold);ring(.733,.297,.08,.144,.016,bright)
 pipe([.733,.15,.227],[.733,.26,.227],.018,cream)
 })}

;$run.rule=2;$module("salvage.js",$m,{"step":"each","game":true});
