import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GameBoard } from '../components/game/GameBoard';
import { levels } from '../levels';
import { Level } from '../types/level';

export interface LevelManagerProps {
  /**
   * Optional custom levels array. Defaults to game levels list.
   */
  levelList?: Level[];
}

/**
 * LevelManager Component
 * Manages level progression state, current level index, level transitions, and restarts.
 */
export const LevelManager: React.FC<LevelManagerProps> = ({
  levelList = levels,
}) => {
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(0);

  const currentLevel = levelList[currentLevelIndex] ?? levelList[0];
  const isLastLevel = currentLevelIndex === levelList.length - 1;

  const nextLevel = () => {
    if (currentLevelIndex < levelList.length - 1) {
      setCurrentLevelIndex((prev) => prev + 1);
    }
  };

  const restartLevel = () => {
    // Re-setting state or key forces fresh level re-mount
    setCurrentLevelIndex((prev) => prev);
  };

  return (
    <View style={styles.container}>
      {/* Header bar displaying active Level Name */}
      <View style={styles.header}>
        <Text style={styles.levelTitle}>{currentLevel.name}</Text>
      </View>

      {/* Render GameBoard with current level model */}
      <GameBoard
        key={currentLevel.id}
        level={currentLevel}
        onNextLevel={nextLevel}
        onRestartLevel={restartLevel}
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
    paddingTop: 12,
    paddingBottom: 8,
    alignItems: 'center',
  },
  levelTitle: {
    color: '#00E5FF',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
});
