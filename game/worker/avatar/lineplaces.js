
export const placesOf = (line) => Array.from({ length: line.length / 4 }, (_, i) => [0, 1, 2, 3].map((e) => line[i * 4 + e] / 1000));
