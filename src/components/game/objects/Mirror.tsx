import React from 'react';
import { Group, Line } from '@shopify/react-native-skia';

export interface MirrorProps {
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
   * Rotation angle of the mirror in degrees (0, 90, 180, 270).
   * Default is 0.
   */
  rotation?: number;

  /**
   * Primary color of the reflective mirror surface.
   * Default is '#00E5FF' (Neon Cyan).
   */
  color?: string;
}

/**
 * Mirror Component
 * Renders a vector mirror object centered inside a grid cell using React Native Skia.
 */
export const Mirror: React.FC<MirrorProps> = ({
  row,
  col,
  cellSize,
  rotation = 0,
  color = '#FFFFFF',
}) => {
  // --- POSITION CALCULATIONS ---
  // 1. Calculate top-left origin of the target grid cell (row, col)
  const cellX = col * cellSize;
  const cellY = row * cellSize;

  // 2. Calculate absolute cell center point (used as the rotation pivot)
  const centerX = cellX + cellSize / 2;
  const centerY = cellY + cellSize / 2;

  // --- SIZING CALCULATIONS ---
  // Mirror span margin: leave 20% margin on each side inside the cell
  const margin = cellSize * 0.2;

  // Base Mirror Orientation (0°):
  // Drawn diagonally from bottom-left (cellX + margin, cellY + cellSize - margin)
  // to top-right (cellX + cellSize - margin, cellY + margin).
  const x1 = cellX + margin;
  const y1 = cellY + cellSize - margin;
  const x2 = cellX + cellSize - margin;
  const y2 = cellY + margin;

  // --- ROTATION LOGIC ---
  // Convert rotation in degrees (0, 90, 180, 270) to radians for Skia transform.
  // Using Skia Group with origin at cell center ensures the line rotates seamlessly around (centerX, centerY).
  const rotationInRadians = (rotation * Math.PI) / 180;

  // Mirror line stroke width scales proportionally with cell size (8% of cell size, min 2dp)
  const strokeWidth = Math.max(2, cellSize * 0.08);

  return (
    <Group origin={{ x: centerX, y: centerY }} transform={[{ rotate: rotationInRadians }]}>
      {/* Backing shadow line for contrast */}
      <Line
        p1={{ x: x1, y: y1 }}
        p2={{ x: x2, y: y2 }}
        color="#102A43"
        strokeWidth={strokeWidth + 2}
        strokeCap="round"
      />
      {/* Primary reflective surface */}
      <Line
        p1={{ x: x1, y: y1 }}
        p2={{ x: x2, y: y2 }}
        color={color}
        strokeWidth={strokeWidth}
        strokeCap="round"
      />
    </Group>
  );
};
