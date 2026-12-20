export function clampCarouselIndex(index: number, length: number) {
  return length > 0 ? Math.min(Math.max(Math.trunc(index), 0), length - 1) : 0
}

export function advanceCarouselIndex(index: number, direction: number, length: number) {
  if (length < 2) return clampCarouselIndex(index, length)
  const current = clampCarouselIndex(index, length)
  return (current + Math.trunc(direction) % length + length) % length
}

export function shouldAutoplay(length: number, inViewport: boolean, pageVisible: boolean, paused: boolean, reducedMotion: boolean) {
  return length > 1 && inViewport && pageVisible && !paused && !reducedMotion
}
