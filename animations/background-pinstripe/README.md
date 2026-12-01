# Pinstripe Background

Pinstripe is a React Native and Expo sign-in background with fine diagonal accent lines that fade from the upper-right corner, theme recoloring, and light and dark modes.

## Install

```bash
npx nativeanimation add background-pinstripe
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { PinstripeBackground } from './background-pinstripe';

<BaseThemeProvider accent="quill" scheme="light">
  <PinstripeBackground style={{ flex: 1 }}>
    <SignInScreen />
  </PinstripeBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables recipe motion; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales accent strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

The diagonal pinstripes stay in a feathered corner region and clear the lower sign-in calm zone. Keep the form inside that zone, or on an opaque surface when the keyboard opens.

## Customization

Edit `pinstripeRecipe` to set the stripe angle in radians, spacing and width in points, edge softness, radial center and radius, and accent hue shift.

## Use it in a Base block

Pass `<PinstripeBackground />` to `BaseSignInBlock` through its `background` prop and use `sheetTop={0.5}`. The opaque form sheet preserves readable copy and focused fields.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
