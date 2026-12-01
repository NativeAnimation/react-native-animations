# Glass Blobs Background

Glass Blobs is an animated frosted-glass color background for React Native and Expo sign-in screens that recolors with your theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-glass-blobs
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { GlassBlobsBackground } from './background-glass-blobs';

<BaseThemeProvider accent="tide" scheme="light">
  <GlassBlobsBackground style={{ flex: 1 }}>
    <SignInScreen />
  </GlassBlobsBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow color drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ambient light and movement from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content drawn above the background. |

## Made for mobile

Three oversized, softly feathered lights keep their color around the upper screen while the lower text zone stays quiet. The single Skia shader adapts to screen size, theme accent, and appearance without loading remote images.

## Customization

Edit `glassBlobsRecipe` to tune each light's position, radius, hue shift, and scheme opacity. The recipe uses theme colors and can be copied into a custom `BaseBackground` composition.
