# Corner Glow Background

Corner Glow is a soft, theme-recolored React Native and Expo sign-in background with light and dark mode support and one spacious accent glow tucked into the upper-left corner.

## When to use

Use it for a minimal sign-in or account screen in a productivity, analytics, or SaaS app. The corner glow adds a little warmth while the lower 58% stays calm for a form and its actions.

## Install

```bash
npx nativeanimation add background-corner-glow
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { CornerGlowBackground } from './background-corner-glow';

<BaseThemeProvider accent="tide" scheme="light">
  <CornerGlowBackground style={{ flex: 1 }}>
    <SignInScreen />
  </CornerGlowBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables subtle glow drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales the glow from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

The upper-left glow leaves the lower 58% calm for readable sign-in content. Its fine grain adds texture without competing with fields or buttons. The AA contrast test checks all six Base accents in both light and dark mode.

## Customization

Edit `cornerGlowRecipe` to reposition or resize the glow and adjust the grain scale. The recipe uses theme colors and supports light and dark mode without fixed color values.

## Use it in a Base block

Pass `<CornerGlowBackground />` as the `background` prop to `BaseSignInBlock` and set `sheetTop={0.38}` to reveal the glow above the opaque form sheet.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
