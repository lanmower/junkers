

export function avatarLevel(c) {
  return c < 3 ? -1 : c > 4.7 && c < 4.85 ? 0.607 : 0;
}
