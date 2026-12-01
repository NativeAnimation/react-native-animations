# Dot Matrix Background

Dot Matrix is a static, theme-recolored React Native and Expo empty-state background for developer tools and analytics, with light and dark mode support.

## When to use

Use it for a centered no-data or no-results state in a developer tool, dashboard, or analytics app. Its dense, precise dots give the screen structure while a faint accent glow sits behind the illustration.

## Install

```bash
npx nativeanimation add background-dot-matrix
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { DotMatrixBackground } from './background-dot-matrix';

<BaseThemeProvider accent="tide" scheme="dark">
  <DotMatrixBackground style={{ flex: 1 }}>
    <NoDataScreen />
  </DotMatrixBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | The matrix stays still for comfortable empty-state viewing. |
| `intensity` | `number` | `1` | Scales the accent glow from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content rendered above the background. |

## Made for mobile

The dot spacing is denser than a paper-like dot field and the centered calm zone supports a compact illustration with a short message. Keep any bottom-pinned action on its own surface. Contrast is tested across all six Base accents and both schemes.

## Customization

Edit `dotMatrixRecipe` to tune dot spacing, dot size, or the subtle central glow. The field is static and uses the active theme accent and surface colors.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
