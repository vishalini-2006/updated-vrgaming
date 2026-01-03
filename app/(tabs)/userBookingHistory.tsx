import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from "react-native";

export default function UserBookingHistory() {
  const [filter, setFilter] = useState<"ALL" | "PENDING" | "APPROVED" | "REJECTED">("ALL");

  const bookings = [
    {
      id: 1,
      sport: "Football",
      date: "15 Mar 2025",
      time: "04:00 PM – 05:00 PM",
      status: "PENDING",
      message: "Your booking is pending approval",
    },
    {
      id: 2,
      sport: "Cricket",
      date: "10 Mar 2025",
      time: "10:00 AM – 11:00 AM",
      status: "APPROVED",
      message: "Your booking is confirmed!",
    },
    {
      id: 3,
      sport: "Cricket",
      date: "2 Mar 2025",
      time: "06:00 PM – 07:00 PM",
      status: "REJECTED",
      message: "This booking was not available.",
    },
  ];

  const filtered = filter === "ALL"
    ? bookings
    : bookings.filter(b => b.status === filter);

  const getBadgeStyle = (status: string) => {
    switch (status) {
      case "APPROVED":
        return styles.approved;
      case "REJECTED":
        return styles.rejected;
      default:
        return styles.pending;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {/* FILTER TABS */}
      <View style={styles.tabs}>
        {["ALL", "PENDING", "APPROVED", "REJECTED"].map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, filter === t && styles.tabActive]}
            onPress={() => setFilter(t as any)}
          >
            <Text style={[styles.tabText, filter === t && styles.tabTextActive]}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* BOOKINGS */}
      <ScrollView contentContainerStyle={styles.content}>
        {filtered.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.sport}>{item.sport}</Text>
              <View style={[styles.badge, getBadgeStyle(item.status)]}>
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>

            <View style={styles.row}>
              <Text style={styles.meta}>📅 {item.date}</Text>
              <Text style={styles.meta}>⏰ {item.time}</Text>
            </View>

            <Text style={styles.message}>{item.message}</Text>
          </View>
        ))}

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

  header: {
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#1F1F2B",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#1F1F2B",
  },

  tab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },

  tabActive: {
    backgroundColor: "#7C3AED",
  },

  tabText: {
    color: "#9CA3AF",
    fontWeight: "600",
    fontSize: 13,
  },

  tabTextActive: {
    color: "#FFFFFF",
  },

  content: {
    padding: 16,
  },

  card: {
    backgroundColor: "#1A102B",
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sport: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#000",
  },

  pending: { backgroundColor: "#FACC15" },
  approved: { backgroundColor: "#22C55E" },
  rejected: { backgroundColor: "#EF4444" },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  meta: {
    color: "#9CA3AF",
    fontSize: 13,
  },

  message: {
    marginTop: 10,
    color: "#A1A1AA",
    fontSize: 13,
  },
});
