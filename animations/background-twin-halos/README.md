# Twin Halos Background

Twin Halos is a dual-spotlight React Native and Expo paywall background that recolors with your theme accent and supports light and dark mode.

## When to use

Use it when a paywall compares two plans, products, or benefits. The offset halos and partial orbit arcs make two hero objects feel like a deliberate pair; keep labels and plan details in the calm lower area.

## Install

```bash
npx nativeanimation add background-twin-halos
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { TwinHalosBackground } from './background-twin-halos';

<BaseThemeProvider accent="bloom" scheme="dark">
  <TwinHalosBackground style={{ flex: 1 }}>
    <PlansScreen />
  </TwinHalosBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow arc rotation; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales the accent lighting from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

The two artwork slots sit in the upper half, leaving the lower 56% calm for plan names, pricing, and actions. Theme-aware arcs add structure without fixed colors. AA contrast is tested for all six Base accents in both schemes.

## Customization

Edit `twinHalosRecipe` to change the halo centers, hue separation, and arc sweep. The first light follows the theme accent; the second shifts it by 40 degrees.

## Use it in a Base block

Pass `<TwinHalosBackground />` as the `background` prop to `BasePlansBlock` and set `sheetTop={0.38}` to reveal both halos above the opaque plan sheet.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
