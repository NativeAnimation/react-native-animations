# Base Background

Base Background is a theme-aware mobile backdrop engine with declarative recipes, slow accent light, shader-drawn waves and rays, safe-area fades, and a calm zone designed to preserve text contrast.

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

The canvas measures its host on layout and keeps a single Skia surface behind the content. Shader-drawn waves and rays fade at safe edges and reduce their contribution through the calm zone. The bundled contrast test estimates the worst calm-zone pixel for every exported recipe, six named accents, and both schemes. Ambient movement stops when `animated={false}` or the system Reduce Motion setting is enabled.

## Customization

Recipes are plain serializable data. Set glow centers and radii in screen fractions, choose `accent` or `accent-shift`, and tune per-scheme opacity. Add `grid`, `dots`, `rings`, `waves`, `rays`, or subtle `grain` layers as needed. Wave ribbons accept 2–4 bands with horizontal drift; ray fans accept 3–16 beams with configurable aperture and reach. Both are rendered inside the shared shader and fade through the calm zone and safe edges. Keep the `calmZone` large enough for the screen's headline and actions.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7 · react-native-worklets 0.13. Part of Native Animation Base and licensed under MIT.
