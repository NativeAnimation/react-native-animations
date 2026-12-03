# Velvet Dusk Background

Velvet Dusk is a softly breathing gradient background for React Native and Expo paywall screens that recolors with the theme accent and supports light and dark mode.

## When to use

Use Velvet Dusk for wellness, sleep, meditation and lifestyle upgrades. Its broad, angled glow wash feels like a deep sunset, while fine grain adds texture without introducing shapes; the lower half stays calm for plans and a call to action.

## Install

```bash
npx nativeanimation add background-velvet-dusk
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { VelvetDuskBackground } from './background-velvet-dusk';

<BaseThemeProvider accent="grove" scheme="light">
  <VelvetDuskBackground style={{ flex: 1 }}>
    <MembershipPaywall />
  </VelvetDuskBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow breathing; Reduce Motion keeps it static. |
| `intensity` | `number` | `1` | Scales glow opacity and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

The broad color field sits above a quiet lower half for pricing and the call to action. The shared engine adapts to all six Base accents and both color schemes, respects safe-area edges and stops motion when Reduce Motion is enabled.

## Use it in a Base block

Pass `<VelvetDuskBackground />` to `BasePlansBlock` through its `background` prop and set `sheetTop={0.46}`. The opaque sheet keeps plan text and controls readable while exposing the upper dusk glow.

## Customization

Edit `velvetDuskRecipe` to adjust the two broad glow centers, the accent hue shift, grain and breathing speed. Colors come from the active Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
