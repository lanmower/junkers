import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./look.js";$run.rule=3;

const grain = new Uint8Array(128 * 128 * 4);
for (let i = 0, h = 7; i < grain.length; i++) { h = (Math.imul(h, 1664525) + 1013904223) | 0; grain[i] = h >>> 24; }
export const textures = {counterGrain:{source:"cdn/value.3f8b97441620f6387e99ceea8751c17bf3880e17ab53e908c3b90ea12272e8d1.png",format:"rgba8unorm"}, dryAir:{source:"cdn/value.b189359d12a7e326c2425207f491fc8ccd5aa82a44fdab6e0da2e3f29fb0ec23.png",format:"rgba8unorm"}, dryWash: {source:'cdn/value.6b9aafea2ce65a96289867ab6ee02720160338dfd0c6f4c9bde2af058ae8c1ce.png',format:'rgba8unorm'}, savannahSky: { source: "cdn/value.e6cc8cff1730ad584e90ffe911b01cdcdf03dcd46521629af6472b6db22a4cf3.png", format: "rgba8unorm" }, grain: { source: grain, size: [128, 128], format: "rgba8unorm" } };
export const shader = `
// The colors, each as light (1: the picture's white). The sky: overhead, a quarter of the way up, low, at its foot; round a low sun and near it; its wisps; under the horizon, where the ground sends its color up
const skyHigh = vec3f(.055,.068,.11); const skyUp = vec3f(.238,.137,.119); const skyLow = vec3f(.68,.343,.159);
const skyFoot = vec3f(0.9216, 0.6939, 0.3813); const skyWarm = vec3f(1.0, 0.5776, 0.2307); const skyGlow = vec3f(1.0, 0.7454, 0.3515);
const skyWisp = vec3f(1.0, 0.7913, 0.5776); const skyUnder = vec3f(0.305, 0.162, 0.067); const skyBand = vec2f(.1, .38);
// the sun's disc, over white: an HDR screen shows it so
const sunDisc = vec3f(6., 6., 5.13);
// the air far off, and far off toward the sun; the share of light a meter of it stops
const airFar = vec3f(.466,.251,.167); const airWarm = vec3f(0.97, 0.534, 0.216); const airThick = 0.00305;
// Fixed exponents over unit Fresnel terms, no log/exp pair.
fn inkPower3(x:f32)->f32{return x*x*x;}
fn inkPower4(x:f32)->f32{let y=x*x;return y*y;}
fn inkPower5(x:f32)->f32{return inkPower4(x)*x;}
fn grained(uv: vec2f) -> vec2f { return textureSampleLevel(grain, repeatSampler, uv, 0.).rg - .5; }
// how far a unit direction is from the sun's, 0 at it, heights doubled: warm round a low sun, widest at the horizon
fn sunOff(direction: vec3f) -> f32 { let sun = sunDirection(); return 1. - (dot(direction, sun) + 3. * direction.y * sun.y) * inverseSqrt((1. + 3. * direction.y * direction.y) * (1. + 3. * sun.y * sun.y)); }
fn environment(direction: vec3f) -> vec3f {
  if (direction.y <= -.2) { return skyUnder; } // well under the horizon: the ground alone
  return skyLight(direction, sunOff(direction));
}
// off: its sunOff. skyFoot is mixed in under skyBand.x, skyHigh over skyBand.y
fn skyLight(direction: vec3f, off: f32) -> vec3f {
  let up = direction.y;
  if (up < skyBand.x || up > skyBand.y) {
    if (up > skyBand.y) { return glowed(mix(mix(skyLow, skyUp, smoothstep(.07, .42, up)), skyHigh, skyEase((up - skyBand.y) / (1. - skyBand.y))), off); }
    if (up < 0.) { return mix(skyUnder, glowed(skyFoot, off), smoothstep(-.2, -.01, up)); }
    let foot = mix(skyFoot, skyLow, skyEase(up / skyBand.x));
    if (up < .07) { return glowed(foot, off); }
    return glowed(mix(foot, skyUp, skyEase((up - .07) / .35)), off);
  }
  return glowed(mix(skyLow, skyUp, skyEase((up - .07) / .35)), off);
}
fn skyEase(t: f32) -> f32 { return t * (t * (3. - 2. * t)); }
fn glowed(seen: vec3f, off: f32) -> vec3f { return mix(seen + (.92 * skyWarm - .92 * seen) * exp(-off / .05), skyGlow, exp(-off / .016)); }
fn sky(direction: vec3f) -> vec3f {return skyPrint(direction,direction);}
fn millPoint(p:vec3f)->vec3f{
 let v=p.xz-vec2f(24.,0.);let a=abs(v);
 let u=select(select(vec2f(0.,10.87),vec2f(10.87,0.),a.x>a.y),vec2f(7.686),min(a.x,a.y)>.4142*max(a.x,a.y))*sign(v);
 return vec3f(u.x+24.,4.97,u.y);
}
// The crane has two pairs of pendants over the pit. The working pair
// are six metres left of the centre. Handrail lights are half a bay off.
fn millRail(p:vec3f)->vec3f{
 // The eight lights lie halfway between cardinal and diagonal rays.
 let v=p.xz-vec2f(24.,0.);let major=abs(v.x)>abs(v.y);
 let offset=select(vec2f(.38268343,.92387953),vec2f(.92387953,.38268343),major)*select(vec2f(-7.09),vec2f(7.09),v>=vec2f());
 return vec3f(24.+offset.x,2.82,offset.y);
}
fn brassLight(d:vec3f,n:vec3f,w:f32)->f32{
 let range2=dot(d,d);
 return (.044+.956*saturate(dot(n,d)*inverseSqrt(max(.001,range2))))/(w+range2);
}
fn copperDiffuse(p:vec3f,n:vec3f,key:vec3f,side:vec3f,wall:vec3f,rail:vec3f)->vec3f{
 let level=smoothstep(-.74,.94,n.y);
 let base=mix(vec3f(.088,.052,.036),vec3f(.113,.139,.178),level);
 let damp=1.-.71*smoothstep(6.,11.8,distance(p.xz,vec2f(24.,0.)));
 let lights=vec3f(60.,39.,22.)*brassLight(key,n,8.)+vec3f(12.,18.,24.)*brassLight(side,n,6.);
 return base*(.48+.52*damp)+lights*damp+vec3f(6.8,2.76,.95)*brassLight(wall,n,1.4)+vec3f(2.55,1.12,.41)*brassLight(rail,n,.59);
}
fn millLight(p:vec3f,n:vec3f)->vec3f{
 return copperDiffuse(p,n,vec3f(18.,8.78,.69)-p,vec3f(30.,8.78,-.69)-p,millPoint(p)-p,millRail(p)-p);
}
fn copperReflection(r:vec3f,l:vec3f,sharp:f32)->f32{
 let range2=dot(l,l);let c=saturate(dot(r,l)*inverseSqrt(max(.001,range2)));
 let h=1.+sharp*(1.-c);return c/(h*h*(2.+range2));
}
fn millMetal(p:vec3f,n:vec3f,albedo:vec3f,metal:f32,rough:f32)->vec3f{
 let v=normalize(camera.at-p);let r=reflect(-v,n);
 let key=vec3f(18.,8.78,.69)-p;let side=vec3f(30.,8.78,-.69)-p;
 let l=millPoint(p)-p;let rail=millRail(p)-p;
 let light=copperDiffuse(p,n,key,side,l,rail);
 let sharp=2.8+55.*(1.-rough)*(1.-rough);
 let spec=vec3f(188.,133.,84.)*copperReflection(r,key,sharp)+vec3f(38.,66.,90.)*copperReflection(r,side,sharp)+vec3f(18.,9.,4.)*copperReflection(r,l,sharp)+vec3f(8.,4.,1.6)*copperReflection(r,rail,sharp);
 let fresnel=inkPower4(1.-saturate(abs(dot(v,n))));
 let f0=mix(vec3f(.048),albedo,metal);
 let panel=1.-smoothstep(.02,.26,abs(r.y-.42)+.21*abs(r.x));
 let bounce=mix(vec3f(.102,.046,.032),vec3f(.16,.216,.29),smoothstep(-.42,.86,r.y))*(.94+.38*panel*(1.-rough));
 return albedo*light*(1.-.58*metal)+(f0+(.44-.4*rough)*fresnel*(1.-f0))*(bounce+spec*(1.-rough*.67));
}
fn millPaint(p:vec3f,n:vec3f,id:u32)->vec3f{
 if(id==12u){return vec3f(4.9,2.03,.58);}if(id==11u){return vec3f(.035,.78,.94)*(.48+.52*abs(n.z));}
 let col=array<vec3f,8>(vec3f(.13),vec3f(.044,.036,.057),vec3f(.18,.18,.23),vec3f(.36,.078,.021),vec3f(.047,.103,.105),vec3f(.66,.33,.058),vec3f(.75,.58,.42),vec3f(.69,.038,.014));
 let pat=textureLoad(hammerRelief,vec2i(fract((p.xy+p.zy*vec2f(.86,.06))/3.4)*512.),0);
 let rgb=millMetal(p,n,col[min(id,7u)]*(.24+pat.b),select(.41,.71,id==5u||id==6u),.55);
 return rgb*mix(1.,.46,smoothstep(10.,16.,distance(p,camera.at)));
}
fn deepLamp(p:vec3f,n:vec3f)->vec3f{
 if(p.x>10.){return millLight(p,n);}
 // Mirror the paired awnings across the spillway. Each side has two
 // lamps on the counter and four suspended over the side crates.
 var local=0.;
 for(var j=0;j<2;j++){
  let q=vec3f(select(-p.x,p.x,j==1),p.y,p.z);
  let facing=vec3f(select(-n.x,n.x,j==1),n.y,n.z);
  local+=brassLight(vec3f(1.27,2.25,-1.4)-q,facing,.93)+brassLight(vec3f(3.43,2.33,-1.4)-q,facing,.93);
  if(q.x>-.7){
   local+=brassLight(vec3f(6.62,2.56,-.76)-q,facing,.98)+brassLight(vec3f(6.62,2.48,1.4)-q,facing,.98);
   local+=brassLight(vec3f(6.62,2.76,2.63)-q,facing,.98)+brassLight(vec3f(6.62,2.84,4.79)-q,facing,.98);
  }
 }
 let fill=vec3f(0.,1.,-4.75)-p;let top=vec3f(-2.4,5.,-5.88)-p;
 let channel=1.-smoothstep(.45,3.65,abs(p.x));
 let bounce=channel*(1.-smoothstep(.15,3.7,p.y))*(1.-smoothstep(-2.,2.2,p.z))*(.58-.42*n.y);
 let indirect=mix(vec3f(.058,.038,.035),vec3f(.076,.105,.149),.5+.5*n.y)+vec3f(.015,.284,.31)*bounce;
 // Occlusion under valances and lower counter returns; narrow pools around oil lamps.
 let x=abs(p.x);let bay=abs(x-2.34);let hood=(1.-smoothstep(1.12,1.6,bay))*(1.-smoothstep(.56,1.64,abs(p.z+2.15)));
 let shade=1.-.46*hood*(1.-smoothstep(.62,1.73,p.y));
 let pool=vec3f(bay-1.08,p.y-2.28,p.z+1.4);
 let dist=dot(pool,pool);let fall=smoothstep(-.95,1.75,p.z);
 local*=.64+.92/(.56+dist)+.12*fall;
 // Suspended light returned from the enamel around each stall.
 let returnPool=hood*(1.-smoothstep(.84,2.56,p.y))*(.6-.4*n.y);
 let painted=mix(vec3f(.018,.082,.078),vec3f(.118,.035,.016),smoothstep(-.55,.55,p.x));
 let rim=brassLight(vec3f(-.8,6.,-4.4)-p,n,2.8);
 return (indirect*vec3f(.66,.92,1.18)+painted*returnPool+vec3f(4.36,2.13,.81)*local+vec3f(.19,2.34,2.98)*brassLight(fill,n,2.1)+vec3f(.68,5.8,7.2)*brassLight(top,n,2.8)+vec3f(1.6,3.7,5.2)*rim)*shade;
}
fn counterStock(p:vec3f)->vec4f{
 let uv=vec2f(p.x+p.z*.74,p.y+.14*p.z);
 return textureSampleLevel(counterGrain,repeatSampler,uv*vec2f(.67,.36),clamp(log2(max(.1,distance(camera.at,p)*.37)),0.,4.));
}
fn skyPrint(direction:vec3f,bankRay:vec3f)->vec3f {
 if(camera.space==2u){return vec3f(.025,.012,.022);}
  let off = sunOff(direction); let toSun = dot(direction, sunDirection()); let seen = skyLight(direction, off);
  // the sun's glare, skipped where it adds nought; its disc: the sky's one light over 1.25
  if (toSun > .97) {
    let near = 1. - toSun; let risen = step(-.02, direction.y); let glare = .15 * exp(-near / .0014);
    if (near < .0016) { return (wisped(mix(seen, sunDisc, risen * max(glare, smoothstep(.00046, .00032, near))), bankRay, sunOff(bankRay))); }
    return (wisped(mix(seen, sunDisc, risen * glare), bankRay, sunOff(bankRay)));
  }
  return (wisped(seen, bankRay, sunOff(bankRay)));
}
// Cylindrical bank of dry-season cumulus. Warm tops, cooler dust-shadowed undersides.
fn wisped(light: vec3f, direction: vec3f, off: f32) -> vec3f {
  if(direction.y<.009 || direction.y>.8){return light;}
  let theta=atan2(direction.x,-direction.z)*.15915494;
  let x=u32(fract(theta)*1536.);
  let y=u32(asin(direction.y)*224.);
  if(y>=120u){return light;}
  let stamp=unpack4x8unorm(vapourStamp[y*1536u+x]);
  return mix(light,stamp.rgb*1.3,stamp.a);
}
var<storage,read_write> skyAngles:array<vec2f>;
var<storage,read_write> vapourStamp:array<u32>;
var<storage,read> skyBeat:array<u32>;
// Hold the cloud layer in world angles. Camera, glare and sky gradient stay live.
fn printVapour(i:u32){
  if(skyBeat[0]==0u || mainCamera.space==2u){return;}
  let theta=(f32(i%1536u)+.5)/1536.;
  let elev=(f32(i/1536u)+.5)/224.;
  if(elev>.536){vapourStamp[i]=0u;return;}
  let az=skyAngles[i%1536u];let el=skyAngles[1536u+i/1536u];
  let direction=vec3f(az.x*el.y,el.x,-az.y*el.y);
  let off=sunOff(direction);
  let uv=vec2f(theta+.517+camera.time/3600.+.000266667*sin(camera.time*.104719755),(.105+(elev-.105)*1.5)*1.29);
  // Differential uplift: sunlit caps shear free as dry air eats inward.
  let seconds=camera.time*.25;
  let eddy=textureSampleLevel(dryAir,repeatSampler,uv*vec2f(3.,.54)+seconds*vec2f(.005,-.0091666667),0.).rgb-.5;
  let veil=textureSampleLevel(dryAir,repeatSampler,uv*vec2f(9.,2.9)+seconds*vec2f(-.013333333,-.021666667)+eddy.xy*.045,0.).rgb-.5;
  // Convection changes the silhouette on a much shorter clock than wind.
  // Rotate through independent fields, so neighbouring columns rise and
  // collapse out of phase, with a shared, comparatively still cloud base.
  let column=textureSampleLevel(dryAir,repeatSampler,uv*vec2f(4.,.25)+eddy.xy*.035,0.).rgb-.5;
  let phase=seconds*vec2f(.44854962,.72431164);
  let pulse=dot(column.xy,vec2f(cos(phase.x),sin(phase.x)));
  let boil=dot(eddy.yz,vec2f(cos(phase.y),sin(phase.y)));
  let lift=clamp(pulse+.39*boil,-.48,.48);
  let crown=smoothstep(.075,.39,uv.y);
  let dry=smoothstep(-.25,.47,eddy.z*.55+veil.y*.4-lift*.95);
  let shape=uv+(eddy.xy+.29*veil.xz)*vec2f(.009,.067)-vec2f(.002,.035)*dry+vec2f(.011*boil*crown,-lift*(.032+.235*crown));
  let bank=textureSampleLevel(savannahSky,repeatSampler,shape,0.);
  let core=textureSampleLevel(savannahSky,repeatSampler,shape,3.).g;
  let density=.33*bank.g+.44*core+.23*bank.r+.27*veil.z-1.03*dry;
  let moisture=.21*smoothstep(-.18,.21,density)+.79*smoothstep(.04,.39,density);
  
  let xy=2.*bank.ba-1.;
  let east=normalize(vec3f(-direction.z,0.,direction.x));
  let altitude=cross(east,direction);
  let puffN=normalize(east*xy.x+altitude*xy.y-direction*sqrt(max(.0001,1.-dot(xy,xy))));
  let facing=dot(puffN,sunDirection());
  let glow=exp(-off/.084);
  let floorColor=mix(vec3f(.226,.114,.085),vec3f(.79,.51,.29),glow);
  let sunlit=mix(vec3f(.71,.387,.19),vec3f(1.28,.923,.548),glow);
  let lightBand=bank.r*.76+core*.24+.087*facing+.023*puffN.y+.12*glow;
  let tone=.053+.40*smoothstep(.386,.423,lightBand)+.36*smoothstep(.603,.645,lightBand)+.187*smoothstep(.821,.853,lightBand);
  let cloud=mix(vec3f(.217,.176,.201),vec3f(1.28,1.092,.814),tone);
  let weight=mix(bank.g,core,dry*.49)*moisture*.34*smoothstep(.017,.164,direction.y)*(1.-smoothstep(.38,.505,direction.y));
  vapourStamp[i]=pack4x8unorm(vec4f(cloud/1.3,min(1.,weight*1.65)*(1.-.55*glow)));
}
struct Lit { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f }
fn lit(s: Lit) -> vec4f {
  // glints and the sky in it, asked ahead of its matte light: none, all rough, no metal
  if (s.roughness < 1. || s.metalness != 0.) { return vec4f(hazed(specular(s.at, s.normal, s.roughness, mix(vec3f(.04), s.color, s.metalness)) + matteOf(s.color * (1. - s.metalness), s.at, s.normal) + s.emissive, s.at), 1.); }
  return vec4f(hazed(matteOf(s.color, s.at, s.normal) + s.emissive, s.at), 1.);
}
fn matteOf(color: vec3f, at: vec3f, normal: vec3f) -> vec3f { return color * (sunlight(at, normal) + lamplight(at, normal) + ambient(at, normal)); }
fn hazed(color: vec3f, at: vec3f) -> vec3f {
  let way = at - camera.at; let far = length(way); let to = max(dot(way / max(far, .001), sunDirection()), 0.);
  return (mix(color, mix(airFar, airWarm, exp(-(1. - to) / .02)), 1. - exp(-airThick * far - .36*smoothstep(41.,188.,far))));
}
fn pbr(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f { return lit(Lit(color, at, normal, roughness, metalness, emissive)).rgb; }
// tonemapSDR: the light as it is; over 0.8 it keeps its color nearing white, a tanh by an exp. An HDR screen shows what that lays at white over white, softly, by stops over 1.25, where light first reaches white; another's peak is 1. camera.peak, the same: the arm's first read keeps the arm
fn tonemap(color: vec3f) -> vec3f {
  let m = max(color.r, max(color.g, color.b)); if (m <= .8 && mainCamera.peak == 1.) { return color; }
  let bent = tonemapSDR(color); let peak = camera.peak; if (peak == 1.) { return bent; }
  let p = log2(peak); let s = log2(max(m / 1.25, 1.001));
  return bent * exp2(p * s * s / (s * s + p * p));
}
fn tonemapSDR(color:vec3f)->vec3f{
 let m=max(color.r,max(color.g,color.b));if(m<=.8){return color;}
 let peak=.8+.2*(1.-1./(1.+5.*(m-.8)));
 return mix(color,vec3f(dot(color,vec3f(.2126,.7152,.0722))),.212*smoothstep(.86,4.1,m))*(peak/m);
}
`;

;$run.rule=2;$module("look.js",$m,{"game":true});
