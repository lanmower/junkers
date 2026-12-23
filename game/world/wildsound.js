import{adds as $adds,law as $law,run as $run}from"../../spawn/core/run.mjs";import{module as $module,random as $random}from"../../spawn/core/world.mjs";import*as $m from"./wildsound.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import { sound } from "./sound/sound.js"


export const local = true
export const schema = { wait: 'f32', sinceInsects: 'u8' }
export const starts = { wait: 4.8 }
const dove = 'cdn/sfx-one-distant-african-ring-necked-dove-three-syllable-coo-in-open-air-isolated-field-recording.mp3'
const cicada = 'cdn/sfx-short-thin-distant-cicada-chorus-swells-gently-then-fades-away-dry-grassland-field-recording.mp3'

export function step(t, dt=$run.dt) {
  const air = t.wildsound
  
  if (t.chorus) {
    t.elapsed += dt
    const phase = Math.min(1, t.elapsed / 5.8)
    const swell = Math.sin(Math.PI * phase)
    t.chorus.gain = .028 * swell * swell * (.74 + .26 * Math.sin(18 * t.elapsed))
    if (phase >= 1) { t.chorus.stop(); t.chorus = null }
  }
  $z(air.wait -= $law(dt))
  if (air.wait > 0) return
  const insects = air.sinceInsects >= 3 || (air.sinceInsects > 0 && $random() < .56)
  if (insects) {
    t.elapsed = 0
    t.chorus = sound(cicada, null, { gain: .0001, rate: .88 + $random() * .13 })
    air.sinceInsects = 0
  } else {
    sound(dove, null, { gain: .05 + $random() * .021, rate: .94 + $random() * .11 })
    $z(air.sinceInsects += $adds(1))
  }
  air.wait = 10 + 14 * $random()
}

;$run.rule=2;$module("wildsound.js",$m,{"step":"each","game":true});
