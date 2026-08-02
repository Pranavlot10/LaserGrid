import React from 'react';
import { Group, Line, RoundedRect } from '@shopify/react-native-skia';

export interface WallProps {
  /**
   * Row index (0-indexed) within board grid.
   */
  row: number;

  /**
   * Column index (0-indexed) within board grid.
   */
  col: number;

  /**
   * Size of a single grid cell (in dp).
   */
  cellSize: number;
}

/**
 * Wall Component
 * Renders a non-interactive laser blocker puzzle object using React Native Skia.
 * Fits Concept B Lumina Geometrica aesthetic (solid matte dark block with subtle border and inner cross).
 */
export const Wall: React.FC<WallProps> = React.memo(({ row, col, cellSize }) => {
  if (cellSize <= 0) return null;

  const cellX = col * cellSize;
  const cellY = row * cellSize;
  const padding = cellSize * 0.1;
  const wallSize = cellSize - padding * 2;
  const wallX = cellX + padding;
  const wallY = cellY + padding;
  const borderRadius = 6;

  // Inner cross accent lines inset
  const inset = cellSize * 0.25;

  return (
    <Group>
      {/* Outer Glow / Base Border */}
      <RoundedRect
        x={wallX}
        y={wallY}
        width={wallSize}
        height={wallSize}
        r={borderRadius}
        color="rgba(30, 41, 59, 0.9)"
        style="fill"
      />

      {/* Main Solid Wall Surface */}
      <RoundedRect
        x={wallX + 2}
        y={wallY + 2}
        width={wallSize - 4}
        height={wallSize - 4}
        r={borderRadius - 1}
        color="#18222d"
        style="fill"
      />

      {/* Outer Precision Border Line */}
      <RoundedRect
        x={wallX}
        y={wallY}
        width={wallSize}
        height={wallSize}
        r={borderRadius}
        color="#334e68"
        style="stroke"
        strokeWidth={1.5}
      />

      {/* Subtle Geometric Diagonal Structural Cross */}
      <Line
        p1={{ x: cellX + inset, y: cellY + inset }}
        p2={{ x: cellX + cellSize - inset, y: cellY + cellSize - inset }}
        color="rgba(255, 255, 255, 0.15)"
        strokeWidth={1}
      />
      <Line
        p1={{ x: cellX + cellSize - inset, y: cellY + inset }}
        p2={{ x: cellX + inset, y: cellY + cellSize - inset }}
        color="rgba(255, 255, 255, 0.15)"
        strokeWidth={1}
      />
    </Group>
  );
});
