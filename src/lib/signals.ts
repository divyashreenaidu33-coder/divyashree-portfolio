/**
 * Plain mutable module state that animation frames can read without causing
 * React re-renders. Written by the scroll provider, read inside useFrame.
 */
export const scrollSignal = {
  /** 0 at the top of the document, 1 at the bottom. */
  progress: 0,
  /** Pixels per frame, signed. Used to add drag to the scene while scrolling. */
  velocity: 0,
};
