import { View, TextInput } from "react-native";

export default function App() {
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [operator, setOperator] = useState("");
  const [result, setResult] = useState("");
  return (
    <View>
      <TextInput placeholder='Enter number' keyboardType='numeric' />
    </View>
  );
}
