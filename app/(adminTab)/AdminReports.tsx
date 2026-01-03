import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import React, { useState, useEffect } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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
    name: "Ravi",
    email: "ravi@gmail.com",
    phone: "9876543210",
    date: "2025-01-10",
    timeSlot: "6:00 AM - 7:00 AM",
    groundType: "Cricket",
    status: "approved",
  },
  {
    id: "2",
    name: "Suresh",
    email: "suresh@gmail.com",
    phone: "9123456789",
    date: "2025-01-10",
    timeSlot: "7:00 PM - 8:00 PM",
    groundType: "Football",
    status: "pending",
  },
  {
    id: "3",
    name: "Arun",
    email: "arun@gmail.com",
    phone: "9000000000",
    date: "2025-01-05",
    timeSlot: "5:00 PM - 6:00 PM",
    groundType: "Cricket",
    status: "rejected",
  },
  {
    id: "4",
    name: "Karthik",
    email: "karthik@gmail.com",
    phone: "9888888888",
    date: "2024-12-20",
    timeSlot: "8:00 AM - 9:00 AM",
    groundType: "Football",
    status: "approved",
  },
];

/* ================= COMPONENT ================= */

export default function AdminReports() {
  const insets = useSafeAreaInsets();

  const [bookings, setBookings] = useState<BookingSlot[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [filterType, setFilterType] = useState<"day" | "month" | "year">("day");

  const [reportData, setReportData] = useState({
    totalCount: 0,
    approvedCount: 0,
    rejectedCount: 0,
    pendingCount: 0,
    cricketCount: 0,
    footballCount: 0,
  });

  /* ================= INIT ================= */

  useEffect(() => {
    // simulate API delay
    setTimeout(() => {
      setBookings(MOCK_BOOKINGS);
      setLoading(false);
    }, 600);
  }, []);

  useEffect(() => {
    if (bookings.length > 0) {
      generateReportData();
    }
  }, [bookings, selectedDate, filterType]);

  /* ================= REPORT LOGIC ================= */

  const generateReportData = () => {
    let approved = 0;
    let rejected = 0;
    let pending = 0;
    let cricket = 0;
    let football = 0;

    const filtered = bookings.filter((b) => {
      const d = new Date(b.date);
      const y = selectedDate.getFullYear();
      const m = selectedDate.getMonth();
      const day = selectedDate.getDate();

      if (filterType === "year") return d.getFullYear() === y;
      if (filterType === "month")
        return d.getFullYear() === y && d.getMonth() === m;
      return (
        d.getFullYear() === y &&
        d.getMonth() === m &&
        d.getDate() === day
      );
    });

    filtered.forEach((b) => {
      if (b.status === "approved") approved++;
      else if (b.status === "rejected") rejected++;
      else pending++;

      if (b.groundType.toLowerCase() === "cricket") cricket++;
      if (b.groundType.toLowerCase() === "football") football++;
    });

    setReportData({
      totalCount: filtered.length,
      approvedCount: approved,
      rejectedCount: rejected,
      pendingCount: pending,
      cricketCount: cricket,
      footballCount: football,
    });
  };

  const handleDateChange = (_: any, date?: Date) => {
    setShowDatePicker(false);
    if (date) setSelectedDate(date);
  };

  /* ================= UI ================= */

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View
        style={[
          styles.headerContainer,
          { paddingTop: Math.max(insets.top + 10, 50) },
        ]}
      >
        <Text style={styles.headerTitle}>Booking Reports</Text>
      </View>

      <ScrollView style={styles.container}>
        {/* FILTER TYPE */}
        <View style={styles.filterContainer}>
          {["day", "month", "year"].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.filterButton,
                filterType === type && styles.activeFilter,
              ]}
              onPress={() => setFilterType(type as any)}
            >
              <Text
                style={[
                  styles.filterText,
                  filterType === type && styles.activeFilterText,
                ]}
              >
                {type.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* DATE PICKER */}
        <TouchableOpacity
          style={styles.datePickerButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.datePickerButton}>
            {filterType === "year"
              ? selectedDate.getFullYear()
              : filterType === "month"
              ? `${selectedDate.toLocaleString("default", {
                  month: "long",
                })} ${selectedDate.getFullYear()}`
              : selectedDate.toLocaleDateString()}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="default"
            onChange={handleDateChange}
          />
        )}

        {/* LOADING / STATS */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>Generating report...</Text>
          </View>
        ) : (
          <View style={styles.statsContainer}>
            <StatBox label="Total" value={reportData.totalCount} style={styles.totalStat} />
            <StatBox label="Approved" value={reportData.approvedCount} style={styles.approvedStat} />
            <StatBox label="Rejected" value={reportData.rejectedCount} style={styles.rejectedStat} />
            <StatBox label="Pending" value={reportData.pendingCount} style={styles.pendingStat} />
            <StatBox label="Cricket" value={reportData.cricketCount} style={styles.cricketStat} />
            <StatBox label="Football" value={reportData.footballCount} style={styles.footballStat} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= SMALL COMPONENT ================= */

function StatBox({ label, value, style }: any) {
  return (
    <View style={[styles.statBox, style]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeAreaContainer: { flex: 1, backgroundColor: "#fff" },
  headerContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: { fontSize: 24, fontWeight: "bold" },

  container: { flex: 1, padding: 16 },

  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
  },
  activeFilter: { backgroundColor: "#007AFF" },
  filterText: { color: "#333", fontWeight: "500" },
  activeFilterText: { color: "#fff" },

  datePickerButton: {
    padding: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },

  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statBox: {
    width: "48%",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },

  totalStat: { backgroundColor: "#e3f2fd" },
  approvedStat: { backgroundColor: "#e8f5e9" },
  rejectedStat: { backgroundColor: "#ffebee" },
  pendingStat: { backgroundColor: "#fffde7" },
  cricketStat: { backgroundColor: "#e0f7fa" },
  footballStat: { backgroundColor: "#f3e5f5" },

  statValue: { fontSize: 24, fontWeight: "bold" },
  statLabel: { fontSize: 14, color: "#666" },

  loadingContainer: {
    alignItems: "center",
    marginTop: 50,
  },
  loadingText: { marginTop: 10, color: "#666" },
});
