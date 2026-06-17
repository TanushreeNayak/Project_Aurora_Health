import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>AURORA</Text>

      <Text style={styles.title}>Understand yourself better every day.</Text>

      <Text style={styles.subtitle}>
        Track hydration, sleep, habits and nutrition with your personal AI
        health companion.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/onboarding")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  logo: {
    color: "#22C55E",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  subtitle: {
    color: "#CBD5E1",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#22C55E",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 14,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
