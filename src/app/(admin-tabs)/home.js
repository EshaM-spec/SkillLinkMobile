
import { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    Pressable,
    StyleSheet
} from "react-native";

const initialProviders = [
    {
        id: "1",
        name: "Ali Ahmed",
        email: "ali@gmail.com",
        phone: "03001234567",
        category: "Plumber",
        city: "Lahore",
        status: "Pending"
    },
    {
        id: "2",
        name: "Usman Khan",
        email: "usman@gmail.com",
        phone: "03111234567",
        category: "AC Technician",
        city: "Islamabad",
        status: "Pending"
    },
    {
        id: "3",
        name: "Hassan Raza",
        email: "hassan@gmail.com",
        phone: "03221234567",
        category: "Electrician",
        city: "Karachi",
        status: "Approved"
    },
    {
        id: "4",
        name: "Bilal Ahmed",
        email: "bilal@gmail.com",
        phone: "03331234567",
        category: "Painter",
        city: "Lahore",
        status: "Pending"
    },
    {
        id: "5",
        name: "Saad Ali",
        email: "saad@gmail.com",
        phone: "03441234567",
        category: "Carpenter",
        city: "Multan",
        status: "Rejected"
    }
];

export default function AdminHome() {
    const [providers, setProviders] = useState(initialProviders);

    function updateStatus(id, newStatus) {
        setProviders(previousProviders =>
            previousProviders.map(provider =>
                provider.id === id
                    ? { ...provider, status: newStatus }
                    : provider
            )
        );
    }

    const total = providers.length;
    const pending = providers.filter(p => p.status === "Pending").length;
    const approved = providers.filter(p => p.status === "Approved").length;
    const rejected = providers.filter(p => p.status === "Rejected").length;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.heading}>Admin Dashboard</Text>
                <Text style={styles.subtitle}>
                    Manage SkillLink service providers
                </Text>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{total}</Text>
                    <Text style={styles.statLabel}>Total</Text>
                </View>

                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{pending}</Text>
                    <Text style={styles.statLabel}>Pending</Text>
                </View>

                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{approved}</Text>
                    <Text style={styles.statLabel}>Approved</Text>
                </View>

                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{rejected}</Text>
                    <Text style={styles.statLabel}>Rejected</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>
                Service Provider Requests
            </Text>

            {providers.map(provider => (
                <View key={provider.id} style={styles.providerCard}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.providerName}>
                            {provider.name}
                        </Text>

                        <View style={[
                            styles.statusBadge,
                            provider.status === "Approved" && styles.approvedBadge,
                            provider.status === "Rejected" && styles.rejectedBadge
                        ]}>
                            <Text style={styles.statusText}>
                                {provider.status}
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.detail}>
                        Service: {provider.category}
                    </Text>
                    <Text style={styles.detail}>
                        Email: {provider.email}
                    </Text>
                    <Text style={styles.detail}>
                        Phone: {provider.phone}
                    </Text>
                    <Text style={styles.detail}>
                        City: {provider.city}
                    </Text>

                    {provider.status === "Pending" && (
                        <View style={styles.buttonContainer}>
                            <Pressable
                                style={styles.approveButton}
                                onPress={() =>
                                    updateStatus(provider.id, "Approved")
                                }
                            >
                                <Text style={styles.buttonText}>
                                    Approve
                                </Text>
                            </Pressable>

                            <Pressable
                                style={styles.rejectButton}
                                onPress={() =>
                                    updateStatus(provider.id, "Rejected")
                                }
                            >
                                <Text style={styles.buttonText}>
                                    Reject
                                </Text>
                            </Pressable>
                        </View>
                    )}
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F5EF"
    },
    header: {
        backgroundColor: "#183B32",
        padding: 25,
        paddingTop: 45,
        paddingBottom: 30
    },
    heading: {
        fontSize: 27,
        fontWeight: "bold",
        color: "white"
    },
    subtitle: {
        color: "#DFE8EA",
        fontSize: 14,
        marginTop: 8
    },
    statsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        padding: 15
    },
    statCard: {
        width: "48%",
        backgroundColor: "white",
        padding: 18,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 12,
        elevation: 2
    },
    statNumber: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#183B32"
    },
    statLabel: {
        fontSize: 14,
        color: "#666",
        marginTop: 5
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#183B32",
        marginHorizontal: 18,
        marginTop: 10,
        marginBottom: 15
    },
    providerCard: {
        backgroundColor: "white",
        marginHorizontal: 15,
        marginBottom: 15,
        padding: 18,
        borderRadius: 12,
        elevation: 2
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12
    },
    providerName: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#183B32",
        flex: 1
    },
    statusBadge: {
        backgroundColor: "#FFF0CC",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 15
    },
    approvedBadge: {
        backgroundColor: "#DCE9D8"
    },
    rejectedBadge: {
        backgroundColor: "#F8D7DA"
    },
    statusText: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#333"
    },
    detail: {
        fontSize: 14,
        color: "#555",
        marginBottom: 7
    },
    buttonContainer: {
        flexDirection: "row",
        marginTop: 12,
        gap: 10
    },
    approveButton: {
        flex: 1,
        backgroundColor: "#183B32",
        padding: 12,
        borderRadius: 8,
        alignItems: "center"
    },
    rejectButton: {
        flex: 1,
        backgroundColor: "#B83232",
        padding: 12,
        borderRadius: 8,
        alignItems: "center"
    },
    buttonText: {
        color: "white",
        fontWeight: "bold"
    }
});
