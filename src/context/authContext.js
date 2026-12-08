
import { createContext, useEffect, useState } from "react";
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

export const AuthContext = createContext(null);

const USERS_KEY = "skilllink_users";
const SESSION_KEY = "skilllink_session";
const ADMIN_EMAIL = "admin@skilllink.com";
const ADMIN_PASSWORD = "admin123";
const isWeb = Platform.OS === "web";

// Read saved data
async function readData(key) {
  const raw = isWeb
    ? localStorage.getItem(key)
    : await SecureStore.getItemAsync(key);

  return raw ? JSON.parse(raw) : null;
}

// Save data
async function writeData(key, data) {
  const raw = JSON.stringify(data);

  if (isWeb) {
    localStorage.setItem(key, raw);
  } else {
    await SecureStore.setItemAsync(key, raw);
  }
}

// Remove saved session
async function removeSession() {
  if (isWeb) {
    localStorage.removeItem(SESSION_KEY);
  } else {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  }
}

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  // Check existing session when app opens
  useEffect(() => {
    readData(SESSION_KEY)
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  // Register a new account
  async function register(userData) {
    if (userData.role === "Admin") {
  throw new Error("Admin registration is not allowed");
}

    const users = await readData(USERS_KEY) || [];
  console.log("Users before registration:", users.length);

    const exists = users.find(
      item => item.email.toLowerCase() ===
        userData.email.toLowerCase()
    );

    if (exists) {
      throw new Error("Email is already registered");
    }

    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email.toLowerCase(),
      phone: userData.phone,
      password: userData.password,
      role: userData.role,
      serviceCategory: userData.serviceCategory || ""
    };

    users.push(newUser);

 await writeData(USERS_KEY, users);

const savedUsers = await readData(USERS_KEY);
console.log("Users after registration:", savedUsers?.length);
    return true;
  }

async function signIn(email, password, role) {
    try {
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedRole = Array.isArray(role) ? role[0] : role;

        // Admin login
        if (
            normalizedRole === "Admin" &&
            normalizedEmail === ADMIN_EMAIL.toLowerCase() &&
            password === ADMIN_PASSWORD
        ) {
            const adminUser = {
                id: "admin",
                name: "SkillLink Admin",
                email: ADMIN_EMAIL,
                role: "Admin"
            };

            await writeData(SESSION_KEY, adminUser);
            setUser(adminUser);
            return;
        }

        // Customer and Worker login
        const users = await readData(USERS_KEY) || [];


        const foundUser = users.find(
            item =>
                item.email.toLowerCase() === normalizedEmail &&
                item.password === password &&
                item.role === normalizedRole
        );

        if (!foundUser) {
            throw new Error("Invalid email, password or account type");
        }

        const sessionUser = { ...foundUser };
        delete sessionUser.password;

        await writeData(SESSION_KEY, sessionUser);
        setUser(sessionUser);

    } catch (error) {
        console.log("Sign in error:", error.message);
        throw error;
    }
}
  // Logout
  async function signOut() {
    await removeSession();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        checking,
        register,
        signIn,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
