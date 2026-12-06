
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
import { useLocalSearchParams,useRouter } from "expo-router";

export default function GenerateOffer() {
  const router = useRouter();
  const {
    requestId,
    serviceName,
    description,
    address,
    preferredDate,
    preferredTime
  } = useLocalSearchParams();

  const [price, setPrice] = useState("");
  const [proposedTime, setProposedTime] = useState("");
  const [duration, setDuration] = useState("");
  const [message, setMessage] = useState("");

  function submitOffer() {
    if (!price || !proposedTime || !duration) {
      Alert.alert("Required Fields", "Please enter your price, proposed time and estimated duration.");
      return;
    }

    console.log("Offer Details:", {
      requestId,
      price,
      proposedTime,
      duration,
      message
    });

 Alert.alert(
    "Success",
    "Your offer has been submitted!",
    [
      {
        text: "OK",
        onPress: () => router.replace("/worker-tabs")
      }
    ]
  );  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>Generate Offer</Text>

      <View style={styles.form}>

        {/* Customer Request Details */}
        <Text style={styles.sectionTitle}>
          Customer Request Details
        </Text>

        <Text style={styles.label}>Service Name</Text>
        <TextInput
          style={styles.input}
          value={serviceName || ""}
          editable={false}
        />

        <Text style={styles.label}>Service Description</Text>
        <TextInput
          style={styles.textArea}
          value={description || ""}
          editable={false}
          multiline
        />

        <Text style={styles.label}>Service Address</Text>
        <TextInput
          style={styles.textArea}
          value={address || ""}
          editable={false}
          multiline
        />

        <Text style={styles.label}>Customer's Preferred Date</Text>
        <TextInput
          style={styles.input}
          value={preferredDate || "Not specified"}
          editable={false}
        />

        <Text style={styles.label}>Customer's Preferred Time</Text>
        <TextInput
          style={styles.input}
          value={preferredTime || "Not specified"}
          editable={false}
        />

        <View style={styles.divider} />

        {/* Worker's Offer Details */}
        <Text style={styles.sectionTitle}>
          Your Offer Details
        </Text>

        <Text style={styles.label}>Your Offered Price (Rs.)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your price..."
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>Your Proposed Time</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 10:30 AM"
          value={proposedTime}
          onChangeText={setProposedTime}
        />

        <Text style={styles.label}>Estimated Duration (Minutes)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 120"
          keyboardType="numeric"
          value={duration}
          onChangeText={setDuration}
        />

        <Text style={styles.label}>Additional Message (Optional)</Text>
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
          <Text style={styles.submitText}>
            Submit Offer
          </Text>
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
    fontSize: 28,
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

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#183B32",
    marginBottom: 12,
    marginTop: 8
  },

  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    marginTop: 12
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 13,
    fontSize: 15,
    color: "#555",
    marginBottom: 8,
    backgroundColor: "#F8F8F8"
  },

  textArea: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 13,
    fontSize: 15,
    color: "#555",
    minHeight: 85,
    marginBottom: 8,
    backgroundColor: "#F8F8F8"
  },

  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 22
  },

  submitButton: {
    backgroundColor: "#183B32",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 22
  },

  submitText: {
    color: "#F7F5EF",
    fontSize: 17,
    fontWeight: "bold"
  }
});
