# Orbit Rings Background

Orbit Rings is a slowly animated React Native and Expo splash background with a theme-recolored center glow and light and dark mode support.

## Install

```bash
npx nativeanimation add background-orbit-rings
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { OrbitRingsBackground } from './background-orbit-rings';

<BaseThemeProvider accent="bloom" scheme="dark">
  <OrbitRingsBackground style={{ flex: 1 }}>
    <SplashScreen />
  </OrbitRingsBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow ambient drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow strength and movement from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Centered splash mark and loading content. |

## Made for mobile

Six fine rings frame a centered brand mark, with a matching center calm zone for readable splash content. The visual weight stays away from system edges and uses theme colors in both schemes.

## Customization

Edit `orbitRingsRecipe` to change ring count, spacing, stroke width, center, or the long drift cycle. All colors come from the active Base theme.
