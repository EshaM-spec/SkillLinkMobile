
import { useState, useContext } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
    Alert
} from "react-native";
import { useRouter } from "expo-router";
import { AuthContext } from "../../context/authContext";

export default function AdminLogin() {
    const router = useRouter();
    const { signIn } = useContext(AuthContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin() {
        try {
            await signIn(email, password, "Admin");
            router.replace("/(admin-tabs)/home");
        } catch (error) {
            Alert.alert("Login Failed", error.message);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Admin Login</Text>

            <TextInput
                style={styles.input}
                placeholder="Admin Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <Pressable style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login as Admin</Text>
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
        fontSize: 28,
        fontWeight: "bold",
        color: "#183B32",
        textAlign: "center",
        marginBottom: 35
    },
    input: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: "#ddd"
    },
    button: {
        backgroundColor: "#183B32",
        padding: 16,
        borderRadius: 10,
        alignItems: "center"
    },
    buttonText: {
        color: "white",
        fontSize: 17,
        fontWeight: "bold"
    }
});
