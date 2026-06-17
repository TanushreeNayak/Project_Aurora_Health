import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HabitsScreen() {
  const [habits, setHabits] = useState([
    { id: 1, name: "Exercise", completed: false },
    { id: 2, name: "Read 10 Pages", completed: false },
    { id: 3, name: "Meditate", completed: false },
    { id: 4, name: "Drink Water", completed: false },
  ]);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const saved = await AsyncStorage.getItem("habits");
      if (saved) {
        setHabits(JSON.parse(saved));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const toggleHabit = async (id: number) => {
    const updated = habits.map((habit) =>
      habit.id === id ? { ...habit, completed: !habit.completed } : habit,
    );

    setHabits(updated);
    await AsyncStorage.setItem("habits", JSON.stringify(updated));
  };

  const completedCount = habits.filter((habit) => habit.completed).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✅ Habits Tracker</Text>

      <Text style={styles.progress}>
        {completedCount} / {habits.length} Completed
      </Text>

      {habits.map((habit) => (
        <TouchableOpacity
          key={habit.id}
          style={styles.habitCard}
          onPress={() => toggleHabit(habit.id)}
        >
          <Text style={styles.habitText}>
            {habit.completed ? "☑️" : "⬜"} {habit.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 20,
    paddingTop: 60,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 10,
  },

  progress: {
    color: "#22C55E",
    fontSize: 18,
    marginBottom: 25,
  },

  habitCard: {
    backgroundColor: "#1E293B",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },

  habitText: {
    color: "#FFFFFF",
    fontSize: 18,
  },
});
