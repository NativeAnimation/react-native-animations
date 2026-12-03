# Pulse Beam Background

Pulse Beam is a living, theme-aware light background for React Native and Expo sign-in screens that recolors with the theme accent and supports light and dark mode.

## When to use

Use Pulse Beam for gaming, music, streaming and nighttime fitness apps. One narrow diagonal beam sweeps down from the upper-right corner, with a slow breathing halo behind it; the lower half remains calm for a sign-in form.

## Install

```bash
npx nativeanimation add background-pulse-beam
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { PulseBeamBackground } from './background-pulse-beam';

<BaseThemeProvider accent="tide" scheme="dark">
  <PulseBeamBackground style={{ flex: 1 }}>
    <SignInForm />
  </PulseBeamBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow beam rotation and glow breathing; Reduce Motion keeps it static. |
| `intensity` | `number` | `1` | Scales light opacity and motion from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

The beam begins at the top-right edge and fades before the form area. Check safe areas and keyboard movement on the host screen, and keep fields inside the calm zone or on an opaque surface.

## Use it in a Base block

Pass `<PulseBeamBackground />` to `BaseSignInBlock` through its `background` prop and set `sheetTop={0.44}`. The opaque sheet keeps the form readable while revealing the upper beam.

## Customization

Edit `pulseBeamRecipe` to tune the beam angle, spread, accent hue shift and slow pulse. All color comes from the active Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
