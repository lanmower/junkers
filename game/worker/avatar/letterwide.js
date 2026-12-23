
export const MORE = { M: 2.4, W: 3.6 };

export const asMany = (text) => [...text].reduce((n, c) => n + (MORE[c] ?? 0) / 8.4, text.length);
