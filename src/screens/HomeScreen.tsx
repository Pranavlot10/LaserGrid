import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LevelManager } from '../game/LevelManager';

export const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <LevelManager />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
