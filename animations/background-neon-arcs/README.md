# Neon Arcs Background

Neon Arcs is an animated React Native and Expo sign-in background that recolors with your theme accent and supports light and dark mode.

## When to use

Use cropped, glowing arcs for gaming, music, event, and nightlife sign-in screens. Their open curves gather above the form and fade before the lower content area.

## Install

```bash
npx nativeanimation add background-neon-arcs
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { NeonArcsBackground } from './background-neon-arcs';

<BaseThemeProvider accent="tide" scheme="dark">
  <NeonArcsBackground style={{ flex: 1 }}>
    <SignInScreen />
  </NeonArcsBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables a slow glow breath; Reduce Motion disables animation automatically. |
| `intensity` | `number` | `1` | Scales glow strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

Five partial arcs rise from above the top edge over a strong, slowly breathing accent glow. The translucent strokes pick up the glow while it shifts toward a second accent hue. The lower calm zone starts at y = 0.48 for the form; keep focused fields visible when the keyboard opens. Theme colors adapt to all Base accents and both schemes, and the contrast test checks foreground text across the calm zone.

## Customization

Edit `neonArcsRecipe` to tune arc spacing, sweep, line width, or glow pulse. The accent and shifted accent colors come from the active theme at runtime.

## Use it in a Base block

Pass the background to `BaseSignInBlock` and set `sheetTop={0.5}` so the arcs remain visible above the opaque form sheet. Scroll the sheet to keep focused fields visible when the keyboard opens.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
