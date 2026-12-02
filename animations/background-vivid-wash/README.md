# Vivid Wash Background

Vivid Wash is a static React Native and Expo empty-state background that recolors with your theme accent and supports light and dark mode.

## When to use

Use the diagonal color wash for creative, music, or social apps when an empty state should feel energetic. The broad corner lights frame a centered icon, headline, and two short lines without motion.

## Install

```bash
npx nativeanimation add background-vivid-wash
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { VividWashBackground } from './background-vivid-wash';

<BaseThemeProvider accent="bloom" scheme="light">
  <VividWashBackground style={{ flex: 1 }}>
    <EmptyStateScreen />
  </VividWashBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | The corner lights stay still for screens users may leave open. |
| `intensity` | `number` | `1` | Scales glow strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content rendered above the background. |

## Made for mobile

The two large lights blend diagonally behind a centered message and icon. The center calm zone spans y = 0.25–0.75; keep a bottom-pinned action on its own opaque surface. Theme colors adapt to all Base accents and both schemes, and the contrast test checks foreground text across that calm zone.

## Customization

Edit `vividWashRecipe` to reposition the lights, tune their size, or change the `+52°` hue shift. The recipe uses theme colors at runtime and includes a very fine static grain.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
