import React from 'react';

/**
 * HOCHVOLT NEXUS Logo - React Component
 * Gradient: (#2472C8) -> (#FFFFFF)
 *
 * Usage:
 * <HochvoltNexusLogo />
 * <HochvoltNexusLogo fontSize={10} />
 * <HochvoltNexusLogo glow glowColor="#4d8cd3" />
 * <HochvoltNexusLogo colorStart="#ff0000" colorEnd="#00ff00" />
 */

const LOGO_LINES = [
  "░████       ░████    ░████████████      ░██████████████  ░████       ░████  ░████       ░████    ░████████████    ░████              ░████████████████",
  "░████       ░████  ░████████████████  ░████████████████  ░████       ░████  ░████       ░████  ░████████████████  ░████              ░████████████████",
  "░████       ░████  ░████       ░████  ░████              ░████       ░████  ░████       ░████  ░████       ░████  ░████                    ░████      ",
  "░████████████████  ░████       ░████  ░████              ░████████████████  ░██████   ░██████  ░████       ░████  ░████                    ░████      ",
  "░████████████████  ░████       ░████  ░████              ░████████████████    ░████   ░████    ░████       ░████  ░████                    ░████      ",
  "░████       ░████  ░████       ░████  ░████              ░████       ░████    ░████████████    ░████       ░████  ░████                    ░████      ",
  "░████       ░████  ░████████████████  ░████████████████  ░████       ░████      ░████████      ░████████████████  ░████████████████        ░████      ",
  "░████       ░████    ░████████████      ░██████████████  ░████       ░████      ░████████        ░████████████    ░████████████████        ░████      ",
  "                                                                                                                                                      ",
  "░████       ░████  ░████████████████  ░████       ░████  ░████       ░████    ░██████████████                                                         ",
  "░██████     ░████  ░████████████████  ░████       ░████  ░████       ░████  ░████████████████                                                         ",
  "░████████   ░████  ░████              ░██████   ░██████  ░████       ░████  ░████                                                                     ",
  "░██████████ ░████  ░██████████████      ░████████████    ░████       ░████  ░██████████████                                                           ",
  "░████ ░██████████  ░██████████████        ░████████      ░████       ░████    ░██████████████                                                         ",
  "░████   ░████████  ░████                ░████████████    ░████       ░████              ░████                                                         ",
  "░████     ░██████  ░████████████████  ░██████   ░██████  ░████████████████  ░████████████████                                                         ",
  "░████       ░████  ░████████████████  ░████       ░████    ░████████████    ░██████████████                                                           ",
];

interface HochvoltNexusLogoProps {
  /** Font size (px) */
  fontSize?: number;
  /** Starting color (left) */
  colorStart?: string;
  /** Ending color (right) */
  colorEnd?: string;
  /** Enable glow effect */
  glow?: boolean;
  /** Glow intensity */
  glowIntensity?: number;
  /** Glow color */
  glowColor?: string;
  /** Custom className */
  className?: string;
  /** Custom style */
  style?: React.CSSProperties;
}

// Parse hex color
const hexToRgb = (hex: string): [number, number, number] => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
    : [255, 255, 255];
};

// Color interpolation
const interpolateColor = (
  color1: [number, number, number],
  color2: [number, number, number],
  factor: number
): string => {
  const r = Math.round(color1[0] + (color2[0] - color1[0]) * factor);
  const g = Math.round(color1[1] + (color2[1] - color1[1]) * factor);
  const b = Math.round(color1[2] + (color2[2] - color1[2]) * factor);
  return `rgb(${r},${g},${b})`;
};

export const HochvoltNexusLogo: React.FC<HochvoltNexusLogoProps> = ({
  fontSize = 8,
  colorStart = '#0a1628',  // Deep navy blue
  colorEnd = '#01adef',    // Fusion blue (light)
  glow = false,
  glowIntensity = 10,
  glowColor,
  className,
  style,
}) => {
  const rgb1 = hexToRgb(colorStart);
  const rgb2 = hexToRgb(colorEnd);
  const effectiveGlowColor = glowColor || colorStart;
  const maxWidth = Math.max(...LOGO_LINES.map(l => l.length));

  return (
    <pre
      className={className}
      style={{
        fontFamily: '"Courier New", Consolas, "Liberation Mono", monospace',
        fontSize: `${fontSize}px`,
        lineHeight: 1.3,
        letterSpacing: 0,
        margin: 0,
        padding: '1rem',
        backgroundColor: 'transparent',
        overflow: 'visible',
        whiteSpace: 'pre',
        ...(glow && {
          filter: `drop-shadow(0 0 ${glowIntensity}px ${effectiveGlowColor})`,
        }),
        ...style,
      }}
    >
      {LOGO_LINES.map((line, lineIndex) => (
        <div key={lineIndex} style={{ height: `${fontSize * 1.3}px` }}>
          {Array.from(line).map((char, charIndex) => {
            const factor = charIndex / (maxWidth - 1);
            const color = interpolateColor(rgb1, rgb2, factor);
            return (
              <span key={charIndex} style={{ color }}>
                {char}
              </span>
            );
          })}
        </div>
      ))}
    </pre>
  );
};

export const logoLines = LOGO_LINES;

export const defaultColors = {
  start: '#0a1628',
  end: '#01adef',
};

export default HochvoltNexusLogo;
