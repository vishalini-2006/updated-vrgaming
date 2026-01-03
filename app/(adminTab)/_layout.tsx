import React from "react";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

import Feather from "@expo/vector-icons/Feather";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const tintColor = Colors[colorScheme ?? "light"].tint;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: tintColor,
        tabBarInactiveTintColor: "#888",
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: () => (
          <View
            style={[
              StyleSheet.absoluteFill,
              {
                backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
                borderTopWidth: 1,
                borderTopColor: isDark ? "#333" : "#f0f0f0",
              },
            ]}
          />
        ),
        tabBarStyle: {
          height: 60,
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarIconStyle: {
          marginTop: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
          marginBottom: 3,
        },
      }}
    >
      {/* ================= DASHBOARD ================= */}
      <Tabs.Screen
        name="adminDashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ focused }) => (
            <AntDesign
              name="home"
              size={24}
              color={focused ? tintColor : "#888"}
            />
          ),
        }}
      />

      {/* ================= REPORTS ================= */}
      <Tabs.Screen
        name="AdminReports"
        options={{
          title: "Reports",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="stats-chart-outline"
              size={24}
              color={focused ? tintColor : "#888"}
            />
          ),
        }}
      />

      {/* ================= PROFILE ================= */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <Feather
              name="user"
              size={24}
              color={focused ? tintColor : "#888"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
