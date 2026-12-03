# Bubble Garden Background

Bubble Garden is a React Native and Expo onboarding background with a playful field of slow-rising, theme-colored bubbles and light or dark mode support.

## When to use

Use Bubble Garden for children's apps, education, habits, or pet apps that need a friendly first-run screen. Small soft lights cluster above a quiet lower half for onboarding copy and actions.

## Install

```bash
npx nativeanimation add background-bubble-garden
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { BubbleGardenBackground } from './background-bubble-garden';

<BaseThemeProvider accent="bloom" scheme="light">
  <BubbleGardenBackground style={{ flex: 1 }}>
    <OnboardingScreen />
  </BubbleGardenBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow bubble drift and breathing; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow strength and drift from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

Six soft glows float in the upper half, with a fine dot texture and a calm lower zone from y = 0.50 to 1.00. The Base theme supplies the accent colors in both schemes, and Reduce Motion stops all movement.

## Use it in a Base block

Pass `BubbleGardenBackground` as the `background` prop to `BaseOnboardingBlock`. Set `sheetTop={0.46}` to reveal the bubble garden above the opaque content sheet.

## Customization

Edit `bubbleGardenRecipe` to reposition the bubbles, change their radii, or tune the accent hue shifts. The component uses theme colors rather than fixed color values.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
