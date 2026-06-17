import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HydrationScreen() {
  const [glasses, setGlasses] = useState(0);

  useEffect(() => {
    loadWater();
  }, []);

  const loadWater = async () => {
    try {
      const saved = await AsyncStorage.getItem("water");
      console.log("Loaded:", saved);

      if (saved !== null) {
        setGlasses(Number(saved));
      }
    } catch (error) {
      console.log("Load Error:", error);
    }
  };

  const addWater = async () => {
    try {
      const newValue = glasses + 1;

      setGlasses(newValue);

      await AsyncStorage.setItem("water", String(newValue));

      console.log("Saved:", newValue);
    } catch (error) {
      console.log("Save Error:", error);
    }
  };

  const resetWater = async () => {
    try {
      setGlasses(0);
      await AsyncStorage.setItem("water", "0");
    } catch (error) {
      console.log("Reset Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💧 Hydration Tracker</Text>

      <Text style={styles.counter}>{glasses}</Text>

      <Text style={styles.subtitle}>Glasses of Water</Text>

      <TouchableOpacity style={styles.button} onPress={addWater}>
        <Text style={styles.buttonText}>+ Add Water</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.resetButton]}
        onPress={resetWater}
      >
        <Text style={styles.buttonText}>Reset</Text>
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
    padding: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 30,
  },

  counter: {
    color: "#22C55E",
    fontSize: 60,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#CBD5E1",
    fontSize: 18,
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#22C55E",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  resetButton: {
    backgroundColor: "#EF4444",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
