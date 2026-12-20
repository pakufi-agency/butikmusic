/**
 * Shared motion tokens. Smooth, weighty, intentional — never bouncy.
 */
export const ease = {
  /** Expo-out: entrances. */
  out: [0.16, 1, 0.3, 1],
  /** Quart in-out: curtains, wipes, things that cross the screen. */
  inOut: [0.76, 0, 0.24, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

export const duration = {
  standard: 0.7,
} as const;

/** Delay between siblings revealed as a group. */
export const stagger = {
  base: 0.08,
} as const;

/** Distance (px) elements rise from on reveal. */
export const rise = 40;
