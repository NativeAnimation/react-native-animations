# Ledger Lines Background

Ledger Lines is a theme-aware ruled-paper background for React Native and Expo onboarding screens that recolors with the theme accent and supports light and dark mode.

## When to use

Use Ledger Lines for finance, budgeting, productivity and note-taking apps. Fine horizontal rules and one spaced margin line suggest a ledger page; a soft upper glow leaves room for a small illustration, with the lower half calm for onboarding copy.

## Install

```bash
npx nativeanimation add background-ledger-lines
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { LedgerLinesBackground } from './background-ledger-lines';

<BaseThemeProvider accent="grove" scheme="light">
  <LedgerLinesBackground style={{ flex: 1 }}>
    <BudgetOnboarding />
  </LedgerLinesBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | The nearly still pattern stays static by default; Reduce Motion is respected. |
| `intensity` | `number` | `1` | Scales pattern and glow opacity from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

The ledger rules stay fine at phone sizes and fade at the screen edges. The upper glow supports a small hero illustration, while the lower half is reserved for readable onboarding content and controls.

## Use it in a Base block

Pass `<LedgerLinesBackground />` to `BaseOnboardingBlock` through its `background` prop and set `sheetTop={0.46}`. The opaque sheet keeps the headline, copy and controls readable.

## Customization

Edit `ledgerLinesRecipe` to tune rule spacing, the margin position and the illustration glow. Pattern color follows the active Base theme accent.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
