import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

export default function Payment() {
  const router = useRouter();
  const { gameName, price, timeSlot, date } = useLocalSearchParams();

  const [transactionId, setTransactionId] = useState("");

  const handleConfirm = () => {
    if (!transactionId.trim()) {
      Alert.alert("Error", "Please enter transaction ID");
      return;
    }

    Alert.alert("Success", "Payment Successful 🎉", [
      {
        text: "OK",
        onPress: () => router.replace("/"),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <Stack.Screen
        options={{
          title: "Payment",
          headerShown: true,
          headerStyle: { backgroundColor: "#0B0B0F" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "800" },
        }}
      />

      <StatusBar barStyle="light-content" />

      {/* ORDER SUMMARY */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Order Summary</Text>

        <View style={styles.row}>
          <Text style={styles.label}>🎮 Game</Text>
          <Text style={styles.value}>{gameName}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>📅 Date</Text>
          <Text style={styles.value}>{date}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>🕒 Slot</Text>
          <Text style={styles.value}>{timeSlot}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>💰 Amount</Text>
          <Text style={styles.price}>₹{price}</Text>
        </View>
      </View>

      {/* UPI PAYMENT */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>UPI Payment</Text>

        <TouchableOpacity style={styles.upiBtn}>
          <Text style={styles.upiText}>Open UPI App</Text>
        </TouchableOpacity>

        <TextInput
          placeholder="Enter Transaction ID"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={transactionId}
          onChangeText={setTransactionId}
        />
      </View>

      {/* CONFIRM */}
      <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
        <Text style={styles.confirmText}>Confirm Payment</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B0F",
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
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 14,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  label: {
    color: "#9CA3AF",
    fontSize: 14,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  price: {
    color: "#FACC15",
    fontSize: 16,
    fontWeight: "800",
  },

  upiBtn: {
    backgroundColor: "#22C55E",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 14,
  },

  upiText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15,
  },

  input: {
    height: 46,
    borderRadius: 12,
    backgroundColor: "#0F0F1A",
    paddingHorizontal: 14,
    color: "#FFFFFF",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#1F1F2B",
  },

  confirmBtn: {
    marginTop: "auto",
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  confirmText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
