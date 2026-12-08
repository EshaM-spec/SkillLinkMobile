
import { useContext } from "react";
import { ActivityIndicator, View } from "react-native";
import { Stack } from "expo-router";

import { AuthContext, AuthProvider } from "../context/authContext";

function RootStack() {
  const { user, checking } = useContext(AuthContext);

  // Wait until the saved session has been checked
  if (checking) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#183B32" },
        headerTintColor: "#F7F5EF",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20
        },
        headerShown: false
      }}
    >
      {/* Admin screens */}
<Stack.Protected
  guard={!!user && user.role === "Admin"}
>
  <Stack.Screen
    name="(admin-tabs)"
    options={{
      title: "Admin Dashboard",
      headerShown: true
    }}
  />
</Stack.Protected>
      {/* Authentication screens */}
      <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      {/* Customer screens */}
      <Stack.Protected
        guard={!!user && user.role === "Customer"}
      >
        <Stack.Screen
          name="(tabs)"
          options={{
            title: "SkillLink",
            headerShown: true
          }}
        />

        <Stack.Screen
          name="cleaningService"
          options={{
            title: "Cleaning Services",
            headerShown: true
          }}
        />

        <Stack.Screen
          name="constructionService"
          options={{
            title: "Construction Services",
            headerShown: true
          }}
        />

        <Stack.Screen
          name="maintainanceService"
          options={{
            title: "Maintenance Services",
            headerShown: true
          }}
        />
                <Stack.Screen
          name="offers"
          options={{
            title: "Received Offers",
            headerShown: true
          }}
        />
        
        <Stack.Screen
          name="request-form"
          options={{
            title: "Request Form",
            headerShown: true
          }}
        />
      </Stack.Protected>

      {/* Worker screens */}
      <Stack.Protected
        guard={!!user && user.role === "Worker"}
      >
        <Stack.Screen name="worker-tabs"    
        options={{
            title: "SkillLink",
            headerShown: true
          }} />
         <Stack.Screen
          name="GenerateOffer"
          options={{
            title: "Generate Offer",
            headerShown: true
          }}
        />
      </Stack.Protected>

    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
        <RootStack />
    </AuthProvider>
  );
}
