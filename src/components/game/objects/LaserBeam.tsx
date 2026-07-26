import React from 'react';
import { Group, Line } from '@shopify/react-native-skia';
import { Direction, getDirectionVector } from '../../../engine/Direction';
import { BeamSegment } from '../../../engine/LaserEngine';

export interface LaserBeamProps {
  /**
   * Array of beam segments calculated by LaserEngine.
   */
  segments: BeamSegment[];

  /**
   * Width & height of a single grid cell in dp.
   */
  cellSize: number;

  /**
   * Total width/height of the square board in dp.
   */
  boardSize: number;

  /**
   * Laser color (outer glow).
   * Default is '#FF0055'.
   */
  color?: string;
}

/**
 * LaserBeam Component
 * Iterates through calculated BeamSegment list and renders layered vector lines for each segment.
 */
export const LaserBeam: React.FC<LaserBeamProps> = ({
  segments,
  cellSize,
  boardSize,
  color = '#FF0055',
}) => {
  const nozzleOffset = cellSize * 0.28;
  const glowWidth = Math.max(4, cellSize * 0.12);
  const coreWidth = Math.max(1.5, cellSize * 0.04);

  return (
    <Group>
      {segments.map((segment, index) => {
        const { startRow, startCol, endRow, endCol, direction, isSourceSegment, hitsBoardEdge } =
          segment;
        const { dRow, dCol } = getDirectionVector(direction);

        // Center coordinates of start and end cells
        const startCenterX = startCol * cellSize + cellSize / 2;
        const startCenterY = startRow * cellSize + cellSize / 2;
        const endCenterX = endCol * cellSize + cellSize / 2;
        const endCenterY = endRow * cellSize + cellSize / 2;

        // Determine actual starting (x, y) coordinates
        const startX = isSourceSegment ? startCenterX + nozzleOffset * dCol : startCenterX;
        const startY = isSourceSegment ? startCenterY + nozzleOffset * dRow : startCenterY;

        // Determine actual ending (x, y) coordinates
        let endX = endCenterX;
        let endY = endCenterY;

        if (hitsBoardEdge) {
          const normDir = ((direction % 360) + 360) % 360;
          switch (normDir) {
            case Direction.RIGHT:
              endX = boardSize;
              endY = endCenterY;
              break;
            case Direction.DOWN:
              endX = endCenterX;
              endY = boardSize;
              break;
            case Direction.LEFT:
              endX = 0;
              endY = endCenterY;
              break;
            case Direction.UP:
              endX = endCenterX;
              endY = 0;
              break;
          }
        }

        return (
          <Group key={`beam-segment-${index}`}>
            {/* Outer Soft Laser Glow */}
            <Line
              p1={{ x: startX, y: startY }}
              p2={{ x: endX, y: endY }}
              color={color}
              strokeWidth={glowWidth}
              opacity={0.4}
              strokeCap="round"
            />
            {/* Secondary Intense Laser Bloom */}
            <Line
              p1={{ x: startX, y: startY }}
              p2={{ x: endX, y: endY }}
              color={color}
              strokeWidth={glowWidth * 0.5}
              opacity={0.8}
              strokeCap="round"
            />
            {/* Concentrated White Core */}
            <Line
              p1={{ x: startX, y: startY }}
              p2={{ x: endX, y: endY }}
              color="#FFFFFF"
              strokeWidth={coreWidth}
              strokeCap="round"
            />
          </Group>
        );
      })}
    </Group>
  );
};
