import { StatusBar } from "expo-status-bar";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from "react-native-reanimated";

export default function App() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const translateX = useSharedValue(0);

  const rnStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }, { scale: scale.value }],
      opacity: opacity.value,
    };
  });

  function handlePanic() {
    translateX.value = withRepeat(
      withTiming(-10, { duration: 40 }),
      8,
      true,
      () => {
        translateX.value = withSpring(0);
      },
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <Animated.View
        onTouchStart={() => {
          scale.value = withTiming(0.9);
          opacity.value = withTiming(0.7);
        }}
        onTouchEnd={() => {
          scale.value = withSpring(1, { damping: 4, stiffness: 200 });
          opacity.value = withTiming(1);
        }}
        style={[styles.card, rnStyle]}>
        <Text style={styles.emoji}>🚨</Text>
      </Animated.View>

      <Pressable style={styles.panicButton} onPress={handlePanic}>
        <Text style={styles.panicLabel}>PANIC</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#1a1a2e",
    alignItems: "center",
    justifyContent: "center",
    gap: 32,
  },
  card: {
    width: 200,
    height: 200,
    backgroundColor: "#16213e",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#e94560",
    shadowColor: "#e94560",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  emoji: {
    fontSize: 80,
  },
  panicButton: {
    backgroundColor: "#e94560",
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: "#e94560",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  panicLabel: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 4,
  },
});
