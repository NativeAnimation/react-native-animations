# Stage Beams Background

Stage Beams is a crossing light-fan background for React Native and Expo paywall screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use Stage Beams for entertainment, gaming, and event apps that need a dramatic hero moment. Two wide fans descend from the upper corners and cross above the plans, while the lower content sheet stays calm and readable.

## Install

```bash
npx nativeanimation add background-stage-beams
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { StageBeamsBackground } from './background-stage-beams';

<BaseThemeProvider accent="bloom" scheme="dark">
  <StageBeamsBackground style={{ flex: 1 }}>
    <PaywallScreen />
  </StageBeamsBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables very slow beam rotation and a faint pulse; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow opacity and motion from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

The upper beams frame a hero object and fade before the bottom paywall content. An opaque sheet keeps plan details and actions readable; the contrast test checks all six Base accents in both schemes.

## Use it in a Base block

Pass `<StageBeamsBackground />` to `BasePlansBlock` as `background` and set `sheetTop={0.55}` to reveal the crossed beams above the opaque content sheet.

## Customization

Edit `stageBeamsRecipe` to change the fan spread, reach, color shift, rotation, or pulse. The theme supplies both beam colors at runtime.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
