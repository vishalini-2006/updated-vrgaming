import React from "react";
import { Tabs } from "expo-router";
import { View, StyleSheet } from "react-native";
import { useColorScheme } from "react-native";
import { Colors } from "@/constants/Colors";

import Feather from "@expo/vector-icons/Feather";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Octicons from "@expo/vector-icons/Octicons";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const tintColor = Colors[colorScheme ?? "light"].tint;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tintColor,
        tabBarInactiveTintColor: "#888",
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
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 8,
          fontWeight: "900",
          marginBottom: 3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <Entypo
              name="home"
              size={24}
              color={focused ? tintColor : "#888"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="menu"
        options={{
          title: "Shop",
          tabBarIcon: ({ focused }) => (
            <FontAwesome6
              name="check-to-slot"
              size={22}
              color={focused ? tintColor : "#888"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="userBookingHistory"
        options={{
          title: "Bookings",
          tabBarIcon: ({ focused }) => (
            <Octicons
              name="history"
              size={24}
              color={focused ? tintColor : "#888"}
            />
          ),
        }}
      />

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
