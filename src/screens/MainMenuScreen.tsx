import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Line, Circle, Path } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
  withSpring,
} from 'react-native-reanimated';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'MainMenu'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const MainMenuScreen: React.FC<Props> = ({ navigation }) => {
  // Animation shared values for laser pulses
  const pulseV1Progress = useSharedValue(0);
  const pulseHProgress = useSharedValue(0);
  const pulseV2Progress = useSharedValue(0);
  const targetScale = useSharedValue(1);

  // Button scale for press feedback
  const playButtonScale = useSharedValue(1);

  useEffect(() => {
    // Laser pulse 1 (Emitter to Mirror 1: Down 120px)
    pulseV1Progress.value = withRepeat(
      withTiming(1, { duration: 1800, easing: Easing.linear }),
      -1,
      false
    );

    // Laser pulse 2 (Mirror 1 to Mirror 2: Right 120px)
    pulseHProgress.value = withRepeat(
      withTiming(1, { duration: 1800, easing: Easing.linear }),
      -1,
      false
    );

    // Laser pulse 3 (Mirror 2 to Target Node: Down 160px)
    pulseV2Progress.value = withRepeat(
      withTiming(1, { duration: 2200, easing: Easing.linear }),
      -1,
      false
    );

    // Target Node pulsating glow
    targetScale.value = withRepeat(
      withTiming(1.25, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [pulseHProgress, pulseV1Progress, pulseV2Progress, targetScale]);

  const animatedPulseV1Style = useAnimatedStyle(() => ({
    transform: [{ translateY: pulseV1Progress.value * 100 - 30 }],
    opacity: pulseV1Progress.value > 0.1 && pulseV1Progress.value < 0.9 ? 1 : 0.4,
  }));

  const animatedPulseHStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: pulseHProgress.value * 100 - 30 }],
    opacity: pulseHProgress.value > 0.1 && pulseHProgress.value < 0.9 ? 1 : 0.4,
  }));

  const animatedPulseV2Style = useAnimatedStyle(() => ({
    transform: [{ translateY: pulseV2Progress.value * 140 - 30 }],
    opacity: pulseV2Progress.value > 0.1 && pulseV2Progress.value < 0.9 ? 1 : 0.4,
  }));

  const animatedTargetStyle = useAnimatedStyle(() => ({
    transform: [{ scale: targetScale.value }],
    opacity: 0.6 + (targetScale.value - 1) * 1.6,
  }));

  const animatedPlayButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: playButtonScale.value }],
  }));

  return (
    <SafeAreaView style={styles.container}>
      {/* Background Engineering Grid & Dots */}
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

      {/* Top App Bar Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
          {/* Grid View Icon */}
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="#3cddc7">
            <Path d="M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z" />
          </Svg>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
          {/* Settings Icon */}
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="#909097">
            <Path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
          </Svg>
        </TouchableOpacity>
      </View>

      {/* Main Content Area */}
      <View style={styles.content}>
        {/* Puzzle Hero Section */}
        <View style={styles.heroCanvas}>
          {/* Emitter (Top Center) */}
          <View style={styles.emitterBox}>
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="#44e2cd">
              <Path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
            </Svg>
          </View>

          {/* Laser Beam 1 (Vertical Down 120px) */}
          <View style={[styles.laserBeamV, styles.laserBeam1]}>
            <Animated.View style={[styles.laserPulseV, animatedPulseV1Style]} />
          </View>

          {/* Mirror 1 (Top 152, Left 160) */}
          <View style={[styles.mirrorContainer, styles.mirror1Container]}>
            <View style={[styles.mirrorBlade, styles.mirrorBlade45]} />
          </View>

          {/* Laser Beam 2 (Horizontal Right 120px) */}
          <View style={[styles.laserBeamH, styles.laserBeam2]}>
            <Animated.View style={[styles.laserPulseH, animatedPulseHStyle]} />
          </View>

          {/* Mirror 2 (Top 152, Left 280) */}
          <View style={[styles.mirrorContainer, styles.mirror2Container]}>
            <View style={[styles.mirrorBlade, styles.mirrorBladeNeg45]} />
          </View>

          {/* Laser Beam 3 (Vertical Down 140px) */}
          <View style={[styles.laserBeamV, styles.laserBeam3]}>
            <Animated.View style={[styles.laserPulseV, animatedPulseV2Style]} />
          </View>

          {/* Target Node (Top 312, Left 280) */}
          <View style={[styles.targetNodeContainer, styles.targetNodePos]}>
            <Animated.View style={[styles.targetNodeRing, animatedTargetStyle]} />
            <View style={styles.targetNodeCore} />
          </View>
        </View>

        {/* Menu Action Buttons */}
        <View style={styles.menuButtonsContainer}>
          {/* Title Integrated into Puzzle */}
          <View style={styles.titleContainer}>
            <Text style={styles.heroTitle} numberOfLines={1} adjustsFontSizeToFit>
              LASER GRID
            </Text>
          </View>

          {/* PLAY MISSION BUTTON */}
          <Animated.View style={[animatedPlayButtonStyle, styles.playButtonWrapper]}>
            <Pressable
              style={styles.playButton}
              onPressIn={() => {
                playButtonScale.value = withSpring(0.96);
              }}
              onPressOut={() => {
                playButtonScale.value = withSpring(1);
              }}
              onPress={() => navigation.navigate('Game')}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="#3cddc7">
                <Path d="M8 5v14l11-7z" />
              </Svg>
              <Text style={styles.playButtonText}>PLAY MISSION</Text>
            </Pressable>
          </Animated.View>

          {/* SECONDARY ACTIONS */}
          <View style={styles.secondaryActions}>
            <TouchableOpacity
              style={styles.secondaryBtn}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('LevelSelect')}
            >
              <Text style={styles.secondaryBtnText}>LEVEL ARCHIVE</Text>
            </TouchableOpacity>

            <View style={styles.rowButtons}>
              <TouchableOpacity style={[styles.secondaryBtn, styles.halfBtn]} activeOpacity={0.8}>
                <Text style={styles.subtleBtnText}>SETTINGS</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.secondaryBtn, styles.halfBtn]}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('About')}
              >
                <Text style={styles.subtleBtnText}>INTEL</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Navigation Dock */}
      <View style={styles.bottomDockContainer}>
        <View style={styles.glassDock}>
          {/* Destination 1: Play (Active) */}
          <TouchableOpacity style={[styles.dockItem, styles.dockItemActive]}>
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="#3cddc7">
              <Path d="M8 5v14l11-7z" />
            </Svg>
          </TouchableOpacity>

          {/* Destination 2: Levels */}
          <TouchableOpacity
            style={styles.dockItem}
            onPress={() => navigation.navigate('LevelSelect')}
          >
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="#909097">
              <Path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6s-.67-1.5-1.5-1.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z" />
            </Svg>
          </TouchableOpacity>

          {/* Destination 3: Settings */}
          <TouchableOpacity style={styles.dockItem}>
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="#909097">
              <Path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.21 19.53 10.56 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" />
            </Svg>
          </TouchableOpacity>

          {/* Destination 4: Info */}
          <TouchableOpacity
            style={styles.dockItem}
            onPress={() => navigation.navigate('About')}
          >
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="#909097">
              <Path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
            </Svg>
          </TouchableOpacity>
        </View>
      </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    zIndex: 50,
  },
  iconBtn: {
    padding: 8,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    paddingBottom: 72,
  },
  heroCanvas: {
    width: 320,
    height: 330,
    position: 'relative',
    alignItems: 'center',
  },
  emitterBox: {
    position: 'absolute',
    top: 0,
    left: 160 - 16,
    width: 32,
    height: 32,
    backgroundColor: '#323537',
    borderWidth: 1,
    borderColor: '#45464d',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  laserBeamV: {
    position: 'absolute',
    width: 2,
    backgroundColor: '#44e2cd',
    shadowColor: '#44e2cd',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
    elevation: 6,
    overflow: 'hidden',
    zIndex: 10,
  },
  laserPulseV: {
    position: 'absolute',
    width: '100%',
    height: 40,
    backgroundColor: '#FFFFFF',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  laserBeamH: {
    position: 'absolute',
    height: 2,
    backgroundColor: '#44e2cd',
    shadowColor: '#44e2cd',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
    elevation: 6,
    overflow: 'hidden',
    zIndex: 10,
  },
  laserPulseH: {
    position: 'absolute',
    height: '100%',
    width: 40,
    backgroundColor: '#FFFFFF',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  mirrorContainer: {
    position: 'absolute',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 15,
  },
  mirrorBlade: {
    width: 2,
    height: 32,
    backgroundColor: '#44e2cd',
    shadowColor: '#44e2cd',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 5,
  },
  laserBeam1: {
    top: 32,
    height: 120,
    left: 159,
  },
  mirror1Container: {
    top: 152,
    left: 140,
  },
  mirrorBlade45: {
    transform: [{ rotate: '45deg' }],
  },
  laserBeam2: {
    top: 171,
    left: 160,
    width: 120,
  },
  mirror2Container: {
    top: 152,
    left: 260,
  },
  mirrorBladeNeg45: {
    transform: [{ rotate: '-45deg' }],
  },
  laserBeam3: {
    top: 172,
    height: 140,
    left: 279,
  },
  targetNodeContainer: {
    position: 'absolute',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 15,
  },
  targetNodePos: {
    top: 292,
    left: 260,
  },
  targetNodeRing: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#44e2cd',
    shadowColor: '#44e2cd',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 6,
  },
  targetNodeCore: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#44e2cd',
  },
  titleContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '300',
    letterSpacing: 5,
    color: '#E0E3E5',
    textAlign: 'center',
    fontFamily: 'sans-serif-light',
    width: '100%',
  },
  menuButtonsContainer: {
    width: '100%',
    maxWidth: 300,
    gap: 16,
  },
  playButtonWrapper: {
    width: '100%',
  },
  playButton: {
    width: '100%',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: '#44e2cd',
    backgroundColor: 'rgba(68, 226, 205, 0.06)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: '#3cddc7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  playButtonText: {
    color: '#3cddc7',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 3,
  },
  secondaryActions: {
    width: '100%',
    gap: 10,
  },
  secondaryBtn: {
    width: '100%',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(144, 144, 151, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    color: '#909097',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 2,
  },
  rowButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  halfBtn: {
    flex: 1,
    borderColor: 'rgba(144, 144, 151, 0.2)',
  },
  subtleBtnText: {
    color: 'rgba(144, 144, 151, 0.6)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
  },
  bottomDockContainer: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 50,
  },
  glassDock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
    backgroundColor: 'rgba(16, 20, 21, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  dockItem: {
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dockItemActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#3cddc7',
    paddingBottom: 2,
  },
});

export default MainMenuScreen;

