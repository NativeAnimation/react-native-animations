# Candy Glow Background

Candy Glow is a React Native and Expo sign-in background with saturated, floating accent lights above a quiet form area in light and dark mode.

## When to use

Use Candy Glow for casual games, children's apps, or social products that want a playful sign-in. A broad accent light supports smaller candy-colored glows above the form.

## Install

```bash
npx nativeanimation add background-candy-glow
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { CandyGlowBackground } from './background-candy-glow';

<BaseThemeProvider accent="bloom" scheme="dark">
  <CandyGlowBackground style={{ flex: 1 }}>
    <SignInScreen />
  </CandyGlowBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow glow drift and breathing; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow strength and drift from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

The colored lights stay above y = 0.48, leaving a calm lower region for fields and actions. Its colors come from the Base theme accent and two hue shifts, so it adapts to all accents and both color schemes. Reduce Motion stops all movement.

## Use it in a Base block

Pass `CandyGlowBackground` as the `background` prop to `BaseSignInBlock`. Set `sheetTop={0.44}` to reveal the colored lights above the opaque content sheet.

## Customization

Edit `candyGlowRecipe` to reposition the lights, tune their sizes, or change the `+70°` and `−70°` hue shifts. The component uses theme colors rather than fixed color values.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
