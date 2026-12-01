# Base Background

Base Background is a theme-aware mobile backdrop engine with declarative recipes, shader-drawn light, waves, rays, topographic contours, conic sweeps, pinstripes and deterministic stars, safe-area fades, and a calm zone designed to preserve text contrast.

## When to use

Use the engine when you are creating a screen-specific backdrop with reusable visual layers. It is the support dependency for the Native Animation Base mobile backgrounds.

## Install

```bash
npx nativeanimation add base-background
```

The CLI also installs `base-theme` and the exact rendering dependencies listed in `piece.json`.

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { BaseBackground, type BackgroundRecipe } from './base-background';

const welcomeRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.4,
  motion: { periodMs: 22000, drift: 0.01 },
  layers: [
    { type: 'glow', x: 0.5, y: 0.18, radius: 0.4, color: 'accent', opacity: { light: 0.28, dark: 0.26 } },
    { type: 'grid', spacing: 24, lineWidth: 0.7, opacity: { light: 0.1, dark: 0.16 } },
  ],
};

<BaseThemeProvider accent="tide" scheme="dark">
  <BaseBackground recipe={welcomeRecipe}>
    <WelcomeScreen />
  </BaseBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `recipe` | `BackgroundRecipe` | required | JSON-safe glow and pattern instructions. |
| `animated` | `boolean` | `true` | Drifts glows slowly on the UI thread. |
| `intensity` | `number` | `1` | Scales ambient opacity and drift; clamped to `0–1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Root full-screen container style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Screen content displayed above the canvas. |

## Made for mobile

The canvas measures its host on layout and keeps a single Skia surface behind the content. Shader-drawn waves, rays, contours, conic sweeps, stripes and stars fade at safe edges; ambient layers reduce their contribution through the calm zone. Stars are positioned by a deterministic hash and require no image texture. The bundled contrast test estimates the worst calm-zone pixel for every exported recipe, six named accents, and both schemes. Ambient movement stops when `animated={false}` or the system Reduce Motion setting is enabled.

## Customization

Recipes are plain serializable data. Set glow centers and radii in screen fractions, choose `accent` or `accent-shift`, and tune per-scheme opacity. Add `grid`, `dots`, `rings`, `waves`, `rays`, `contours`, `conic`, `stripes`, `stars`, or subtle `grain` layers as needed. Wave ribbons accept 1–4 bands with horizontal drift; up to three wave layers can each set their own height, amplitude, frequency and thickness. Dots can opt into a radial `focus` (`x`, `y`, and `radius`) to brighten the field around a focal illustration. Rings can opt into `fadeInCalmZone` to clear strokes behind central content; add `calmRadius` to fade them only inside a feathered circle centered on the rings. Ray fans accept 3–16 beams with configurable aperture, reach and an optional static `angle` in radians; omitting it preserves the upward default. Contours specify their vertical band, terrain scale, 4–14 isolines and line width; field drift is optional and very slow. Conic sweeps specify their focal point, angular aperture, feather, radial reach and optional rotation; a full 2π sweep has a continuous angular profile without a seam. Full sweeps can opt into `spokes` and a static `angle` to form radial lobes; omitting `spokes` preserves the original smooth profile. Conic layers can opt into `calmRadius` to preserve the entire radial field while clearing a soft circle around their origin. Stripes specify a normal angle in radians, point-based spacing, width and softness, plus a feathered radial region and optional slow drift. Stars specify deterministic hash density per 100×100 pt, radius range, slow twinkle and a vertical band; light mode uses fewer, darker points while dark mode mixes the accent toward white. All shader-drawn layers fade through safe edges and the calm zone. Keep the `calmZone` large enough for the screen's headline and actions.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7 · react-native-worklets 0.13. Part of Native Animation Base and licensed under MIT.
