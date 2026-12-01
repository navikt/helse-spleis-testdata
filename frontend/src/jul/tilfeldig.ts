export const tilfeldig = (min: number, maks: number): number =>
  min + Math.random() * (maks - min);

export const tilfeldigFra = <T>(liste: readonly T[]): T =>
  liste[Math.floor(Math.random() * liste.length)];
