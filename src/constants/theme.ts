/** JS mirror of src/styles/tokens.css, for WebGL uniforms and GSAP. Keep in sync. */
export const palette = {
  forest: "#183D2B",
  forestDeep: "#0F2A1D",
  forestSoft: "#2A5A41",
  gold: "#C49A52",
  goldSoft: "#EDDCBD",
  ivory: "#F2EBDD",
  ivoryDeep: "#E6DCC8",
  earth: "#73513A",
  earthDeep: "#4E3627",
  ink: "#1C1A16",
} as const;

export const motion = {
  /** GSAP equivalents of --ease-sacred / --ease-breath */
  easeSacred: "expo.out",
  easeBreath: "sine.inOut",
  durationSlow: 1.4,
  durationBase: 0.8,
} as const;
