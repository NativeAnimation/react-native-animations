# Free React Native animations for Expo

Production-ready animation components for **React Native and Expo**, built with **Reanimated 4**, **Gesture Handler**
and **Skia**. Copy a folder into your project and own the code: no runtime dependency on this repo.

These are the free pieces of [Native Animation](https://nativeanimation.com), a catalog of premium React Native
animations: onboarding screens, carousels, paywalls, loaders, liquid glass tab bars and micro-interactions.

New to motion in React Native? Read the [React Native animations guide](https://nativeanimation.com/guides/react-native-animations):
Animated vs Reanimated, gestures, layout animations, Skia, Lottie, performance and Reduce Motion, with copy-paste examples.

| Animation | Preview | What it is |
|---|---|---|
| [Shimmer Skeleton](animations/shimmer-skeleton) | <a href="https://nativeanimation.com/animations/shimmer-skeleton"><img src="media/shimmer-skeleton.gif" width="120" alt="shimmer skeleton React Native animation preview"></a> | A React Native **skeleton loader** with a synchronized diagonal shimmer for loading placeholders. |
| [Copy Confirm Button](animations/copy-confirm-button) | <a href="https://nativeanimation.com/animations/copy-confirm-button"><img src="media/copy-confirm-button.gif" width="120" alt="copy confirm button React Native animation preview"></a> | An **animated button** that morphs a copy icon into a check with a success halo and a confirmation bubble. |
| [Drawn Checkbox](animations/drawn-checkbox) | <a href="https://nativeanimation.com/animations/drawn-checkbox"><img src="media/drawn-checkbox.gif" width="120" alt="drawn checkbox React Native animation preview"></a> | An **animated checkbox** with a spring fill, a hand-drawn check mark and a label strike-through, built with Skia. |
| [Spring Toggle](animations/spring-toggle) | <a href="https://nativeanimation.com/animations/spring-toggle"><img src="media/spring-toggle.gif" width="120" alt="spring toggle React Native animation preview"></a> | An **animated toggle switch** you can drag: the thumb stretches, glows and settles with a spring. |
| [Burst Like Button](animations/burst-like-button) | <a href="https://nativeanimation.com/animations/burst-like-button"><img src="media/burst-like-button.gif" width="120" alt="burst like button React Native animation preview"></a> | An **animated like button** in Skia: a spring burst, physical particles, a rolling count and a hold-to-charge super-like. |
| [Toast Stack](animations/toast-stack) | <a href="https://nativeanimation.com/animations/toast-stack"><img src="media/toast-stack.gif" width="120" alt="toast stack React Native animation preview"></a> | A React Native **toast notification** stack that fans open with depth and dismisses with physical swipes. |
| [Hold to Confirm Button](animations/hold-to-confirm-button) | <a href="https://nativeanimation.com/animations/hold-to-confirm-button"><img src="media/hold-to-confirm-button.gif" width="120" alt="hold to confirm button React Native animation preview"></a> | A **hold to confirm button** for destructive or payment actions: a dimensional progress fill and a luminous success finish. |
| [Sliding Segmented Control](animations/sliding-segmented-control) | <a href="https://nativeanimation.com/animations/sliding-segmented-control"><img src="media/sliding-segmented-control.gif" width="120" alt="sliding segmented control React Native animation preview"></a> | An **animated segmented control** (tabs) with a spring indicator, layered light and a quick selection sweep. |
| [Floating Label Input](animations/floating-label-input) | <a href="https://nativeanimation.com/animations/floating-label-input"><img src="media/floating-label-input.gif" width="120" alt="floating label input React Native animation preview"></a> | A React Native **floating label text input** with a spring label, focus light, validation feedback and drawn status icons. |
| [Quantity Stepper](animations/quantity-stepper) | <a href="https://nativeanimation.com/animations/quantity-stepper"><img src="media/quantity-stepper.gif" width="120" alt="quantity stepper React Native animation preview"></a> | An **Add to cart button** that expands into a rolling **quantity stepper** and collapses again at zero. |
| [Bump Badge](animations/bump-badge) | <a href="https://nativeanimation.com/animations/bump-badge"><img src="media/bump-badge.gif" width="120" alt="bump badge React Native animation preview"></a> | An animated **notification badge** counter that bumps with a spring when the count changes. |
| [Auto Height Accordion](animations/auto-height-accordion) | <a href="https://nativeanimation.com/animations/auto-height-accordion"><img src="media/auto-height-accordion.gif" width="120" alt="auto height accordion React Native animation preview"></a> | An **animated accordion** (FAQ / collapsible) that measures and animates to any content height. |

## Native Animation Base (MIT, no account)

[Native Animation Base](https://nativeanimation.com/base) is a free family of React Native components that share one theme,
so an agent can compose a complete, coherent app: buttons, inputs, sheets, dialogs, toasts, tabs and full-screen blocks,
with curated spring motion, light and dark modes, and accessible states. **Free forever, MIT licensed** (see the
`LICENSE` in each folder). Every Base piece imports [`base-theme`](animations/base-theme): copy it together with the
pieces you use.

```sh
# No login needed for Base: the CLI copies the piece, its Base dependencies and base-theme
npx nativeanimation add base-sign-in-block
```

With the MCP connected, ask your agent to read the Base design guide and build the screens:
[build with an agent](https://nativeanimation.com/base/docs/build-with-an-agent).

### Blocks

| Block | Preview | What it is |
|---|---|---|
| [Base List Detail Block](animations/base-list-detail-block) | <a href="https://nativeanimation.com/animations/base-list-detail-block"><img src="media/base-list-detail-block.gif" width="120" alt="base list detail block React Native component preview"></a> | A searchable list and detail screen with configurable records, category filters, avatar and badge data, create/edit forms, delete and undo callbacks, copy… |
| [Base Onboarding Block](animations/base-onboarding-block) | <a href="https://nativeanimation.com/animations/base-onboarding-block"><img src="media/base-onboarding-block.gif" width="120" alt="base onboarding block React Native component preview"></a> | A three-step onboarding screen with configurable goals, interests, daily preferences, copy, answers, step control, callbacks, insets, and theme. |
| [Base Plans Block](animations/base-plans-block) | <a href="https://nativeanimation.com/animations/base-plans-block"><img src="media/base-plans-block.gif" width="120" alt="base plans block React Native component preview"></a> | A plan-selection screen with configurable monthly and annual prices, plan content and icons, features, FAQ, selection callbacks, copy, loading, errors… |
| [Base Settings Block](animations/base-settings-block) | <a href="https://nativeanimation.com/animations/base-settings-block"><img src="media/base-settings-block.gif" width="120" alt="base settings block React Native component preview"></a> | An account settings screen with configurable profile data, notification preferences, language and appearance choices, destructive confirmation, copy… |
| [Base Sign In Block](animations/base-sign-in-block) | <a href="https://nativeanimation.com/animations/base-sign-in-block"><img src="media/base-sign-in-block.gif" width="120" alt="base sign in block React Native component preview"></a> | A sign-in screen with a verification step and configurable credential validation, provider buttons, copy, callbacks, loading, errors, insets, and theme. |

### Backgrounds

Mobile app screen backgrounds made for one screen each, with a calm text zone (AA contrast tested), safe areas and the Base theme accent, light and dark. They share the [`base-background`](animations/base-background) engine and need `@shopify/react-native-skia`. Browse them, pick an accent and download PNG/WebP at [nativeanimation.com/backgrounds](https://nativeanimation.com/backgrounds).

| Background | Preview | Screen | What it is |
|---|---|---|---|
| [Aurora Veil Background](animations/background-aurora-veil) | <a href="https://nativeanimation.com/backgrounds/aurora-veil"><img src="media/background-aurora-veil.webp" width="120" alt="Aurora Veil Background React Native onboarding background preview"></a> | Onboarding | Aurora Veil is an animated mesh gradient background for React Native and Expo onboarding screens that recolors with your theme's accent and supports light an… |
| [Horizon Fade Background](animations/background-horizon-fade) | <a href="https://nativeanimation.com/backgrounds/horizon-fade"><img src="media/background-horizon-fade.webp" width="120" alt="Horizon Fade Background React Native onboarding background preview"></a> | Onboarding | Horizon Fade is a React Native and Expo onboarding background with a theme-recolored dawn glow that supports light and dark mode. |
| [Ribbon Waves Background](animations/background-ribbon-waves) | <a href="https://nativeanimation.com/backgrounds/ribbon-waves"><img src="media/background-ribbon-waves.webp" width="120" alt="Ribbon Waves Background React Native onboarding background preview"></a> | Onboarding | Ribbon Waves is an animated wave background for React Native and Expo onboarding screens that recolors with your theme accent in light and dark mode. |
| [Topo Lines Background](animations/background-topo-lines) | <a href="https://nativeanimation.com/backgrounds/topo-lines"><img src="media/background-topo-lines.webp" width="120" alt="Topo Lines Background React Native onboarding background preview"></a> | Onboarding | Topo Lines is a slowly drifting contour-line background for React Native and Expo onboarding screens that recolors with your theme accent and supports light… |
| [Constellation Background](animations/background-constellation) | <a href="https://nativeanimation.com/backgrounds/constellation"><img src="media/background-constellation.webp" width="120" alt="Constellation Background React Native onboarding background preview"></a> | Onboarding | Constellation is a React Native and Expo onboarding background with sparse deterministic stars above a soft theme-accent gradient, plus light and dark modes. |
| [Film Grain Background](animations/background-film-grain) | <a href="https://nativeanimation.com/backgrounds/film-grain"><img src="media/background-film-grain.webp" width="120" alt="Film Grain Background React Native onboarding background preview"></a> | Onboarding | Film Grain is a static, warm-texture background for React Native and Expo onboarding screens that recolors with your theme accent and supports light and dark… |
| [Blueprint Background](animations/background-blueprint) | <a href="https://nativeanimation.com/backgrounds/blueprint"><img src="media/background-blueprint.webp" width="120" alt="Blueprint Background React Native onboarding background preview"></a> | Onboarding | Blueprint is a nearly still technical grid background for React Native and Expo onboarding that recolors with the Base theme accent and supports light and da… |
| [Ledger Lines Background](animations/background-ledger-lines) | <a href="https://nativeanimation.com/backgrounds/ledger-lines"><img src="media/background-ledger-lines.webp" width="120" alt="Ledger Lines Background React Native onboarding background preview"></a> | Onboarding | Ledger Lines is a theme-aware ruled-paper background for React Native and Expo onboarding screens that recolors with the theme accent and supports light and… |
| [Bubble Garden Background](animations/background-bubble-garden) | <a href="https://nativeanimation.com/backgrounds/bubble-garden"><img src="media/background-bubble-garden.webp" width="120" alt="Bubble Garden Background React Native onboarding background preview"></a> | Onboarding | Bubble Garden is a React Native and Expo onboarding background with a playful field of slow-rising, theme-colored bubbles and light or dark mode support. |
| [Soft Mesh Background](animations/background-soft-mesh) | <a href="https://nativeanimation.com/backgrounds/soft-mesh"><img src="media/background-soft-mesh.webp" width="120" alt="Soft Mesh Background React Native paywall background preview"></a> | Paywall | Soft Mesh is a theme-aware gradient background for React Native and Expo paywall screens that recolors with your accent, supports light and dark mode, and st… |
| [Halo Spotlight Background](animations/background-halo-spotlight) | <a href="https://nativeanimation.com/backgrounds/halo-spotlight"><img src="media/background-halo-spotlight.webp" width="120" alt="Halo Spotlight Background React Native paywall background preview"></a> | Paywall | Halo Spotlight is a theme-recolored React Native and Expo paywall background with a slow accent halo and complete light and dark mode support. |
| [Night Mesh Background](animations/background-night-mesh) | <a href="https://nativeanimation.com/backgrounds/night-mesh"><img src="media/background-night-mesh.webp" width="120" alt="Night Mesh Background React Native paywall background preview"></a> | Paywall | Night Mesh is an animated premium mesh gradient background for React Native and Expo paywall screens that recolors with your theme accent in light and dark m… |
| [Conic Burst Background](animations/background-conic-burst) | <a href="https://nativeanimation.com/backgrounds/conic-burst"><img src="media/background-conic-burst.webp" width="120" alt="Conic Burst Background React Native paywall background preview"></a> | Paywall | Conic Burst is a slowly rotating two-tone light fan for React Native and Expo paywall screens that recolors with your theme accent and supports light and dar… |
| [Bias Stripes Background](animations/background-bias-stripes) | <a href="https://nativeanimation.com/backgrounds/bias-stripes"><img src="media/background-bias-stripes.webp" width="120" alt="Bias Stripes Background React Native paywall background preview"></a> | Paywall | Bias Stripes is a React Native and Expo paywall background with broad, softly feathered accent bands that drift across the upper screen and support light and… |
| [Twin Halos Background](animations/background-twin-halos) | <a href="https://nativeanimation.com/backgrounds/twin-halos"><img src="media/background-twin-halos.webp" width="120" alt="Twin Halos Background React Native paywall background preview"></a> | Paywall | Twin Halos is a dual-spotlight React Native and Expo paywall background that recolors with your theme accent and supports light and dark mode. |
| [Stage Beams Background](animations/background-stage-beams) | <a href="https://nativeanimation.com/backgrounds/stage-beams"><img src="media/background-stage-beams.webp" width="120" alt="Stage Beams Background React Native paywall background preview"></a> | Paywall | Stage Beams is a crossing light-fan background for React Native and Expo paywall screens that recolors with your theme accent and supports light and dark mod… |
| [Halftone Background](animations/background-halftone) | <a href="https://nativeanimation.com/backgrounds/halftone"><img src="media/background-halftone.webp" width="120" alt="Halftone Background React Native paywall background preview"></a> | Paywall | Halftone is a static editorial texture background for React Native and Expo paywalls that recolors with the Base theme accent and supports light and dark modes. |
| [Radar Sweep Background](animations/background-radar-sweep) | <a href="https://nativeanimation.com/backgrounds/radar-sweep"><img src="media/background-radar-sweep.webp" width="120" alt="Radar Sweep Background React Native paywall background preview"></a> | Paywall | Radar Sweep is a slowly rotating technical background for React Native and Expo paywalls that recolors with the Base theme accent and supports light and dark… |
| [Velvet Dusk Background](animations/background-velvet-dusk) | <a href="https://nativeanimation.com/backgrounds/velvet-dusk"><img src="media/background-velvet-dusk.webp" width="120" alt="Velvet Dusk Background React Native paywall background preview"></a> | Paywall | Velvet Dusk is a softly breathing gradient background for React Native and Expo paywall screens that recolors with the theme accent and supports light and da… |
| [Riso Print Background](animations/background-riso-print) | <a href="https://nativeanimation.com/backgrounds/riso-print"><img src="media/background-riso-print.webp" width="120" alt="Riso Print Background React Native paywall background preview"></a> | Paywall | Riso Print is a static React Native and Expo paywall background with a softly misregistered two-ink glow and paper grain that recolors with the theme accent… |
| [Aperture Background](animations/background-aperture) | <a href="https://nativeanimation.com/backgrounds/aperture"><img src="media/background-aperture.webp" width="120" alt="Aperture Background React Native paywall background preview"></a> | Paywall | Aperture is a nearly still React Native and Expo paywall background with camera-aperture arcs around a hero object that recolors with the theme accent in lig… |
| [Quiet Grid Background](animations/background-quiet-grid) | <a href="https://nativeanimation.com/backgrounds/quiet-grid"><img src="media/background-quiet-grid.webp" width="120" alt="Quiet Grid Background React Native sign in background preview"></a> | Sign in | Quiet Grid is a theme-aware fine-grid background for React Native and Expo sign-in screens that fades beneath the form and recolors with your accent in light… |
| [Glass Blobs Background](animations/background-glass-blobs) | <a href="https://nativeanimation.com/backgrounds/glass-blobs"><img src="media/background-glass-blobs.webp" width="120" alt="Glass Blobs Background React Native sign in background preview"></a> | Sign in | Glass Blobs is an animated frosted-glass color background for React Native and Expo sign-in screens that recolors with your theme accent in light and dark mode. |
| [Pinstripe Background](animations/background-pinstripe) | <a href="https://nativeanimation.com/backgrounds/pinstripe"><img src="media/background-pinstripe.webp" width="120" alt="Pinstripe Background React Native sign in background preview"></a> | Sign in | Pinstripe is a React Native and Expo sign-in background with fine diagonal accent lines that fade from the upper-right corner, theme recoloring, and light an… |
| [Corner Glow Background](animations/background-corner-glow) | <a href="https://nativeanimation.com/backgrounds/corner-glow"><img src="media/background-corner-glow.webp" width="120" alt="Corner Glow Background React Native sign in background preview"></a> | Sign in | Corner Glow is a soft, theme-recolored React Native and Expo sign-in background with light and dark mode support and one spacious accent glow tucked into the… |
| [Tidal Lines Background](animations/background-tidal-lines) | <a href="https://nativeanimation.com/backgrounds/tidal-lines"><img src="media/background-tidal-lines.webp" width="120" alt="Tidal Lines Background React Native sign in background preview"></a> | Sign in | Tidal Lines is a slowly drifting wave-line background for React Native and Expo sign-in screens that recolors with your theme accent and supports light and d… |
| [Neon Arcs Background](animations/background-neon-arcs) | <a href="https://nativeanimation.com/backgrounds/neon-arcs"><img src="media/background-neon-arcs.webp" width="120" alt="Neon Arcs Background React Native sign in background preview"></a> | Sign in | Neon Arcs is an animated React Native and Expo sign-in background that recolors with your theme accent and supports light and dark mode. |
| [Linen Background](animations/background-linen) | <a href="https://nativeanimation.com/backgrounds/linen"><img src="media/background-linen.webp" width="120" alt="Linen Background React Native sign in background preview"></a> | Sign in | Linen is a tactile React Native and Expo sign-in background with a crossed-thread texture, a theme-recolored warm glow, and light and dark mode support. |
| [Pulse Beam Background](animations/background-pulse-beam) | <a href="https://nativeanimation.com/backgrounds/pulse-beam"><img src="media/background-pulse-beam.webp" width="120" alt="Pulse Beam Background React Native sign in background preview"></a> | Sign in | Pulse Beam is a living, theme-aware light background for React Native and Expo sign-in screens that recolors with the theme accent and supports light and dar… |
| [Candy Glow Background](animations/background-candy-glow) | <a href="https://nativeanimation.com/backgrounds/candy-glow"><img src="media/background-candy-glow.webp" width="120" alt="Candy Glow Background React Native sign in background preview"></a> | Sign in | Candy Glow is a React Native and Expo sign-in background with saturated, floating accent lights above a quiet form area in light and dark mode. |
| [Paper Dots Background](animations/background-paper-dots) | <a href="https://nativeanimation.com/backgrounds/paper-dots"><img src="media/background-paper-dots.webp" width="120" alt="Paper Dots Background React Native empty state background preview"></a> | Empty state | Paper Dots is a static React Native and Expo empty-state background with a fine, theme-recolored paper texture for light and dark mode. |
| [Soft Grid Background](animations/background-soft-grid) | <a href="https://nativeanimation.com/backgrounds/soft-grid"><img src="media/background-soft-grid.webp" width="120" alt="Soft Grid Background React Native empty state background preview"></a> | Empty state | Soft Grid is a static, low-contrast grid background for React Native and Expo empty-state screens that recolors with your theme accent in light and dark mode. |
| [Terrain Calm Background](animations/background-terrain-calm) | <a href="https://nativeanimation.com/backgrounds/terrain-calm"><img src="media/background-terrain-calm.webp" width="120" alt="Terrain Calm Background React Native empty state background preview"></a> | Empty state | Terrain Calm is a static topographic texture for React Native and Expo empty-state screens that recolors with your theme accent and supports light and dark m… |
| [Dot Matrix Background](animations/background-dot-matrix) | <a href="https://nativeanimation.com/backgrounds/dot-matrix"><img src="media/background-dot-matrix.webp" width="120" alt="Dot Matrix Background React Native empty state background preview"></a> | Empty state | Dot Matrix is a static, theme-recolored React Native and Expo empty-state background for developer tools and analytics, with light and dark mode support. |
| [Soft Ripples Background](animations/background-soft-ripples) | <a href="https://nativeanimation.com/backgrounds/soft-ripples"><img src="media/background-soft-ripples.webp" width="120" alt="Soft Ripples Background React Native empty state background preview"></a> | Empty state | Soft Ripples is a static concentric-ring background for React Native and Expo empty-state screens that recolors with your theme accent and supports light and… |
| [Vivid Wash Background](animations/background-vivid-wash) | <a href="https://nativeanimation.com/backgrounds/vivid-wash"><img src="media/background-vivid-wash.webp" width="120" alt="Vivid Wash Background React Native empty state background preview"></a> | Empty state | Vivid Wash is a static React Native and Expo empty-state background that recolors with your theme accent and supports light and dark mode. |
| [Pastel Haze Background](animations/background-pastel-haze) | <a href="https://nativeanimation.com/backgrounds/pastel-haze"><img src="media/background-pastel-haze.webp" width="120" alt="Pastel Haze Background React Native empty state background preview"></a> | Empty state | Pastel Haze is a static React Native and Expo empty-state background with soft, theme-recolored edge glows and a clear center for light and dark mode. |
| [Orbit Rings Background](animations/background-orbit-rings) | <a href="https://nativeanimation.com/backgrounds/orbit-rings"><img src="media/background-orbit-rings.webp" width="120" alt="Orbit Rings Background React Native splash background preview"></a> | Splash | Orbit Rings is a slowly animated React Native and Expo splash background with a theme-recolored center glow and light and dark mode support. |
| [Prism Rays Background](animations/background-prism-rays) | <a href="https://nativeanimation.com/backgrounds/prism-rays"><img src="media/background-prism-rays.webp" width="120" alt="Prism Rays Background React Native splash background preview"></a> | Splash | Prism Rays is an animated light-beam background for React Native and Expo splash screens that recolors with your theme accent in light and dark mode. |
| [Sunburst Background](animations/background-sunburst) | <a href="https://nativeanimation.com/backgrounds/sunburst"><img src="media/background-sunburst.webp" width="120" alt="Sunburst Background React Native splash background preview"></a> | Splash | Sunburst is a slowly rotating full-circle conic light background for React Native and Expo splash screens that recolors with your theme accent and supports l… |
| [Starfield Background](animations/background-starfield) | <a href="https://nativeanimation.com/backgrounds/starfield"><img src="media/background-starfield.webp" width="120" alt="Starfield Background React Native splash background preview"></a> | Splash | Starfield is a React Native and Expo splash background with deterministic, slowly twinkling stars, a centered focal glow, theme-accent recoloring, and light… |
| [Pulse Rings Background](animations/background-pulse-rings) | <a href="https://nativeanimation.com/backgrounds/pulse-rings"><img src="media/background-pulse-rings.webp" width="120" alt="Pulse Rings Background React Native splash background preview"></a> | Splash | Pulse Rings is a slowly animated, theme-recolored React Native and Expo splash background for health and fitness apps, with light and dark mode support. |
| [Mist Bloom Background](animations/background-mist-bloom) | <a href="https://nativeanimation.com/backgrounds/mist-bloom"><img src="media/background-mist-bloom.webp" width="120" alt="Mist Bloom Background React Native splash background preview"></a> | Splash | Mist Bloom is a slowly breathing React Native and Expo splash background that recolors with your theme accent and supports light and dark mode. |
| [Ink Bloom Background](animations/background-ink-bloom) | <a href="https://nativeanimation.com/backgrounds/ink-bloom"><img src="media/background-ink-bloom.webp" width="120" alt="Ink Bloom Background React Native splash background preview"></a> | Splash | Ink Bloom is a slow-breathing React Native and Expo splash background with layered ink color, faint paper-wicking rings, and light and dark mode support. |
| [Dawn Halo Background](animations/background-dawn-halo) | <a href="https://nativeanimation.com/backgrounds/dawn-halo"><img src="media/background-dawn-halo.webp" width="120" alt="Dawn Halo Background React Native splash background preview"></a> | Splash | Dawn Halo is a React Native and Expo splash background with a slow, theme-accent sunrise glow around a centered mark in light and dark mode. |
| [Letterpress Background](animations/background-letterpress) | <a href="https://nativeanimation.com/backgrounds/letterpress"><img src="media/background-letterpress.webp" width="120" alt="Letterpress Background React Native sign in background preview"></a> | Sign in | Letterpress is a static React Native and Expo sign-in background with embossed paper lines that recolor with the theme accent in light and dark mode. |
| [Watermark Background](animations/background-watermark) | <a href="https://nativeanimation.com/backgrounds/watermark"><img src="media/background-watermark.webp" width="120" alt="Watermark Background React Native splash background preview"></a> | Splash | Watermark is a nearly still React Native and Expo splash background with subtle concentric paper filigree that recolors with the theme accent in light and da… |
| [Festival Lights Background](animations/background-festival-lights) | <a href="https://nativeanimation.com/backgrounds/festival-lights"><img src="media/background-festival-lights.webp" width="120" alt="Festival Lights Background React Native empty state background preview"></a> | Empty state | Festival Lights is an animated React Native and Expo empty-state background with saturated, theme-recolored accent glows in light and dark mode. |
| [Ember Background](animations/background-ember) | <a href="https://nativeanimation.com/backgrounds/ember"><img src="media/background-ember.webp" width="120" alt="Ember Background React Native splash background preview"></a> | Splash | Ember is a warm, rising-light React Native and Expo splash background that recolors with the Base theme accent in light and dark mode. |
| [Isobar Background](animations/background-isobar) | <a href="https://nativeanimation.com/backgrounds/isobar"><img src="media/background-isobar.webp" width="120" alt="Isobar Background React Native empty state background preview"></a> | Empty state | Isobar is a precise React Native and Expo empty-state background with fine map contours that recolor with the Base theme accent in light and dark mode. |
| [Canopy Background](animations/background-canopy) | <a href="https://nativeanimation.com/backgrounds/canopy"><img src="media/background-canopy.webp" width="120" alt="Canopy Background React Native onboarding background preview"></a> | Onboarding | Canopy is an animated dappled-light texture background for React Native and Expo onboarding screens that recolors with your theme accent and supports light a… |
| [Moonrise Background](animations/background-moonrise) | <a href="https://nativeanimation.com/backgrounds/moonrise"><img src="media/background-moonrise.webp" width="120" alt="Moonrise Background React Native splash background preview"></a> | Splash | Moonrise is a nearly still night-sky atmosphere background for React Native and Expo splash screens that recolors with your theme accent and supports light a… |
| [Chalkboard Background](animations/background-chalkboard) | <a href="https://nativeanimation.com/backgrounds/chalkboard"><img src="media/background-chalkboard.webp" width="120" alt="Chalkboard Background React Native empty state background preview"></a> | Empty state | Chalkboard is a static, theme-aware React Native and Expo empty-state background for education apps that recolors with the theme accent and supports light an… |
| [Studio Light Background](animations/background-studio-light) | <a href="https://nativeanimation.com/backgrounds/studio-light"><img src="media/background-studio-light.webp" width="120" alt="Studio Light Background React Native paywall background preview"></a> | Paywall | Studio Light is a slow, theme-aware React Native and Expo paywall background for premium product screens that recolors with the theme accent and supports lig… |
| [Vinyl Background](animations/background-vinyl) | <a href="https://nativeanimation.com/backgrounds/vinyl"><img src="media/background-vinyl.webp" width="120" alt="Vinyl Background React Native paywall background preview"></a> | Paywall | Vinyl is a theme-aware close-cropped record background for React Native and Expo paywalls that recolors with the theme accent in light and dark mode. |
| [Arcade Background](animations/background-arcade) | <a href="https://nativeanimation.com/backgrounds/arcade"><img src="media/background-arcade.webp" width="120" alt="Arcade Background React Native onboarding background preview"></a> | Onboarding | Arcade is a theme-aware neon scan-line background for React Native and Expo onboarding screens that recolors with the theme accent in light and dark mode. |
| [Upswing Background](animations/background-upswing) | <a href="https://nativeanimation.com/backgrounds/upswing"><img src="media/background-upswing.webp" width="120" alt="Upswing Background React Native sign-in background preview"></a> | Sign-in | Upswing is a theme-accented React Native and Expo sign-in background for finance and productivity apps, with a rising glow sequence over fine dots in light a… |
| [Simmer Background](animations/background-simmer) | <a href="https://nativeanimation.com/backgrounds/simmer"><img src="media/background-simmer.webp" width="120" alt="Simmer Background React Native empty state background preview"></a> | Empty state | Simmer is a theme-recolored React Native and Expo empty-state background for food and hospitality apps, with soft rising vapor bands and a quiet center in li… |
| [Tempo Background](animations/background-tempo) | <a href="https://nativeanimation.com/backgrounds/tempo"><img src="media/background-tempo.webp" width="120" alt="Tempo Background React Native empty state background preview"></a> | Empty state | Tempo is a static React Native and Expo empty-state background with localized speed stripes that recolor with your theme accent in light and dark mode. |
| [Windowpane Background](animations/background-windowpane) | <a href="https://nativeanimation.com/backgrounds/windowpane"><img src="media/background-windowpane.webp" width="120" alt="Windowpane Background React Native onboarding background preview"></a> | Onboarding | Windowpane is a nearly still React Native and Expo onboarding background with paired window light that recolors with your theme accent in light and dark mode. |
| [Blush Background](animations/background-blush) | <a href="https://nativeanimation.com/backgrounds/blush"><img src="media/background-blush.webp" width="120" alt="Blush Background React Native paywall background preview"></a> | Paywall | Blush is a React Native and Expo paywall background for dating, wedding, gifting, and celebration apps; it recolors with the theme accent in light and dark mod… |
| [Flightpath Background](animations/background-flightpath) | <a href="https://nativeanimation.com/backgrounds/flightpath"><img src="media/background-flightpath.webp" width="120" alt="Flightpath Background React Native splash background preview"></a> | Splash | Flightpath is a React Native and Expo splash background for travel, booking, shipping, and logistics apps; it recolors with the theme accent in light and dark… |

### Components

| Component | Preview | What it is |
|---|---|---|
| [Base Accordion](animations/base-accordion) | <a href="https://nativeanimation.com/animations/base-accordion"><img src="media/base-accordion.gif" width="120" alt="base accordion React Native component preview"></a> | Measured disclosure rows that open smoothly without guessing their content height. |
| [Base Alert](animations/base-alert) | <a href="https://nativeanimation.com/animations/base-alert"><img src="media/base-alert.gif" width="120" alt="base alert React Native component preview"></a> | An inline alert with an animated entrance and collapsing dismissal, configurable tone, icon, title, description, action, and theme. |
| [Base Animated Icon](animations/base-animated-icon) | <a href="https://nativeanimation.com/animations/base-animated-icon"><img src="media/base-animated-icon.gif" width="120" alt="base animated icon React Native component preview"></a> | Animated stroke icons that ring, draw, and turn, with configurable icon, size, color, and stroke width. |
| [Base Avatar](animations/base-avatar) | <a href="https://nativeanimation.com/animations/base-avatar"><img src="media/base-avatar.gif" width="120" alt="base avatar React Native component preview"></a> | An avatar and overlapping group with press feedback and configurable images, initials, size, and theme. |
| [Base Badge](animations/base-badge) | <a href="https://nativeanimation.com/animations/base-badge"><img src="media/base-badge.gif" width="120" alt="base badge React Native component preview"></a> | A status badge with a sliding count and configurable content, leading icon, count, and theme. |
| [Base Button](animations/base-button) | <a href="https://nativeanimation.com/animations/base-button"><img src="media/base-button.gif" width="120" alt="base button React Native component preview"></a> | A button with spring-driven press feedback and configurable content, size, variant, and theme. |
| [Base Card](animations/base-card) | <a href="https://nativeanimation.com/animations/base-card"><img src="media/base-card.gif" width="120" alt="base card React Native component preview"></a> | A composable card with optional press feedback and configurable content and theme. |
| [Base Checkbox](animations/base-checkbox) | <a href="https://nativeanimation.com/animations/base-checkbox"><img src="media/base-checkbox.gif" width="120" alt="base checkbox React Native component preview"></a> | A checkbox with an animated check stroke that takes its colors and radius from a configurable theme. |
| [Base Dialog](animations/base-dialog) | <a href="https://nativeanimation.com/animations/base-dialog"><img src="media/base-dialog.gif" width="120" alt="base dialog React Native component preview"></a> | A centered dialog with a spring-driven flip and configurable copy, content, footer, and theme. |
| [Base Empty State](animations/base-empty-state) | <a href="https://nativeanimation.com/animations/base-empty-state"><img src="media/base-empty-state.gif" width="120" alt="base empty state React Native component preview"></a> | A staggered empty state with configurable icon, title, description, actions, border, and theme. |
| [Base Header](animations/base-header) | <a href="https://nativeanimation.com/animations/base-header"><img src="media/base-header.gif" width="120" alt="base header React Native component preview"></a> | A navigation header with configurable titles, back action, action slots, alignment, safe-area inset, theme, and scroll-driven title handoff. |
| [Base Highlight Text](animations/base-highlight-text) | <a href="https://nativeanimation.com/animations/base-highlight-text"><img src="media/base-highlight-text.gif" width="120" alt="base highlight text React Native component preview"></a> | A left-to-right highlight sweep behind each wrapped text line, with configurable text, highlight color, duration, delay, trigger, typography, and theme. |
| [Base Input](animations/base-input) | <a href="https://nativeanimation.com/animations/base-input"><img src="media/base-input.gif" width="120" alt="base input React Native component preview"></a> | A text field with a fading focus ring, animated password reveal and clear controls, auto-growing multiline text, and configurable labels, icons, validation… |
| [Base Input OTP](animations/base-input-otp) | <a href="https://nativeanimation.com/animations/base-input-otp"><img src="media/base-input-otp.gif" width="120" alt="base input otp React Native component preview"></a> | A passcode field with a sliding focus ring and configurable code length, digit groups, and theme. |
| [Base List Row](animations/base-list-row) | <a href="https://nativeanimation.com/animations/base-list-row"><img src="media/base-list-row.gif" width="120" alt="base list row React Native component preview"></a> | A composable list row with press feedback and configurable copy, leading content, trailing content, and theme. |
| [Base Menu](animations/base-menu) | <a href="https://nativeanimation.com/animations/base-menu"><img src="media/base-menu.gif" width="120" alt="base menu React Native component preview"></a> | An anchored action menu with configurable items, trigger, alignment, and theme. |
| [Base Popover](animations/base-popover) | <a href="https://nativeanimation.com/animations/base-popover"><img src="media/base-popover.gif" width="120" alt="base popover React Native component preview"></a> | Anchored popovers and long-press tooltips with configurable content, trigger, placement, alignment, width, open state, labels, delay, and theme. |
| [Base Progress](animations/base-progress) | <a href="https://nativeanimation.com/animations/base-progress"><img src="media/base-progress.gif" width="120" alt="base progress React Native component preview"></a> | A determinate or indeterminate progress bar with animated updates and configurable value, height, and theme. |
| [Base Radio Group](animations/base-radio-group) | <a href="https://nativeanimation.com/animations/base-radio-group"><img src="media/base-radio-group.gif" width="120" alt="base radio group React Native component preview"></a> | A radio group with spring-driven selection dots and configurable options, orientation, and theme. |
| [Base Select](animations/base-select) | <a href="https://nativeanimation.com/animations/base-select"><img src="media/base-select.gif" width="120" alt="base select React Native component preview"></a> | A select field with an anchored option list and configurable options, placeholder, label, and theme. |
| [Base Separator](animations/base-separator) | <a href="https://nativeanimation.com/animations/base-separator"><img src="media/base-separator.gif" width="120" alt="base separator React Native component preview"></a> | A static horizontal or vertical separator with configurable inset, optional horizontal label, semantics, and theme. |
| [Base Sheet](animations/base-sheet) | <a href="https://nativeanimation.com/animations/base-sheet"><img src="media/base-sheet.gif" width="120" alt="base sheet React Native component preview"></a> | A bottom sheet with a 400 ms timing entry and drag dismissal, with configurable copy, content, footer, and theme. |
| [Base Skeleton](animations/base-skeleton) | <a href="https://nativeanimation.com/animations/base-skeleton"><img src="media/base-skeleton.gif" width="120" alt="base skeleton React Native component preview"></a> | Synchronized loading placeholders with configurable width, height, corner radius, and theme. |
| [Base Slider](animations/base-slider) | <a href="https://nativeanimation.com/animations/base-slider"><img src="media/base-slider.gif" width="120" alt="base slider React Native component preview"></a> | A value or range slider with spring-following thumbs and configurable bounds, step, and theme. |
| [Base Sliding Number](animations/base-sliding-number) | <a href="https://nativeanimation.com/animations/base-sliding-number"><img src="media/base-sliding-number.gif" width="120" alt="base sliding number React Native component preview"></a> | A rolling number display with independent digit springs and configurable value, formatting, font, and color. |
| [Base Switch](animations/base-switch) | <a href="https://nativeanimation.com/animations/base-switch"><img src="media/base-switch.gif" width="120" alt="base switch React Native component preview"></a> | A switch with a stretching, spring-driven thumb that takes its colors and radius from a configurable theme. |
| [Base Tab Bar](animations/base-tab-bar) | <a href="https://nativeanimation.com/animations/base-tab-bar"><img src="media/base-tab-bar.gif" width="120" alt="base tab bar React Native component preview"></a> | A bottom tab bar that expands the active destination, with configurable items, bottom inset, and theme. |
| [Base Tabs](animations/base-tabs) | <a href="https://nativeanimation.com/animations/base-tabs"><img src="media/base-tabs.gif" width="120" alt="base tabs React Native component preview"></a> | Tabs with a spring-driven highlight and shifting content, with configurable labels, panels, and theme. |
| [Base Toast](animations/base-toast) | <a href="https://nativeanimation.com/animations/base-toast"><img src="media/base-toast.gif" width="120" alt="base toast React Native component preview"></a> | A notification stack with swipe dismissal and configurable position, duration, visible count, and theme. |
| [Base Toggle Group](animations/base-toggle-group) | <a href="https://nativeanimation.com/animations/base-toggle-group"><img src="media/base-toggle-group.gif" width="120" alt="base toggle group React Native component preview"></a> | Spring-driven toggles, sliding single selection, and checkmark filter chips with configurable items, selection, sizes, variants, and theme. |
| [Base Typing Text](animations/base-typing-text) | <a href="https://nativeanimation.com/animations/base-typing-text"><img src="media/base-typing-text.gif" width="120" alt="base typing text React Native component preview"></a> | Character-by-character text with configurable phrases, typing speed, delay, looping, cursor, completion callback, typography, and theme. |

## Make it yours

Each preview shows one way to style the component; your app supplies the content and the design. Every piece is
delivered as source in your project: start with its documented props to adapt colors, typography, and copy, and edit
the source when your design needs more than the API exposes. Available controls differ by piece and are listed in each
README.

For example, restyle [Copy Confirm Button](animations/copy-confirm-button) with `backgroundColor`, `iconColor`,
`successColor`, `fontFamily`, and `copiedLabel`. For a premium example with your own artwork, fonts, and a full theme,
see the props of [Meal Scan Nutrition](https://nativeanimation.com/animations/meal-scan-nutrition#props).

## Install

### Native Animation Base

Base is free forever, MIT licensed, and needs no account. Install the shared theme and a component or screen block
with the CLI:

```sh
npx nativeanimation init --base
npx nativeanimation add base-sign-in-block
npx nativeanimation add base-settings-block base-list-detail-block
```

`init --base` sets up the Base theme in an Expo project. `add` copies Base source, its Base dependencies, and
`base-theme` into your project. You can also download a component from its page or copy its folder from this
repository. The five complete screen blocks are listed in the [Base section](#native-animation-base-mit-no-account).

### Other catalog pieces

For pieces outside Base, the CLI requires an account and access to each piece. Free pieces use the Native Animation
License too:

```sh
npx nativeanimation login
npx nativeanimation add shimmer-skeleton
```

You can also copy a free non-Base folder from this repository without signing in; its Native Animation License
still applies. Paid pieces require purchase and account access for delivery. Install the dependencies declared
by each piece:

```sh
# After copying animations/<id>/ into your project
npx expo install react-native-reanimated react-native-worklets expo-linear-gradient
```

Dependencies for each piece are listed in its `piece.json` and README.

## Use with your AI coding agent

Connect the MCP. Build the whole app. The Native Animation MCP server can install Base without an account.
Connect it, then ask your agent to read the Base guide and build the screens for your app. Base is free forever under MIT; the same MCP connection can search and read
the rest of the catalog without an account, while installing other pieces requires sign-in and access.

```sh
npx -y nativeanimation@latest mcp
```

Base MCP tools include `setup_base`, `list_family`, `list_blocks`, `add_block`, `add_piece`, and `get_piece`; the
server also provides `nativeanimation://base/guide` and the `build-app-with-base` prompt. See the
[Base agent guide](https://nativeanimation.com/base/docs/build-with-an-agent).

The Native Animation plugin bundles one shared skill and the MCP server. For other catalog pieces, your agent can
search, compare dependencies, read real props, and install pieces included with your signed-in account.

**Claude Code** (2.1.275 or later), inside a session:

```text
/plugin install nativeanimation --marketplace NativeAnimation/react-native-animations
```

You can also register the repository with `/plugin marketplace add NativeAnimation/react-native-animations`, then
install `nativeanimation@nativeanimation` from the plugin panel.

**Codex**, in your terminal:

```sh
codex plugin marketplace add NativeAnimation/react-native-animations && codex plugin add nativeanimation@nativeanimation
```

**Cursor**, from a checkout of this repository:

```sh
bash agent-kit/install-cursor.sh
```

Reload Cursor and confirm the local plugin in Customize; local plugin imports must be enabled. Directory listings
require review. [Package formats and current limitations](agent-kit/FORMATS.md) include the OpenAI submission draft.
For an MCP-only connection, [Add to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=nativeanimation&config=eyJuYXRpdmVhbmltYXRpb24iOnsiY29tbWFuZCI6Im5weCIsImFyZ3MiOlsiLXkiLCJuYXRpdmVhbmltYXRpb25AbGF0ZXN0IiwibWNwIl19fQ%3D%3D);
that link does not install the skill.

Ask: *"Build a habit tracker with onboarding, a list and detail view, settings, and plans using Base."* No account
is needed for Base through CLI, MCP, manual download, or this repository. To install other catalog pieces through
CLI/MCP, run `npx nativeanimation login` yourself and make sure your account includes each piece. Paid pieces cost
**$9 each or $299 once for All-access (launch price)**.

## Compatibility

Built for **Expo SDK 58**, React Native 0.88, Reanimated 4.7 and react-native-worklets 0.13. Every animation runs on
the UI thread from a single shared value, so gestures stay interruptible and there is no React state per frame.
For an Expo SDK 57 project, use the [`sdk-57`](https://github.com/NativeAnimation/react-native-animations/tree/sdk-57)
tag, or let `npx nativeanimation add` pick the right version for your project.

## More animations

The full catalog lives at [nativeanimation.com/animations](https://nativeanimation.com/animations): OTP code input,
wheel picker, confetti, swipe to delete, liquid glass tab bar, animated bar chart, loaders, 3D carousels and more.
One piece costs $9, or get [every current and future animation](https://nativeanimation.com/pricing) with a
one-time payment.

## License

### Native Animation Base

Base folders, including `base-theme`, include the [MIT License](animations/base-theme/LICENSE). Base is free
forever, needs no account, and may be used and redistributed under MIT terms.

### Other catalog pieces

Every piece outside Base, including free pieces, is covered by the
[Native Animation License](https://nativeanimation.com/license). It allows use in unlimited personal and commercial
apps, requires a license per developer working with the source, and does not allow republishing the source as a
library or template. All-access includes the current and future catalog under that license; it does not change the
MIT license for Base.
