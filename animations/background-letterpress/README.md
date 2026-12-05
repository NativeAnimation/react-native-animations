# Letterpress Background

Letterpress is a static React Native and Expo sign-in background with embossed paper lines that recolor with the theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-letterpress
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { LetterpressBackground } from './background-letterpress';

<BaseThemeProvider accent="tide" scheme="light">
  <LetterpressBackground style={{ flex: 1 }}>
    <SignInScreen />
  </LetterpressBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | The letterpress paper remains static. |
| `intensity` | `number` | `1` | Scales ambient light from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

Fine horizontal embossing and a broad accent glow create a tactile print surface near the top. The lower 42% stays calm for sign-in fields and actions, including layouts that account for the keyboard and safe areas.

## Customization

Edit `letterpressRecipe` to tune stripe spacing, paper grain, glow placement, or per-scheme opacity. The recipe uses theme colors and supports all Base accents in light and dark mode.

## Use it in a Base block

Pass `<LetterpressBackground />` to the sign-in block's `background` prop and set `sheetTop={0.5}` to keep the form on its opaque theme sheet while revealing the print texture above it.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
