import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SleepScreen() {
  const [hours, setHours] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>😴 Sleep Tracker</Text>

      <Text style={styles.counter}>{hours} Hours</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setHours(hours + 1)}
      >
        <Text style={styles.buttonText}>+ Add Hour</Text>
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
  },
  title: {
    color: "white",
    fontSize: 28,
    marginBottom: 20,
  },
  counter: {
    color: "#22C55E",
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#22C55E",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
