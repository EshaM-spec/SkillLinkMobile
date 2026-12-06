
import { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { AuthContext } from "../../context/authContext";

export default function RegisterScreen() {
  const { role } = useLocalSearchParams();
  const { register } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");

  async function handleRegister() {
    if (!name || !email || !phone || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (role === "Worker" && !serviceCategory) {
      Alert.alert("Error", "Please enter your service category");
      return;
    }

    try {
      await register({
        name,
        email,
        phone,
        password,
        role,
        serviceCategory
      });

      Alert.alert("Success", "Account registered successfully!");

      router.replace({
        pathname: "/(auth)/sign-in",
        params: { role }
      });
    } catch (error) {
      Alert.alert("Registration Failed", error.message);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Create Account</Text>

        <Text style={styles.subtitle}>
          Register as {role}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#8A9F91"
          value={name}
          onChangeText={setName}
        />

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
          placeholder="Phone Number"
          placeholderTextColor="#8A9F91"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#8A9F91"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          placeholderTextColor="#8A9F91"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        {role === "Worker" && (
          <TextInput
            style={styles.input}
            placeholder="Service Category (e.g. Cleaning)"
            placeholderTextColor="#8A9F91"
            value={serviceCategory}
            onChangeText={setServiceCategory}
          />
        )}

        <Pressable style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Register</Text>
        </Pressable>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5EF"
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 25,
    paddingBottom: 50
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
    marginBottom: 25,
    color: "#555"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12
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
  }
});
