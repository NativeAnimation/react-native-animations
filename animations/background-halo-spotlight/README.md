# Halo Spotlight Background

Halo Spotlight is a theme-recolored React Native and Expo paywall background with a slow accent halo and complete light and dark mode support.

## Install

```bash
npx nativeanimation add background-halo-spotlight
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { HaloSpotlightBackground } from './background-halo-spotlight';

<BaseThemeProvider accent="tide" scheme="dark">
  <HaloSpotlightBackground style={{ flex: 1 }}>
    <PaywallScreen />
  </HaloSpotlightBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow ambient movement; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow strength and drift from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content drawn above the background. |

## Made for mobile

The compact halo focuses attention near the plan and price while leaving room for readable copy and actions. Its theme-driven recipe supports all Base accents and both schemes, and the shared background engine checks the calm area for text contrast.

## Customization

Edit `haloSpotlightRecipe` to reposition the light, change its radius, or adjust the slow cycle. The theme supplies every color at runtime.
