# Windowpane Background

Windowpane is a nearly still React Native and Expo onboarding background with paired window light that recolors with your theme accent in light and dark mode.

## When to use

Use Windowpane for a home, real estate, interior design, rental, or slow-living welcome. The paired upper-left light and paper grain make a soft first impression while the lower half stays calm for onboarding copy and an action.

## Install

```bash
npx nativeanimation add background-windowpane
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { WindowpaneBackground } from './background-windowpane';

<BaseThemeProvider accent="grove" scheme="light">
  <WindowpaneBackground style={{ flex: 1 }}>
    <HomeWelcomeScreen />
  </WindowpaneBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables an almost imperceptible glow drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ambient light strength from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

Two close accent glows suggest light through a pair of tall window panes. Coarse, faint grid lines and paper grain add a tactile surface; the bottom half stays calm for a headline, short explanation, and primary action. The contrast test checks foreground text across all Base accents and both schemes.

## Use it in a Base block

Pass the background to `base-onboarding-block` and use `sheetTop=0.54` to reveal the window light above the lower calm zone. The block keeps its content on an opaque sheet.

## Customization

Edit `windowpaneRecipe` to adjust the two light positions, grid spacing, or grain scale. The recipe uses theme colors at runtime and keeps its drift close to still.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
