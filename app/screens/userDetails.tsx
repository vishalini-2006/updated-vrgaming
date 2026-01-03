import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

export default function UserDetails() {
  const router = useRouter();
  const { gameName, price, duration, timeSlot, date } =
    useLocalSearchParams();

  const [name, setName] = useState("Demo User");
  const [email, setEmail] = useState("demo@gaming.com");
  const [phone, setPhone] = useState("9876543210");

  return (
    <SafeAreaView style={styles.container}>
      {/* ✅ CORRECT HEADER */}
      <Stack.Screen
        options={{
          title: "Your Details",
          headerShown: true,
          headerStyle: { backgroundColor: "#0B0B0F" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: {
            fontWeight: "800",
            fontSize: 18,
          },
        }}
      />

      <StatusBar barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.content}>
        {/* BOOKING DETAILS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Booking Details</Text>

          <View style={styles.row}>
            <Text style={styles.label}>🎮 Game</Text>
            <Text style={styles.value}>{gameName}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>📅 Date</Text>
            <Text style={styles.value}>{date}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>⏱ Duration</Text>
            <Text style={styles.value}>{duration}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>🕒 Slot</Text>
            <Text style={styles.value}>{timeSlot}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>💰 Price</Text>
            <Text style={styles.price}>₹{price}</Text>
          </View>
        </View>

        {/* USER INFORMATION */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Your Information</Text>

          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#9CA3AF"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Email Address"
            placeholderTextColor="#9CA3AF"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            placeholderTextColor="#9CA3AF"
            value={phone}
            onChangeText={setPhone}
            keyboardType="numeric"
            maxLength={10}
          />
        </View>

        {/* CONTINUE */}
        <TouchableOpacity
          style={styles.payBtn}
          onPress={() =>
            router.push({
              pathname: "/screens/Payment",
              params: {
                name,
                email,
                phone,
                gameName,
                price,
                timeSlot,
                date,
              },
            })
          }
        >
          <Text style={styles.payText}>Continue to Payment</Text>
        </TouchableOpacity>

        {/* BACK */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back to Home</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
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
  },

  card: {
    backgroundColor: "#1A102B",
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 14,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  label: {
    fontSize: 14,
    color: "#9CA3AF",
  },

  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  price: {
    fontSize: 15,
    fontWeight: "800",
    color: "#FACC15",
  },

  input: {
    height: 46,
    borderRadius: 12,
    backgroundColor: "#0F0F1A",
    paddingHorizontal: 14,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1F1F2B",
  },

  payBtn: {
    marginTop: 10,
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  payText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  backText: {
    marginTop: 16,
    textAlign: "center",
    color: "#A855F7",
    fontWeight: "600",
  },
});
