import Animated, {
  ReduceMotion,
  cancelAnimation,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import {
  useBaseReducedMotion,
  BaseThemeProvider,
  timing,
  useBaseTheme,
  type BaseTheme,
} from '../base-theme';
import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  type LayoutChangeEvent,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { BaseHeader } from '../base-header';

export type BlockProps = {
  /** Decorative hero artwork above an opaque content sheet. */
  background?: React.ReactNode;
  /** Sheet start as a height fraction, clamped to 0.2–0.7; only used with background. */
  sheetTop?: number;
  /** Host-provided safe-area insets. */
  insets?: { top?: number; bottom?: number };
  /** Overrides the shared family theme, including nested controls. */
  theme?: BaseTheme;
  /** Host navigation callback; no router is required. */
  onBack?: () => void;
  /** Accessible name for the back action. */
  backLabel?: string;
  /** Stable identifier on the primary action. */
  testID?: string;
  /** Container layout override. */
  style?: StyleProp<ViewStyle>;
  /** Host-controlled pending state. */
  loading?: boolean;
  /** Host-controlled failure message. */
  error?: string;
};

/** Local layout only; controls and their motion belong to the installed Base pieces. */
export function BlockFrame({
  title,
  subtitle,
  largeTitle = false,
  children,
  actions,
  scroll = true,
  ...props
}: BlockProps & {
  title: string;
  subtitle?: string;
  largeTitle?: boolean;
  children: React.ReactNode;
  actions?: React.ReactNode;
  scroll?: boolean;
}) {
  const theme = useBaseTheme(props.theme);
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.set(event.contentOffset.y);
  });
  const hasBackground = props.background != null && props.background !== false;
  const [height, setHeight] = useState(0);
  const requestedTop = props.sheetTop ?? 0.42;
  const fraction = Math.max(
    0.2,
    Math.min(0.7, Number.isNaN(requestedTop) ? 0.42 : requestedTop),
  );
  const effectiveTop =
    height > 0 && height * (1 - fraction) < 360 ? 0.2 : fraction;
  const measureHeight = (event: LayoutChangeEvent) => {
    setHeight(event.nativeEvent.layout.height);
  };
  const content = (
    <>
      <BaseHeader
        title={title}
        subtitle={subtitle}
        largeTitle={largeTitle}
        align="left"
        scrollY={scrollY}
        topInset={hasBackground ? 0 : (props.insets?.top ?? 0)}
        {...(hasBackground
          ? { style: { backgroundColor: 'transparent' } }
          : {})}
        onBack={props.onBack}
        backLabel={props.backLabel}
        actions={actions}
      />
      {scroll ? (
        <Animated.ScrollView
          onScroll={onScroll}
          scrollEventThrottle={16}
          style={{ flex: 1 }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            padding: theme.space[4],
            paddingBottom: (props.insets?.bottom ?? 0) + theme.space[6],
            gap: theme.space[6],
            width: '100%',
            maxWidth: 640,
            alignSelf: 'center',
          }}
        >
          {children}
        </Animated.ScrollView>
      ) : (
        <View
          style={{
            flex: 1,
            minHeight: 0,
            paddingHorizontal: theme.space[4],
            paddingBottom: props.insets?.bottom ?? 0,
            width: '100%',
            maxWidth: 640,
            alignSelf: 'center',
          }}
        >
          {children}
        </View>
      )}
    </>
  );
  return (
    <BaseThemeProvider theme={theme}>
      <KeyboardAvoidingView
        {...(hasBackground ? { onLayout: measureHeight } : {})}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : Platform.OS === 'android'
              ? 'height'
              : undefined
        }
        style={[
          {
            flex: 1,
            minHeight: 0,
            backgroundColor: hasBackground
              ? 'transparent'
              : theme.colors.background,
          },
          props.style,
        ]}
      >
        {hasBackground ? (
          <>
            <View
              pointerEvents="none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              aria-hidden={true}
              style={StyleSheet.absoluteFill}
            >
              {props.background}
            </View>
            <View style={{ flex: 1, minHeight: 0 }} onLayout={measureHeight}>
              <View
                pointerEvents="none"
                style={{
                  height:
                    height > 0 ? effectiveTop * height : `${fraction * 100}%`,
                }}
              />
              <View
                style={{
                  flex: 1,
                  minHeight: 0,
                  backgroundColor: theme.colors.background,
                  borderTopLeftRadius: theme.radius.xl * 1.5,
                  borderTopRightRadius: theme.radius.xl * 1.5,
                  borderTopWidth: StyleSheet.hairlineWidth,
                  borderTopColor: theme.colors.border,
                  overflow: 'hidden',
                }}
              >
                {content}
              </View>
            </View>
          </>
        ) : (
          content
        )}
      </KeyboardAvoidingView>
    </BaseThemeProvider>
  );
}

export function BlockSection({
  children,
  index = 0,
  title,
}: {
  children: React.ReactNode;
  index?: number;
  title?: string;
}) {
  const theme = useBaseTheme();
  const reduced = useBaseReducedMotion();
  const progress = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    progress.set(
      reduced
        ? 1
        : withDelay(
            index * theme.motion.stagger,
            withTiming(1, timing(theme, 'reveal')),
            ReduceMotion.Never,
          ),
    );
    return () => cancelAnimation(progress);
  }, [index, theme, reduced, progress]);
  const animated = useAnimatedStyle(() => ({
    opacity: progress.get(),
    transform: [
      {
        translateY: reduced
          ? 0
          : (1 - progress.get()) * theme.motion.shifts.handoff,
      },
    ],
  }));
  return (
    <Animated.View style={[{ gap: theme.space[4] }, animated]}>
      {title ? (
        <BlockText muted medium>
          {title}
        </BlockText>
      ) : null}
      {children}
    </Animated.View>
  );
}

export function BlockText({
  children,
  muted = false,
  medium = false,
  style,
}: {
  children: React.ReactNode;
  muted?: boolean;
  medium?: boolean;
  style?: StyleProp<TextStyle>;
}) {
  const theme = useBaseTheme();
  return (
    <Text
      style={[
        {
          fontFamily: medium ? theme.fonts.medium : theme.fonts.regular,
          fontSize: 14,
          lineHeight: 20,
          color: muted ? theme.colors.mutedForeground : theme.colors.foreground,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
