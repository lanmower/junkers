



export const sentence = (name, e, note = false, on) => { e.name = name; if (note) e.note = name; if (on !== undefined) e.on = on; return e; };
