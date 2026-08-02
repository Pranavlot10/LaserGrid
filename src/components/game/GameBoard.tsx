import React, { useState } from 'react';
import { LayoutChangeEvent, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Canvas, Line, Rect } from '@shopify/react-native-skia';
import Svg, { Path } from 'react-native-svg';
import { calculateLaserPath } from '../../engine/LaserEngine';
import { LaserSourceObject, Level, MirrorObject, TargetObject } from '../../types/level';
import { LaserBeam } from './objects/LaserBeam';
import { LaserSource } from './objects/LaserSource';
import { Mirror } from './objects/Mirror';
import { Target } from './objects/Target';
import { Wall } from './objects/Wall';

export interface GameBoardProps {
  /**
   * Active level data model containing grid size and object placement.
   */
  level: Level;

  /**
   * Callback triggered when the level completed state transitions to true.
   */
  onLevelCompleted?: (levelId: string) => void;

  /**
   * Callback triggered when player taps Next Level button upon level completion.
   */
  onNextLevel?: () => void;

  /**
   * Callback triggered to restart current level.
   */
  onRestartLevel?: () => void;

  /**
   * Callback triggered when player completes the final level and returns to main menu.
   */
  onReturnToMenu?: () => void;

  /**
   * Whether the active level is the final level in progression.
   */
  isLastLevel?: boolean;

  /**
   * Padding (in dp) around the game board relative to outer container.
   * Default is 20.
   */
  boardPadding?: number;

  /**
   * Color of grid lines.
   * Default is 'rgba(255, 255, 255, 0.08)'.
   */
  gridColor?: string;

  /**
   * Thickness of grid lines (in dp).
   * Default is 1.
   */
  lineThickness?: number;
}

/**
 * GameBoard Component
 * Pure rendering component receiving a Level object and displaying board state, objects, laser paths, and completion UI.
 */
export const GameBoard: React.FC<GameBoardProps> = ({
  level,
  onLevelCompleted,
  onNextLevel,
  onReturnToMenu,
  isLastLevel = false,
  boardPadding = 20,
  gridColor = 'rgba(255, 255, 255, 0.08)',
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

  // Handle layout measurements of parent container (ignore sub-pixel noise < 1dp)
  const handleLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (
      Math.abs(width - containerDimensions.width) > 1 ||
      Math.abs(height - containerDimensions.height) > 1
    ) {
      setContainerDimensions({ width: Math.floor(width), height: Math.floor(height) });
    }
  };

  const { width: containerWidth, height: containerHeight } = containerDimensions;

  // Sizing Calculations driven by level.gridSize and measured container:
  const gridSize = level.gridSize;
  const availableWidth = Math.max(0, containerWidth - boardPadding * 2);
  const availableHeight = Math.max(0, containerHeight - boardPadding * 2);

  // Maximum allowed board size cap (e.g. 600dp) to prevent uncomfortably huge grid cells on large tablet displays
  const maxBoardCap = 600;
  const boardSize = Math.floor(Math.min(availableWidth, availableHeight, maxBoardCap));
  const cellSize = gridSize > 0 ? boardSize / gridSize : 0;

  // Touch Gesture Detection (memoized to prevent gesture rebuilds on every render cycle):
  const tapGesture = React.useMemo(() => {
    return Gesture.Tap()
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
  }, [cellSize, gridSize, level.objects]);

  // Calculate laser path, target activation map, and overall level completion state using LaserEngine
  // Memoized so that physics calculation runs ONLY when level object reference or mirrorRotations change.
  const { segments: beamSegments, targetHitMap, levelCompleted } = React.useMemo(() => {
    return calculateLaserPath({
      level,
      mirrorRotations,
    });
  }, [level, mirrorRotations]);

  // Notify parent level completion on transition (levelCompleted === true)
  React.useEffect(() => {
    if (levelCompleted && onLevelCompleted) {
      onLevelCompleted(level.id);
    }
  }, [levelCompleted, level.id, onLevelCompleted]);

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

    if (obj.type === 'wall') {
      return (
        <Wall
          key={obj.id}
          row={obj.row}
          col={obj.col}
          cellSize={cellSize}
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
          <View style={[boardStyle, styles.glassBoardCard]}>
            <Canvas style={styles.canvas}>
              {/* Outer Border Rect */}
              <Rect
                x={0}
                y={0}
                width={boardSize}
                height={boardSize}
                color="rgba(255, 255, 255, 0.12)"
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

            {/* Level Completion Overlay matching concept-b-gameplay.png */}
            {levelCompleted && (
              <View style={styles.completionOverlay}>
                {/* Solid Cyan Check Badge */}
                <View style={styles.checkBadge}>
                  <Svg width={28} height={28} viewBox="0 0 24 24" fill="#101415">
                    <Path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </Svg>
                </View>

                {/* Victory Headline */}
                <Text style={styles.completionTitle}>
                  {isLastLevel ? 'ALL MISSIONS COMPLETE' : 'LEVEL COMPLETE'}
                </Text>

                {/* Action Buttons */}
                <View style={styles.overlayButtons}>
                  {isLastLevel ? (
                    onReturnToMenu && (
                      <TouchableOpacity
                        style={styles.primaryOverlayBtn}
                        onPress={onReturnToMenu}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.primaryOverlayBtnText}>MAIN MENU</Text>
                      </TouchableOpacity>
                    )
                  ) : (
                    <>
                      {onNextLevel && (
                        <TouchableOpacity
                          style={styles.primaryOverlayBtn}
                          onPress={onNextLevel}
                          activeOpacity={0.8}
                        >
                          <Text style={styles.primaryOverlayBtnText}>NEXT LEVEL</Text>
                        </TouchableOpacity>
                      )}

                      {onReturnToMenu && (
                        <TouchableOpacity
                          style={styles.secondaryOverlayBtn}
                          onPress={onReturnToMenu}
                          activeOpacity={0.8}
                        >
                          <Text style={styles.secondaryOverlayBtnText}>RETURN TO MENU</Text>
                        </TouchableOpacity>
                      )}
                    </>
                  )}
                </View>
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
  glassBoardCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(16, 20, 21, 0.6)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  canvas: {
    flex: 1,
  },
  completionOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(16, 20, 21, 0.90)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
    padding: 24,
    gap: 16,
  },
  checkBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3cddc7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#3cddc7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 6,
  },
  completionTitle: {
    color: '#E0E3E5',
    fontSize: 20,
    fontWeight: '300',
    letterSpacing: 4,
    textAlign: 'center',
    marginBottom: 12,
  },
  overlayButtons: {
    width: '100%',
    maxWidth: 240,
    gap: 12,
    alignItems: 'center',
  },
  primaryOverlayBtn: {
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: '#44e2cd',
    backgroundColor: 'rgba(68, 226, 205, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#44e2cd',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  primaryOverlayBtnText: {
    color: '#44e2cd',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 3,
  },
  secondaryOverlayBtn: {
    width: '100%',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryOverlayBtnText: {
    color: '#909097',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
  },
});
