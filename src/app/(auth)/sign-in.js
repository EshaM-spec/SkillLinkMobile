
import { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { AuthContext } from "../../context/authContext";

export default function SignInScreen() {
  const { role } = useLocalSearchParams();
  const { signIn } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignIn() {
    try {
      await signIn(email, password, role);

      Alert.alert("Success", "Login successful!");
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <Text style={styles.subtitle}>
        Continue as {role}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#8A9F91"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#8A9F91"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={handleSignIn}>
        <Text style={styles.buttonText}>Sign In</Text>
      </Pressable>

      <Pressable
        onPress={() =>
          router.push({
            pathname: "/(auth)/register",
            params: { role }
          })
        }
      >
        <Text style={styles.link}>
          Don't have an account? Register
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#F7F5EF"
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#183B32",
    textAlign: "center",
    marginBottom: 10
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#555"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15
  },

  button: {
    backgroundColor: "#183B32",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold"
  },

  link: {
    color: "#183B32",
    textAlign: "center",
    marginTop: 20,
    fontSize: 15
  }
});
