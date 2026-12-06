# Chalkboard Background

Chalkboard is a static, theme-aware React Native and Expo empty-state background for education apps that recolors with the theme accent and supports light and dark mode.

## When to use

Use it for language lessons, homework, courses, and classroom tools when an empty state needs a tactile school surface. A quiet center leaves room for an icon, a headline, and one or two short lines; broad accent lights soften opposite corners.

## Install

```bash
npx nativeanimation add background-chalkboard
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { ChalkboardBackground } from './background-chalkboard';

<BaseThemeProvider accent="grove" scheme="light">
  <ChalkboardBackground style={{ flex: 1 }}>
    <LessonEmptyState />
  </ChalkboardBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `intensity` | `number` | `1` | Scales the layer opacity from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content rendered above the background. |

## Made for mobile

The centered calm zone protects a compact icon and message. Chalk-like grain, a faint school grid, and two broad lights stay static while the shared contrast test checks all six Base accents in light and dark mode. Reduce Motion is respected by the shared engine.

## Customization

Edit `chalkboardRecipe` to adjust the grain, grid spacing, corner lights, and centered calm zone. Layer colors come from the active Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
