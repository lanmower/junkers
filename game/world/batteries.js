import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./batteries.js";$run.rule=3;
const burst='cdn/sfx-rapid-triple-metallic-cannon-fire-clattering-brass-casings.mp3',zap='cdn/sfx-electric-coil-charge-ascending-metallic-whoosh-and-clang.mp3',dart='cdn/sfx-snapping-crossbow-bolt-whistling-past.mp3',boom='cdn/sfx-deep-bass-heavy-cannon-blast-metallic-recoil.mp3',ray='cdn/sfx-crystal-laser-beam-rising-shrill-electric-snap.mp3'
export const banks=[
 [['HORNET','revolver',72,.22,1.65,10,0,.17,burst],['TANGLE','lodestar',30,.58,4,14,1.4,.08,zap]],
 [['QUILL','bowgun',56,.31,.81,15,0,.13,dart],['FLYBY','cyclone',19,2,3,19,.45,.11,burst]],
 [['SUNHAMMER','sunhammer',35,.52,2.2,29,0,.22,boom],['PILEDRIVER','maul',15,.95,4.6,25,1.3,.16,boom]],
 [['SUNLANCE','prism',145,.093,2.45,36,0,.09,ray],['STARFALL','orrery',91,.22,4.9,21,.72,.65,dart]]
]

;$run.rule=2;$module("batteries.js",$m,{"game":true});
