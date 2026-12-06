# Studio Light Background

Studio Light is a slow, theme-aware React Native and Expo paywall background for premium product screens that recolors with the theme accent and supports light and dark mode.

## When to use

Use it for fashion, beauty, and product-store upgrades where a featured item should feel photographed in a studio. Two tall pools of colored light frame the upper product area, with a low wash suggesting a lit studio floor.

## Install

```bash
npx nativeanimation add background-studio-light
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { StudioLightBackground } from './background-studio-light';

<BaseThemeProvider accent="bloom" scheme="light">
  <StudioLightBackground style={{ flex: 1 }}>
    <ProductPaywall />
  </StudioLightBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow ambient drift; Reduce Motion keeps the background still. |
| `intensity` | `number` | `1` | Scales glow opacity and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Use it in a Base block

Pass the background to `base-plans-block` and keep plan details and purchase actions on its opaque sheet. Set `sheetTop=0.53` so the studio lights remain visible above the calm-zone start at y = 0.52.

## Made for mobile

Broad light pools frame a compact product hero while the lower paywall area stays calm for prices and actions. The shared contrast test checks all six Base accents in light and dark mode; Reduce Motion is respected by the shared engine.

## Customization

Edit `studioLightRecipe` to change the window-light positions, accent hue shift, floor wash, or slow breathing. Source colors come from the active Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
