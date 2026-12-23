import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./chassis.js";$run.rule=3;
export const types=[
 {name:'BEETLE',role:'BALANCED',scale:4.64,acc:1,yaw:1.6,response:8,brake:1,burn:1,track:3.48,base:2.26,pace:1,lift:1,height:0,tone:1},
 {name:'SWIFT',role:'SPRINT',scale:7.35,acc:2.45,yaw:1.87,response:15,brake:.67,burn:1.32,track:1.87,base:0,pace:1.27,lift:.87,height:-.24,tone:1.28},
 {name:'OX',role:'LONG RANGE',scale:8.65,acc:.69,yaw:.86,response:2.4,brake:1.72,burn:.57,track:4.68,base:3.08,pace:.86,lift:.65,height:-.08,tone:.72},
 {name:'IBEX',role:'CLIMB',scale:8.5,acc:1.23,yaw:2.52,response:12,brake:1.65,burn:1.08,track:2.85,base:3.44,pace:1.09,lift:1.56,height:.78,tone:.91}
]


export const prices=[0,3,5,7]
export function ownsFrame(k,id){return id===0||!!(k.frames&(1<<id))}
export function nextFrame(k,id){
 for(let n=1;n<=4;n++)if(ownsFrame(k,(id+n)%4))return (id+n)%4
 return 0
}

;$run.rule=2;$module("chassis.js",$m,{"game":true});
