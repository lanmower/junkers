import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bins.js";$run.rule=3;
const bins = (sums) => sums.split(",").map((sum) => "cdn/lib." + sum + ".bin");

export const BASE = ["p8/body", "p8/bodylo", "p8/cloth"];
const THREE = bins("ea2dba8791bade0a,24826ed0abaad374,2634664c9247b2e7");
export const BODY = THREE[0], FACES = THREE[1], CLOTH = THREE[2];

export const BODIES = bins("47f33d39e8f5fa10,6ec3d0fd6536e6d7,2f9697259b988876,4d3677361cb178d6,c4bfbad8935c8cc9,62867c8e9938f18a,55756da0ee5807e2,c275ad1c173681c6,3fd3035d33b4c3e5,6c3d267f7f9578ec,0c8184f2da1aff95,b62bc009cc50e885,73839b58c877ff3e");

export const RELIEFS = Object.fromEntries(bins("b87e710cfe84db02,bba365ffccc8b4ae,9dd549f18811c454,0fdf0b3ddece0dd7").map((at, i) => [i + 10, at]));

const PART = bins("2cce834b28f22877,9fc21afeaa6cb571,1c4e7188851f4143,85f860fa3283e746,26c1c9724dd5cc0e,fb7872a090f3f85f,c2cc53db6e5797d2");
export const PARTS = Object.fromEntries("head,glasses/1,glasses/2,glasses/3,glasses/4,glasses/5,glasses/6".split(",").map((part, i) => ["avatar/" + part, PART[i]]));

export const FACE = bins("807f1450b56faee0,379698267f207dbc,ee52175a5146eaf5,3269a4aefd5b4ff6,284947b47d7e754f,a2a7e4e71985e853,b124c8974805feea,66496b18d35bdbe2,73fe1ec2d6659eda,36fdfcf557da959e,2d1fff0555429021,cd2cdbe583988aac,78be40d9258130b9,f04e1c674b02be45,dcfa657ccdb1984e,93f9e512d5ca9de1,21084c8e53de8faf,a2b4765840067d55,f10d72604c1eca67,67232afac2f1d763,ecf99cf99bd3b000,35424c17c097d1fc,a1840c557236f1f3,3d81c86a6159473f,2e146eec2314f87c,06cda3a04916c984,d9675410ecafe584,61e4f0ecfb1c4003,0bb9cdda6a4b734b,aade6e9d158913af,77af6bf1262c9ad6,ddd1252818bffb80,933100f9b5180e82,af2985dc65a31262,5b8d6e909ff0ae56,363ea59efac1af1d,34290b5ce2fc1148,74f4482d63e5746b,0b8a2db9bdb6f481,11131bee4ca7bdbb,26fe0471f888cb07,704f419d065bf74f,9777c3492f213c46,c0337080407e94b9,7a4f660b188a0757,4e39c7bf619aa67a,5000cd03aec8a0f7,6795825823d1eaa8,f2244c45e6aba081,7af8f45c4097e9d9,534c218a94435055,ac58819ab4247aeb,4be46de427627184,f18f2c323580b001,85550704c7e5be7a,2e33741aa58f28c9,80ff3fa67a05270c,a5b440d3d156e550,ea40010ad7e06857,d70b0096584959e1,74cc4490f424d449");
export const FORMED = 26, FIRST = FACE.length;

export const plainly = (asked) => { const k = asked.indexOf("@"); return k < 0 ? asked : asked.slice(0, k); };

;$run.rule=2;$module("avatar/bins.js",$m,{});
