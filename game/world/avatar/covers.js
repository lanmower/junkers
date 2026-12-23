import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./covers.js";$run.rule=3;

export const COVERS = ["none", "freckles", "patches", "scales", "fur", "feathers", "bark", "stone", "slime", "plates", "crystal", "galaxy", "ink", "rust", "ice", "lava", "cracks", "circuits", "veins", "stripes", "spots", "dirt", "blood", "moss", "hologram", "shadow", "tribal", "vines", "waves", "geometry", "wrinkles", "glitter", "dots", "metal", "scars", "stitches", "pencil", "flesh"];

export const COVERSIZE = [0.03, 0.02, 0.11, 0.03, 0.03, 0.05, 0.05, 0.07, 0.06, 0.09, 0.05, 0.14, 0.12, 0.06, 0.07, 0.08, 0.1, 0.07, 0.06, 0.07, 0.05, 0.08, 0.09, 0.06, 0.03, 0.12, 0.09, 0.1, 0.08, 0.06, 0.05, 0.02, 0.03, 0.08, 0.05, 0.07, 0.012, 0.06];

export const COVERTWO = [0, 0, 0, -0.45, 0.3, -0.4, -0.55, -0.5, 0.4, -0.5, 0.5, 0.6, 0, -0.4, 0.7, "#ff7a1c", 0.7, 0.7, -0.4, 0, -0.5, -0.3, -0.5, 0.35, 0.4, -0.5, 0, 0, 0, 0, -0.4, 0.6, 0, 0.3, "#a4524a", "#8a4a48", 0, "#e6b3a0"];

export const COVERTONE = ["#000000", "#7a4a2a", "#f2d6c4", "#3f8f4f", "#8a5a34", "#3a6ea8", "#6b4a2e", "#8a8a86", "#62d84a", "#8c949c", "#8fd0ff", "#3a1f7a", "#14141a", "#8a4a24", "#cdeeff", "#2a1814", "#40e0ff", "#30e8ff", "#5a2a6a", "#1c1410", "#1c1410", "#5a4632", "#8a0e12", "#4f7a34", "#40c8ff", "#1a1024", "#16161c", "#1c2a20", "#1c2438", "#1c1c22", "#7a4a3a", "#ffe9a0", "#1c1c22", "#b4bcc4", "#f2c0b4", "#241c20", "#2a2a2e", "#b5433f"];

export const COVERMARK = { freckles: 1, patches: 1, veins: 1, stripes: 1, spots: 1, tribal: 1, vines: 1, waves: 1, geometry: 1, dots: 1, ink: 1, scars: 1, stitches: 1, pencil: 1 };

export const COVERSTUFF = { fur: 1, bark: 1, stone: 2, flesh: 1 };
export const PLACES = { head: 1, neck: 2, chest: 4, belly: 8, hips: 16, back: 32, leftArm: 64, rightArm: 128, leftForearm: 256, rightForearm: 512, leftHand: 1024, rightHand: 2048, leftLeg: 4096, rightLeg: 8192, leftShin: 16384, rightShin: 32768, leftFoot: 65536, rightFoot: 131072, face: 262144, leftHalf: 524288, rightHalf: 1048576, all: 262143, body: 262142, trunk: 60, arms: 960, forearms: 768, hands: 3072, legs: 61440, shins: 49152, feet: 196608, limbs: 261056, leftSleeve: 320, rightSleeve: 640, sleeves: 960, shoulders: 192, knees: 49152, thighs: 12288, torso: 60 };
export const PAINTS = ["none", "skull", "corpse", "clown", "cat", "tiger", "fox", "raccoon", "panda", "dog", "war", "band", "tears", "bloody", "bruised", "tired", "old", "butterfly", "neon", "demon", "doll", "robot", "hyena"];

export const LOOKTONES = [[], ["#f2efe6", "#141014", "#141014"], ["#f4f2f0", "#16161a", "#16161a"], ["#fbf9f6", "#141414", "#d81e28"], ["#f6f2ec", "#1a1414", "#1a1414"], ["#f6efe2", "#1a1210", "#f08a28"], ["#f6f0e8", "#1a1210", "#e0701c"], ["#2a2624", "#181616", "#181616"], ["#f6f4f0", "#161416", "#161416"], ["#8a5a34", "#1a1210", "#1a1210"], ["#b01c1c", "#f2efe6", "#b01c1c"], ["#1a1a1e", "#1a1a1e", "#1a1a1e"], ["#24242c", "#24242c", "#24242c"], ["#8a0e12", "#5a080c", "#5a080c"], ["#5a3a6a", "#3a2030", "#3a2030"], ["#6a4a6a", "#6a4a6a", "#6a4a6a"], ["#5a3426", "#5a3426", "#5a3426"], ["#3aa0e0", "#16161c", "#e070c0"], ["#30e8ff", "#30e8ff", "#ff40c0"], ["#b01818", "#1a0808", "#1a0808"], ["#e89090", "#3a1818", "#e89090"], ["#30343a", "#30343a", "#40e0ff"], ["#2a1e16", "#4a3a26", "#4a3a26"]];
export const OVERS = 4, LOOKN = 2, SKINS = 60;   

;$run.rule=2;$module("avatar/covers.js",$m,{});
