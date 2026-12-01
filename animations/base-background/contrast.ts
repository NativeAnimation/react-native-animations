import type { BackgroundRecipe } from './recipe';

export type RGB = readonly [number, number, number];

function parseHex(color: string): RGB {
  const value = Number.parseInt(color.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function toLinear(channel: number) {
  const srgb = channel / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

function toDisplay(channel: number) {
  const value = Math.max(0, Math.min(1, channel));
  return value <= 0.0031308
    ? value * 12.92
    : 1.055 * value ** (1 / 2.4) - 0.055;
}

function linearRGB(color: string): RGB {
  return parseHex(color).map(toLinear) as [number, number, number];
}

function shiftedAccent(color: string, degrees: number): RGB {
  const [red, green, blue] = parseHex(color).map((channel) => channel / 255);
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let hue = 0;
  if (delta > 0) {
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue *= 60;
  }
  if (delta < 0.08) hue = 210;
  const saturation = Math.max(max === 0 ? 0 : delta / max, 0.48);
  const value = Math.max(max, 0.7);
  const shifted = (((hue + degrees) % 360) + 360) % 360;
  const chroma = value * saturation;
  const x = chroma * (1 - Math.abs(((shifted / 60) % 2) - 1));
  const match = value - chroma;
  const rgb =
    shifted < 60
      ? [chroma, x, 0]
      : shifted < 120
        ? [x, chroma, 0]
        : shifted < 180
          ? [0, chroma, x]
          : shifted < 240
            ? [0, x, chroma]
            : shifted < 300
              ? [x, 0, chroma]
              : [chroma, 0, x];
  return rgb.map((channel) => toLinear((channel + match) * 255)) as [
    number,
    number,
    number,
  ];
}

function linearHex(color: RGB) {
  const hexChannel = (channel: number) =>
    Math.round(toDisplay(channel) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${color.map(hexChannel).join('')}`;
}

/** WCAG contrast ratio for a foreground and background hex color. */
export function contrastRatio(foreground: string, background: string) {
  const luminance = (color: string) => {
    const [red, green, blue] = parseHex(color).map(toLinear);
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/** Mirrors the shader's soft saturation. */
function softCap(value: number, limit: number) {
  return limit * (1 - Math.exp(-value / limit));
}

/** Mirrors the shader's perceptual fade into the text zone. */
function calmFade(calm: number) {
  return (1 + (0.3078 - 1) * calm) ** 2.2;
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const amount = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
  return amount * amount * (3 - 2 * amount);
}

function fract(value: number) {
  return value - Math.floor(value);
}

function hashField(x: number, y: number) {
  return fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453);
}

function smoothNoise(x: number, y: number) {
  const cellX = Math.floor(x);
  const cellY = Math.floor(y);
  const fractionX = fract(x);
  const fractionY = fract(y);
  const blendX = fractionX * fractionX * (3 - 2 * fractionX);
  const blendY = fractionY * fractionY * (3 - 2 * fractionY);
  const lower =
    hashField(cellX, cellY) * (1 - blendX) +
    hashField(cellX + 1, cellY) * blendX;
  const upper =
    hashField(cellX, cellY + 1) * (1 - blendX) +
    hashField(cellX + 1, cellY + 1) * blendX;
  return lower * (1 - blendY) + upper * blendY;
}

/** Evaluate the shader's six-Gaussian glow model across the calm-zone bounds. */
export function calmZoneWorstColor(
  foreground: string,
  background: string,
  recipe: BackgroundRecipe,
  scheme: 'light' | 'dark',
  accent: string,
  intensity = 1,
) {
  const base = linearRGB(background);
  const glows = recipe.layers.filter((layer) => layer.type === 'glow');
  const resolvedGlows = glows.map((layer) => ({
    layer,
    color: linearRGB(
      hexFromLinear(
        shiftedAccent(
          accent,
          layer.color === 'accent-shift' ? (layer.hueShift ?? 0) : 0,
        ),
      ),
    ),
  }));
  const configuredZone = recipe.calmZone ?? 0.4;
  const zoneHeight =
    typeof configuredZone === 'number' ? configuredZone : configuredZone.height;
  const anchor =
    typeof configuredZone === 'number' ? 'bottom' : configuredZone.anchor;
  const boundedHeight = Math.max(0.2, Math.min(0.65, zoneHeight));
  const start =
    anchor === 'center' ? (1 - boundedHeight) / 2 : 1 - boundedHeight;
  const end = anchor === 'center' ? (1 + boundedHeight) / 2 : 1;
  const calmFeather = 0.26;
  let worst: RGB = base;
  let minimumRatio = Number.POSITIVE_INFINITY;
  // Sample the calm region densely, including the calm boundary and mobile-safe margins.
  const columns = 40;
  const rows = 64;
  for (let row = 0; row <= rows; row++) {
    const y = start + ((end - start) * row) / rows;
    const calm =
      smoothstep(start - calmFeather, start, y) *
      (1 - smoothstep(end, end + calmFeather, y));
    for (let column = 0; column <= columns; column++) {
      const x = column / columns;
      let sum: RGB = [0, 0, 0];
      for (const { layer, color } of resolvedGlows) {
        const pulse = 1 + (layer.pulse ?? 0);
        const radius = Math.max(layer.radius * pulse, 0.05);
        const dx = (x - layer.x) * (390 / 844);
        const dy = y - layer.y;
        const weight =
          Math.exp(-((dx * dx + dy * dy) / radius ** 2) * 3.2) *
          layer.opacity[scheme] *
          pulse *
          intensity;
        sum = [
          sum[0] + color[0] * weight,
          sum[1] + color[1] * weight,
          sum[2] + color[2] * weight,
        ];
      }
      const safeEdge = smoothstep(0, 0.055, y) * (1 - smoothstep(0.945, 1, y));
      let waveIndex = 0;
      let rayIndex = 0;
      for (const layer of recipe.layers) {
        if (layer.type === 'waves') {
          const color = linearRGB(
            linearHex(
              shiftedAccent(
                accent,
                layer.color === 'accent-shift' ? (layer.hueShift ?? 0) : 0,
              ),
            ),
          );
          const phase = waveIndex * 1.2;
          const driftedX =
            x + 1.57 * (layer.drift ?? recipe.motion?.drift ?? 0);
          const waveY =
            layer.y +
            Math.sin(driftedX * layer.frequency * Math.PI * 2 + phase) *
              layer.amplitude;
          let ribbonSum = 0;
          const count = Math.max(1, Math.min(4, Math.round(layer.count)));
          for (let index = 0; index < 4; index++) {
            const enabled = 1 - (index >= count ? 1 : 0);
            const offset = (index - (count - 1) * 0.5) * layer.gap;
            const ripple =
              Math.sin(
                driftedX * layer.frequency * Math.PI + index * 1.17 + phase,
              ) *
              layer.amplitude *
              0.2;
            const distanceToBand = Math.abs(y - waveY - offset - ripple);
            ribbonSum +=
              (1 -
                smoothstep(
                  layer.thickness * 0.5,
                  layer.thickness,
                  distanceToBand,
                )) *
              enabled;
          }
          const weight =
            ribbonSum *
            layer.opacity[scheme] *
            intensity *
            safeEdge *
            calmFade(calm);
          sum = [
            sum[0] + color[0] * weight,
            sum[1] + color[1] * weight,
            sum[2] + color[2] * weight,
          ];
          waveIndex++;
        } else if (layer.type === 'rays') {
          const color = linearRGB(
            linearHex(
              shiftedAccent(
                accent,
                layer.color === 'accent-shift' ? (layer.hueShift ?? 0) : 0,
              ),
            ),
          );
          const dx = (x - layer.x) * (390 / 844);
          const dy = y - layer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dx, -dy);
          const count = Math.max(3, Math.min(16, Math.round(layer.count)));
          const phase = rayIndex * 1.1;
          let beamSum = 0;
          for (let index = 0; index < 16; index++) {
            const enabled = 1 - (index >= count ? 1 : 0);
            const placement = index / Math.max(count - 1, 1) - 0.5;
            const beamAngle =
              placement * layer.spread +
              (layer.angle ?? 0) +
              1.57 * (layer.rotation ?? 0) +
              phase;
            const angleDelta = Math.abs(
              Math.atan2(
                Math.sin(angle - beamAngle),
                Math.cos(angle - beamAngle),
              ),
            );
            const beam =
              1 - smoothstep(layer.width * 0.35, layer.width, angleDelta);
            beamSum += beam * enabled;
          }
          const radial =
            1 - smoothstep(layer.reach * 0.36, layer.reach, distance);
          const weight =
            beamSum *
            radial *
            layer.opacity[scheme] *
            (1 + (layer.pulse ?? 0) * Math.sin(1.57 + phase)) *
            intensity *
            safeEdge *
            calmFade(calm);
          sum = [
            sum[0] + color[0] * weight,
            sum[1] + color[1] * weight,
            sum[2] + color[2] * weight,
          ];
          rayIndex++;
        } else if (layer.type === 'contours') {
          const color = linearRGB(
            linearHex(
              shiftedAccent(
                accent,
                layer.color === 'accent-shift' ? (layer.hueShift ?? 0) : 0,
              ),
            ),
          );
          const safeEdge =
            smoothstep(0, 0.055, y) * (1 - smoothstep(0.945, 1, y));
          const verticalBand =
            smoothstep(layer.y0 - 0.035, layer.y0, y) *
            (1 - smoothstep(layer.y1, layer.y1 + 0.035, y));
          const scale = Math.max(layer.scale, 1);
          const pointX = (x * 390) / scale;
          const pointY = (y * 844) / scale;
          const field = smoothNoise(pointX, pointY);
          const levels = Math.max(4, Math.min(14, layer.levels));
          const distanceToLine = Math.abs(fract(field * levels + 0.5) - 0.5);
          const derivativeWidth = Math.max(
            (Math.abs(smoothNoise(pointX + 1 / scale, pointY) - field) +
              Math.abs(smoothNoise(pointX, pointY + 1 / scale) - field)) *
              levels,
            0.0001,
          );
          const halfWidth = Math.max((layer.lineWidth / scale) * 0.5, 0.0001);
          const line =
            1 -
            smoothstep(halfWidth, halfWidth + derivativeWidth, distanceToLine);
          const weight =
            line *
            layer.opacity[scheme] *
            verticalBand *
            safeEdge *
            calmFade(calm) *
            intensity;
          sum = [
            sum[0] + color[0] * weight,
            sum[1] + color[1] * weight,
            sum[2] + color[2] * weight,
          ];
        } else if (layer.type === 'conic') {
          const color = linearRGB(
            linearHex(
              shiftedAccent(
                accent,
                layer.color === 'accent-shift' ? (layer.hueShift ?? 0) : 0,
              ),
            ),
          );
          const dx = (x - layer.x) * (390 / 844);
          const dy = y - layer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dx, -dy);
          const sweep = Math.max(0, Math.min(2 * Math.PI, layer.sweep));
          const angleDelta = Math.abs(
            Math.atan2(Math.sin(angle), Math.cos(angle)),
          );
          const angular =
            sweep >= 2 * Math.PI - 0.0002
              ? layer.spokes !== undefined
                ? 0.5 +
                  0.5 * Math.cos((angle - (layer.angle ?? 0)) * layer.spokes)
                : 0.78 + 0.22 * Math.cos(angle)
              : 1 -
                smoothstep(
                  Math.max(0, sweep * 0.5 - layer.softness),
                  sweep * 0.5,
                  angleDelta,
                );
          const radial =
            1 - smoothstep(layer.reach * 0.36, layer.reach, distance);
          const safeEdge =
            smoothstep(0, 0.055, y) * (1 - smoothstep(0.945, 1, y));
          const calmMask =
            layer.calmRadius !== undefined && layer.calmRadius > 0
              ? smoothstep(layer.calmRadius * 0.68, layer.calmRadius, distance)
              : calmFade(calm);
          const weight =
            angular *
            radial *
            layer.opacity[scheme] *
            safeEdge *
            calmMask *
            intensity;
          sum = [
            sum[0] + color[0] * weight,
            sum[1] + color[1] * weight,
            sum[2] + color[2] * weight,
          ];
        } else if (layer.type === 'stripes') {
          const color = linearRGB(
            linearHex(
              shiftedAccent(
                accent,
                layer.color === 'accent-shift' ? (layer.hueShift ?? 0) : 0,
              ),
            ),
          );
          const px = x * 390;
          const py = y * 844;
          const coordinate =
            px * Math.cos(layer.angle) + py * Math.sin(layer.angle);
          const spacing = Math.max(layer.spacing, 1);
          const stripeDistance = Math.abs(
            ((((coordinate + spacing * 0.5) % spacing) + spacing) % spacing) -
              spacing * 0.5,
          );
          const stripe =
            1 -
            smoothstep(
              layer.width * 0.5,
              layer.width * 0.5 + Math.max(layer.softness, 0.01),
              stripeDistance,
            );
          const dx = (x - layer.x) * (390 / 844);
          const dy = y - layer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const feather = Math.max(layer.radius * 0.22, 0.025);
          const region =
            1 -
            smoothstep(
              Math.max(0, layer.radius - feather),
              layer.radius + feather,
              distance,
            );
          const weight =
            stripe * region * layer.opacity[scheme] * safeEdge * intensity;
          sum = [
            sum[0] + color[0] * weight,
            sum[1] + color[1] * weight,
            sum[2] + color[2] * weight,
          ];
        } else if (layer.type === 'stars') {
          const accentColor = linearRGB(
            linearHex(
              shiftedAccent(
                accent,
                layer.color === 'accent-shift' ? (layer.hueShift ?? 0) : 0,
              ),
            ),
          );
          const starColor =
            scheme === 'dark'
              ? accentColor.map((channel) => channel * 0.52 + 0.48)
              : accentColor.map((channel) => channel * 0.58);
          const densityScale = scheme === 'dark' ? 1 : 0.58;
          const cellSize =
            100 / Math.sqrt(Math.max(layer.density * densityScale, 0.01));
          const px = x * 390;
          const py = y * 844;
          const cellX = Math.floor(px / cellSize);
          const cellY = Math.floor(py / cellSize);
          let starAmount = 0;
          for (let starRow = -1; starRow <= 1; starRow++) {
            for (let starColumn = -1; starColumn <= 1; starColumn++) {
              const candidateX = cellX + starColumn;
              const candidateY = cellY + starRow;
              const seed = hashField(candidateX, candidateY);
              const keep = scheme === 'dark' ? 1 : seed >= 0.42 ? 1 : 0;
              const offsetX = hashField(candidateX + 19.19, candidateY + 3.17);
              const offsetY = hashField(candidateX + 7.13, candidateY + 31.71);
              const centerX = (candidateX + 0.18 + offsetX * 0.64) * cellSize;
              const centerY = (candidateY + 0.18 + offsetY * 0.64) * cellSize;
              const radius =
                layer.minRadius +
                (layer.maxRadius - layer.minRadius) *
                  hashField(candidateX + 47.7, candidateY + 11.3);
              const starDistance = Math.sqrt(
                (px - centerX) ** 2 + (py - centerY) ** 2,
              );
              const star =
                1 -
                smoothstep(
                  radius * 0.52,
                  radius + Math.max(0.65, radius * 0.36),
                  starDistance,
                );
              starAmount += star * keep;
            }
          }
          const band =
            smoothstep(layer.y0 - 0.025, layer.y0, y) *
            (1 - smoothstep(layer.y1, layer.y1 + 0.025, y));
          const weight =
            starAmount *
            layer.opacity[scheme] *
            band *
            safeEdge *
            calmFade(calm) *
            intensity;
          sum = [
            sum[0] + starColor[0] * weight,
            sum[1] + starColor[1] * weight,
            sum[2] + starColor[2] * weight,
          ];
        }
      }
      const weightSum = sum[0] * 0.2126 + sum[1] * 0.7152 + sum[2] * 0.0722;
      const amount = softCap(weightSum, 0.66) * calmFade(calm);
      const peak = Math.max(sum[0], sum[1], sum[2], 0.0001);
      const lightTint = sum.map((channel) => (channel / peak) * 0.82);
      const lightAmount = Math.min(peak, 0.5) * (1 - 0.925 * calm);
      const tint = sum.map(
        (channel) => channel / Math.max(weightSum, 0.0001),
      ) as [number, number, number];
      let color: RGB =
        scheme === 'dark'
          ? [
              1 - (1 - base[0]) * (1 - tint[0] * amount),
              1 - (1 - base[1]) * (1 - tint[1] * amount),
              1 - (1 - base[2]) * (1 - tint[2] * amount),
            ]
          : [
              base[0] * (1 - lightAmount) + lightTint[0] * lightAmount,
              base[1] * (1 - lightAmount) + lightTint[1] * lightAmount,
              base[2] * (1 - lightAmount) + lightTint[2] * lightAmount,
            ];
      // The shader's hash grain is bounded to +/- 0.003 linear light in the calm zone.
      for (const noise of [-0.003, 0.003]) {
        const candidate = color.map((channel) =>
          Math.max(0, Math.min(1, channel + noise)),
        ) as [number, number, number];
        const candidateHex = linearHex(candidate);
        const ratio = contrastRatio(foreground, candidateHex);
        if (ratio < minimumRatio) {
          minimumRatio = ratio;
          worst = candidate;
        }
      }
    }
  }
  return { ratio: minimumRatio, worstColor: linearHex(worst) };
}

function hexFromLinear(color: RGB) {
  return linearHex(color);
}

/** Check foreground AA against the worst evaluated calm-zone shader pixel. */
export function recipeMeetsTextAA(
  foreground: string,
  background: string,
  recipe: BackgroundRecipe,
  scheme: 'light' | 'dark',
  accent: string,
  intensity = 1,
) {
  return calmZoneWorstColor(
    foreground,
    background,
    recipe,
    scheme,
    accent,
    intensity,
  );
}
