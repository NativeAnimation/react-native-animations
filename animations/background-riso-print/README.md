# Riso Print Background

Riso Print is a static React Native and Expo paywall background with a softly misregistered two-ink glow and paper grain that recolors with the theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-riso-print
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { RisoPrintBackground } from './background-riso-print';

<BaseThemeProvider accent="bloom" scheme="light">
  <RisoPrintBackground style={{ flex: 1 }}>
    <PlansScreen />
  </RisoPrintBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | The printed color field stays still. |
| `intensity` | `number` | `1` | Scales the ink and texture from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

The two broad, slightly offset ink glows create an editorial hero area in the upper half. Coarse paper grain adds a tactile finish, while the lower half stays calm for plan details and a primary action.

## Use it in a Base block

Pass `<RisoPrintBackground />` to `BasePlansBlock` through its `background` prop and set `sheetTop={0.52}`. The opaque sheet keeps plan names, pricing, and controls readable.

## Customization

Edit `risoPrintRecipe` to tune the ink offset, hue separation, glow size, and grain. Color follows the active Base theme accent.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
