export function prefersCoarsePointer(): boolean {
  return window.matchMedia('(pointer: coarse)').matches;
}