import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./coachWear.js";$run.rule=3;


function coachGrain() {
  const field = new Uint8Array(64*64*64)
  let seed = 391
  for (let i=0; i<field.length; ++i) {
    
    let total=0
    for (let j=0; j<12; ++j) {
      seed=(Math.imul(seed,1664525)+1013904223)|0
      total+=seed>>>24
    }
    field[i]=Math.max(0,Math.min(255,Math.round(127.5+(total-1530)*(255/2048))))
  }
  const packed=new Uint8Array(520*520*4)
  for(let z=0;z<64;z++) {
    const start=(z&7)*65+(z>>3)*65*520
    for(let y=0;y<=64;y++) for(let x=0;x<=64;x++) {
      const src=(y&63)*64+(x&63)
      const dst=4*(start+y*520+x)
      packed[dst]=field[4096*z+src]
      packed[dst+1]=field[4096*((z+1)&63)+src]
      packed[dst+3]=255
    }
  }
  return packed
}
export const coachTextures={coachGrainPairs:{source:coachGrain(), size:[520,520], format:'rgba8unorm'}}

export const coachWear=`
fn coachCastField(p:vec3f)->f32 {
  let q=fract(p*(1./64.))*64.;
  let iz=u32(q.z);
  let tile=vec2f(f32(iz&7u),f32(iz>>3u));
  let uv=(tile*65.+q.xy+.5)/520.;
  let pair=textureSampleLevel(coachGrainPairs,linearSampler,uv,0.).rg;
  return mix(pair.r,pair.g,fract(q.z))*8.-4.;
}

// tintIn is the unlit sRGB casting colour (0..1), including any baked
// contact shade. Normal lighting stays separate from this pigment pass.
fn coachPatina(local:vec3f, normalIn:vec3f, tintIn:vec3f, metalId:u32, frameId:u32, edge:f32, pit:f32, lathe:vec3f)->vec4f {
  if (metalId>4u) {
    return vec4f(select(tintIn,vec3f(.045,.21,.24),metalId==7u),0.);
  }
  // The body rows in the old bake are numbered 0,6,7,8. Only Beetle
  // takes heat bloom; oil and tread dirt belonged to leg sprites 1..5.
  let beetle=frameId==0u;
  let p=local+vec3f(83.*select(f32(frameId)+5.,0.,beetle),0.,0.);
  let cloud=coachCastField(p*.12);
  let streak=coachCastField(p*vec3f(.44,.07,.44));
  let fleck=coachCastField(p*.7);
  // Broad heat-browned film, broken at the front of a salt bloom.
  // Keep the noise fields correlated: pits collect moisture first and
  // salts only build on top of older oxide, never over fresh cuts.
  let grit=coachCastField(p*1.64);
  let runs=coachCastField(p*vec3f(1.25,.092,1.25));
  let valley=saturate(.64*pit+.47*lathe.y+.15*max(-normalIn.y,0.));
  let high=saturate(lathe.x+.42*edge);
  let rub=smoothstep(.28,1.13,high+.22*fleck+.17*grit-.51*valley);
  let water=.354+.23*cloud+.155*streak+.088*fleck+.073*grit+.115*runs+.56*valley-.24*rub;
  let film=smoothstep(.12,.69,water);
  let bloom=smoothstep(.565,.725,water+.04*grit);
  let salt=smoothstep(.695,.88,water+.092*grit-.04*cloud);
  let hot=select(0.,saturate((local.y-23.)/18.)*saturate((-local.z-6.)/7.),beetle);
  let oil=saturate(.48*valley+.08*streak+.08*runs-.21*normalIn.y-.09);
  var rgb=tintIn*vec3f(1.,.94,.89);
  var wear=.06+.18*film+.37*bloom+.06*grit-.35*rub-.19*oil;
  switch metalId {
    case 2u: {
      rgb=mix(rgb,vec3f(.52,.266,.106),film*.68);
      rgb=mix(rgb,vec3f(.22,.137,.085),smoothstep(.39,.65,water)*.83);
      rgb=mix(rgb,vec3f(.078,.245,.207),bloom*.95);
      rgb=mix(rgb,vec3f(.31,.56,.46),salt*(.65+.2*fleck));
      rgb=mix(rgb,vec3f(1.,.807,.48),rub*.81);
    }
    case 3u: {
      let chip=smoothstep(.55,.92,.86*high+.24*fleck+.19*grit+.09*cloud);
      rgb*=vec3f(1.,.89,.82)*(1.-.24*film);
      rgb=mix(rgb,vec3f(.31,.128,.062),max(.78*bloom,chip));
      rgb=mix(rgb,vec3f(.72,.6,.42),chip*rub*.87);
    }
    case 4u: {
      rgb=mix(rgb,vec3f(.66,.74,.8),.73-.38*film);
      rgb=mix(rgb,vec3f(.32,.235,.16),bloom*.47);
      rgb=mix(rgb,vec3f(.84,.86,.83),rub*.63);wear*=.68;
    }
    default: {
      rgb*=vec3f(.84,.96,1.13)*(1.-.25*film);
      rgb=mix(rgb,vec3f(.393,.183,.082),bloom*.71);
      rgb=mix(rgb,vec3f(.633,.57,.493),rub*.63);
    }
  }
  rgb*=1.+.047*cloud+.048*fleck+.063*grit+.041*runs+.055*lathe.z-.28*valley;
  rgb=mix(rgb,vec3f(.11,.078,.09),hot*.74);
  rgb*=mix(vec3f(1.),vec3f(.28,.31,.37),oil);
  return vec4f(saturate(rgb),clamp(wear,-.60,.66));
}
`

;$run.rule=2;$module("coachWear.js",$m,{"game":true});
