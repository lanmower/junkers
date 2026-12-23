import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bodies.mjs";$run.rule=3;







let stands; export const bodies = { still: [], person: null, wears: null, rest: null, hands: null, waits: null, acts: null, does: null, sits: null, sat: null, soles: null, keeps: null, refits: null, gloved: null, stood: null, drawn: null, cards: false, people: null, came: null, moves: null, aloft: null, moved: null, bares: null, posed: null, footed: null, tells: false, here: new Promise((ok) => { stands = ok; }), stand: () => stands() };

;$run.rule=2;$module("lib/bodies.mjs",$m,{});
