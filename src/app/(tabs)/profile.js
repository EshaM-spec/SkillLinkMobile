
import { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView
} from "react-native";
import { useRouter } from "expo-router";
import { AuthContext } from "../../context/authContext";

export default function Profile() {
  const { user, signOut } = useContext(AuthContext);
  const router = useRouter();

async function handleLogout() {
  await signOut();
  router.replace("/(auth)");
}
  

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.role}>{user?.role} Account</Text>
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <View style={styles.detail}>
          <Text style={styles.label}>Full Name</Text>
          <Text style={styles.value}>{user?.name}</Text>
        </View>

        <View style={styles.detail}>
          <Text style={styles.label}>Email Address</Text>
          <Text style={styles.value}>{user?.email}</Text>
        </View>

        <View style={styles.detail}>
          <Text style={styles.label}>Phone Number</Text>
          <Text style={styles.value}>{user?.phone}</Text>
        </View>

        {user?.role === "Worker" && (
          <View style={styles.detail}>
            <Text style={styles.label}>Service Category</Text>
            <Text style={styles.value}>
              {user?.serviceCategory}
            </Text>
          </View>
        )}
      </View>

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5EF",
    padding: 20
  },
  header: {
    alignItems: "center",
    backgroundColor: "#183B32",
    padding: 30,
    borderRadius: 15,
    marginBottom: 25
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: "#DFE8EA",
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
    fontSize: 22,
    fontWeight: "bold",
    color: "#F7F5EF"
  },
  role: {
    fontSize: 14,
    color: "#DFE8EA",
    marginTop: 5
  },
  detailsCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    marginBottom: 25
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#183B32",
    marginBottom: 20
  },
  detail: {
    marginBottom: 18
  },
  label: {
    fontSize: 13,
    color: "#777",
    marginBottom: 5
  },
  value: {
    fontSize: 16,
    color: "#183B32",
    fontWeight: "600"
  },
  logoutButton: {
    backgroundColor: "#183B32",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 30
  },
  logoutText: {
    color: "#F7F5EF",
    fontSize: 16,
    fontWeight: "bold"
  }
});
