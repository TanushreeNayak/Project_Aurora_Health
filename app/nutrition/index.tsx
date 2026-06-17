import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function NutritionScreen() {
  const [calories, setCalories] = useState("");
  const [savedCalories, setSavedCalories] = useState("");

  useEffect(() => {
    loadNutrition();
  }, []);

  const loadNutrition = async () => {
    try {
      const data = await AsyncStorage.getItem("calories");
      if (data) setSavedCalories(data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveNutrition = async () => {
    try {
      await AsyncStorage.setItem("calories", calories);
      setSavedCalories(calories);
      setCalories("");
    } catch (error) {
      console.log(error);
    }
  };

  const progress = Math.min((Number(savedCalories || 0) / 2000) * 100, 100);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🥗 Nutrition Tracker</Text>

      <TextInput
        style={styles.input}
        placeholder="Calories consumed today"
        placeholderTextColor="#94A3B8"
        keyboardType="numeric"
        value={calories}
        onChangeText={setCalories}
      />

      <TouchableOpacity style={styles.button} onPress={saveNutrition}>
        <Text style={styles.buttonText}>Save Calories</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Calories</Text>

        <Text style={styles.value}>{savedCalories || 0} kcal</Text>

        <Text style={styles.goal}>Goal: 2000 kcal</Text>

        <Text style={styles.progress}>Progress: {progress.toFixed(0)}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 30,
  },
  input: {
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#22C55E",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#1E293B",
    marginTop: 30,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
  },
  cardTitle: {
    color: "#CBD5E1",
    fontSize: 18,
  },
  value: {
    color: "#22C55E",
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 10,
  },
  goal: {
    color: "#FFFFFF",
    marginTop: 10,
  },
  progress: {
    color: "#FACC15",
    marginTop: 5,
    fontSize: 16,
  },
});
