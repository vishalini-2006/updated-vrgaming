import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function FiltersScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState("distance");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ✅ HEADER FIX */}
      <Stack.Screen
        options={{
          title: "Sort & Filters",
          headerStyle: { backgroundColor: "#0B0B0F" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: {
            fontWeight: "800",
            fontSize: 18,
          },
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.back()}
              style={{ marginLeft: 12 }}
            >
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          ),
        }}
      />

      {/* CONTENT */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Sort</Text>

        {[
          { key: "distance", label: "Distance from you" },
          { key: "rating", label: "Ratings High to Low" },
          { key: "priceLow", label: "Price Low to High" },
          { key: "priceHigh", label: "Price High to Low" },
            { key: "timing", label: "timing" },
        ].map((item) => {
          const active = selected === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              style={styles.row}
              onPress={() => setSelected(item.key)}
            >
              <Text style={styles.rowText}>{item.label}</Text>
              <View
                style={[
                  styles.radio,
                  active && styles.radioActive,
                ]}
              />
            </TouchableOpacity>
          );
        })}

        {/* FOOTER */}
        <View style={styles.footer}>
          <TouchableOpacity onPress={() => setSelected("")}>
            <Text style={styles.clearText}>CLEAR ALL</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.applyBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.applyText}>APPLY</Text>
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
  },

  content: {
    padding: 16,
    flex: 1,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: "#1F1F2B",
  },

  rowText: {
    color: "#FFFFFF",
    fontSize: 14,
  },

  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#6B7280",
  },

  radioActive: {
    borderColor: "#22C55E",
    backgroundColor: "#22C55E",
  },

  footer: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  clearText: {
    color: "#60A5FA",
    fontWeight: "700",
  },

  applyBtn: {
    backgroundColor: "#7C3AED",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },

  applyText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
});
