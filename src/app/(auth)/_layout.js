
import { Stack } from "expo-router";

export default function AuthLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="sign-in"
                options={{ title: "Sign In" }}
            />

            <Stack.Screen
                name="register"
                options={{ title: "Register" }}
            />

            <Stack.Screen
                name="admin-login"
                options={{ title: "Admin Login" }}
            />
        </Stack>
    );
}
