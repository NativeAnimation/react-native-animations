import React, { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Canvas,
  Fill,
  Group,
  LinearGradient,
  Path,
  Skia,
  Shader,
  vec,
} from '@shopify/react-native-skia';
import {
  cancelAnimation,
  Easing,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import {
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useBaseReducedMotion, useBaseTheme } from '../base-theme';
import {
  linearColor,
  resolveRecipe,
  withOpacity,
  type BackgroundRecipe,
  type ResolvedRecipe,
} from './recipe';

const MAX_GLOWS = 6;
const MAX_WAVES = 2;
const MAX_RAYS = 2;
const CALM_FEATHER = 0.26;

const backgroundEffect = (() => {
  const effect = Skia.RuntimeEffect.Make(`
uniform float2 resolution;
uniform float time;
uniform float2 drift;
uniform float calmStart;
uniform float calmEnd;
uniform float calmFeather;
uniform float intensity;
uniform float darkMode;
uniform float3 background;
uniform float4 glow0;
uniform float3 color0;
uniform float pulse0;
uniform float4 glow1;
uniform float3 color1;
uniform float pulse1;
uniform float4 glow2;
uniform float3 color2;
uniform float pulse2;
uniform float4 glow3;
uniform float3 color3;
uniform float pulse3;
uniform float4 glow4;
uniform float3 color4;
uniform float pulse4;
uniform float4 glow5;
uniform float3 color5;
uniform float pulse5;
uniform float4 wave0;
uniform float4 waveMeta0;
uniform float3 waveColor0;
uniform float4 wave1;
uniform float4 waveMeta1;
uniform float3 waveColor1;
uniform float4 rays0;
uniform float4 raysMeta0;
uniform float3 raysColor0;
uniform float raysPulse0;
uniform float4 rays1;
uniform float4 raysMeta1;
uniform float3 raysColor1;
uniform float raysPulse1;

vec3 addGlow(vec3 accumulated, vec2 uv, vec4 light, vec3 tint, float phase, float pulse) {
  if (light.w <= 0.0) return accumulated;
  vec2 center = light.xy + vec2(sin(time + phase), cos(time * 0.73 + phase)) * drift;
  vec2 delta = uv - center;
  delta.x *= resolution.x / resolution.y;
  float breath = 1.0 + pulse * sin(time + phase);
  float radius = max(light.z * breath, 0.05);
  float weight = exp(-dot(delta, delta) / (radius * radius) * 3.2) * light.w * breath * intensity;
  return accumulated + tint * weight;
}

// Fades ambient layers into the text zone evenly to the eye (linear-light fades read as a hard edge).
// Reaches the same 0.075 floor as before inside the zone, so text contrast is unchanged.
float calmFade(float calm) {
  return pow(mix(1.0, 0.3078, calm), 2.2);
}

// Soft saturation instead of a hard min(): no flat plateau, so the fade into the text zone has no shelf.
// Never exceeds the linear value, so it can only lower the calm-zone tint.
float softCap(float value, float limit) {
  return limit * (1.0 - exp(-value / limit));
}

vec3 addWave(vec2 uv, vec4 geometry, vec4 controls, vec3 tint, float time, float phase, float calm) {
  if (controls.z <= 0.0) return vec3(0.0);
  float safeEdge = smoothstep(0.0, 0.055, uv.y) * (1.0 - smoothstep(0.945, 1.0, uv.y));
  float driftedX = uv.x + time * controls.w;
  float waveY = geometry.x + sin(driftedX * geometry.w * 6.2831853 + phase) * geometry.y;
  float ribbonSum = 0.0;
  for (int index = 0; index < 4; index++) {
    float enabled = 1.0 - step(controls.x, float(index));
    float offset = (float(index) - (controls.x - 1.0) * 0.5) * controls.y;
    float ripple = sin(driftedX * geometry.w * 3.1415926 + float(index) * 1.17 + phase) * geometry.y * 0.2;
    float distanceToBand = abs(uv.y - waveY - offset - ripple);
    float band = 1.0 - smoothstep(geometry.z * 0.5, geometry.z, distanceToBand);
    ribbonSum += band * enabled;
  }
  float amount = ribbonSum * controls.z * intensity * safeEdge * calmFade(calm);
  return tint * amount;
}

vec3 addRays(vec2 uv, vec4 geometry, vec4 controls, vec3 tint, float pulse, float time, float phase, float calm) {
  if (controls.z <= 0.0) return vec3(0.0);
  vec2 origin = geometry.xy;
  vec2 delta = uv - origin;
  delta.x *= resolution.x / resolution.y;
  float distanceFromOrigin = length(delta);
  float angle = atan(delta.x, -delta.y);
  float rotation = time * controls.w + phase;
  float beamSum = 0.0;
  for (int index = 0; index < 16; index++) {
    float enabled = 1.0 - step(controls.x, float(index));
    float placement = float(index) / max(controls.x - 1.0, 1.0) - 0.5;
    float beamAngle = placement * geometry.z + rotation;
    float angleDelta = abs(atan(sin(angle - beamAngle), cos(angle - beamAngle)));
    float beam = 1.0 - smoothstep(controls.y * 0.35, controls.y, angleDelta);
    beamSum += beam * enabled;
  }
  float radial = 1.0 - smoothstep(geometry.w * 0.36, geometry.w, distanceFromOrigin);
  float safeEdge = smoothstep(0.0, 0.055, uv.y) * (1.0 - smoothstep(0.945, 1.0, uv.y));
  float breathing = 1.0 + pulse * sin(time + phase);
  float amount = beamSum * radial * controls.z * breathing * intensity * safeEdge * calmFade(calm);
  return tint * amount;
}

vec3 linearToDisplay(vec3 color) {
  vec3 safeColor = max(color, vec3(0.0));
  vec3 low = safeColor * 12.92;
  vec3 high = 1.055 * pow(safeColor, vec3(1.0 / 2.4)) - 0.055;
  return mix(high, low, step(safeColor, vec3(0.0031308)));
}

vec4 main(vec2 pos) {
  vec2 uv = pos / resolution;
  float calm = smoothstep(calmStart - calmFeather, calmStart, uv.y) *
    (1.0 - smoothstep(calmEnd, calmEnd + calmFeather, uv.y));
  vec3 glowSum = vec3(0.0);
  float weightSum = 0.0;
  vec3 one = addGlow(vec3(0.0), uv, glow0, color0, 0.0, pulse0);
  vec3 two = addGlow(vec3(0.0), uv, glow1, color1, 1.7, pulse1);
  vec3 three = addGlow(vec3(0.0), uv, glow2, color2, 3.4, pulse2);
  vec3 four = addGlow(vec3(0.0), uv, glow3, color3, 5.1, pulse3);
  vec3 five = addGlow(vec3(0.0), uv, glow4, color4, 6.8, pulse4);
  vec3 six = addGlow(vec3(0.0), uv, glow5, color5, 8.5, pulse5);
  vec3 waveA = addWave(uv, wave0, waveMeta0, waveColor0, time, 0.0, calm);
  vec3 waveB = addWave(uv, wave1, waveMeta1, waveColor1, time, 1.2, calm);
  vec3 rayA = addRays(uv, rays0, raysMeta0, raysColor0, raysPulse0, time, 0.0, calm);
  vec3 rayB = addRays(uv, rays1, raysMeta1, raysColor1, raysPulse1, time, 1.1, calm);
  glowSum = one + two + three + four + five + six + waveA + waveB + rayA + rayB;
  weightSum = dot(glowSum, vec3(0.2126, 0.7152, 0.0722));
  float amount = softCap(weightSum, 0.66) * calmFade(calm);
  vec3 tint = glowSum / max(weightSum, 0.0001);
  vec3 color;
  if (darkMode > 0.5) {
    vec3 screenColor = vec3(1.0) - (vec3(1.0) - background) * (vec3(1.0) - tint * amount);
    color = screenColor;
  } else {
    // Light mode: keep the hue saturated (normalize by the brightest channel, then deepen) so it reads on white.
    float peak = max(glowSum.r, max(glowSum.g, glowSum.b));
    vec3 lightTint = glowSum / max(peak, 0.0001) * 0.82;
    // Luminance under-weights saturated hues on white; drive light mode by the strongest channel instead.
    // Mixing toward white already reads soft, so light mode keeps the linear fade and its full strength.
    float lightAmount = min(peak, 0.5) * mix(1.0, 0.075, calm);
    color = mix(background, lightTint, lightAmount);
  }
  float grain = (fract(sin(dot(floor(pos * 0.72), vec2(127.1, 311.7))) * 43758.5453) - 0.5) * 0.006;
  color += vec3(grain) * mix(1.0, 0.2, calm);
  return vec4(linearToDisplay(clamp(color, 0.0, 1.0)), 1.0);
}
`);
  if (!effect) throw new Error('Background SKSL failed to compile');
  return effect;
})();

export type BaseBackgroundProps = {
  /** Declarative, JSON-safe visual recipe. */
  recipe: BackgroundRecipe;
  /** Slowly drifts ambient glows. @default true */
  animated?: boolean;
  /** Multiplies ambient layer strength and movement. @default 1 */
  intensity?: number;
  /** Root container style. */
  style?: StyleProp<ViewStyle>;
  /** Root test identifier. */
  testID?: string;
  /** Screen content drawn above the background. */
  children?: ReactNode;
};

function makePatternPath(
  layer: ResolvedRecipe['layers'][number],
  width: number,
  height: number,
) {
  const path = Skia.PathBuilder.Make();
  if (layer.type === 'grid') {
    for (let x = 0; x <= width; x += layer.spacing) {
      path.moveTo(x, 0);
      path.lineTo(x, height);
    }
    for (let y = 0; y <= height; y += layer.spacing) {
      path.moveTo(0, y);
      path.lineTo(width, y);
    }
  } else if (layer.type === 'dots') {
    for (let y = layer.spacing / 2; y < height; y += layer.spacing)
      for (let x = layer.spacing / 2; x < width; x += layer.spacing)
        path.addCircle(x, y, layer.radius);
  } else if (layer.type === 'rings') {
    const centerX = width * layer.x;
    const centerY = height * layer.y;
    for (let index = 1; index <= layer.count; index++) {
      const radius = layer.spacing * index;
      if (layer.arcSweep !== undefined) {
        path.addArc(
          {
            x: centerX - radius,
            y: centerY - radius,
            width: radius * 2,
            height: radius * 2,
          },
          index % 2 === 0 ? 205 : 25,
          layer.arcSweep,
        );
      } else {
        path.addCircle(centerX, centerY, radius);
      }
    }
  }
  return path.detach();
}

function Pattern({
  layer,
  width,
  height,
  calmStart,
  calmEnd,
  calmAnchor,
  time,
}: {
  layer: Exclude<ResolvedRecipe['layers'][number], { type: 'glow' | 'grain' }>;
  width: number;
  height: number;
  calmStart: number;
  calmEnd: number;
  calmAnchor: 'bottom' | 'center';
  time: { value: number };
}) {
  const path = useMemo(
    () => makePatternPath(layer, width, height),
    [layer, width, height],
  );
  const ringPulse = useDerivedValue(() => [
    { rotate: layer.type === 'rings' && layer.arcSweep ? time.value : 0 },
    { scale: 1 + Math.sin(time.value) * 0.008 },
  ]);
  const content = (
    <Path
      path={path}
      style={layer.type === 'dots' ? 'fill' : 'stroke'}
      strokeWidth={
        layer.type === 'grid' || layer.type === 'rings' ? layer.lineWidth : 1
      }
    >
      <LinearGradient
        start={vec(0, 0)}
        end={vec(0, height)}
        colors={
          calmAnchor === 'center'
            ? [
                withOpacity(layer.resolvedColor, 0),
                withOpacity(layer.resolvedColor, 0),
                withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                withOpacity(layer.resolvedColor, 0),
                withOpacity(layer.resolvedColor, 0),
              ]
            : [
                withOpacity(layer.resolvedColor, 0),
                withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                withOpacity(layer.resolvedColor, 0),
                withOpacity(layer.resolvedColor, 0),
              ]
        }
        positions={
          calmAnchor === 'center'
            ? [
                0,
                Math.max(0.001, calmStart - CALM_FEATHER),
                calmStart,
                calmEnd,
                Math.min(0.999, calmEnd + CALM_FEATHER),
                1,
              ]
            : [0, 0.07, Math.max(0.07, calmStart - 0.04), calmStart, 1]
        }
      />
    </Path>
  );
  return layer.type === 'rings' ? (
    <Group
      origin={vec(width * layer.x, height * layer.y)}
      transform={ringPulse}
    >
      {content}
    </Group>
  ) : (
    content
  );
}

function BackgroundCanvas({
  resolved,
  width,
  height,
  animated,
  intensity,
}: {
  resolved: ResolvedRecipe;
  width: number;
  height: number;
  animated: boolean;
  intensity: number;
}) {
  const time = useSharedValue(0);
  useEffect(() => {
    if (!animated || resolved.motion.drift <= 0) {
      time.set(0);
      return;
    }
    time.set(
      withRepeat(
        withTiming(Math.PI * 2, {
          duration: Math.max(1000, resolved.motion.periodMs),
          easing: Easing.linear,
        }),
        -1,
        false,
      ),
    );
    return () => cancelAnimation(time);
  }, [animated, resolved.motion.periodMs, resolved.motion.drift, time]);

  const glows = useMemo(
    () =>
      resolved.layers.filter(
        (
          layer,
        ): layer is Extract<
          ResolvedRecipe['layers'][number],
          { type: 'glow' }
        > => layer.type === 'glow',
      ),
    [resolved.layers],
  );
  const patterns = useMemo(
    () =>
      resolved.layers.filter(
        (
          layer,
        ): layer is Exclude<
          ResolvedRecipe['layers'][number],
          { type: 'glow' | 'grain' | 'waves' | 'rays' }
        > =>
          layer.type === 'grid' ||
          layer.type === 'dots' ||
          layer.type === 'rings',
      ),
    [resolved.layers],
  );
  const waves = useMemo(
    () => resolved.layers.filter((layer) => layer.type === 'waves'),
    [resolved.layers],
  );
  const rays = useMemo(
    () => resolved.layers.filter((layer) => layer.type === 'rays'),
    [resolved.layers],
  );
  const staticUniforms = useMemo(() => {
    const getGlow = (index: number) => {
      const layer = glows[index];
      if (!layer)
        return {
          geometry: [0, 0, 1, 0],
          color: [0, 0, 0],
          pulse: 0,
        };
      return {
        geometry: [layer.x, layer.y, layer.radius, layer.resolvedOpacity],
        color: linearColor(layer.resolvedColor),
        pulse: layer.pulse ?? 0,
      };
    };
    const items = Array.from({ length: MAX_GLOWS }, (_, index) =>
      getGlow(index),
    );
    const getWave = (index: number) => {
      const layer = waves[index];
      if (!layer)
        return {
          geometry: [0, 0, 0.01, 1],
          controls: [0, 0, 0, 0],
          color: [0, 0, 0],
        };
      return {
        geometry: [layer.y, layer.amplitude, layer.thickness, layer.frequency],
        controls: [
          Math.max(2, Math.min(4, Math.round(layer.count))),
          layer.gap,
          layer.resolvedOpacity,
          layer.drift ?? resolved.motion.drift,
        ],
        color: linearColor(layer.resolvedColor),
      };
    };
    const waveItems = Array.from({ length: MAX_WAVES }, (_, index) =>
      getWave(index),
    );
    const getRays = (index: number) => {
      const layer = rays[index];
      if (!layer)
        return {
          geometry: [0, 0, 0, 0.01],
          controls: [0, 0.01, 0, 0],
          color: [0, 0, 0],
          pulse: 0,
        };
      return {
        geometry: [layer.x, layer.y, layer.spread, layer.reach],
        controls: [
          Math.max(3, Math.min(16, Math.round(layer.count))),
          layer.width,
          layer.resolvedOpacity,
          layer.rotation ?? 0,
        ],
        color: linearColor(layer.resolvedColor),
        pulse: layer.pulse ?? 0,
      };
    };
    const rayItems = Array.from({ length: MAX_RAYS }, (_, index) =>
      getRays(index),
    );
    return {
      resolution: [width, height],
      drift: animated
        ? [
            resolved.motion.drift * intensity,
            resolved.motion.drift * intensity * 0.65,
          ]
        : [0, 0],
      calmStart: resolved.calmZoneStart,
      calmEnd: resolved.calmZoneEnd,
      calmFeather: CALM_FEATHER,
      intensity,
      darkMode: resolved.isDark ? 1 : 0,
      background: linearColor(resolved.backgroundColor),
      glow0: items[0].geometry,
      color0: items[0].color,
      pulse0: items[0].pulse,
      glow1: items[1].geometry,
      color1: items[1].color,
      pulse1: items[1].pulse,
      glow2: items[2].geometry,
      color2: items[2].color,
      pulse2: items[2].pulse,
      glow3: items[3].geometry,
      color3: items[3].color,
      pulse3: items[3].pulse,
      glow4: items[4].geometry,
      color4: items[4].color,
      pulse4: items[4].pulse,
      glow5: items[5].geometry,
      color5: items[5].color,
      pulse5: items[5].pulse,
      wave0: waveItems[0].geometry,
      waveMeta0: waveItems[0].controls,
      waveColor0: waveItems[0].color,
      wave1: waveItems[1].geometry,
      waveMeta1: waveItems[1].controls,
      waveColor1: waveItems[1].color,
      rays0: rayItems[0].geometry,
      raysMeta0: rayItems[0].controls,
      raysColor0: rayItems[0].color,
      raysPulse0: rayItems[0].pulse,
      rays1: rayItems[1].geometry,
      raysMeta1: rayItems[1].controls,
      raysColor1: rayItems[1].color,
      raysPulse1: rayItems[1].pulse,
    };
  }, [animated, glows, height, intensity, rays, resolved, waves, width]);
  const uniforms = useDerivedValue(() => ({
    ...staticUniforms,
    time: animated ? time.value : 0,
  }));

  return (
    <Canvas pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Fill>
        <Shader source={backgroundEffect} uniforms={uniforms} />
      </Fill>
      {patterns.map((layer, index) => (
        <Pattern
          key={`${layer.type}-${index}`}
          layer={layer}
          width={width}
          height={height}
          calmStart={resolved.calmZoneStart}
          calmEnd={resolved.calmZoneEnd}
          calmAnchor={resolved.calmZoneAnchor}
          time={time}
        />
      ))}
    </Canvas>
  );
}

/** Full-screen theme-aware backdrop with an AA-protected calm content zone. */
export function BaseBackground({
  recipe,
  animated = true,
  intensity = 1,
  style,
  testID,
  children,
}: BaseBackgroundProps) {
  const theme = useBaseTheme();
  const reduced = useBaseReducedMotion();
  const [size, setSize] = useState({ width: 1, height: 1 });
  const resolved = useMemo(() => resolveRecipe(recipe, theme), [recipe, theme]);
  const onLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (width > 0 && height > 0) setSize({ width, height });
  };
  return (
    <View
      onLayout={onLayout}
      testID={testID}
      style={[
        styles.root,
        { backgroundColor: resolved.backgroundColor },
        style,
      ]}
    >
      <BackgroundCanvas
        resolved={resolved}
        width={size.width}
        height={size.height}
        animated={animated && !reduced}
        intensity={Math.max(0, Math.min(1.5, intensity))}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, overflow: 'hidden' } });
