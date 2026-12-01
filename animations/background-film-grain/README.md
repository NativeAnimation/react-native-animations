# Film Grain Background

Film Grain is a static, warm-texture background for React Native and Expo onboarding screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use Film Grain for creative, photography, and editorial apps that need a tactile first impression. Two broad warm accent glows sit behind a visible fine-grain texture, while the lower half stays calm for onboarding copy and actions.

## Install

```bash
npx nativeanimation add background-film-grain
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { FilmGrainBackground } from './background-film-grain';

<BaseThemeProvider accent="bloom" scheme="light">
  <FilmGrainBackground style={{ flex: 1 }}>
    <OnboardingScreen />
  </FilmGrainBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `intensity` | `number` | `1` | Scales the glow and grain from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

Warm color and film texture stay above the lower calm zone, leaving room for a headline and CTA while keeping the status and home-indicator edges visually quiet. The contrast test checks all six Base accents in both schemes.

## Use it in a Base block

Pass `<FilmGrainBackground />` to `BaseOnboardingBlock` as `background` and set `sheetTop={0.55}` to reveal the artwork above the opaque content sheet.

## Customization

Edit `filmGrainRecipe` to reposition its two glows or change the grain scale and strength. The theme supplies all colors at runtime.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
