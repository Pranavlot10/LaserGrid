import React from 'react';
import { Circle, Group } from '@shopify/react-native-skia';

export interface TargetProps {
  /**
   * 0-indexed row position of the target cell.
   */
  row: number;

  /**
   * 0-indexed column position of the target cell.
   */
  col: number;

  /**
   * Width & height of a single grid cell in dp.
   */
  cellSize: number;

  /**
   * Whether the target is hit by a laser beam.
   * Default is false.
   */
  active?: boolean;
}

/**
 * Target Component
 * Pure vector Skia component rendering an energy receiver target inside a cell.
 * Displays inactive (dim grey/blue) and active (glowing green) states.
 */
export const Target: React.FC<TargetProps> = ({
  row,
  col,
  cellSize,
  active = false,
}) => {
  // Center coordinates of target cell
  const centerX = col * cellSize + cellSize / 2;
  const centerY = row * cellSize + cellSize / 2;

  // Radius calculations relative to cellSize
  const outerRadius = cellSize * 0.35;
  const innerRadius = cellSize * 0.22;
  const coreRadius = cellSize * 0.1;

  // Color theme definitions based on active state
  const outerColor = active ? '#00E676' : '#334E68';
  const innerColor = active ? '#B9F6CA' : '#243B53';
  const coreColor = active ? '#FFFFFF' : '#627D98';

  const strokeWidth = Math.max(1.5, cellSize * 0.05);

  return (
    <Group>
      {/* Outer Soft Glow Circle (rendered when active) */}
      {active && (
        <Circle
          cx={centerX}
          cy={centerY}
          r={outerRadius * 1.3}
          color="#00E676"
          opacity={0.3}
        />
      )}

      {/* Outer Target Receiver Ring */}
      <Circle
        cx={centerX}
        cy={centerY}
        r={outerRadius}
        color={outerColor}
        style="stroke"
        strokeWidth={strokeWidth * 1.5}
      />

      {/* Inner Concentric Ring */}
      <Circle
        cx={centerX}
        cy={centerY}
        r={innerRadius}
        color={innerColor}
        style="stroke"
        strokeWidth={strokeWidth}
      />

      {/* Core Target Center */}
      <Circle
        cx={centerX}
        cy={centerY}
        r={coreRadius}
        color={coreColor}
      />
    </Group>
  );
};
