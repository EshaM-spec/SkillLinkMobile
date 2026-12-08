
import { useContext } from "react";
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    ScrollView
} from "react-native";
import { useRouter } from "expo-router";
import { AuthContext } from "../../context/authContext";

export default function AdminProfile() {
    const { user, signOut } = useContext(AuthContext);
    const router = useRouter();

    async function handleLogout() {
        try {
            await signOut();
            router.replace("/(auth)");
        } catch (error) {
            console.log("Logout error:", error);
        }
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>A</Text>
                </View>

                <Text style={styles.name}>
                    {user?.name || "SkillLink Admin"}
                </Text>

                <Text style={styles.role}>Administrator</Text>
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.sectionTitle}>
                    Account Information
                </Text>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Full Name</Text>
                    <Text style={styles.value}>
                        {user?.name || "SkillLink Admin"}
                    </Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Email Address</Text>
                    <Text style={styles.value}>
                        {user?.email || "admin@skilllink.com"}
                    </Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Account Type</Text>
                    <Text style={styles.value}>Admin</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Account Status</Text>
                    <Text style={styles.activeStatus}>Active</Text>
                </View>
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.sectionTitle}>
                    Administration
                </Text>

                <Text style={styles.description}>
                    Manage service provider applications and
                    monitor approval requests through the
                    SkillLink Admin Dashboard.
                </Text>
            </View>

            <Pressable
                style={styles.logoutButton}
                onPress={handleLogout}
            >
                <Text style={styles.logoutText}>Logout</Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F5EF"
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40
    },
    header: {
        backgroundColor: "#183B32",
        borderRadius: 15,
        alignItems: "center",
        padding: 25,
        marginBottom: 20
    },
    avatar: {
        width: 85,
        height: 85,
        borderRadius: 45,
        backgroundColor: "#DCE9D8",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12
    },
    avatarText: {
        fontSize: 35,
        fontWeight: "bold",
        color: "#183B32"
    },
    name: {
        fontSize: 23,
        fontWeight: "bold",
        color: "white"
    },
    role: {
        color: "#DCE9D8",
        fontSize: 15,
        marginTop: 6
    },
    infoCard: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 18,
        marginBottom: 18,
        elevation: 2
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#183B32",
        marginBottom: 15
    },
    infoRow: {
        marginBottom: 15
    },
    label: {
        fontSize: 13,
        color: "#777",
        marginBottom: 5
    },
    value: {
        fontSize: 15,
        fontWeight: "600",
        color: "#333"
    },
    activeStatus: {
        color: "#267343",
        fontWeight: "bold",
        fontSize: 15
    },
    description: {
        color: "#666",
        fontSize: 14,
        lineHeight: 21
    },
    logoutButton: {
        backgroundColor: "#B83232",
        padding: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 5
    },
    logoutText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold"
    }
});
