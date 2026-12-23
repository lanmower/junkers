import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./knuckle.js";$run.rule=3;
export const KNUCKLE = { Thumb: [0.0311, 0.0196, -0.0091], Thumb2: [0.048, 0.0338, -0.0182], Thumb3: [0.0754, 0.0471, -0.0316], Index: [0.0919, 0.0265, 0.0044], Index2: [0.1157, 0.0305, 0.0025], Index3: [0.1367, 0.0321, -0.0026],
  Middle: [0.0922, 0.0055, 0.0073], Middle2: [0.123, 0.0033, 0.0077], Middle3: [0.1467, 0.0019, 0.0037], Ring: [0.0866, -0.0105, 0.0115], Ring2: [0.1131, -0.0162, 0.0128], Ring3: [0.1352, -0.0204, 0.0095], Little: [0.0788, -0.0264, 0.0126], Little2: [0.0983, -0.0324, 0.0107], Little3: [0.1109, -0.0365, 0.0078] };

;$run.rule=2;$module("avatar/knuckle.js",$m,{});
