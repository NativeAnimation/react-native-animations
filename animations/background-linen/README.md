# Linen Background

Linen is a tactile React Native and Expo sign-in background with a crossed-thread texture, a theme-recolored warm glow, and light and dark mode support.

## Install

```bash
npx nativeanimation add background-linen
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { LinenBackground } from './background-linen';

<BaseThemeProvider accent="grove" scheme="light">
  <LinenBackground style={{ flex: 1 }}>
    <SignInScreen />
  </LinenBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | The woven field stays still for form readability. |
| `intensity` | `number` | `1` | Scales ambient light from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content drawn above the background. |

## Made for mobile

The fine horizontal and vertical threads create a soft woven surface rather than a technical pinstripe. A large warm glow adds depth in the upper-left while the lower 54% stays calm for a sign-in form.

## Customization

The linen texture follows the Base theme accent and light or dark scheme. Adjust `linenRecipe` to tune thread spacing, glow placement, or grain strength.

## Use it in a Base block

Pass `<LinenBackground />` to `BaseSignInBlock` as its `background` prop and set `sheetTop={0.46}` to reveal the woven artwork above the form sheet. Keep the focused field visible on the sheet when the keyboard opens.
