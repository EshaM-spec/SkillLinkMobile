
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function GenerateOffer() {
  const router = useRouter();

  const {
    serviceName,
    description,
    address,
    requestId
  } = useLocalSearchParams();

  const [price, setPrice] = useState("");
  const [proposedDate, setProposedDate] = useState("");
  const [proposedTime, setProposedTime] = useState("");
  const [duration, setDuration] = useState("");
  const [message, setMessage] = useState("");

  function submitOffer() {
    console.log("Offer Details:", {
      requestId,
      serviceName,
      price,
      proposedDate,
      proposedTime,
      duration,
      message
    });

    Alert.alert("Success", "Offer submitted successfully!");
  }

  return (
    <ScrollView style={styles.container}
      contentContainerStyle={styles.content}
    >

      <Text style={styles.heading}>Generate Offer</Text>

      <View style={styles.form}>

        <Text style={styles.label}>Service Name</Text>
        <TextInput
          style={styles.input}
          value={serviceName || "Electrician"}
          editable={false}
        />

        <Text style={styles.label}>Customer Request</Text>
        <TextInput
          style={styles.textArea}
          value={description || ""}
          placeholder="Customer's service requirements..."
          editable={false}
          multiline
        />

        <Text style={styles.label}>Service Address</Text>
        <TextInput
          style={styles.textArea}
          value={address || ""}
          placeholder="Customer's service address..."
          editable={false}
          multiline
        />

        <Text style={styles.label}>Your Offered Price (Rs.)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your price..."
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>Proposed Date</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 09 Dec 2026"
          value={proposedDate}
          onChangeText={setProposedDate}
        />

        <Text style={styles.label}>Proposed Time</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 10:30 AM"
          value={proposedTime}
          onChangeText={setProposedTime}
        />

        <Text style={styles.label}>Estimated Duration</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 2 hours"
          value={duration}
          onChangeText={setDuration}
        />

        <Text style={styles.label}>Your Message (Optional)</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Write a message for the customer..."
          value={message}
          onChangeText={setMessage}
          multiline
          textAlignVertical="top"
        />

        <Pressable
          style={styles.submitButton}
          onPress={submitOffer}
        >
          <Text style={styles.submitText}>Submit Offer</Text>
        </Pressable>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5EF"
  },

  content: {
    padding: 20,
    paddingBottom: 40
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#183B32",
    textAlign: "center",
    marginBottom: 25
  },

  form: {
    backgroundColor: "white",
    padding: 22,
    borderRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#ddd"
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
    marginTop: 12
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 13,
    fontSize: 16,
    color: "#333",
    marginBottom: 12
  },

  textArea: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 13,
    fontSize: 16,
    color: "#333",
    minHeight: 90,
    marginBottom: 12
  },

  submitButton: {
    backgroundColor: "#183B32",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20
  },

  submitText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold"
  }
});
