# Isobar Background

Isobar is a precise React Native and Expo empty-state background with fine map contours that recolor with the Base theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-isobar
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { IsobarBackground } from './background-isobar';

<BaseThemeProvider accent="tide" scheme="light">
  <IsobarBackground style={{ flex: 1 }}>
    <NoRoutesYet />
  </IsobarBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `intensity` | `number` | `1` | Scales the background effect from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Root container style, usually full screen. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content drawn above the background. |

## Made for mobile

Regular, hairline isobars enter from beyond the upper-right edge, with a fine dot field and a soft accent glow near their origin. The broad, calm center keeps a centered icon, message, and action readable.

## Customization

Edit `isobarRecipe` to tune contour spacing, dot density, or accent strength. All colors follow the Base theme and adapt to light or dark mode.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
