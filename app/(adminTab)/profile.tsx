import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";

import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { FontAwesome5 } from "@expo/vector-icons";

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const tintColor = Colors[colorScheme ?? "light"].tint;

  // 🔹 Local user data (NO Firebase)
  const [userName] = useState("Guest User");
  const [userEmail] = useState("guest@email.com");
  const [isLoading, setIsLoading] = useState(false);

  // 🔹 Logout (local only)
  const handleLogout = () => {
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      router.replace("/(auth)/login"); // redirect to login
    }, 800);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={[styles.container, { backgroundColor: "#f8f8f8" }]}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View
            style={[styles.avatarContainer, { backgroundColor: tintColor }]}
          >
            {userName ? (
              <Text style={styles.avatarText}>
                {userName.charAt(0).toUpperCase()}
              </Text>
            ) : (
              <FontAwesome5 name="user-alt" size={32} color="white" />
            )}
          </View>

          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>
        </View>

        {/* ================= SETTINGS ================= */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemContent}>
              <MaterialIcons
                name="settings"
                size={22}
                color={tintColor}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>Settings</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#999" />
          </TouchableOpacity>
        </View>

        {/* ================= HELP ================= */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemContent}>
              <MaterialIcons
                name="help-outline"
                size={22}
                color={tintColor}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>Help & Support</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemContent}>
              <MaterialIcons
                name="privacy-tip"
                size={22}
                color={tintColor}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>Privacy Policy</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#999" />
          </TouchableOpacity>
        </View>

        {/* ================= LOGOUT ================= */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={tintColor} />
          ) : (
            <Text style={styles.logoutText}>Log Out</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  container: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    paddingVertical: 30,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    color: "white",
    fontWeight: "bold",
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
  },
  userEmail: {
    fontSize: 16,
    color: "#666",
  },
  section: {
    marginVertical: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#e0e0e0",
  },
  menuItemContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuIcon: {
    marginRight: 12,
  },
  menuText: {
    fontSize: 16,
    color: "#000",
  },
  logoutButton: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    marginBottom: 40,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ff3b30",
  },
});
