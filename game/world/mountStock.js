import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./mountStock.js";$run.rule=3;
export const toolsheds={}
const K=0x261f2a,I=0x563632,S=0x9fa9aa,C=0xc0572d,B=0xf2ae45,W=0xffe097,T=0x187678,R=0xcb3022,A=0x75ffff,L=0xff6320
let rods
function die(name,size){toolsheds[name]={size,rods:rods=[]}}
function pipe(c,r,x,y,z,X,Y,Z){rods.push([x,y,z,X,Y,Z,r,c,c===A||c===L?2:c===B||c===S||c===C||c===W?1:0])}
function ball(c,r,x,y,z){pipe(c,r,x,y,z,x,y,z)}
function post(c,r,x,z,y,Y){pipe(c,r,x,y,z,x,Y,z)}
function axle(c,r,y,z,x,X){pipe(c,r,x,y,z,X,y,z)}
function hoop(c,r,y,w,n=16,x=0,z=0){for(let i=0;i<n;i++){
 let a=i*6.2831853/n,b=(i+1)*6.2831853/n
 pipe(c,w,x+r*Math.cos(a),y,z+r*Math.sin(a),x+r*Math.cos(b),y,z+r*Math.sin(b))}}
function dial(z,r){const d=Math.sign(z)
 for(const [c,k,h] of [[K,1,0],[B,.94,.15],[W,.82,.29]])ball(c,k*r,0,0,z+d*r*h)
 for(let i=-3;i<4;i++)ball(I,.066*r,.61*r*Math.sin(i*.6),.61*r*Math.cos(i*.6),z+d*1.08*r)
 pipe(R,.08*r,0,0,z+d*1.28*r,.38*r,.38*r,z+d*1.16*r);ball(K,.16*r,0,0,z+d*1.28*r)}
const both=[-1,1]
die('concertina',2.56)
axle(K,.13,-.52,0,-.82,.82)
for(let i=-5;i<=5;i++){
 let x=i*.15,h=.66-.015*i*i
 post(i%2?C:B,.066,x,0,-.48,h);post(I,.059,x,-.1,-.43,h)
 ball(W,.072,x,h,0);ball(K,.039,x,h,.06)
}
for(let s of both){post(T,.096,.81*s,0,-.47,.32);ball(B,.14,s*.81,-.53,0);ball(A,.058,s*.81,-.53,.12)}
for(let y of [-.34,.04,.24])axle(B,.026,y,.096,-.84,.84)
die('drum',2.84)
axle(R,.59,0,0,-.58,.58)
for(let s of both){
 for(let x of [.35,.73]){axle(I,.637,0,0,(x-.05)*s,(x+.05)*s);axle(B,.653,0,0,x*s,x*s)}
 for(let i=0;i<12;i++)ball(S,.065,s*.78,.62*Math.sin(i*.5236),.62*Math.cos(i*.5236))
 dial(.42*s,.32)
}
die('piston',1.46)
axle(K,.46,0,0,-.22,.15);axle(S,.415,0,0,-.24,.265);ball(C,.36,.36,0,0);ball(L,.21,.51,0,0)
die('worm',2.24)
post(T,.29,0,0,-.51,.45)
for(let i=0;i<64;i++){let a=i*.392699,b=a+.392699
 pipe(i%16?C:B,.091,.46*Math.cos(a),-.57+i*.018,.46*Math.sin(a),.46*Math.cos(b),-.552+i*.018,.46*Math.sin(b))}
for(let s of both){hoop(B,.38,s*.66,.06);post(S,.047,s*.54,0,-.72,.61)}
post(K,.242,0,0,.52,.75);hoop(B,.249,.766,.051);post(B,.055,0,.43,-.56,.61)
die('flask',1.08);ball(T,.35,0,-.04,0);post(B,.12,0,0,.14,.36);hoop(W,.34,-.05,.031);ball(A,.14,0,-.04,.232)
die('jack',1.64)
post(I,.217,0,0,-.41,.38);post(R,.223,0,0,-.22,.27)
for(let i=-3;i<=3;i++)hoop(i%2?B:S,.228,i*.116,.038,10)
for(let s of both)post(W,.032,s*.25,0,-.34,.37)
ball(L,.12,0,.42,0)
die('rake',1.78)
axle(I,.154,.12,0,-.45,.45);axle(B,.104,.2,.095,-.46,.46)
for(let i=-2;i<=2;i++){
 let x=i*.216;ball(K,.119,x,.097,.067);ball(W,.051,x,.11,.159)
 pipe(S,.081,x,.076,.117,x,-.112,.27);pipe(K,.062,x,-.112,.27,x,-.34,.27);pipe(S,.042,x,-.24,.286,x,-.432,.209)
}
die('fin',1.95)
for(let s of both){pipe(B,.068,s*.09,.05,.53,s*.208,0,-.52);pipe(K,.082,s*.09,-.063,.51,s*.208,-.087,-.52)}
for(let i=0;i<6;i++){let r=.223-.018*i;axle(i%2?T:C,.091,.006,i*.2-.52,-r,r)}
ball(B,.167,0,.058,.5);ball(S,.088,0,.2,.5)
die('windlass',2.96)
for(let i=-6;i<=6;i++)ball(i%2?S:I,.458,i*.096,0,0)
for(let s of both){
 ball(B,.627,.73*s,0,0);ball(K,.504,.89*s,0,0);ball(R,.346,s*1.045,0,0)
 for(let i=0;i<10;i++)ball(W,.084,s*1.119,.36*Math.sin(.6283*i),.36*Math.cos(.6283*i))
 post(I,.125,s*.76,0,-.69,0);axle(B,.084,.36,s*.49,-.78,.78)
}
die('bell',2.52)
ball(B,.485,0,.174,0)
for(let j=0;j<10;j++)hoop(j===7?I:j===9?W:B,.39+.0049*j*j,.193-.078*j,.096)
hoop(C,.512,-.06,.043);hoop(K,.785,-.55,.052)
for(let i=0;i<12;i++)ball(W,.058,.59*Math.cos(i*.5236),-.2,.59*Math.sin(i*.5236))
post(K,.11,0,0,-.59,.68);ball(C,.157,0,-.559,0)
die('joint',1.18);axle(T,.288,0,0,-.21,.21);for(let s of both){ball(B,.217,.32*s,0,0);ball(K,.105,s*.452,0,0)}
die('clamp',1.64);ball(C,.198,0,.23,0);axle(B,.095,.18,0,-.35,.35)
for(let s of both){ball(I,.131,s*.322,.18,0);ball(A,.055,s*.322,.18,.116);pipe(B,.088,s*.322,.18,0,s*.475,-.13,0);pipe(S,.066,s*.475,-.13,0,s*.217,-.406,0)}
die('tank',2.46)
post(T,.45,0,0,-.382,.382)
for(let s of both){hoop(K,.45,s*.342,.084);hoop(B,.48,s*.342,.052);hoop(S,.355,s*.635,.046);dial(s*.34,.21)}
for(let s of both)ball(A,.076,0,.47,.428*s)
post(B,.126,0,0,.73,.91);axle(R,.057,.919,0,-.246,.246)
for(let s of both)post(W,.046,.454*s,0,-.36,.36)

die('boom',1.34);post(T,.104,0,0,-.378,.186);post(S,.069,0,0,.167,.426);post(B,.033,.127,0,-.391,.333)
for(let y of [-.34,-.25,.1,.15,.347])hoop(B,y>.25?.074:.108,y,.026,9)
die('rope',1.22);post(K,.047,0,0,-.462,.462);post(S,.019,.043,0,-.466,.466)
die('hose',1.32);post(T,.084,0,0,-.42,.42);for(let y of [-.387,0,.387])hoop(B,.083,y,.021,9)

function bezel(c,x,y,z,r,w,count=12){
 for(let j=0;j<count;j++){
  const a=j*6.283185/count,b=(j+1)*6.283185/count
  pipe(c,w,x+r*Math.cos(a),y+r*Math.sin(a),z,x+r*Math.cos(b),y+r*Math.sin(b),z)
 }
}
function carriageStock(){
 axle(K,.17,-.35,-.27,-.68,.68);axle(T,.11,-.39,.18,-.54,.54)
 for(const g of both){
  pipe(I,.094,g*.46,-.38,.18,g*.59,-.34,-.58)
  pipe(B,.042,g*.46,-.31,.18,g*.59,-.27,-.58)
  ball(B,.132,g*.66,-.35,-.27);ball(S,.068,g*.76,-.35,-.27)
  post(T,.093,g*.45,-.27,-.36,.02)
 }
}
die('roost',2.65)
carriageStock()
for(const g of both){
 pipe(S,.078,g*.4,-.16,-.84,g*.4,-.16,1.08)
 pipe(B,.053,g*.4,-.05,-.84,g*.4,-.05,1.08)
 for(let j=0;j<6;j++)ball(j%2?C:T,.113,g*.4,-.16,-.73+.15*j)
}
axle(B,.096,-.16,-.81,-.4,.4)
die('kite',2.98)
pipe(T,.297,0,0,-.56,0,0,.36);ball(B,.286,0,.1,.51);ball(K,.221,0,.13,.65)
pipe(W,.093,0,.06,.77,0,-.11,1.03)
for(const g of both){
 ball(A,.104,g*.178,.16,.68);ball(B,.161,g*.3,0,0)
 pipe(B,.047,g*.17,.09,-.55,g*.44,.18,-1.24)
 for(let j=0;j<4;j++)pipe(j%2?C:T,.074,g*.08,0,-.54,g*(.09+.114*j),.13,-1.19)
}
for(let j=0;j<4;j++)bezel(B,0,0,-.5+j*.18,.302,.027)
ball(L,.14,0,0,-.83)
die('quill',3.5)
for(let j=0;j<9;j++){
 const x=-1.29+j*.305,z=.33-.07*j
 pipe(j%2?T:C,.123,x,0,z,x+.34,.012,z-.69+.036*j)
 pipe(B,.036,x,.112,z,x+.34,.112,z-.69+.036*j)
 ball(W,.066,x,.112,z)
}
pipe(B,.104,-1.4,.04,.42,1.44,.06,-.24)
pipe(S,.046,-1.36,.14,.41,1.37,.15,-.24)
die('lodestar',2.88)
carriageStock()
for(const g of both){
 const x=g*.46
 axle(T,.186,.01,-.57,0,x);pipe(I,.22,x,0,-.57,x,0,.83)
 for(let j=0;j<4;j++)ball(j%2?W:S,.194,x,.16,-.55-j*.095)
 for(let j=0;j<42;j++){
  const a=j*1.0472,b=a+1.0472,z=-.36+j*.023
  pipe(j%6===0?B:C,.057,x+.254*Math.cos(a),.254*Math.sin(a),z,x+.254*Math.cos(b),.254*Math.sin(b),z+.023)
 }
 for(const z of [-.4,.64])bezel(B,x,0,z,.29,.053)
 ball(T,.289,x,0,.74);ball(K,.235,x,0,.85);ball(A,.156,x,0,.989)
 bezel(S,x,0,1,.193,.035)
 pipe(C,.052,x,.26,-.46,g*.17,.37,-.58);ball(A,.064,g*.17,.37,-.58)
}
dial(-.74,.197)

for(const g of both){
 const x=g*.46
 for(let i=0;i<3;i++){
  const a=i*2.094,u=Math.cos(a),v=Math.sin(a)
  pipe(S,.053,x+.26*u,.26*v,.56,x+.32*u,.32*v,1.04)
  pipe(B,.048,x+.32*u,.32*v,1.04,x+.18*u,.18*v,1.21)
  ball(A,.054,x+.18*u,.18*v,1.21)
 }
 post(K,.079,x,-.37,.19,.61);for(let i=0;i<3;i++)ball(W,.113,x,.34+i*.123,-.37)
}
axle(C,.05,.65,-.37,-.46,.46)
die('fluxArc',1.1)
post(A,.025,0,0,-.5,.5)


die('trunnion',2.62)
for(const g of both){
 pipe(K,.114,g*.64,-.27,.53,g*.64,-.27,-.56)
 pipe(S,.071,g*.64,-.27,-.54,g*.64,-.27,-.89)
 pipe(C,.049,g*.75,-.22,.36,g*.75,-.22,-.77)
 pipe(B,.052,g*.75,-.22,-.77,g*.43,.07,-.96)
 post(I,.102,g*.56,-.56,-.35,.19)
 ball(B,.096,g*.56,.2,-.56)
 for(let j=0;j<5;j++)ball(j%2?K:B,.13,g*.64,-.27,.19-j*.125)
}
axle(K,.143,-.22,-.72,-.62,.62)
ball(I,.38,0,-.03,-.72);ball(K,.34,0,-.03,-.81)
bezel(C,0,-.03,-.98,.41,.066,20);bezel(B,0,-.03,-1.06,.35,.038,20)
for(let j=0;j<16;j++){
 const a=j*Math.PI/8,x=Math.cos(a),y=Math.sin(a)
 ball(j%2?S:B,.054,x*.425,y*.425-.03,-1.04)
 if(j%2===0)pipe(B,.034,0,-.03,-1.14,x*.35,y*.35-.03,-1.09)
}
ball(B,.153,0,-.03,-1.09);ball(K,.109,0,-.03,-1.16);ball(L,.064,0,-.03,-1.215)
die('inductor',1.62)
post(A,.135,0,0,-.49,.5)
for(let j=0;j<6;j++){
 const a=j*Math.PI/3,x=.24*Math.cos(a),z=.24*Math.sin(a)
 post(j%2?B:C,.03,x,z,-.53,.53)
 ball(S,.044,x,.54,z)
}
for(const g of both){
 ball(I,.253,0,g*.49,0);hoop(B,.255,g*.46,.042,12)
 hoop(C,.24,g*.33,.03,12);hoop(S,.217,g*.24,.023,12)
}
die('hammerGun',3.8)
carriageStock()
pipe(K,.265,0,0,-.85,0,0,1.42)
for(let i=0;i<7;i++){let a=i*6.283/7,x=.265*Math.cos(a),y=.265*Math.sin(a);pipe(i%2?S:C,.057,x,y,-.43,x,y,1.24)}
for(let z of [-.68,-.31,.06,.99,1.28,1.44])bezel(z>1?B:T,0,0,z,.342,.097,16)
ball(K,.29,0,0,1.31);ball(L,.145,0,0,1.48)
for(let g of both){pipe(T,.143,g*.4,0,-.72,g*.4,0,.54);ball(B,.15,g*.4,0,.54)}
die('boltTrail',1.2);post(L,.053,0,0,-.5,.5);post(W,.09,0,0,.41,.5)

function bore(x,y,z,r,end,paint){
 pipe(I,r,x,y,z,x,y,end-.11);pipe(paint,r*1.06,x,y,z,x,y,z+(end-z)*.49)
 for(const f of [.05,.43,.51,.86,.98]){const p=z+(end-z)*f;pipe(f===.86?S:B,r*1.13,x,y,p-.023,x,y,p)}
 ball(0x100e18,r*.93,x,y,end+r*.39);bezel(S,x,y,end+r*1.24,r*.92,r*.21,9)
}
die('revolver',3.9)
pipe(T,.54,0,0,-.79,0,0,.1)
for(let j=0;j<6;j++){const a=j*Math.PI/3,x=.37*Math.cos(a),y=.37*Math.sin(a);bore(x,y,.03,.126,1.37,C);pipe(B,.074,x*1.5,y*1.5,-.7,x*1.5,y*1.5,.1)}
for(const z of [-.72,.09,1.11])bezel(B,0,0,z,.547,.052,16)

pipe(I,.153,0,0,-.31,0,0,1.35);ball(B,.113,0,0,1.43)
for(const g of both){
 for(let i=0;i<9;i++){
  const a=(i-4)*.272,x=g*.74*Math.cos(a),y=.74*Math.sin(a)
  pipe(i%2?C:B,.092,x,y,-.69,x,y,-.26);ball(S,.086,x,y,-.19)
 }
 pipe(K,.092,g*.56,-.22,.04,g*.53,-.16,.88)
}
bezel(T,0,0,.88,.52,.085,16)
die('bowgun',4.4)
pipe(T,.165,0,0,-1.22,0,0,1.69);pipe(W,.06,0,.19,-1.31,0,.19,1.82)
for(const g of both){for(let j=0;j<3;j++){
 const y=j*.128-.13;pipe(j===1?B:T,.09,0,y,.84,g*.79,y,.61);pipe(j===1?C:S,.068,g*.79,y,.61,g*1.32,y,-.22);pipe(W,.024,g*1.32,y,-.22,0,y,-1.04)}
 ball(B,.14,g*1.32,0,-.22);pipe(R,.092,0,.19,-.55,g*.37,.28,-1.16);pipe(B,.056,0,.19,1.86,g*.23,.19,1.46)}

for(const g of both){
 const x=g*1.32
 hoop(B,.246,.09,.051,12,x,-.22);hoop(I,.25,-.1,.05,12,x,-.22)
 for(let i=0;i<6;i++)post(S,.035,x+.21*Math.cos(i*1.047),-.22+.21*Math.sin(i*1.047),-.13,.15)
 pipe(C,.042,x+g*.22,.09,-.33,g*.24,.19,-1.25)
 pipe(T,.102,g*.21,-.11,-.99,g*.21,-.11,.79)
 for(let i=0;i<4;i++)pipe(B,.055,g*.18,0,.58-i*.13,g*(.56+i*.1),.04,.51-i*.16)
 pipe(S,.079,0,.2,1.93,g*.22,.2,1.57)
 for(let i=0;i<3;i++)pipe(R,.058,0,.24,-.44-i*.19,g*.32,.34,-.8-i*.19)
}
die('cyclone',3.4)
post(T,.32,0,0,-.44,.6);hoop(B,.51,.17,.09)
for(let j=0;j<10;j++){let a=j*.62832,x=Math.sin(a),z=Math.cos(a);pipe(j%2?T:S,.115,.37*x,.14,.37*z,1.21*x+.28*z,.41,1.21*z-.28*x);ball(A,.09,1.21*x+.28*z,.41,1.21*z-.28*x)}
ball(B,.26,0,.59,0);ball(A,.15,0,.78,0)

for(let j=0;j<10;j++){
 const a=j*.62832,x=Math.sin(a),z=Math.cos(a),u=1.21*x+.28*z,v=1.21*z-.28*x
 pipe(C,.072,.49*x-.26*z,.23,.49*z+.26*x,u,.38,v)
 pipe(B,.061,u,.39,v,u-.31*z,.6,v+.31*x)
 pipe(S,.054,u,.38,v,u+.29*z,.38,v-.29*x)
 post(I,.059,x*.89,z*.89,-.13,.49);ball(B,.078,x*.89,.49,z*.89)
}
hoop(I,.89,-.13,.069,24);hoop(C,.89,.43,.046,24);hoop(B,.37,.57,.065)

 die('sunhammer',5.4)
 pipe(K,.49,0,0,-1.33,0,0,.3)
 pipe(0xdb4020,.56,0,0,-1.05,0,0,-.35)
 dial(-1.72,.41)
 for(const [z,r,c] of [[-1.37,.46,I],[-1.21,.55,B],[-.98,.56,W],[-.25,.56,C],[.06,.52,K],[.26,.49,B],[1.48,.44,B],[1.85,.55,I],[2.14,.6,B],[2.24,.57,K]])bezel(c,0,0,z,r,.089,18)
 for(let j=0;j<16;j++){
 const a=j*Math.PI/8,x=Math.cos(a),y=Math.sin(a)
 pipe(j%2?I:K,.103,x*.36,y*.36,.22,x*.36,y*.36,1.62)
 pipe(j%2?K:C,.126,x*.36,y*.36,1.54,x*.54,y*.54,2.11)
 if(j%2===0)ball(S,.067,x*.48,y*.48,-1.435)
 }
 for(const s of both){
 pipe(T,.19,s*.57,-.08,-1.02,s*.57,-.08,.28)
 pipe(S,.083,s*.57,-.08,.25,s*.46,-.08,1.45)
 pipe(B,.064,s*.57,.13,-1.02,s*.57,.13,.22)
 pipe(0xf04a24,.13,s*.42,.35,.21,s*.42,.35,1.28)
 pipe(W,.074,s*.42,.44,.33,s*.42,.44,.64)
 pipe(K,.12,s*.36,-.4,-.56,s*.36,-.4,.56)
 }
 for(let j=0;j<5;j++)axle(B,.065,.56,-.9+j*.17,-.27,.27)
 die('blunder',4.8)

bezel(I,0,0,-1.36,.515,.135,18);bezel(B,0,0,-1.47,.48,.053,18)
for(let j=0;j<12;j++){
 const x=Math.cos(j*Math.PI/6),y=Math.sin(j*Math.PI/6)
 ball(S,.062,x*.51,y*.51,-1.51)
 if(j%2===0)pipe(B,.059,0,0,-1.83,x*.45,y*.45,-1.67)
}
bezel(K,0,0,-1.65,.41,.078,18);bezel(C,0,0,-1.72,.411,.045,18);ball(I,.167,0,0,-1.77);ball(B,.097,0,0,-1.886)

pipe(R,.61,0,0,-1,0,0,-.29);bezel(B,0,0,-.63,.635,.08,16)
ball(0x130d16,.61,0,0,-.15);bezel(L,0,0,.49,.421,.037,16)
for(let j=0;j<24;j++){
 const a=j*Math.PI/12,x=Math.sin(a),y=Math.cos(a)
 pipe(j%3?K:I,.125,x*.544,y*.544,.03,x*.836,y*.836,1.38)
}
for(let j=0;j<8;j++){
 const a=j*.7854,x=Math.cos(a),y=Math.sin(a)
 pipe(I,.115,x*.78,y*.78,-.59,x*.85,y*.85,.49)
 pipe(B,.08,x*.85,y*.85,.49,x*1.044,y*1.044,1.24)
 ball(S,.077,x*1.044,y*1.044,1.24)
}
bezel(S,0,0,1.47,.77,.056,24)
for(let j=0;j<16;j++){let a=j*.3927,x=Math.sin(a),y=Math.cos(a);pipe(j%2?C:I,.128,x*.55,y*.55,.38,x*.91,y*.91,1.47);ball(B,.075,x*.95,y*.95,1.57);pipe(L,.041,x*.69,y*.69,-.76,x*.69,y*.69,.17)}
for(const z of [1.28,1.48])bezel(B,0,0,z,.91,.082,20)
die('maul',4.7)
pipe(S,.39,0,0,-1.27,0,0,1.33);for(let j=0;j<8;j++)bezel(j%2?K:C,0,0,-1.13+.16*j,.48,.094,12)
bezel(I,0,0,-1.48,.406,.092,18);bezel(B,0,0,-1.56,.343,.047,16);dial(-1.61,.273)


axle(I,.26,0,.92,-1.05,1.05)
for(const g of both){
 const x=g*.76
 pipe(R,.235,x,0,-.73,x,0,.04);pipe(S,.15,x,0,.05,x,0,.93)
 for(const z of [-.77,-.57,.04,.72])bezel(z>0?B:K,x,0,z,.25,.053,10)
 pipe(C,.065,x*1.3,0,-.68,g*1.22,0,-.32);pipe(C,.065,g*1.22,0,-.32,g*1.22,0,.7);pipe(B,.082,g*1.22,0,.7,x,0,.94)
 for(const s of both){
  const y=s*.29
  pipe(K,.134,0,y,1.12,g*1.18,y,.98);pipe(B,.064,0,y*1.38,1.15,g*1.18,y*1.38,1.01)
  pipe(R,.109,g*.18,y,.94,g*1.05,y,.8)
  for(let i=0;i<4;i++)ball(S,.053,g*(.24+i*.282),y*1.32,.97-i*.044)
  pipe(I,.123,g*1.13,y,.98,g*1.33,y*1.84,1.29);pipe(S,.093,g*1.33,y*1.84,1.29,g*1.29,y*1.73,1.57)
 }
 for(let i=1;i<=4;i++){
  const X=g*i*.269,Z=1.49-i*.044
  post(i%2?I:K,.15,X,Z-.17,-.21,.21);post(S,.112,X,Z,-.21,.21)
  ball(B,.063,X,.345,Z-.19);ball(B,.063,X,-.345,Z-.19)
 }
}
for(let j=-2;j<=2;j++)pipe(j?B:S,.112,0,j*.146,1.38,0,j*.146,1.79-.054*Math.abs(j))
pipe(K,.199,0,-.31,1.41,0,.34,1.41);post(L,.062,0,1.6,-.29,.31)
die('prism',5.7)
pipe(A,.117,0,0,-1.49,0,0,2.21)
for(let j=0;j<3;j++){const a=j*2.094,x=Math.cos(a),y=Math.sin(a);pipe(I,.155,.52*x,.52*y,-1.31,.23*x,.23*y,2.32);pipe(B,.067,.68*x,.68*y,-1.31,.34*x,.34*y,2.32);ball(W,.138,.23*x,.23*y,2.36)}
for(let j=0;j<6;j++)bezel(j%2?B:C,0,0,-1.18+j*.48,.7-j*.039,.064,14)

for(let j=0;j<3;j++){
 const a=j*2.094,x=Math.cos(a),y=Math.sin(a)
 pipe(T,.094,x*.74,y*.74,-1.17,x*1.04,y*1.04,-.82)
 pipe(S,.077,x*1.04,y*1.04,-.82,x*.38,y*.38,2.23)
 for(let i=0;i<8;i++){
  const r=1.02-i*.071,z=-.77+i*.32
  pipe(i%2?B:C,.055,x*r,y*r,z,x*(r-.3),y*(r-.3),z+.25)
 }
 pipe(W,.048,x*.35,y*.35,2.13,x*.22,y*.22,2.65)
}
bezel(B,0,0,2.06,.386,.067,16);bezel(K,0,0,1.81,.398,.045,16)
die('orrery',3.95)
ball(A,.39,0,.28,0);post(I,.19,0,0,-.39,.1);hoop(C,.96,.28,.067,20)
for(let j=0;j<3;j++){const a=j*1.047,x=Math.cos(a),z=Math.sin(a);for(let l=0;l<20;l++){let b=l*.31416,d=b+.31416;pipe(j===1?S:B,.047,x*Math.cos(b),.28+Math.sin(b),z*Math.cos(b),x*Math.cos(d),.28+Math.sin(d),z*Math.cos(d))}ball(T,.208,x,.28,z);ball(A,.114,x*1.17,.28,z*1.17)}

hoop(I,.73,-.32,.094,18);hoop(B,.68,-.21,.041,18)
for(let i=0;i<18;i++){
 const a=i*.349066,x=Math.cos(a),z=Math.sin(a)
 post(i%3?B:T,.071,x*.95,z*.95,.19,.39)
 if(i%3===0){
  pipe(C,.058,x*.69,-.33,z*.69,x*.96,.32,z*.96)
  pipe(S,.057,x*.93,.32,z*.93,x*1.29,.58,z*1.29)
  ball(i%2?B:T,.159,x*1.29,.58,z*1.29);ball(A,.09,x*1.38,.64,z*1.38)
 }
}
bezel(B,0,.28,0,.51,.051,16)
die('sunray',1.2);post(A,.042,0,0,-.5,.5)

for(const cold of [false,true]){
 die(cold?'ionDart':'slagDart',1.24)
 const core=cold?A:L
 post(core,.026,0,0,-.5,-.16);post(core,.052,0,0,-.16,.22);post(core,.084,0,0,.22,.39);ball(W,.094,0,.42,0)
 die(cold?'coilFlash':'flare',1.7)
 for(let n=0;n<6;n++){
 const a=n*Math.PI/3,u=Math.sin(a),v=Math.cos(a)
 pipe(core,.052,.08*u,.08*v,-.16,.32*u,.32*v,.23)
 }
 pipe(core,.136,0,0,-.13,0,0,.42);ball(W,.104,0,0,.54)
}
for(const cold of [false,true]){
 die(cold?'arcBurst':'ironBurst',4.6)
 const hot=cold?A:L
 ball(hot,.32,0,0,0);ball(W,.21,0,.16,0)
 for(let j=0;j<12;j++){
  const a=j*2.39996,u=Math.cos(a),v=Math.sin(a),y=Math.sin(j*1.83)*.91+.21,d=.54+j%6*.21
  pipe(j%3?hot:W,.026+j%3*.011,u*d*.52,y*d*.52,v*d*.52,u*d,y*d,v*d)
  if(cold)pipe(A,.024,u*d,y*d,v*d,u*d*1.17,y*d+.25,v*d*1.17)
 }
 die(cold?'arcShards':'ironShards',4.7)
 for(let j=0;j<8;j++){
  const a=j*2.39996,u=Math.cos(a),v=Math.sin(a),y=Math.sin(j*1.83)*.8+.24,d=.72+j%6*.19
  pipe(j%3?I:B,.05,u*d,y*d,v*d,u*d+.13,y*d+.1,v*d-.06);ball(hot,.045,u*d+.13,y*d+.1,v*d-.06)
 }
}

die('sandWake',3.1)
for(let j=0;j<54;j++){
 const a=j*2.39996,u=Math.cos(a),v=Math.sin(a),r=.87+.12*Math.sin(j*32),h=.025+.09*Math.cos(j*9)
 pipe(j%3?0xd98b53:0xffcb86,.045+(j%4)*.012,u*r,h,v*r,u*r-v*.14,h+.035,v*r+u*.14)
 ball(0xa85631,.032,u*1.14,.16+.11*Math.sin(j),v*1.14)
}
for(const cold of [true,false]){
 die(cold?'corona':'magma',3.25)
 for(let i=0;i<14;i++){
 const a=i*2.39996,x=Math.cos(a),y=Math.sin(a),z=.44*Math.cos(i*4)
 pipe(cold?A:L,.075,x*.15,y*.15,z*.34,x*.82,y*.82,z);ball(W,.11,x*.36,y*.36,z*.4)
 }
 ball(cold?A:L,.34,0,0,0)
}


rods=toolsheds.prism.rods

for(let j=0;j<6;j++){
 const a=j*Math.PI/3+Math.PI/6,c=Math.cos(a),s=Math.sin(a)
 const p=(r,w,z)=>[c*r-s*w,s*r+c*w,z]
 const h=j%2?1.52:1.82
 pipe(K,.136,...p(.42,0,-1.29),...p(h,0,-.68))
 for(let i=-3;i<=3;i++){
  const w=i*.095
  pipe(Math.abs(i)===3?B:i===0?W:i>0?C:T,.081,...p(.62,w*.54,-1.4),...p(h-Math.abs(w)*1.39,w,-.86-Math.abs(w)*.38))
 }
 for(const g of both)pipe(B,.067,...p(h-.42,g*.29,-.97),...p(h+.08,0,-.73))
 ball(S,.102,...p(.84,0,-1.46));pipe(C,.083,...p(h-.14,0,-.54),...p(.67,0,.45))
}
pipe(I,.53,0,0,-1.51,0,0,-.93);bezel(B,0,0,-1.67,.49,.082,18)
ball(K,.43,0,0,-1.8);bezel(T,0,0,-2.05,.335,.07,16);ball(A,.25,0,0,-2.05);ball(W,.098,.06,.08,-2.21)
rods=toolsheds.orrery.rods
toolsheds.orrery.size=4.65

for(const g of both){
 const arc=(a,r,z)=>[g*Math.cos(a)*r,.37+Math.sin(a)*r,z]
 for(let i=0;i<12;i++){
  const a=-1.27+i*.188,b=a+.188,r=1.32+.22*Math.sin(i*.28)
  pipe(I,.178,...arc(a,r,0),...arc(b,r,0))
  for(const d of both){
   pipe(B,.064,...arc(a,r+.13,d*.126),...arc(b,r+.13,d*.126))
   pipe(i%4?T:C,.082,...arc(a,r,d*.157),...arc(b,r,d*.157))
   if(i%3===1)ball(W,.078,...arc(a,r,d*.24))
  }
 }
 pipe(B,.121,...arc(.94,1.37,0),g*.38,1.92,0);ball(A,.108,g*.38,1.92,0)
 pipe(C,.126,g*.38,-.85,0,g*.19,-.19,0)
}
hoop(K,.54,-.59,.135);hoop(B,.57,-.51,.056)

for(const [name,z,r] of [['revolver',-1.14,.59],['lodestar',-.81,.4],['bowgun',-1.22,.31],['maul',-1.48,.42]]){
 rods=toolsheds[name].rods
 bezel(K,0,0,z,r,.081,16);bezel(B,0,0,z-.07,r,.044,16)
 for(let j=0;j<6;j++){
  const a=j*Math.PI/3,x=Math.cos(a)*r,y=Math.sin(a)*r
  pipe(C,.061,x,y,z,0,0,z-.14);ball(S,.057,x,y,z-.113)
 }
 if(name!=='maul'){ball(I,.164,0,0,z-.12);ball(name==='lodestar'?A:B,.094,0,0,z-.241)}
 for(const g of both){pipe(I,.089,g*r,0,z,g*r*1.46,.18,z+.55);pipe(B,.048,g*r,0,z-.048,g*r*1.46,.27,z+.55)}
}
rods=toolsheds.cyclone.rods
for(let i=0;i<5;i++){
 const a=i*Math.PI*.4,x=Math.cos(a),z=Math.sin(a)
 pipe(T,.107,x*.87,-.09,z*.87,x*.42,.91,z*.42);pipe(B,.058,x*.42,.91,z*.42,x*.13,1.11,z*.13)
}
hoop(C,.46,.84,.067);ball(A,.136,0,1.08,0)
rods=toolsheds.blunder.rods
for(const g of both){
 pipe(K,.152,g*.55,0,-1.19,g*.96,.47,-.61);pipe(C,.118,g*.96,.47,-.61,g*.94,.47,.54)
 for(let i=0;i<5;i++)pipe(B,.137,g*.96,.47,-.54+i*.22,g*.96,.47,-.51+i*.22)
 pipe(S,.09,g*.94,.47,.54,g*.74,.36,1.19)
}


die('jackrabbit',3.28)
for(const s of both){
 const z=s*.96
 for(let j=0;j<20;j++){
 const a=j*Math.PI/10,b=a+Math.PI/10
 const rim=(c,r,R,x)=>pipe(c,r,x,-.36+R*Math.sin(a),z+R*Math.cos(a),x,-.36+R*Math.sin(b),z+R*Math.cos(b))
 rim(K,.142,.383,0);rim(0x433841,.145,.398,0)
 for(const h of both){rim(B,.032,.293,h*.116);if(j%4===0)pipe(S,.034,.1*h,-.36,z,.1*h,-.36+.28*Math.sin(a),z+.28*Math.cos(a))}
 }
 axle(T,.165,-.36,z,-.155,.155);axle(B,.091,-.36,z,-.231,.231)
 pipe(K,.077,.185*s,-.36,-.96,.185*s,-.38,.24)
 pipe(B,.06,.185*s,-.36,.96,.185*s,.43,.57)
 pipe(S,.042,.185*s,-.35,-.96,.185*s,.07,-.35)
 pipe(C,.062,.23*s,-.38,.28,.23*s,.04,-.86)
 pipe(S,.097,.247*s,-.06,-.59,.247*s,.105,-1.14);ball(K,.081,.247*s,.11,-1.2)
 pipe(T,.109,.24*s,-.26,.27,.24*s,-.06,.18);ball(B,.085,.33*s,-.18,.16)
 pipe(R,.074,.16*s,.06,-.3,.16*s,.29,-1.14)
 pipe(B,.03,.16*s,.36,.56,.42*s,.4,.39);ball(K,.052,.42*s,.4,.39)
}
axle(I,.295,-.217,0,-.13,.13);pipe(K,.145,0,.04,-.6,0,.04,.34)
pipe(R,.246,0,.11,.14,0,.19,.45);axle(W,.052,.17,.32,-.245,.245)
pipe(R,.12,0,.18,-.67,0,.28,-1.14);axle(L,.056,.28,-1.248,-.118,.118)
pipe(T,.135,0,.24,-.73,0,.24,-.81);axle(B,.178,.358,.67,-.09,.09);ball(W,.147,0,.36,.794);ball(A,.096,0,.36,.88)
pipe(T,.07,0,.42,.66,0,.69,.54);pipe(R,.06,0,.27,.87,0,.224,1.22)

 die('dustwing',4.9)
const sea=0x128ea3,ivory=0xffe6ae,blue=0x133451
for(const [x,z] of [[0,1.32],[-.99,-1.01],[.99,-1.01]]){
 for(let j=0;j<20;j++){
 const a=j*Math.PI/10,b=a+Math.PI/10
 function arc(col,r,R,h){pipe(col,r,x+h,-.43+R*Math.sin(a),z+R*Math.cos(a),x+h,-.43+R*Math.sin(b),z+R*Math.cos(b))}
 arc(K,x?.205:.162,x?.39:.43,0)
 for(const s of both){arc(B,.04,.319,s*(x?.19:.136));if(j%4===0)pipe(I,.047,x+s*.14,-.43,z,x+s*.14,-.43+.31*Math.sin(a),z+.31*Math.cos(a))}
 if(j<9&&j>1)arc(x?sea:ivory,.089,.632,0)
 }
 axle(blue,.244,-.43,z,x-.149,x+.149);axle(C,.14,-.43,z,x-.21,x+.21);axle(S,.087,-.43,z,x-.25,x+.25)
}
axle(K,.132,-.43,-1.01,-1,1);pipe(blue,.307,0,-.33,-1.25,0,-.32,.66)
for(const s of both){
 const x=s*.54
 pipe(B,.069,s*.19,-.43,1.32,s*.19,.52,.78);pipe(blue,.08,s*.18,.49,.77,s*.51,.42,.51);ball(K,.084,s*.51,.42,.5)
 pipe(C,.082,x,-.43,-1.01,s*.24,-.21,.61);pipe(S,.071,x,-.42,-1.01,x,.14,-.67)
 pipe(sea,.289,x,.027,-1.34,x,.027,-.32)
 for(const z of [-1.2,-.54])pipe(ivory,.311,x,.027,z,x,.027,z+.035)
 pipe(blue,.226,x,.027,-1.49,x,.027,-1.4);ball(A,.125,x,.027,-1.63)
 pipe(B,.057,x,.276,-1.24,x,.32,-.35);pipe(C,.061,x,.28,-.36,s*.33,-.13,.47)
 pipe(R,.13,s*.34,-.25,.12,s*.34,.03,.59);pipe(blue,.071,s*.37,.05,-.92,s*.37,.62,-1.35)
 ball(L,.08,s*.37,.52,-1.39);axle(K,.055,-.37,.23,0,x)
}
pipe(K,.197,0,-.074,.46,0,-.08,-.34);pipe(I,.217,0,.115,-.4,0,.12,-1.07)
axle(sea,.21,.39,-1.27,-.27,.27);axle(ivory,.086,.54,-1.32,-.33,.33);axle(L,.054,.416,-1.49,-.24,.24)
pipe(sea,.3,0,.11,.55,0,.26,.88);pipe(ivory,.237,0,.3,.78,0,.37,1.08);ball(A,.163,0,.366,1.25);pipe(blue,.12,0,.51,.96,0,.73,.79)
post(S,.027,.69,-1.02,.22,1.27);pipe(R,.087,.69,1.24,-1.02,.69,1.14,-1.43);ball(W,.061,.69,1.31,-1.02)


;$run.rule=2;$module("mountStock.js",$m,{"game":true});
