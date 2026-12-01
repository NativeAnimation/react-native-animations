# Soft Grid Background

Soft Grid is a static, low-contrast grid background for React Native and Expo empty-state screens that recolors with your theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-soft-grid
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { SoftGridBackground } from './background-soft-grid';

<BaseThemeProvider accent="grove" scheme="light">
  <SoftGridBackground style={{ flex: 1 }}>
    <EmptyStateScreen />
  </SoftGridBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `intensity` | `number` | `1` | Scales the center accent glow from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content displayed above the background. |

## Made for mobile

Wide, low-contrast lines keep the surface quiet on mobile screens. A restrained, theme-tinted glow sits behind the central illustration, while the calm zone protects copy and the primary action.

## Customization

Edit `softGridRecipe` to change grid spacing, line weight, opacity, and the center glow. This piece is static by design and honors the active theme in both appearances.
