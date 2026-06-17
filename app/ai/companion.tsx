import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AICompanionScreen() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const askAI = async () => {
    try {
      setResponse("Thinking...");

      const res = await fetch("http://192.168.29.206:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await res.json();

      console.log("FULL RESPONSE:", data);

      setResponse(
        data.response || data.message || JSON.stringify(data, null, 2),
      );
    } catch (error) {
      console.log(error);
      setResponse("Connection Failed");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>AI Health Companion</Text>

      <TextInput
        style={styles.input}
        placeholder="Ask a health question..."
        placeholderTextColor="#999"
        value={message}
        onChangeText={setMessage}
      />

      <TouchableOpacity style={styles.button} onPress={askAI}>
        <Text style={styles.buttonText}>Ask AI</Text>
      </TouchableOpacity>

      <View style={styles.responseBox}>
        <Text style={styles.responseText}>{response}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#0F172A",
  },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 20,
  },
  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
  },
  button: {
    backgroundColor: "#22C55E",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  responseBox: {
    marginTop: 20,
    backgroundColor: "#1E293B",
    padding: 15,
    borderRadius: 10,
  },
  responseText: {
    color: "white",
    fontSize: 16,
  },
});
