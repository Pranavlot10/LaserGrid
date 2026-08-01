import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Line, Circle, Path } from 'react-native-svg';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { levels } from '../levels';
import { GameProgressStorage, GameProgress } from '../storage/GameProgressStorage';

type Props = NativeStackScreenProps<RootStackParamList, 'LevelSelect'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const LevelSelectScreen: React.FC<Props> = ({ navigation }) => {
  const [progress, setProgress] = useState<GameProgress>({
    completedLevelIds: [],
    highestUnlockedLevelIndex: 0,
  });

  // Reload progress whenever screen comes into focus
  useFocusEffect(
    useCallback(() => {
      const currentProgress = GameProgressStorage.getProgress();
      setProgress(currentProgress);
    }, [])
  );

  const handleSelectLevel = (levelId: string, isUnlocked: boolean) => {
    if (!isUnlocked) {
      return;
    }
    navigation.navigate('Game', { initialLevelId: levelId });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Engineering Grid & Dot Matrix Background */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height="100%">
          {/* Vertical Grid Lines */}
          {Array.from({ length: Math.ceil(SCREEN_WIDTH / 40) + 1 }).map((_, i) => (
            <Line
              key={`v-${i}`}
              x1={i * 40}
              y1="0"
              x2={i * 40}
              y2="100%"
              stroke="#909097"
              strokeOpacity={0.06}
              strokeWidth={1}
            />
          ))}
          {/* Horizontal Grid Lines */}
          {Array.from({ length: 25 }).map((_, i) => (
            <Line
              key={`h-${i}`}
              x1="0"
              y1={i * 40}
              x2="100%"
              y2={i * 40}
              stroke="#909097"
              strokeOpacity={0.06}
              strokeWidth={1}
            />
          ))}
          {/* Grid Dots */}
          {Array.from({ length: Math.ceil(SCREEN_WIDTH / 40) + 1 }).flatMap((_col, ix) =>
            Array.from({ length: 25 }).map((_row, iy) => (
              <Circle
                key={`d-${ix}-${iy}`}
                cx={ix * 40}
                cy={iy * 40}
                r={1.2}
                fill="#909097"
                fillOpacity={0.2}
              />
            ))
          )}
        </Svg>
      </View>

      {/* Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('MainMenu')}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="#3cddc7">
            <Path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </Svg>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>LEVEL SELECT</Text>

        <View style={styles.headerRightSpacer} />
      </View>

      {/* Level Cards Grid */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.gridContainer}>
          {levels.map((level, index) => {
            const isCompleted = progress.completedLevelIds.includes(level.id);
            const isUnlocked = index <= progress.highestUnlockedLevelIndex;
            const levelNumStr = (index + 1).toString().padStart(2, '0');

            return (
              <TouchableOpacity
                key={level.id}
                style={[
                  styles.levelCard,
                  isUnlocked ? styles.cardUnlocked : styles.cardLocked,
                  isCompleted && styles.cardCompleted,
                ]}
                activeOpacity={isUnlocked ? 0.75 : 1.0}
                onPress={() => handleSelectLevel(level.id, isUnlocked)}
              >
                {isUnlocked ? (
                  <>
                    <Text
                      style={[
                        styles.levelNumberText,
                        isCompleted
                          ? styles.levelNumberCompleted
                          : styles.levelNumberUnlocked,
                      ]}
                    >
                      {levelNumStr}
                    </Text>

                    {isCompleted ? (
                      <View style={styles.badgeContainer}>
                        <Svg width={16} height={16} viewBox="0 0 24 24" fill="#00E676">
                          <Path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                        </Svg>
                        <Text style={styles.completedLabel}>DONE</Text>
                      </View>
                    ) : (
                      <Text style={styles.unlockedLabel}>READY</Text>
                    )}
                  </>
                ) : (
                  <>
                    <Svg width={22} height={22} viewBox="0 0 24 24" fill="#64748B">
                      <Path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                    </Svg>
                    <Text style={styles.lockedLabel}>LOCKED</Text>
                  </>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101415',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
  },
  backBtn: {
    padding: 8,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#E0E3E5',
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 4,
  },
  headerRightSpacer: {
    width: 40,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 8,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'flex-start',
  },
  levelCard: {
    width: (SCREEN_WIDTH - 48 - 32) / 3,
    height: (SCREEN_WIDTH - 48 - 32) / 3,
    borderWidth: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  cardUnlocked: {
    borderColor: '#3cddc7',
    backgroundColor: 'rgba(60, 221, 199, 0.05)',
  },
  cardCompleted: {
    borderColor: 'rgba(0, 230, 118, 0.5)',
    backgroundColor: 'rgba(0, 230, 118, 0.06)',
  },
  cardLocked: {
    borderColor: 'rgba(100, 116, 139, 0.2)',
    backgroundColor: 'rgba(30, 41, 59, 0.2)',
  },
  levelNumberText: {
    fontSize: 22,
    fontWeight: '300',
    letterSpacing: 1,
  },
  levelNumberUnlocked: {
    color: '#3cddc7',
  },
  levelNumberCompleted: {
    color: '#00E676',
  },
  unlockedLabel: {
    marginTop: 4,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: '#3cddc7',
    opacity: 0.8,
  },
  completedLabel: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: '#00E676',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  lockedLabel: {
    marginTop: 6,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: '#64748B',
  },
});

export default LevelSelectScreen;
