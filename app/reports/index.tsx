import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ReportsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>📊 Health Report</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>💧 Hydration</Text>
        <Text style={styles.cardText}>
          Keep drinking at least 8 glasses daily.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>😴 Sleep</Text>
        <Text style={styles.cardText}>Aim for 7–9 hours of quality sleep.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🥗 Nutrition</Text>
        <Text style={styles.cardText}>
          Maintain balanced meals throughout the day.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>✅ Habits</Text>
        <Text style={styles.cardText}>
          Consistency is more important than perfection.
        </Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Aurora AI suggests maintaining hydration, sleep, nutrition, and
          positive habits for overall wellbeing.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0F172A",
    padding: 20,
  },

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "700",
    marginTop: 40,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#1E293B",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },

  cardTitle: {
    color: "#22C55E",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  cardText: {
    color: "white",
  },

  summary: {
    backgroundColor: "#22C55E",
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
  },

  summaryText: {
    color: "white",
    fontWeight: "bold",
  },
});
