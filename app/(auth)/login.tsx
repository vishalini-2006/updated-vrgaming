import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.card}>
        {/* TITLE */}
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        {/* EMAIL */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* PASSWORD */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* LOGIN BUTTON */}
        <TouchableOpacity style={styles.loginBtn}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        {/* SIGN UP LINK */}
        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don’t have an account?</Text>

          <TouchableOpacity
            onPress={() => router.push("./(auth)/signup")}
          >
            <Text style={styles.signupLink}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B0F",
    justifyContent: "center",
    paddingHorizontal: 16,
  },

  card: {
    backgroundColor: "#1A102B",
    borderRadius: 22,
    padding: 24,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
  },

  subtitle: {
    color: "#9CA3AF",
    fontSize: 14,
    marginBottom: 20,
  },

  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#0F0F1A",
    paddingHorizontal: 14,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1F1F2B",
  },

  loginBtn: {
    marginTop: 10,
    backgroundColor: "#7C3AED",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  loginText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 18,
  },

  signupText: {
    color: "#9CA3AF",
    fontSize: 13,
  },

  signupLink: {
    color: "#A855F7",
    fontSize: 13,
    fontWeight: "700",
  },
});
