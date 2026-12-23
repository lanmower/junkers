import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./retort.js";$run.rule=3;
export const finish=`
fn cuGrain(p:vec2f)->f32{
 let i=vec2i(floor(p));var h=bitcast<u32>(i.x)*1442695041u ^ bitcast<u32>(i.y)*1597334677u;
 h=(h^(h>>16u))*2246822519u;return f32(h^(h>>13u))/4294967296.;
}
fn cuCloud(p:vec2f)->f32{
 let i=floor(p);let f=fract(p);
 return mix(mix(cuGrain(i),cuGrain(i+vec2f(1,0)),f.x),mix(cuGrain(i+vec2f(0,1)),cuGrain(i+1.),f.x),f.y);
}
fn cuRamp(a:f32,b:f32,x:f32)->f32{return clamp((x-a)/(b-a),0.,1.);}
fn cuStamp(p:vec3f,w:u32)->u32{
 let a=atan2(p.x,p.z);let u=.416*a;let y=p.y;
 let blot=cuCloud(vec2f(11.*u+2.*p.x,10.*y+p.z));let fleck=cuCloud(vec2f(u*56.,y*53.));let stain=cuCloud(vec2f(u*34.+p.x,4.*y+blot));let chip=cuGrain(vec2f(u*104.,y*110.));
 var kind=(w>>12u)&15u;var col=vec3f(.119,.114,.15);var shade=.79+.34*blot+.21*(fleck-.5);var bump=.035;
 let green=vec3f(.24,.57,.5);let polish=vec3f(1.,.84,.51);
 if(kind==1u){
 let seam=min(min(abs(y-.39),abs(y-.618)),min(abs(y-.778),min(abs(y-.859),abs(y-1.052))));
 let heat=cuRamp(.55,.37,y+.052*(blot-.5));let dark=1.-cuRamp(.01,.059,seam);
 let drip=stain*.59+blot*.26+.15*fleck+.17*dark+.095*cuRamp(.63,.77,y);
 col=vec3f(.87-.42*heat,.452-.24*heat,.261+.03*heat);shade*=1.-.47*dark;
 let band=floor(y*21.);let strike=cuGrain(vec2f(u*21.+.5*(band%2.),band));
 shade*=.88+.22*strike+.06*sin(320.*y+blot*4.);bump=.106;
 if(drip>.79&&length(p.xz)>.18){col=green;kind=5u;shade*=.75+.5*fleck;}
 else if(chip>.946&&fleck>.54){col=vec3f(1.,.68,.41);kind=2u;}
 else if(heat>.67||dark>.66){kind=4u;}
 }else if(kind==2u||kind==3u){
 col=select(vec3f(.87,.605,.276),vec3f(.97,.724,.372),kind==3u);bump=.048;
 let joint=min(min(abs(y-1.33),abs(y-1.18)),min(abs(y-.81),abs(y-.31)));
 if(blot*.51+stain*.26+fleck*.23+.18*(1.-cuRamp(0.,.07,joint))>.76){kind=5u;col=green;}
 else if(fleck+.38*chip>.94){col=polish;kind=3u;}else if(blot<.3){shade*=.68;}
 }else if(kind==4u){col=select(vec3f(.23,.22,.25),vec3f(.47,.4,.344),chip>.86);if(blot*fleck>.48){col=vec3f(.437,.254,.156);}}
 else if(kind==5u){col=select(vec3f(.126,.456,.437),polish,chip>.92);}
 else if(kind==6u){col=vec3f(.98,.897,.717);shade=.99;bump=.003;}
 else if(kind==7u){col=vec3f(.69,.73,.755);}
 else if(kind==8u){col=vec3f(.686,.186,.104);if(y<.33){kind=10u;col=vec3f(.51,.215,.088);}}
 // Inner turns stay tarnished, outer shoulders wear bright.
 if(kind==3u||kind==2u){
  let inward=1.-smoothstep(.11,.21,length(p.xz-vec2f(.733,0.)));
  let heat=1.-smoothstep(.01,.073,min(abs(y-1.32),abs(y-.816)));
  shade*=.95-.29*inward-.24*heat-.18*stain;
  bump=.075;
 }
 let c=vec3u(round(15.*clamp(col*shade,vec3f(0.),vec3f(1.))));
 let nick=bump*(fleck-.5);let dent=bump*(cuCloud(vec2f(25.*u+13.,25.*y))-.5);
 let n=botanicalNormal(w)+vec3f(nick*cos(a),dent,-nick*sin(a));let b=n/dot(abs(n),vec3f(1.));
 let oct=vec2u(round(128.+127.*select(b.xy,(1.-abs(b.yx))*select(vec2f(-1.),vec2f(1.),b.xy>=vec2f(0.)),b.z<0.)));
 return c.x|(c.y<<4u)|(c.z<<8u)|(kind<<12u)|(oct.x<<16u)|(oct.y<<24u);
}`

;$run.rule=2;$module("retort.js",$m,{"game":true});
