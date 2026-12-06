
import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet
} from "react-native";
import { useRouter } from "expo-router";

export default function RequestsScreen() {
const router = useRouter();
  const [requests] = useState([
    {
      id: "1",
      serviceName: "Electrician",
      description: "jhdgiu ehufqvf",
      address: "dejhf",
      requestedDate: "Not specified",
      preferredTime: "Not specified",
      postedOn: "01 Dec 2026",
      location: "lahore, pakistan",
      status: "Rejected"
    },
    {
      id: "2",
      serviceName: "Electrician",
      description: "Wiring issue in my home",
      address: "DHA phase 2",
      requestedDate: "Not specified",
      preferredTime: "Not specified",
      postedOn: "02 Dec 2026",
      location: "lahore, pakistan",
      status: "Requested"
    },
    {
      id: "3",
      serviceName: "Plumber",
      description: "Water leakage in kitchen",
      address: "Johar Town",
      requestedDate: "09 Dec 2026",
      preferredTime: "12:00 PM",
      postedOn: "03 Dec 2026",
      location: "lahore, pakistan",
      status: "Pending"
    }
  ]);

function generateOffer(item) {
  router.push({
    pathname: "/GenerateOffer",
    params: {
      requestId: item.id,
      serviceName: item.serviceName,
      description: item.description,
      address: item.address,
      preferredDate: item.requestedDate,
      preferredTime: item.preferredTime
    }
  });
}
  function renderRequest({ item }) {
    return (
      <View style={styles.card}>

        {/* Service Name and Status */}
        <View style={styles.titleRow}>
          <Text style={styles.serviceName}>
            {item.serviceName}
          </Text>

          {item.status !== "Pending" && (
            <View
              style={[
                styles.badge,
                item.status === "Rejected"
                  ? styles.rejectedBadge
                  : styles.requestedBadge
              ]}
            >
              <Text style={styles.badgeText}>
                {item.status}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.divider} />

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

        {/* Generate Offer Button */}
        {item.status === "Pending" && (
          <Pressable
            style={styles.offerButton}
            onPress={() => generateOffer(item)}
          >
            <Text style={styles.offerButtonText}>
              Generate Offer
            </Text>
          </Pressable>
        )}

        {item.status !== "Pending" && (
          <Text style={styles.submittedText}>
            You have already submitted an offer.
          </Text>
        )}

      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Available Customer Requests
      </Text>

      <Text style={styles.subtitle}>
        Pending requests matching your service.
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
