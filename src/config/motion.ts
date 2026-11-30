/**
 * Central motion configuration: durations, easing curves, intensities, distances, and feature toggles.
 * Keeps motion cohesive, calm, and easy to tune or disable globally.
 */
export const MOTION_CONFIG = {
  enabled: true,
  splashEnabled: true,
  splashDurationMs: 1350,
  particlesEnabled: true,
  tiltEnabled: true,
  marqueeEnabled: true,
  arCardEntranceEnabled: true,
  brandLogo: {
    enabled: true,
    letterSlideStaggerSec: 0.06,
    waveAmplitudePx: 3.5,
    waveStaggerSec: 0.022,
  },
  heroBackground: {
    enabled: true,
    desktopParticleCount: 28,
    mobileParticleCount: 10,
    dotMinRadius: 1.0,
    dotMaxRadius: 1.75,
    dotOpacity: 0.55,
    lineOpacity: 0.25,
    linkDistancePx: 145,
    cursorLinkDistancePx: 165,
    cursorPushRadiusPx: 145,
    cursorPushStrength: 0.48,
    gridSizePx: 48,
    gridHighlightRadiusPx: 200,
    gridHighlightOpacity: 0.13,
    maxGridPulses: 3,
    pulseSpeedPxPerSec: 46,
  },
  photoProximity: {
    enabled: true,
    proximityDistancePx: 150,
    maxTiltDeg: 5,
    maxScale: 1.02,
    maxParallaxPx: 6,
    bracketTravelPx: 10,
  },
  tapeRibbons: {
    enabled: true,
    speedPxPerSec: 48,
    angleDeg: 2.5,
    slideDistancePx: 64,
  },
  durations: {
    fast: 0.2,
    interaction: 0.25,
    page: 0.32,
    reveal: 0.6,
    slowReveal: 0.75,
    lineDraw: 0.75,
    scanLine: 0.7,
    marqueeSeconds: 40,
  },
  easing: {
    standard: [0.22, 1, 0.36, 1] as const,
    gentle: [0.25, 0.1, 0.25, 1] as const,
  },
  viewport: {
    once: true,
    amount: 0.18,
  },
} as const
