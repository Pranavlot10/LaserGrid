import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Line } from 'react-native-svg';
import { LevelManager } from '../game/LevelManager';
import { RootStackParamList } from '../navigation/types';

const dotGridPattern = require('../assets/backgrounds/dot-grid.png');

type Props = NativeStackScreenProps<RootStackParamList, 'Game'>;

export const GameScreen: React.FC<Props> = ({ route, navigation }) => {
  const initialLevelId = route.params?.initialLevelId;

  return (
    <SafeAreaView style={styles.container}>
      {/* Background Grid */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Image
          source={dotGridPattern}
          style={StyleSheet.absoluteFill}
          resizeMode="repeat"
        />
        <Svg width="100%" height="100%">
          {Array.from({ length: 11 }).map((_, i) => (
            <Line
              key={`g-v-${i}`}
              x1={i * 40}
              y1="0"
              x2={i * 40}
              y2="100%"
              stroke="#ffffff"
              strokeOpacity={0.03}
              strokeWidth={1}
            />
          ))}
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
