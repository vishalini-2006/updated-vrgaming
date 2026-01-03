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
import { Colors } from "../../constants/Colors";
import { useColorScheme } from "react-native";

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  // 🔹 Dummy user data
  const [userName] = useState("Guest User");
  const [userEmail] = useState("guest@email.com");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.replace("/(auth)/login");
    }, 700);
  };

  const navigateToBookingHistory = () => {
    router.push("/(tabs)/userBookingHistory");
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* ===== HEADER ===== */}
        <View style={styles.header}>
          <View
            style={[
              styles.avatarContainer,
              { backgroundColor: theme.tint },
            ]}
          >
            <Text style={styles.avatarText}>
              {userName.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text style={[styles.userName, { color: theme.textPrimary }]}>
            {userName}
          </Text>
          <Text style={[styles.userEmail, { color: theme.textSecondary }]}>
            {userEmail}
          </Text>
        </View>

        {/* ===== ACCOUNT ===== */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <MenuItem
            icon={
              <FontAwesome name="history" size={20} color={theme.tint} />
            }
            label="Booking History"
            onPress={navigateToBookingHistory}
            theme={theme}
          />

          <MenuItem
            icon={
              <MaterialIcons name="payment" size={22} color={theme.tint} />
            }
            label="Payment Methods"
            onPress={() => {}}
            theme={theme}
          />

          <MenuItem
            icon={
              <MaterialIcons name="settings" size={22} color={theme.tint} />
            }
            label="Settings"
            onPress={() => {}}
            theme={theme}
            isLast
          />
        </View>

        {/* ===== SUPPORT ===== */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <MenuItem
            icon={
              <MaterialIcons
                name="help-outline"
                size={22}
                color={theme.tint}
              />
            }
            label="Help & Support"
            onPress={() => {}}
            theme={theme}
          />

          <MenuItem
            icon={
              <MaterialIcons
                name="privacy-tip"
                size={22}
                color={theme.tint}
              />
            }
            label="Privacy Policy"
            onPress={() => {}}
            theme={theme}
            isLast
          />
        </View>

        {/* ===== LOGOUT ===== */}
        <TouchableOpacity
          style={[
            styles.logoutButton,
            { backgroundColor: theme.background },
          ]}
          onPress={handleLogout}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={theme.tint} />
          ) : (
            <Text style={[styles.logoutText, { color: theme.danger }]}>
              Log Out
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ===== MENU ITEM ===== */

function MenuItem({
  icon,
  label,
  onPress,
  theme,
  isLast = false,
}: {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  theme: any;
  isLast?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[
        styles.menuItem,
        {
          borderBottomColor: theme.border,
          borderBottomWidth: isLast ? 0 : 1,
        },
      ]}
      onPress={onPress}
    >
      <View style={styles.menuItemContent}>
        {icon}
        <Text style={[styles.menuText, { color: theme.textPrimary }]}>
          {label}
        </Text>
      </View>
      <MaterialIcons
        name="chevron-right"
        size={24}
        color={theme.textLight}
      />
    </TouchableOpacity>
  );
}

/* ===== STYLES ===== */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 24,
  },

  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatarContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
  },
  userEmail: {
    fontSize: 14,
    marginTop: 4,
  },

  card: {
    borderRadius: 14,
    marginBottom: 24,
  },

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  menuItemContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  menuText: {
    fontSize: 16,
  },

  logoutButton: {
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
