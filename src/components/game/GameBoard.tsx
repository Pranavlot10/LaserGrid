import React, { useState } from 'react';
import { LayoutChangeEvent, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Canvas, Line, Rect } from '@shopify/react-native-skia';
import { calculateLaserPath } from '../../engine/LaserEngine';
import { level1 } from '../../levels/level1';
import { LaserSourceObject, Level, MirrorObject, TargetObject } from '../../types/level';
import { LaserBeam } from './objects/LaserBeam';
import { LaserSource } from './objects/LaserSource';
import { Mirror } from './objects/Mirror';
import { Target } from './objects/Target';

export interface GameBoardProps {
  /**
   * Active level data model containing grid size and object placement.
   * Default is level1.
   */
  level?: Level;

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
 * Renders a responsive puzzle grid driven by a Level data model.
 */
export const GameBoard: React.FC<GameBoardProps> = ({
  level = level1,
  boardPadding = 20,
  gridColor = '#333344',
  lineThickness = 1,
}) => {
  // Store measured dimensions of parent container
  const [containerDimensions, setContainerDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });

  // Interactive rotation state map keyed by mirror object ID
  const [mirrorRotations, setMirrorRotations] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    level.objects.forEach((obj) => {
      if (obj.type === 'mirror') {
        initial[obj.id] = (obj as MirrorObject).rotation;
      }
    });
    return initial;
  });

  // Handle layout measurements of parent container
  const handleLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (width !== containerDimensions.width || height !== containerDimensions.height) {
      setContainerDimensions({ width, height });
    }
  };

  const { width: containerWidth, height: containerHeight } = containerDimensions;

  // Sizing Calculations driven by level.gridSize:
  const gridSize = level.gridSize;
  const availableWidth = Math.max(0, containerWidth - boardPadding * 2);
  const availableHeight = Math.max(0, containerHeight - boardPadding * 2);
  const boardSize = Math.min(availableWidth, availableHeight);
  const cellSize = gridSize > 0 ? boardSize / gridSize : 0;

  // Touch Gesture Detection:
  const tapGesture = Gesture.Tap()
    .runOnJS(true)
    .onEnd((event) => {
      if (cellSize <= 0) return;

      const col = Math.floor(event.x / cellSize);
      const row = Math.floor(event.y / cellSize);

      if (row >= 0 && row < gridSize && col >= 0 && col < gridSize) {
        // Search level objects for a mirror matching tapped (row, col)
        const tappedMirror = level.objects.find(
          (obj): obj is MirrorObject => obj.row === row && obj.col === col && obj.type === 'mirror'
        );

        if (tappedMirror) {
          setMirrorRotations((prev) => {
            const currentRot = prev[tappedMirror.id] ?? tappedMirror.rotation;
            return {
              ...prev,
              [tappedMirror.id]: (currentRot + 90) % 360,
            };
          });
        }
      }
    });

  // Calculate laser path, target activation map, and overall level completion state using LaserEngine
  const { segments: beamSegments, targetHitMap, levelCompleted } = calculateLaserPath({
    level,
    mirrorRotations,
  });

  // Render inner grid lines based on level.gridSize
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

  // Render object components dynamically from level.objects
  const renderedObjects = level.objects.map((obj) => {
    if (obj.type === 'source') {
      const sourceObj = obj as LaserSourceObject;
      return (
        <LaserSource
          key={sourceObj.id}
          row={sourceObj.row}
          col={sourceObj.col}
          cellSize={cellSize}
          rotation={sourceObj.direction}
        />
      );
    }

    if (obj.type === 'mirror') {
      const mirrorObj = obj as MirrorObject;
      const rotation = mirrorRotations[mirrorObj.id] ?? mirrorObj.rotation;
      return (
        <Mirror
          key={mirrorObj.id}
          row={mirrorObj.row}
          col={mirrorObj.col}
          cellSize={cellSize}
          rotation={rotation}
        />
      );
    }

    if (obj.type === 'target') {
      const targetObj = obj as TargetObject;
      const isHit = targetHitMap[targetObj.id] ?? false;
      return (
        <Target
          key={targetObj.id}
          row={targetObj.row}
          col={targetObj.col}
          cellSize={cellSize}
          active={isHit}
        />
      );
    }

    return null;
  });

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

              {/* Layer 1: Laser Beams */}
              <LaserBeam
                segments={beamSegments}
                cellSize={cellSize}
                boardSize={boardSize}
              />

              {/* Layer 2: Level Objects */}
              {renderedObjects}
            </Canvas>

            {/* Level Completion Overlay */}
            {levelCompleted && (
              <View style={styles.completionOverlay}>
                <Text style={styles.completionText}>✓ LEVEL COMPLETE</Text>
              </View>
            )}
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
  completionOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  completionText: {
    color: '#00E676',
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});
