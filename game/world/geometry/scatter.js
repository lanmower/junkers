import{module as $module,random as $random}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./scatter.js";$run.rule=3;
import { noise2 } from "../noise/noise.js";

const GRASS = [0.615, 0.088, 72], PETAL = [0.969, 0.038, 89.1], HEART = [0.729, 0.155, 65.3];
const dice = () => $random();

function grass(g) {
  for (let i = 0; i < 24; i++) {
    g.save(); g.translate((dice() - .5) * .5, 0, (dice() - .5) * .5); g.rotate(0, dice() * 6.28, 0);
    const tall = i < 3 ? .57 + .26 * dice() : i < 12 ? .24 + .36 * dice() : .085 + .24 * dice(), wide = .009 + .011 * dice();
    g.color(GRASS[0] * (.87 + .28 * dice()), GRASS[1], GRASS[2]+9*dice()); g.tri([-wide, 0, 0], [wide, 0, 0], [0, tall, tall * (.25 + .5 * dice())]);
    
    if(i<3){
      const h=tall+.15, lean=.18*dice();
      g.color(.61,.084,69); g.tri([-.009,0,0],[.009,0,0],[0,h,lean]);
      const d=[0,h+.103,lean+.043],k=[0,h-.045,lean-.012];
      g.color(.77+.09*dice(),.075,79);g.quad(k,[.018,h,lean],d,[-.018,h,lean]);
    }
    g.restore();
  }
}

function daisy(g) {
  const tall = .45 + .2 * dice();
  g.color(GRASS[0] * .9, GRASS[1], GRASS[2]); g.tri([-.01, 0, 0], [.01, 0, 0], [0, tall, 0]);
  g.save(); g.translate(0, tall, 0); g.rotate(.5 + .3 * dice(), 0, 0);
  g.color(...PETAL);
  for (let k = 0; k < 8; k++) { const a = k * .785, b = a + .6; g.tri([0, 0, 0], [Math.cos(a) * .09, .02, Math.sin(a) * .09], [Math.cos(b) * .09, .02, Math.sin(b) * .09]); }
  g.color(...HEART); for (let k = 0; k < 5; k++) { const a = k * 1.257; g.tri([0, .035, 0], [Math.cos(a) * .033, .02, Math.sin(a) * .033], [Math.cos(a + 1.257) * .033, .02, Math.sin(a + 1.257) * .033]); }
  g.restore();
}

const green = /grass|turf|lawn|meadow/i;
const open = (y, up, lies) => { let share = up > .35 ? Math.min(Math.max((190 - y) / 120, 0), 1) : 0; for (const name in lies) if (!green.test(name)) share = Math.min(share, 1 - lies[name]); return share; };

function bunch(x,z){
 const drift=noise2(x/8.2+3,z/6.6), tuft=noise2(x/1.85,z/1.63), bits=noise2(x/.67,z/.73)
 const v=drift+.76*tuft+.44*bits
 const weight=Math.min(1,Math.max(0,(v-.066)*2.08))
 return weight*weight*(3-2*weight)
}
export const scatter = {
  grass: { mesh: grass, spacing: .385, light: [.86, 1.13], sway: .29, where: (x, y, z, up, lies) => {
    const patch=bunch(x,z),seed=noise2(x/2,z/2)
    
    
    const grazed=noise2(x*.21+31,z*.158-62)
    const tuft=noise2(x*1.77-41,z*1.81+27)
    const heightScale=Math.min(1.58,Math.max(.26,.79+.86*grazed+.73*tuft+.17*patch))
    return {density:open(y,up,lies)*(.018+.98*patch)/9, size:.72*heightScale, light:1.04+.19*noise2(x/11,z/17), hue:.007*seed}
  } },
  daisies: { mesh: daisy, spacing: .74, sway: .2, where: (x, y, z, up, lies) => open(y, up, lies) * bunch(x,z) * Math.max(0, noise2(x / 11, z / 13)-.33) },
};

;$run.rule=2;$module("geometry/scatter.js",$m,{"game":true});
