import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Linking,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import React, { useState, useEffect } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Notifications from "expo-notifications";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/* ================= NOTIFICATION SETUP ================= */

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/* ================= TYPES ================= */

interface BookingSlot {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  groundType: string;
  status: "pending" | "approved" | "rejected";
}

/* ================= MOCK DATA (NO FIREBASE) ================= */

const MOCK_BOOKINGS: BookingSlot[] = [
  {
    id: "1",
    name: "Ravi Kumar",
    email: "ravi@gmail.com",
    phone: "9876543210",
    date: "2025-01-20",
    timeSlot: "6:00 AM - 7:00 AM",
    groundType: "Football",
    status: "pending",
  },
  {
    id: "2",
    name: "Suresh",
    email: "suresh@gmail.com",
    phone: "9123456780",
    date: "2025-01-18",
    timeSlot: "7:00 PM - 8:00 PM",
    groundType: "Cricket",
    status: "approved",
  },
  {
    id: "3",
    name: "Arun",
    email: "arun@gmail.com",
    phone: "9000000000",
    date: "2025-01-15",
    timeSlot: "5:00 PM - 6:00 PM",
    groundType: "Badminton",
    status: "rejected",
  },
];

export default function AdminDashboard() {
  const insets = useSafeAreaInsets();

  const [bookings, setBookings] = useState<BookingSlot[]>([]);
  const [activeFilter, setActiveFilter] = useState<
    "pending" | "approved" | "rejected" | "all"
  >("pending");
  const [loading, setLoading] = useState(true);

  const [showDateFilter, setShowDateFilter] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [isDateFilterActive, setIsDateFilterActive] = useState(false);

  /* ================= INIT ================= */

  useEffect(() => {
    requestNotificationPermissions();
    fetchBookings();
  }, [activeFilter, isDateFilterActive, startDate, endDate]);

  /* ================= NOTIFICATIONS ================= */

  const requestNotificationPermissions = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Notification permission required");
    }
  };

  /* ================= DATA LOGIC (LOCAL) ================= */

  const fetchBookings = () => {
    setLoading(true);

    setTimeout(() => {
      let data = [...MOCK_BOOKINGS];

      if (activeFilter !== "all") {
        data = data.filter((b) => b.status === activeFilter);
      }

      if (isDateFilterActive) {
        const start = startDate.setHours(0, 0, 0, 0);
        const end = endDate.setHours(23, 59, 59, 999);

        data = data.filter((b) => {
          const d = new Date(b.date).getTime();
          return d >= start && d <= end;
        });
      }

      setBookings(data);
      setLoading(false);
    }, 600);
  };

  const handleBookingAction = (
    bookingId: string,
    action: "approve" | "reject"
  ) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? { ...b, status: action === "approve" ? "approved" : "rejected" }
          : b
      )
    );

    Alert.alert(
      "Success",
      `Booking ${action === "approve" ? "approved" : "rejected"}`
    );
  };

  /* ================= HELPERS ================= */

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString();

  const getStatusStyle = (status: string) =>
    status === "approved"
      ? styles.statusApproved
      : status === "rejected"
      ? styles.statusRejected
      : styles.statusPending;

  const handlePhoneCall = (phone: string) =>
    Linking.openURL(`tel:${phone}`);

  /* ================= UI ================= */

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
      </View>

      <View style={[styles.container, { paddingTop: insets.top ? 0 : 16 }]}>
        {/* FILTER BUTTONS */}
        <View style={styles.filterContainer}>
          {["all", "pending", "approved", "rejected"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.filterButton,
                activeFilter === item && styles.activeFilter,
              ]}
              onPress={() => setActiveFilter(item as any)}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === item && styles.activeFilterText,
                ]}
              >
                {item.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* LIST */}
        {loading ? (
          <ActivityIndicator size="large" color="#007AFF" />
        ) : (
          <FlatList
            data={bookings}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={[styles.bookingItem, getStatusStyle(item.status)]}>
                <Text style={styles.bookingName}>{item.name}</Text>
                <Text>Email: {item.email}</Text>

                <TouchableOpacity onPress={() => handlePhoneCall(item.phone)}>
                  <Text style={styles.phoneText}>{item.phone}</Text>
                </TouchableOpacity>

                <Text>Date: {formatDate(item.date)}</Text>
                <Text>Time: {item.timeSlot}</Text>
                <Text>Ground: {item.groundType}</Text>

                {item.status === "pending" && (
                  <View style={styles.actionButtons}>
                    <TouchableOpacity
                      style={styles.approveButton}
                      onPress={() =>
                        handleBookingAction(item.id, "approve")
                      }
                    >
                      <Text style={styles.buttonText}>Approve</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.rejectButton}
                      onPress={() =>
                        handleBookingAction(item.id, "reject")
                      }
                    >
                      <Text style={styles.buttonText}>Reject</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeAreaContainer: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, padding: 16 },
  headerContainer: {
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: { fontSize: 24, fontWeight: "bold" },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  filterButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#eee",
  },
  activeFilter: { backgroundColor: "#007AFF" },
  filterText: { color: "#333", fontWeight: "500" },
  activeFilterText: { color: "#fff" },

  bookingItem: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  bookingName: { fontSize: 18, fontWeight: "bold" },

  statusPending: { borderLeftColor: "#ffc107" },
  statusApproved: { borderLeftColor: "#4caf50" },
  statusRejected: { borderLeftColor: "#f44336" },

  phoneText: {
    color: "#007AFF",
    textDecorationLine: "underline",
  },

  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  approveButton: {
    backgroundColor: "#4caf50",
    padding: 10,
    borderRadius: 6,
  },
  rejectButton: {
    backgroundColor: "#f44336",
    padding: 10,
    borderRadius: 6,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
