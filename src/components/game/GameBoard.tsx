import React, { useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Canvas, Line, Rect } from '@shopify/react-native-skia';
import { Mirror } from './objects/Mirror';

export interface GameBoardProps {
  /**
   * Number of rows and columns in the grid (e.g., 5 for a 5x5 grid).
   * Default is 5.
   */
  gridSize?: number;

  /**
   * Padding (in dp) around the game board relative to the outer container.
   * Default is 20.
   */
  boardPadding?: number;

  /**
   * Color of the grid lines.
   * Default is '#333344'.
   */
  gridColor?: string;

  /**
   * Thickness of the grid lines (in dp).
   * Default is 1.
   */
  lineThickness?: number;
}

/**
 * GameBoard Component
 * Renders a responsive puzzle grid using React Native Skia and handles touch interactions
 * converting screen touch coordinates into grid cell (row, col) coordinates.
 */
export const GameBoard: React.FC<GameBoardProps> = ({
  gridSize = 5,
  boardPadding = 20,
  gridColor = '#333344',
  lineThickness = 1,
}) => {
  // Store measured dimensions of parent container
  const [containerDimensions, setContainerDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });

  // Temporary state for single mirror rotation (0°, 90°, 180°, 270°)
  const [mirrorRotation, setMirrorRotation] = useState<number>(0);

  // Handle layout measurements of parent container
  const handleLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (width !== containerDimensions.width || height !== containerDimensions.height) {
      setContainerDimensions({ width, height });
    }
  };

  const { width: containerWidth, height: containerHeight } = containerDimensions;

  // Sizing Calculations:
  const availableWidth = Math.max(0, containerWidth - boardPadding * 2);
  const availableHeight = Math.max(0, containerHeight - boardPadding * 2);
  const boardSize = Math.min(availableWidth, availableHeight);
  const cellSize = gridSize > 0 ? boardSize / gridSize : 0;

  // Touch Gesture Detection:
  // Tap gesture converts (event.x, event.y) within boardSize bounds to (row, col)
  const tapGesture = Gesture.Tap()
    .runOnJS(true)
    .onEnd((event) => {
      if (cellSize <= 0) return;

      // Calculate grid cell indices from local touch coordinates
      const col = Math.floor(event.x / cellSize);
      const row = Math.floor(event.y / cellSize);

      // Validate bounds
      if (row >= 0 && row < gridSize && col >= 0 && col < gridSize) {
        // Handle interaction for object at row 2, col 2 (Mirror)
        if (row === 2 && col === 2) {
          setMirrorRotation((prev) => (prev + 90) % 360);
        }
      }
    });

  // Generate inner grid lines
  const gridLines = [];

  if (boardSize > 0 && gridSize > 0) {
    for (let i = 1; i < gridSize; i++) {
      const x = i * cellSize;
      gridLines.push(
        <Line
          key={`v-${i}`}
          p1={{ x, y: 0 }}
          p2={{ x, y: boardSize }}
          color={gridColor}
          strokeWidth={lineThickness}
        />
      );
    }

    for (let i = 1; i < gridSize; i++) {
      const y = i * cellSize;
      gridLines.push(
        <Line
          key={`h-${i}`}
          p1={{ x: 0, y }}
          p2={{ x: boardSize, y }}
          color={gridColor}
          strokeWidth={lineThickness}
        />
      );
    }
  }

  const boardStyle = { width: boardSize, height: boardSize };

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {boardSize > 0 && (
        <GestureDetector gesture={tapGesture}>
          <View style={boardStyle}>
            <Canvas style={styles.canvas}>
              {/* Outer Border Rect */}
              <Rect
                x={0}
                y={0}
                width={boardSize}
                height={boardSize}
                color={gridColor}
                style="stroke"
                strokeWidth={lineThickness * 2}
              />
              {/* Inner Grid Lines */}
              {gridLines}

              {/* Interactive Mirror at row 2, col 2 */}
              <Mirror row={2} col={2} cellSize={cellSize} rotation={mirrorRotation} />
            </Canvas>
          </View>
        </GestureDetector>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  canvas: {
    flex: 1,
  },
});
