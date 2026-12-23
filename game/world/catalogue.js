import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./catalogue.js";$run.rule=3;
export const labels=['','COPPER LUNGS','KICK DRUM','STILLBACK','KNEELING JACKS','SCREE CLAWS','OUTRIGGER HEELS','WRECK WINCH','LISTENING BELL','PICKER ARM','LIFEBOAT TANK']
export const sockets=['BOILER','LEGS','DECK']
export const start=[1,4,7],finish=[3,6,10]
export const tags=['','Z · Reclaim half the water at walking speed. Fold to gallop.','Z · Brake to wind up the drum. Release its charge for a flying start.','Walk with aloe to cook shine. The coil takes heat from acceleration.','X · Kneel, then vault a gap. Leave room to land.','X · Bite into steep slopes and pivot. Retract before galloping.','Heels spread on descents for fast landings. Wider turning circle.','B · Anchor beside a wreck. Pull machinery free. Light frames slip.','B · Kneel to hear buried metal. Follow the echo and dig.','B · Pluck aloe or scrap on one side without leaving the cab.','B · Tap the reserve to limp home or help a thirsty friend.']
export const fees=[0,3,3,4,5,3,3,5,2,4,2]
export function socket(id){return id<=3?0:id<=6?1:2}
export function readPart(k,model,slot){return (k.fitted[model]>>(4*slot))&15}
export function insert(k,model,slot,id){const shift=4*slot;k.fitted[model]=(k.fitted[model]&~(15<<shift))|(id<<shift)}
export function fitCab(m,k){
 const a=readPart(k,m.model,0),b=readPart(k,m.model,1),c=readPart(k,m.model,2)
 if(a!==m.boiler){m.boiler=a;m.lungs=false;m.charge=0;m.boostUntil=0}
 if(b!==m.legs){m.legs=b;m.braced=false;m.fan=0;m.launchAt=0}
 if(c!==m.deck){m.deck=c;m.deckAt=0;m.deckUntil=0}
 m.reserve=k.reserve;m.brew=k.brew
}

;$run.rule=2;$module("catalogue.js",$m,{"game":true});
