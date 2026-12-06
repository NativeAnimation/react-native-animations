# Upswing Background

Upswing is a theme-accented React Native and Expo sign-in background for finance and productivity apps, with a rising glow sequence over fine dots in light and dark mode.

## Install

```bash
npx nativeanimation add background-upswing
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { UpswingBackground } from './background-upswing';

<BaseThemeProvider accent="tide" scheme="dark">
  <UpswingBackground style={{ flex: 1 }}>
    <SignInScreen />
  </UpswingBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables an almost imperceptible glow drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow strength and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

The rising accent lights sit above a calm lower half for sign-in copy and controls. The fine dot field adds structure without fixing a brand color, and the theme-aware surface supports all Base accents in light and dark schemes.

## Customization

Edit `upswingRecipe` to tune dot spacing, the ascending glow positions, or per-scheme opacity. All color comes from the active theme accent.

## Use it in a Base block

Pass `<UpswingBackground />` to `BaseSignInBlock` through its `background` prop and set `sheetTop={0.46}` to reveal the artwork above the opaque sign-in sheet.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
