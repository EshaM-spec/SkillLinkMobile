
import { useState } from "react";
import {
    View,
    Text,
    FlatList,
    Pressable,
    StyleSheet
} from "react-native";

export default function BookingsScreen() {
    const bookings = [
        {
            id: "1",
            serviceName: "Electrician",
            status: "Confirmed",

            description: "guivc ewugf9we8ofv gew8f",
            serviceAddress: "uet",
            requestedDate: "09 Dec 2026",
            preferredTime: "Not specified",
            postedOn: "01 Dec 2026",

            customerName: "Laiba",
            customerPhone: "123678534",
            customerLocation: "lahore, pakistan",

            offeredPrice: 5000.00,
            offerMessage: "No message"
        },
        {
            id: "2",
            serviceName: "Electrician",
            status: "Confirmed",

            description: "Wiring issue in my home",
            serviceAddress: "DHA Phase 2",
            requestedDate: "12 Dec 2026",
            preferredTime: "10:30 AM",
            postedOn: "02 Dec 2026",

            customerName: "Ayesha",
            customerPhone: "03001234567",
            customerLocation: "lahore, pakistan",

            offeredPrice: 3500.00,
            offerMessage: "I can complete the electrical work efficiently."
        },
        {
            id: "3",
            serviceName: "Plumber",
            status: "Confirmed",

            description: "Water leakage in kitchen",
            serviceAddress: "Johar Town",
            requestedDate: "15 Dec 2026",
            preferredTime: "02:00 PM",
            postedOn: "03 Dec 2026",

            customerName: "Hassan",
            customerPhone: "03123456789",
            customerLocation: "lahore, pakistan",

            offeredPrice: 2500.00,
            offerMessage: "I am available at your preferred time."
        }
    ];


    function renderRequest({ item }) {
        return (
            <View style={styles.card}>

                {/* Service Name and Status */}
                <View style={styles.titleRow}>
                    <Text style={styles.serviceName}>
                        {item.serviceName}
                    </Text>

                </View>

                <View style={styles.divider} />
                <Text style={styles.detail}>Request Details</Text>
                {/* Request Details */}
                <Text style={styles.detail}>
                    <Text style={styles.label}>Description: </Text>
                    {item.description}
                </Text>

                <Text style={styles.detail}>
                    <Text style={styles.label}>Address: </Text>
                    {item.address}
                </Text>

                <Text style={styles.detail}>
                    <Text style={styles.label}>Requested Date: </Text>
                    {item.requestedDate}
                </Text>

                <Text style={styles.detail}>
                    <Text style={styles.label}>Preferred Time: </Text>
                    {item.preferredTime}
                </Text>

                <Text style={styles.detail}>
                    <Text style={styles.label}>Posted On: </Text>
                    {item.postedOn}
                </Text>

                <Text style={styles.detail}>
                    <Text style={styles.label}>Location: </Text>
                    {item.location}
                </Text>

                <View style={styles.divider} />
                <Text style={styles.detail}>Customer Details</Text>
                <Text style={styles.detail}>
                    <Text style={styles.label}>Name: </Text>
                    {item.customerName}
                </Text>

                <Text style={styles.detail}>
                    <Text style={styles.label}>Phone : </Text>
                    {item.customerPhone}
                </Text>

                <Text style={styles.detail}>
                    <Text style={styles.label}>Location: </Text>
                    {item.customerLocation}
                </Text>
                <View style={styles.divider} />
                <Text style={styles.detail}>Offer Details</Text>
                <Text style={styles.detail}>
                    <Text style={styles.label}>Your Offered Price: </Text>
                    {item.offeredPrice}
                </Text>
                <Text style={styles.detail}>
                    <Text style={styles.label}>Your Offer Message: </Text>
                    {item.offerMessage}
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>

            <Text style={styles.heading}>
                My Bookings
            </Text>

            <Text style={styles.subtitle}>
                Manage your confirmed customer bookings.

            </Text>

            <FlatList
                data={requests}
                keyExtractor={(item) => item.id}
                renderItem={renderRequest}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
            />

        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F5EF",
        padding: 15
    },

    heading: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#183B32",
        marginBottom: 5
    },

    subtitle: {
        fontSize: 14,
        color: "#777",
        marginBottom: 15
    },

    list: {
        paddingBottom: 20
    },

    card: {
        backgroundColor: "white",
        padding: 18,
        borderRadius: 10,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: "#ddd",
        elevation: 2
    },

    titleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15
    },

    serviceName: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#183B32"
    },

    badge: {
        paddingVertical: 7,
        paddingHorizontal: 14,
        borderRadius: 20
    },

    rejectedBadge: {
        backgroundColor: "#DC3545"
    },

    requestedBadge: {
        backgroundColor: "#0DC4E5"
    },

    badgeText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 12
    },

    divider: {
        height: 1,
        backgroundColor: "#ddd",
        marginBottom: 18
    },

    detail: {
        fontSize: 15,
        color: "#333",
        marginBottom: 18
    },

    label: {
        fontWeight: "bold",
        color: "#222"
    },

    offerButton: {
        backgroundColor: "#183B32",
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 12
    },

    offerButtonText: {
        color: "#F7F5EF",
        fontWeight: "bold",
        fontSize: 15
    },

    submittedText: {
        color: "#777",
        textAlign: "right",
        marginTop: 25,
        fontSize: 14
    }
});
