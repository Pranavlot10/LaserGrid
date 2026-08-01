import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/ui/Button';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'About'>;

export const AboutScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Title & Version */}
        <View style={styles.header}>
          <Text style={styles.title}>LASER GRID</Text>
          <Text style={styles.version}>VERSION v0.5.0</Text>
        </View>

        {/* Info Cards Container */}
        <View style={styles.cardContainer}>
          {/* Game Description */}
          <View style={styles.card}>
            <Text style={styles.cardHeader}>DESCRIPTION</Text>
            <Text style={styles.cardBody}>
              A high-precision laser reflection puzzle game built with React Native and React Native Skia.
            </Text>
          </View>

          {/* Controls */}
          <View style={styles.card}>
            <Text style={styles.cardHeader}>CONTROLS</Text>
            <Text style={styles.cardBody}>
              Tap any rotatable mirror on the board to turn it 90° clockwise. Orient all mirrors correctly to direct the laser beam to illuminate every energy target receiver.
            </Text>
          </View>

          {/* Credits */}
          <View style={styles.card}>
            <Text style={styles.cardHeader}>CREDITS</Text>
            <Text style={styles.cardBody}>
              Engineered with React Native, React Native Skia, React Native Gesture Handler, and React Navigation.
            </Text>
          </View>
        </View>

        {/* Back Action */}
        <View style={styles.buttonContainer}>
          <Button
            title="BACK TO MENU"
            variant="outline"
            onPress={() => navigation.goBack()}
          />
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingVertical: 32,
  },
  header: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  title: {
    color: '#E0E3E5',
    fontSize: 32,
    fontWeight: '300',
    letterSpacing: 4,
  },
  version: {
    color: '#44E2CD',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 2,
    marginTop: 6,
  },
  cardContainer: {
    width: '100%',
    marginVertical: 16,
  },
  card: {
    backgroundColor: '#191C1E',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#272A2C',
    padding: 18,
    marginBottom: 16,
  },
  cardHeader: {
    color: '#E2C62D',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
  },
  cardBody: {
    color: '#C6C6CD',
    fontSize: 14,
    lineHeight: 22,
    letterSpacing: 0.3,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 16,
  },
});
