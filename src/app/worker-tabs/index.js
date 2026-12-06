
import { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../../context/authContext";

export default function HomeScreen() {
  const { user } = useContext(AuthContext);

  const stats = [
    {
      id: "1",
      title: "Total Bookings",
      value: "12",
      icon: "calendar",
      color: "#DFE8EA"
    },
    {
      id: "2",
      title: "Pending Requests",
      value: "4",
      icon: "time",
      color: "#F7E9C9"
    },
    {
      id: "3",
      title: "Completed Jobs",
      value: "8",
      icon: "checkmark",
      color: "#DCE9D8"
    },
    {
      id: "4",
      title: "Customer Rating",
      value: "4.8",
      icon: "star",
      color: "#F7E9C9"
    }
  ];

  return (
    <ScrollView style={styles.container}>

      {/* Welcome Section */}
      <View style={styles.welcome}>
        <Text style={styles.welcomeText}>WELCOME BACK,</Text>

        <Text style={styles.name}>
          {user?.name}
        </Text>

        <Text style={styles.subtitle}>
          What can we help you with today?
        </Text>
      </View>

      {/* Business Overview */}
      <View style={styles.overview}>

        <Text style={styles.heading}>
          Your Business Overview
        </Text>

        <View style={styles.cardsContainer}>
          {stats.map((item) => (
            <View style={styles.card} key={item.id}>

              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: item.color }
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={22}
                  color="#416B70"
                />
              </View>

              <Text style={styles.value}>
                {item.value}
              </Text>

              <Text style={styles.cardTitle}>
                {item.title}
              </Text>

            </View>
          ))}
        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5EF"
  },

  welcome: {
    padding: 25,
    paddingTop: 35
  },

  welcomeText: {
    fontSize: 14,
    color: "#183B32",
    marginBottom: 15
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#183B32",
    marginBottom: 20
  },

  subtitle: {
    fontSize: 16,
    color: "#183B32"
  },

  overview: {
    backgroundColor: "#D0E7DE",
    margin: 15,
    padding: 20,
    borderRadius: 18
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#183B32",
    marginBottom: 20
  },

  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },

  card: {
    width: "48%",
    backgroundColor: "white",
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    minHeight: 170,
    justifyContent: "center"
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15
  },

  value: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#183B32",
    marginBottom: 8
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#183B32"
  }
});
