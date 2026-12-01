import { alpha, type BaseTheme } from '../base-theme';

export type RecipeFocus = 'top' | 'center';
export type CalmZoneAnchor = 'bottom' | 'center';
export type CalmZone = number | { height: number; anchor: CalmZoneAnchor };
export type AccentRole = 'accent' | 'accent-shift';

/** A radial accent light positioned in screen fractions. */
export type GlowLayer = {
  type: 'glow';
  /** Center x position from 0 (left) to 1 (right). */
  x: number;
  /** Center y position from 0 (top) to 1 (bottom). */
  y: number;
  /** Radius as a fraction of the screen height. */
  radius: number;
  /** Theme accent or a hue-shifted version of it. */
  color: AccentRole;
  /** Hue rotation in degrees, used only with `accent-shift`. */
  hueShift?: number;
  /** Slow opacity breathing amplitude from 0 to 1. */
  pulse?: number;
  /** Peak opacity by color scheme. */
  opacity: { light: number; dark: number };
};

/** Fine vertical and horizontal lines, faded at the screen edges. */
export type GridLayer = {
  type: 'grid';
  /** Line spacing in points. */
  spacing: number;
  /** Line width in points. */
  lineWidth: number;
  opacity: { light: number; dark: number };
};

/** A regular field of small dots, faded at the screen edges. */
export type DotsLayer = {
  type: 'dots';
  /** Distance between dot centers in points. */
  spacing: number;
  /** Dot radius in points. */
  radius: number;
  /** Optional radial focus that brightens dots near a screen position. */
  focus?: { x: number; y: number; radius: number };
  opacity: { light: number; dark: number };
};

/** Concentric outline circles around a normalized screen position. */
export type RingsLayer = {
  type: 'rings';
  /** Center x position from 0 (left) to 1 (right). */
  x: number;
  /** Center y position from 0 (top) to 1 (bottom). */
  y: number;
  /** Distance between rings in points. */
  spacing: number;
  /** Number of rings. */
  count: number;
  /** Outline width in points. */
  lineWidth: number;
  /** Optional visible arc length in degrees; omitted means a full circle. */
  arcSweep?: number;
  /** Fade ring strokes inside the content-safe calm zone. */
  fadeInCalmZone?: boolean;
  /** Radial clear radius in screen-height fractions around the ring center. */
  calmRadius?: number;
  opacity: { light: number; dark: number };
};

/** Low-amplitude fractal noise for a softly textured surface. */
export type GrainLayer = {
  type: 'grain';
  /** Maximum noise opacity, kept subtle for legibility. */
  opacity: { light: number; dark: number };
  /** Fractal scale in points; smaller values make broader noise. */
  scale: number;
};

/** Soft accent ribbons, warped horizontally by the shared background clock. */
export type WavesLayer = {
  type: 'waves';
  /** Center of the ribbon group from 0 (top) to 1 (bottom). */
  y: number;
  /** Vertical wave amplitude as a fraction of screen height. */
  amplitude: number;
  /** Half-width of each feathered ribbon as a fraction of screen height. */
  thickness: number;
  /** Horizontal wave frequency across the screen. */
  frequency: number;
  /** Number of ribbons, clamped to 1–4. */
  count: number;
  /** Gap between ribbon centers as a fraction of screen height. */
  gap: number;
  /** Theme accent or a hue-shifted version of it. */
  color: AccentRole;
  /** Hue rotation in degrees, used only with `accent-shift`. */
  hueShift?: number;
  /** Slow horizontal drift speed and phase. */
  drift?: number;
  opacity: { light: number; dark: number };
};

/** Soft radial beams with configurable angular spread and slow rotation. */
export type RaysLayer = {
  type: 'rays';
  /** Beam origin in screen fractions. */
  x: number;
  y: number;
  /** Total angular aperture in radians. */
  spread: number;
  /** Number of beams, clamped to 3–16. */
  count: number;
  /** Beam reach as a fraction of screen height. */
  reach: number;
  /** Beam half-width in radians. */
  width: number;
  /** Static beam-fan direction in radians; omitted keeps the upward default. */
  angle?: number;
  /** Theme accent or a hue-shifted version of it. */
  color: AccentRole;
  /** Hue rotation in degrees, used only with `accent-shift`. */
  hueShift?: number;
  /** Slow angular rotation in radians per animation cycle. */
  rotation?: number;
  /** Slow opacity pulse amplitude from 0 to 1. */
  pulse?: number;
  opacity: { light: number; dark: number };
};

/** Fine topographic isolines drawn only inside a vertical screen band. */
export type ContoursLayer = {
  type: 'contours';
  /** Top and bottom of the contour field in screen fractions. */
  y0: number;
  y1: number;
  /** Approximate terrain feature size in points. */
  scale: number;
  /** Number of isolines across the noise field, clamped to 4–14. */
  levels: number;
  /** Isoline width in points. */
  lineWidth: number;
  color: AccentRole;
  hueShift?: number;
  /** Very slow field translation per animation cycle. */
  drift?: number;
  opacity: { light: number; dark: number };
};

/** A feathered angular light sweep around a focal point. */
export type ConicLayer = {
  type: 'conic';
  x: number;
  y: number;
  /** Angular aperture in radians; 2π creates a full sweep. */
  sweep: number;
  /** Angular feather in radians. */
  softness: number;
  /** Radial reach as a fraction of screen height. */
  reach: number;
  /** Rotation in radians per animation cycle. */
  rotation?: number;
  /** Number of angular lobes for a full sweep; omitted keeps the original profile. */
  spokes?: number;
  /** Static angular offset in radians for a full sweep. */
  angle?: number;
  /** Radial calm radius in screen-height fractions around the conic origin. */
  calmRadius?: number;
  color: AccentRole;
  hueShift?: number;
  opacity: { light: number; dark: number };
};

/** Soft parallel accent bands contained in a feathered radial region. */
export type StripesLayer = {
  type: 'stripes';
  /** Angle of the stripe normal in radians. */
  angle: number;
  /** Distance between stripe centers in points. */
  spacing: number;
  /** Stripe width in points. */
  width: number;
  /** Edge feather in points. */
  softness: number;
  /** Radial region center in screen fractions. */
  x: number;
  y: number;
  /** Radial region radius as a fraction of screen height. */
  radius: number;
  color: AccentRole;
  hueShift?: number;
  /** Translation along the stripe normal per animation cycle, in points. */
  drift?: number;
  opacity: { light: number; dark: number };
};

/** Deterministic, hash-positioned stars inside a vertical screen band. */
export type StarsLayer = {
  type: 'stars';
  /** Approximate stars per 100×100 point area. */
  density: number;
  minRadius: number;
  maxRadius: number;
  /** Slow per-star twinkle amplitude from 0 to 1. */
  twinkle: number;
  y0: number;
  y1: number;
  color: AccentRole;
  hueShift?: number;
  opacity: { light: number; dark: number };
};

export type BackgroundLayer =
  | GlowLayer
  | GridLayer
  | DotsLayer
  | RingsLayer
  | GrainLayer
  | WavesLayer
  | RaysLayer
  | ContoursLayer
  | ConicLayer
  | StripesLayer
  | StarsLayer;

/** Serializable visual instructions. Recipes contain JSON data only. */
export type BackgroundRecipe = {
  version: 1;
  /** Where the visual weight is concentrated. */
  focus: RecipeFocus;
  /** Fraction of the lower screen kept quiet for foreground content. */
  calmZone?: CalmZone;
  /** Slow ambient drift applied to glows. */
  motion?: { periodMs: number; drift: number };
  layers: BackgroundLayer[];
};

export type ResolvedGlowLayer = GlowLayer & {
  resolvedColor: string;
  resolvedOpacity: number;
};
export type ResolvedPatternLayer = BackgroundLayer & {
  resolvedColor: string;
  resolvedOpacity: number;
};
export type ResolvedRecipe = {
  backgroundColor: string;
  foregroundColor: string;
  accentColor: string;
  isDark: boolean;
  calmZone: number;
  calmZoneAnchor: CalmZoneAnchor;
  calmZoneStart: number;
  calmZoneEnd: number;
  focus: RecipeFocus;
  motion: { periodMs: number; drift: number };
  layers: (ResolvedGlowLayer | ResolvedPatternLayer)[];
};

function rotateHue(hex: string, degrees: number) {
  const hexValue = Number.parseInt(hex.slice(1), 16);
  const red = ((hexValue >> 16) & 255) / 255;
  const green = ((hexValue >> 8) & 255) / 255;
  const blue = (hexValue & 255) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let hue = 0;
  if (delta !== 0) {
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue *= 60;
  }
  if (delta < 0.08) hue = 210;
  const saturation = Math.max(max === 0 ? 0 : delta / max, 0.48);
  const value = Math.max(max, 0.7);
  const shifted = (((hue + degrees) % 360) + 360) % 360;
  const chroma = value * saturation;
  const section = shifted / 60;
  const x = chroma * (1 - Math.abs((section % 2) - 1));
  const match = value - chroma;
  const channels =
    section < 1
      ? [chroma, x, 0]
      : section < 2
        ? [x, chroma, 0]
        : section < 3
          ? [0, chroma, x]
          : section < 4
            ? [0, x, chroma]
            : section < 5
              ? [x, 0, chroma]
              : [chroma, 0, x];
  return `#${channels
    .map((channel) =>
      Math.round((channel + match) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

/** Resolve theme colors and scheme-specific opacity without React or Skia. */
export function resolveRecipe(
  recipe: BackgroundRecipe,
  theme: BaseTheme,
): ResolvedRecipe {
  const accentColor = theme.colors.primary;
  const calmZone = recipe.calmZone ?? 0.4;
  const calmZoneHeight =
    typeof calmZone === 'number' ? calmZone : calmZone.height;
  const calmZoneAnchor =
    typeof calmZone === 'number' ? 'bottom' : calmZone.anchor;
  const boundedCalmZone = Math.max(0.2, Math.min(0.65, calmZoneHeight));
  const calmZoneStart =
    calmZoneAnchor === 'center'
      ? (1 - boundedCalmZone) / 2
      : 1 - boundedCalmZone;
  const calmZoneEnd =
    calmZoneAnchor === 'center' ? (1 + boundedCalmZone) / 2 : 1;
  return {
    backgroundColor: theme.colors.background,
    foregroundColor: theme.colors.foreground,
    accentColor,
    isDark: theme.scheme === 'dark',
    calmZone: boundedCalmZone,
    calmZoneAnchor,
    calmZoneStart,
    calmZoneEnd,
    focus: recipe.focus,
    motion: recipe.motion ?? { periodMs: 18000, drift: 0 },
    layers: recipe.layers.map((layer) => {
      const hasAccent =
        layer.type === 'glow' ||
        layer.type === 'waves' ||
        layer.type === 'rays' ||
        layer.type === 'contours' ||
        layer.type === 'conic' ||
        layer.type === 'stripes' ||
        layer.type === 'stars';
      const color = hasAccent
        ? layer.color === 'accent-shift'
          ? rotateHue(accentColor, layer.hueShift ?? 0)
          : accentColor
        : theme.colors.ring;
      return {
        ...layer,
        resolvedColor: color,
        resolvedOpacity: layer.opacity[theme.scheme],
        ...(hasAccent ? { resolvedColor: color } : {}),
      } as ResolvedGlowLayer | ResolvedPatternLayer;
    }),
  };
}

/** Build a Skia-compatible color with the supplied opacity. */
export function withOpacity(color: string, opacity: number) {
  if (color.startsWith('#') && color.length === 7)
    return alpha(color, Math.max(0, Math.min(1, opacity)));
  return color;
}

/** Convert an sRGB hex color to linear RGB for physically consistent shader mixing. */
export function linearColor(color: string): [number, number, number] {
  const value = Number.parseInt(color.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255].map(
    (channel) => {
      const srgb = channel / 255;
      return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
    },
  ) as [number, number, number];
}
