import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { GameBoard } from '../components/game/GameBoard';
import { levels } from '../levels';
import { GameProgressStorage } from '../storage/GameProgressStorage';
import { Level } from '../types/level';

export interface LevelManagerProps {
  /**
   * Optional custom levels array. Defaults to game levels list.
   */
  levelList?: Level[];

  /**
   * Optional initial level ID to start playing from.
   */
  initialLevelId?: string;

  /**
   * Callback triggered when returning to main menu.
   */
  onReturnToMenu?: () => void;
}

/**
 * LevelManager Component
 * Manages level progression state, current level index, level transitions, and restarts.
 */
export const LevelManager: React.FC<LevelManagerProps> = ({
  levelList = levels,
  initialLevelId,
  onReturnToMenu,
}) => {
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(() => {
    if (initialLevelId) {
      const idx = levelList.findIndex((l) => l.id === initialLevelId);
      if (idx !== -1) {
        return idx;
      }
    }
    const { highestUnlockedLevelIndex } = GameProgressStorage.getProgress();
    return Math.min(highestUnlockedLevelIndex, levelList.length - 1);
  });
  const [resetKey, setResetKey] = useState<number>(0);

  const currentLevel = levelList[currentLevelIndex] ?? levelList[0];
  const isLastLevel = currentLevelIndex === levelList.length - 1;

  const handleLevelCompleted = (levelId: string) => {
    GameProgressStorage.markLevelCompleted(levelId);
  };

  const nextLevel = () => {
    if (currentLevelIndex < levelList.length - 1) {
      setCurrentLevelIndex((prev) => prev + 1);
    }
  };

  const restartLevel = () => {
    setResetKey((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      {/* Top AppBar matching HTML header */}
      <View style={styles.header}>
        {/* Restart / Refresh Button */}
        <TouchableOpacity
          style={styles.iconBtn}
          activeOpacity={0.7}
          onPress={restartLevel}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="#44e2cd">
            <Path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
          </Svg>
        </TouchableOpacity>

        {/* Level Title */}
        <Text style={styles.levelTitle}>{currentLevel.name.toUpperCase()}</Text>

        {/* Pause / Return to Menu Button */}
        <TouchableOpacity
          style={styles.iconBtn}
          activeOpacity={0.7}
          onPress={onReturnToMenu}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="#44e2cd">
            <Path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
          </Svg>
        </TouchableOpacity>
      </View>

      {/* Render GameBoard with current level model */}
      <GameBoard
        key={`${currentLevel.id}-${resetKey}`}
        level={currentLevel}
        onLevelCompleted={handleLevelCompleted}
        onNextLevel={nextLevel}
        onRestartLevel={restartLevel}
        onReturnToMenu={onReturnToMenu}
        isLastLevel={isLastLevel}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 8,
    height: 56,
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelTitle: {
    color: '#44e2cd',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 3,
  },
});
