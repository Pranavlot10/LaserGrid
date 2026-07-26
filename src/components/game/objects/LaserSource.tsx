import React from 'react';
import { Circle, Group, Path, Skia } from '@shopify/react-native-skia';

export interface LaserSourceProps {
  /**
   * 0-indexed row position of the cell on the board.
   */
  row: number;

  /**
   * 0-indexed column position of the cell on the board.
   */
  col: number;

  /**
   * Width & height of a single grid cell in dp.
   */
  cellSize: number;

  /**
   * Direction/rotation angle in degrees (0 = Right, 90 = Down, 180 = Left, 270 = Up).
   * Default is 0.
   */
  rotation?: number;

  /**
   * Primary color of the laser emitter core.
   * Default is '#FF0055' (Neon Red/Pink).
   */
  color?: string;
}

/**
 * LaserSource Component
 * Renders a vector laser emitter object centered inside a grid cell using React Native Skia.
 */
export const LaserSource: React.FC<LaserSourceProps> = ({
  row,
  col,
  cellSize,
  rotation = 0,
  color = '#FF0055',
}) => {
  // --- POSITION CALCULATIONS ---
  // 1. Calculate top-left origin of grid cell (row, col)
  const cellX = col * cellSize;
  const cellY = row * cellSize;

  // 2. Calculate absolute cell center point (used as the rotation pivot)
  const centerX = cellX + cellSize / 2;
  const centerY = cellY + cellSize / 2;

  // --- SIZING CALCULATIONS ---
  // Emitter bounding radius: 28% of cell size
  const r = cellSize * 0.28;

  // Construct emitter housing vector path (base orientation 0° pointing RIGHT)
  const path = Skia.Path.Make();
  // Back top corner
  path.moveTo(centerX - r, centerY - r * 0.8);
  // Top shoulder
  path.lineTo(centerX + r * 0.2, centerY - r * 0.5);
  // Front nozzle tip
  path.lineTo(centerX + r, centerY);
  // Bottom shoulder
  path.lineTo(centerX + r * 0.2, centerY + r * 0.5);
  // Back bottom corner
  path.lineTo(centerX - r, centerY + r * 0.8);
  path.close();

  // --- ROTATION LOGIC ---
  // Convert rotation angle (0, 90, 180, 270) to radians.
  // Group transform rotates the emitter around the cell center (centerX, centerY).
  const rotationInRadians = (rotation * Math.PI) / 180;

  return (
    <Group origin={{ x: centerX, y: centerY }} transform={[{ rotate: rotationInRadians }]}>
      {/* Outer Emitter Metallic Housing */}
      <Path path={path} color="#2A2D3D" style="fill" />
      <Path path={path} color="#4A4E69" style="stroke" strokeWidth={Math.max(1.5, cellSize * 0.04)} />

      {/* Internal Energy Source Core */}
      <Circle
        cx={centerX - r * 0.2}
        cy={centerY}
        r={r * 0.4}
        color={color}
      />
      {/* Bright Core Highlight */}
      <Circle
        cx={centerX - r * 0.2}
        cy={centerY}
        r={r * 0.2}
        color="#FFFFFF"
      />
    </Group>
  );
};
