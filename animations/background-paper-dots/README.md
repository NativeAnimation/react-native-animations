# Paper Dots Background

Paper Dots is a static React Native and Expo empty-state background with a fine, theme-recolored paper texture for light and dark mode.

## Install

```bash
npx nativeanimation add background-paper-dots
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { PaperDotsBackground } from './background-paper-dots';

<BaseThemeProvider accent="grove" scheme="light">
  <PaperDotsBackground style={{ flex: 1 }}>
    <EmptyNotesScreen />
  </PaperDotsBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | Kept static for a calm paper surface. |
| `intensity` | `number` | `1` | Scales ambient glow strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content drawn above the background. |

## Made for mobile

The fine dot texture stays intentionally quiet behind an empty-state illustration and message. A restrained corner glow adds depth without filling the open canvas, while theme colors and the tested calm zone support readable text on phones.

## Customization

Edit `paperDotsRecipe` to tune dot spacing, dot size, or the subtle corner light. Theme colors are resolved at runtime for all Base accents and schemes.
