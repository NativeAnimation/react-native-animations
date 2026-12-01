# Soft Ripples Background

Soft Ripples is a static concentric-ring background for React Native and Expo empty-state screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use Soft Ripples for an empty inbox, no notifications, or a quiet journal and task list. Extremely faint centered rings and fine grain add texture without competing with the empty-state illustration, message, or action.

## Install

```bash
npx nativeanimation add background-soft-ripples
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { SoftRipplesBackground } from './background-soft-ripples';

<BaseThemeProvider accent="grove" scheme="light">
  <SoftRipplesBackground style={{ flex: 1 }}>
    <EmptyInboxScreen />
  </SoftRipplesBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `intensity` | `number` | `1` | Scales ring opacity from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content rendered above the background. |

## Made for mobile

The centered calm zone protects the empty-state message and action, while the rings and grain remain subtle across the canvas. The contrast test checks all six Base accents in both schemes. The background is static for screens people may leave open.

## Customization

Edit `softRipplesRecipe` to adjust the ring spacing, count, line width, or grain. All colors come from the active theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
