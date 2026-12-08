
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function WelcomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to SkillLink</Text>

            <Text style={styles.subtitle}>
                Find the right services for your needs
            </Text>

            <Text style={styles.heading}>
                Continue as:
            </Text>
            <Pressable
                style={styles.button}
                onPress={() =>
                    router.push({
                        pathname: "/(auth)/sign-in",
                        params: { role: "Customer" }
                    })
                }
            >
                <Text style={styles.buttonText}>Customer</Text>
            </Pressable>
            <Pressable
                style={styles.button}
                onPress={() =>
                    router.push({
                        pathname: "/(auth)/sign-in",
                        params: { role: "Worker" }
                    })
                }
            >
                <Text style={styles.buttonText}>Worker</Text>
            </Pressable>
            <Pressable
                style={styles.button}
                onPress={() =>
                    router.push("/(auth)/admin-login")
                }
            >
                <Text style={styles.buttonText}>Admin</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F7F5EF",
        padding: 25
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#183B32",
        marginBottom: 10
    },

    subtitle: {
        fontSize: 15,
        color: "#555",
        marginBottom: 40
    },

    heading: {
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 20
    },

    button: {
        backgroundColor: "#183B32",
        padding: 16,
        borderRadius: 10,
        width: "100%",
        alignItems: "center",
        marginBottom: 15
    },

    buttonText: {
        color: "white",
        fontSize: 17,
        fontWeight: "bold"
    }
});
