import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function App() {
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (operator) => {
    const a = parseFloat(operand1);
    const b = parseFloat(operand2);
    if (isNaN(a) || isNaN(b)) {
      setResult("Invalid input");
      return;
    }
    switch (operator) {
      case "+":
        setResult(a + b);
        break;
      case "*":
        setResult(a * b);
        break;
      case "-":
        setResult(a - b);
        break;
      case "/":
        setResult(b !== 0 ? a / b : "Cannot divide by zero");
        break;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculator</Text>
      <TextInput
        style={styles.input}
        placeholder='Enter number'
        keyboardType='numeric'
        value={operand1}
        onChangeText={setOperand1}
      />
      <TextInput
        style={styles.input}
        placeholder='Enter number'
        keyboardType='numeric'
        value={operand2}
        onChangeText={setOperand2}
      />
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={() => calculate("+")}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => calculate("*")}>
          <Text style={styles.buttonText}>Multiply</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => calculate("-")}>
          <Text style={styles.buttonText}>Subtract</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => calculate("/")}>
          <Text style={styles.buttonText}>Divide</Text>
        </TouchableOpacity>
      </View>
      {result !== null && <Text style={styles.result}>Result: {result}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    padding: 24,
    paddingTop: 72,
    backgroundColor: "#f5f5f5",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },
  button: {
    flex: 1,
    backgroundColor: "#4a90e2",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  result: {
    marginTop: 24,
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 24,
  },
});
