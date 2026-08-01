import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { LevelManager } from '../game/LevelManager';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Game'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const GameScreen: React.FC<Props> = ({ route, navigation }) => {
  const initialLevelId = route.params?.initialLevelId;

  return (
    <SafeAreaView style={styles.container}>
      {/* Background Dot Grid */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height="100%">
          {Array.from({ length: Math.ceil(SCREEN_WIDTH / 40) + 1 }).flatMap((_col, ix) =>
            Array.from({ length: 25 }).map((_row, iy) => (
              <Circle
                key={`g-dot-${ix}-${iy}`}
                cx={ix * 40}
                cy={iy * 40}
                r={1.2}
                fill="#ffffff"
                fillOpacity={0.06}
              />
            ))
          )}
        </Svg>
      </View>

      <LevelManager
        initialLevelId={initialLevelId}
        onReturnToMenu={() => navigation.navigate('MainMenu')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101415',
  },
});
