# Night Mesh Background

Night Mesh is an animated premium mesh gradient background for React Native and Expo paywall screens that recolors with your theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-night-mesh
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { NightMeshBackground } from './background-night-mesh';

<BaseThemeProvider accent="kiln" scheme="dark">
  <NightMeshBackground style={{ flex: 1 }}>
    <PaywallScreen />
  </NightMeshBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow mesh drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ambient light and movement from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content drawn above the background. |

## Made for mobile

Five broad color fields create a deep night-first mesh that becomes a softer pastel in light appearance. The glow radii extend beyond typical cards and fade through the calm content zone, while a fine grain prevents flat gradients.

## Customization

Edit `nightMeshRecipe` to tune the five glow centers, radii, accent hue shifts, and per-scheme opacity. The active Base theme supplies the background and accent colors.
