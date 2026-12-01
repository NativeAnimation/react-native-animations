import React, { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Canvas,
  Fill,
  Group,
  LinearGradient,
  Path,
  RadialGradient,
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
const MAX_WAVES = 3;
const MAX_RAYS = 2;
const MAX_CONTOURS = 2;
const MAX_CONICS = 2;
const MAX_STRIPES = 2;
const MAX_STARS = 2;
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
uniform float4 wave2;
uniform float4 waveMeta2;
uniform float3 waveColor2;
uniform float4 rays0;
uniform float4 raysMeta0;
uniform float3 raysColor0;
uniform float raysPulse0;
uniform float raysAngle0;
uniform float4 rays1;
uniform float4 raysMeta1;
uniform float3 raysColor1;
uniform float raysPulse1;
uniform float raysAngle1;
uniform float4 contours0;
uniform float4 contourMeta0;
uniform float3 contourColor0;
uniform float4 contours1;
uniform float4 contourMeta1;
uniform float3 contourColor1;
uniform float4 conic0;
uniform float4 conicMeta0;
uniform float3 conicColor0;
uniform float conicSpokes0;
uniform float conicAngle0;
uniform float conicCalmRadius0;
uniform float4 conic1;
uniform float4 conicMeta1;
uniform float3 conicColor1;
uniform float conicSpokes1;
uniform float conicAngle1;
uniform float conicCalmRadius1;
uniform float4 stripes0;
uniform float4 stripesMeta0;
uniform float3 stripesColor0;
uniform float stripesDrift0;
uniform float4 stripes1;
uniform float4 stripesMeta1;
uniform float3 stripesColor1;
uniform float stripesDrift1;
uniform float4 stars0;
uniform float4 starsMeta0;
uniform float3 starsColor0;
uniform float4 stars1;
uniform float4 starsMeta1;
uniform float3 starsColor1;

float hashField(vec2 point) {
  return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453);
}

float smoothNoise(vec2 point) {
  vec2 cell = floor(point);
  vec2 fraction = fract(point);
  vec2 blend = fraction * fraction * (3.0 - 2.0 * fraction);
  float lower = mix(hashField(cell), hashField(cell + vec2(1.0, 0.0)), blend.x);
  float upper = mix(hashField(cell + vec2(0.0, 1.0)), hashField(cell + vec2(1.0, 1.0)), blend.x);
  return mix(lower, upper, blend.y);
}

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

vec3 addRays(vec2 uv, vec4 geometry, vec4 controls, vec3 tint, float pulse, float time, float phase, float calm, float baseAngle) {
  if (controls.z <= 0.0) return vec3(0.0);
  vec2 origin = geometry.xy;
  vec2 delta = uv - origin;
  delta.x *= resolution.x / resolution.y;
  float distanceFromOrigin = length(delta);
  float angle = atan(delta.x, -delta.y);
  float rotation = baseAngle + time * controls.w + phase;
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

vec3 addContours(vec2 pos, vec2 uv, vec4 geometry, vec4 controls, vec3 tint, float time, float calm) {
  if (controls.y <= 0.0) return vec3(0.0);
  float verticalBand = smoothstep(geometry.x - 0.035, geometry.x, uv.y) *
    (1.0 - smoothstep(geometry.y, geometry.y + 0.035, uv.y));
  float safeEdge = smoothstep(0.0, 0.055, uv.y) * (1.0 - smoothstep(0.945, 1.0, uv.y));
  float scale = max(geometry.z, 1.0);
  vec2 fieldPoint = pos / scale + vec2(time * controls.z, time * controls.z * 0.63);
  float field = smoothNoise(fieldPoint);
  float levels = clamp(geometry.w, 4.0, 14.0);
  float contourPhase = fract(field * levels + 0.5);
  float distanceToLine = abs(contourPhase - 0.5);
  float fieldDx = abs(smoothNoise(fieldPoint + vec2(1.0 / scale, 0.0)) - field);
  float fieldDy = abs(smoothNoise(fieldPoint + vec2(0.0, 1.0 / scale)) - field);
  float derivativeWidth = max((fieldDx + fieldDy) * levels, 0.0001);
  float halfWidth = max(controls.x / scale * 0.5, 0.0001);
  float line = 1.0 - smoothstep(halfWidth, halfWidth + derivativeWidth, distanceToLine);
  float amount = line * controls.y * verticalBand * safeEdge * calmFade(calm) * intensity;
  return tint * amount;
}

vec3 addConic(vec2 uv, vec4 geometry, vec4 controls, vec3 tint, float time, float calm, float spokes, float baseAngle, float calmRadius) {
  if (controls.y <= 0.0) return vec3(0.0);
  vec2 origin = geometry.xy;
  vec2 delta = uv - origin;
  delta.x *= resolution.x / resolution.y;
  float distanceFromOrigin = length(delta);
  float angle = atan(delta.x, -delta.y);
  float rotation = time * controls.z + baseAngle;
  float sweep = clamp(geometry.z, 0.0, 6.2831853);
  float halfSweep = sweep * 0.5;
  float angleDelta = abs(atan(sin(angle - rotation), cos(angle - rotation)));
  float angular = 1.0;
  if (sweep < 6.2830) {
    angular = 1.0 - smoothstep(max(0.0, halfSweep - controls.x), halfSweep, angleDelta);
  } else {
    angular = spokes > 0.0
      ? 0.5 + 0.5 * cos((angle - rotation) * spokes)
      : 0.78 + 0.22 * cos(angle - rotation);
  }
  float radial = 1.0 - smoothstep(geometry.w * 0.36, geometry.w, distanceFromOrigin);
  float safeEdge = smoothstep(0.0, 0.055, uv.y) * (1.0 - smoothstep(0.945, 1.0, uv.y));
  float calmMask = calmRadius > 0.0
    ? smoothstep(calmRadius * 0.68, calmRadius, distanceFromOrigin)
    : calmFade(calm);
  float amount = angular * radial * controls.y * safeEdge * calmMask * intensity;
  return tint * amount;
}

vec3 addStripes(vec2 pos, vec4 geometry, vec4 controls, vec3 tint, float driftAmount) {
  if (controls.w <= 0.0) return vec3(0.0);
  vec2 normal = vec2(cos(geometry.x), sin(geometry.x));
  float coordinate = dot(pos, normal) - time * driftAmount;
  float spacing = max(geometry.y, 1.0);
  float stripeDistance = abs(mod(coordinate + spacing * 0.5, spacing) - spacing * 0.5);
  float stripe = 1.0 - smoothstep(geometry.z * 0.5, geometry.z * 0.5 + max(geometry.w, 0.01), stripeDistance);
  vec2 uv = pos / resolution;
  vec2 delta = uv - controls.xy;
  delta.x *= resolution.x / resolution.y;
  float radialDistance = length(delta);
  float feather = max(controls.z * 0.22, 0.025);
  float region = 1.0 - smoothstep(max(0.0, controls.z - feather), controls.z + feather, radialDistance);
  float safeEdge = smoothstep(0.0, 0.055, uv.y) * (1.0 - smoothstep(0.945, 1.0, uv.y));
  return tint * stripe * region * controls.w * safeEdge * intensity;
}

vec3 addStars(vec2 pos, vec4 geometry, vec4 controls, vec3 tint) {
  if (controls.z <= 0.0) return vec3(0.0);
  float densityScale = darkMode > 0.5 ? 1.0 : 0.58;
  float cellSize = 100.0 / sqrt(max(geometry.x * densityScale, 0.01));
  vec2 cell = floor(pos / cellSize);
  float amount = 0.0;
  for (int row = -1; row <= 1; row++) {
    for (int column = -1; column <= 1; column++) {
      vec2 candidate = cell + vec2(float(column), float(row));
      float seed = hashField(candidate);
      float keep = darkMode > 0.5 ? 1.0 : step(0.42, seed);
      vec2 offset = vec2(hashField(candidate + vec2(19.19, 3.17)), hashField(candidate + vec2(7.13, 31.71)));
      vec2 center = (candidate + mix(vec2(0.18), vec2(0.82), offset)) * cellSize;
      float radius = mix(geometry.y, geometry.z, hashField(candidate + vec2(47.7, 11.3)));
      float distanceToStar = length(pos - center);
      float star = 1.0 - smoothstep(radius * 0.52, radius + max(0.65, radius * 0.36), distanceToStar);
      float phase = hashField(candidate + vec2(5.2, 91.7)) * 6.2831853;
      float shimmer = 1.0 - geometry.w * 0.5 + geometry.w * 0.5 * sin(time * 0.42 + phase);
      amount += star * keep * shimmer;
    }
  }
  float band = smoothstep(controls.x - 0.025, controls.x, pos.y / resolution.y) *
    (1.0 - smoothstep(controls.y, controls.y + 0.025, pos.y / resolution.y));
  float safeEdge = smoothstep(0.0, 0.055, pos.y / resolution.y) * (1.0 - smoothstep(0.945, 1.0, pos.y / resolution.y));
  float calm = smoothstep(calmStart - calmFeather, calmStart, pos.y / resolution.y) *
    (1.0 - smoothstep(calmEnd, calmEnd + calmFeather, pos.y / resolution.y));
  vec3 starTint = darkMode > 0.5 ? mix(tint, vec3(1.0), 0.48) : tint * 0.58;
  return starTint * amount * controls.z * band * safeEdge * calmFade(calm) * intensity;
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
  vec3 waveC = addWave(uv, wave2, waveMeta2, waveColor2, time, 2.4, calm);
  vec3 rayA = addRays(uv, rays0, raysMeta0, raysColor0, raysPulse0, time, 0.0, calm, raysAngle0);
  vec3 rayB = addRays(uv, rays1, raysMeta1, raysColor1, raysPulse1, time, 1.1, calm, raysAngle1);
  vec3 contourA = addContours(pos, uv, contours0, contourMeta0, contourColor0, time, calm);
  vec3 contourB = addContours(pos, uv, contours1, contourMeta1, contourColor1, time, calm);
  vec3 conicA = addConic(uv, conic0, conicMeta0, conicColor0, time, calm, conicSpokes0, conicAngle0, conicCalmRadius0);
  vec3 conicB = addConic(uv, conic1, conicMeta1, conicColor1, time, calm, conicSpokes1, conicAngle1, conicCalmRadius1);
  vec3 stripeA = addStripes(pos, stripes0, stripesMeta0, stripesColor0, stripesDrift0);
  vec3 stripeB = addStripes(pos, stripes1, stripesMeta1, stripesColor1, stripesDrift1);
  vec3 starsA = addStars(pos, stars0, starsMeta0, starsColor0);
  vec3 starsB = addStars(pos, stars1, starsMeta1, starsColor1);
  glowSum = one + two + three + four + five + six + waveA + waveB + waveC + rayA + rayB + contourA + contourB + conicA + conicB + stripeA + stripeB + starsA + starsB;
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
      {layer.type === 'rings' && layer.fadeInCalmZone && layer.calmRadius ? (
        <RadialGradient
          c={vec(width * layer.x, height * layer.y)}
          r={height * layer.calmRadius}
          colors={[
            withOpacity(layer.resolvedColor, 0),
            withOpacity(layer.resolvedColor, 0),
            withOpacity(layer.resolvedColor, layer.resolvedOpacity),
          ]}
          positions={[0, 0.68, 1]}
        />
      ) : layer.type === 'dots' && layer.focus ? (
        <RadialGradient
          c={vec(width * layer.focus.x, height * layer.focus.y)}
          r={height * layer.focus.radius}
          colors={[
            withOpacity(layer.resolvedColor, layer.resolvedOpacity),
            withOpacity(layer.resolvedColor, layer.resolvedOpacity * 0.56),
            withOpacity(layer.resolvedColor, layer.resolvedOpacity * 0.12),
          ]}
          positions={[0, 0.48, 1]}
        />
      ) : (
        <LinearGradient
          start={vec(0, 0)}
          end={vec(0, height)}
          colors={
            layer.type === 'rings' && layer.fadeInCalmZone
              ? calmAnchor === 'center'
                ? [
                    withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                    withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                    withOpacity(layer.resolvedColor, 0),
                    withOpacity(layer.resolvedColor, 0),
                    withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                    withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                  ]
                : [
                    withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                    withOpacity(layer.resolvedColor, layer.resolvedOpacity),
                    withOpacity(layer.resolvedColor, 0),
                    withOpacity(layer.resolvedColor, 0),
                    withOpacity(layer.resolvedColor, 0),
                  ]
              : calmAnchor === 'center'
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
            layer.type === 'rings' && layer.fadeInCalmZone
              ? calmAnchor === 'center'
                ? [
                    0,
                    Math.max(0.001, calmStart - 0.045),
                    calmStart,
                    calmEnd,
                    Math.min(0.999, calmEnd + 0.045),
                    1,
                  ]
                : [0, 0.07, Math.max(0.07, calmStart - 0.045), calmStart, 1]
              : calmAnchor === 'center'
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
      )}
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
  const hasLayerMotion = resolved.layers.some(
    (layer) =>
      (layer.type === 'contours' && (layer.drift ?? 0) !== 0) ||
      (layer.type === 'conic' && (layer.rotation ?? 0) !== 0) ||
      (layer.type === 'stripes' && (layer.drift ?? 0) !== 0) ||
      (layer.type === 'stars' && layer.twinkle !== 0),
  );
  useEffect(() => {
    if (!animated || (resolved.motion.drift <= 0 && !hasLayerMotion)) {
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
  }, [
    animated,
    hasLayerMotion,
    resolved.motion.periodMs,
    resolved.motion.drift,
    time,
  ]);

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
  const contours = useMemo(
    () => resolved.layers.filter((layer) => layer.type === 'contours'),
    [resolved.layers],
  );
  const conics = useMemo(
    () => resolved.layers.filter((layer) => layer.type === 'conic'),
    [resolved.layers],
  );
  const stripes = useMemo(
    () => resolved.layers.filter((layer) => layer.type === 'stripes'),
    [resolved.layers],
  );
  const stars = useMemo(
    () => resolved.layers.filter((layer) => layer.type === 'stars'),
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
          Math.max(1, Math.min(4, Math.round(layer.count))),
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
          angle: 0,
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
        angle: layer.angle ?? 0,
      };
    };
    const rayItems = Array.from({ length: MAX_RAYS }, (_, index) =>
      getRays(index),
    );
    const getContours = (index: number) => {
      const layer = contours[index];
      if (!layer)
        return {
          geometry: [0, 0, 1, 4],
          controls: [1, 0, 0, 0],
          color: [0, 0, 0],
        };
      return {
        geometry: [layer.y0, layer.y1, layer.scale, layer.levels],
        controls: [
          layer.lineWidth,
          layer.resolvedOpacity,
          layer.drift ?? resolved.motion.drift,
          0,
        ],
        color: linearColor(layer.resolvedColor),
      };
    };
    const contourItems = Array.from({ length: MAX_CONTOURS }, (_, index) =>
      getContours(index),
    );
    const getConic = (index: number) => {
      const layer = conics[index];
      if (!layer)
        return {
          geometry: [0, 0, 0, 0.01],
          controls: [0.01, 0, 0, 0],
          color: [0, 0, 0],
          spokes: 0,
          angle: 0,
          calmRadius: 0,
        };
      return {
        geometry: [layer.x, layer.y, layer.sweep, layer.reach],
        controls: [
          layer.softness,
          layer.resolvedOpacity,
          layer.rotation ?? 0,
          0,
        ],
        color: linearColor(layer.resolvedColor),
        spokes: layer.spokes ?? 0,
        angle: layer.angle ?? 0,
        calmRadius: layer.calmRadius ?? 0,
      };
    };
    const conicItems = Array.from({ length: MAX_CONICS }, (_, index) =>
      getConic(index),
    );
    const getStripes = (index: number) => {
      const layer = stripes[index];
      if (!layer)
        return {
          geometry: [0, 100, 1, 0.1],
          controls: [0, 0, 0, 0],
          color: [0, 0, 0],
          drift: 0,
        };
      return {
        geometry: [layer.angle, layer.spacing, layer.width, layer.softness],
        controls: [layer.x, layer.y, layer.radius, layer.resolvedOpacity],
        color: linearColor(layer.resolvedColor),
        drift: layer.drift ?? 0,
      };
    };
    const stripeItems = Array.from({ length: MAX_STRIPES }, (_, index) =>
      getStripes(index),
    );
    const getStars = (index: number) => {
      const layer = stars[index];
      if (!layer)
        return {
          geometry: [0, 0.6, 1, 0],
          controls: [0, 0, 0, 0],
          color: [0, 0, 0],
        };
      return {
        geometry: [
          layer.density,
          layer.minRadius,
          layer.maxRadius,
          layer.twinkle,
        ],
        controls: [layer.y0, layer.y1, layer.resolvedOpacity, 0],
        color: linearColor(layer.resolvedColor),
      };
    };
    const starItems = Array.from({ length: MAX_STARS }, (_, index) =>
      getStars(index),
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
      wave2: waveItems[2].geometry,
      waveMeta2: waveItems[2].controls,
      waveColor2: waveItems[2].color,
      rays0: rayItems[0].geometry,
      raysMeta0: rayItems[0].controls,
      raysColor0: rayItems[0].color,
      raysPulse0: rayItems[0].pulse,
      raysAngle0: rayItems[0].angle,
      rays1: rayItems[1].geometry,
      raysMeta1: rayItems[1].controls,
      raysColor1: rayItems[1].color,
      raysPulse1: rayItems[1].pulse,
      raysAngle1: rayItems[1].angle,
      contours0: contourItems[0].geometry,
      contourMeta0: contourItems[0].controls,
      contourColor0: contourItems[0].color,
      contours1: contourItems[1].geometry,
      contourMeta1: contourItems[1].controls,
      contourColor1: contourItems[1].color,
      conic0: conicItems[0].geometry,
      conicMeta0: conicItems[0].controls,
      conicColor0: conicItems[0].color,
      conicSpokes0: conicItems[0].spokes,
      conicAngle0: conicItems[0].angle,
      conicCalmRadius0: conicItems[0].calmRadius,
      conic1: conicItems[1].geometry,
      conicMeta1: conicItems[1].controls,
      conicColor1: conicItems[1].color,
      conicSpokes1: conicItems[1].spokes,
      conicAngle1: conicItems[1].angle,
      conicCalmRadius1: conicItems[1].calmRadius,
      stripes0: stripeItems[0].geometry,
      stripesMeta0: stripeItems[0].controls,
      stripesColor0: stripeItems[0].color,
      stripesDrift0: stripeItems[0].drift,
      stripes1: stripeItems[1].geometry,
      stripesMeta1: stripeItems[1].controls,
      stripesColor1: stripeItems[1].color,
      stripesDrift1: stripeItems[1].drift,
      stars0: starItems[0].geometry,
      starsMeta0: starItems[0].controls,
      starsColor0: starItems[0].color,
      stars1: starItems[1].geometry,
      starsMeta1: starItems[1].controls,
      starsColor1: starItems[1].color,
    };
  }, [
    animated,
    contours,
    conics,
    glows,
    height,
    intensity,
    rays,
    resolved,
    stars,
    stripes,
    waves,
    width,
  ]);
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
