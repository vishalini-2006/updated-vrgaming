import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { router, Stack } from "expo-router";
import { Calendar } from "react-native-calendars";

/* ================= TYPES ================= */

interface BookingSlot {
  id: string;
  timeSlot: string;
  status: "pending" | "approved" | "rejected";
  date: string; // YYYY-MM-DD
  groundType: string;
}

/* ================= DATE HELPERS ================= */

const formatDate = (date: Date) =>
  `${date.getDate().toString().padStart(2, "0")}-${(
    date.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${date.getFullYear()}`;

const formatCalendarDate = (date: Date) =>
  `${date.getFullYear()}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

/* ================= MOCK DATA (NO FIREBASE) ================= */

const MOCK_BOOKINGS: BookingSlot[] = [
  {
    id: "1",
    date: "2025-01-22",
    timeSlot: "07:00 AM - 10:00 AM",
    status: "approved",
    groundType: "football",
  },
  {
    id: "2",
    date: "2025-01-22",
    timeSlot: "10:00 AM - 01:00 PM",
    status: "pending",
    groundType: "football",
  },
  {
    id: "3",
    date: "2025-01-25",
    timeSlot: "08:00 AM - 05:00 PM (Full Day)",
    status: "approved",
    groundType: "football",
  },
];

/* ================= COMPONENT ================= */

export default function FootballBooking() {
  const [selectedDate, setSelectedDate] = useState<Date>(
    new Date(Date.now() + 86400000)
  );
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingSlots, setBookingSlots] = useState<BookingSlot[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const timeSlots = [
    "07:00 AM - 10:00 AM",
    "10:00 AM - 01:00 PM",
    "02:00 PM - 05:00 PM",
  ];
  const fullDaySlot = "08:00 AM - 05:00 PM (Full Day)";
  const groundType = "football";

  /* ================= LOAD BOOKINGS ================= */

  useEffect(() => {
    loadBookingsForDate();
  }, [selectedDate]);

  const loadBookingsForDate = () => {
    setIsLoading(true);
    setTimeout(() => {
      const d = formatCalendarDate(selectedDate);
      setBookingSlots(
        MOCK_BOOKINGS.filter(
          (b) => b.groundType === groundType && b.date === d
        )
      );
      setSelectedSlot(null);
      setIsLoading(false);
    }, 500);
  };

  /* ================= SLOT RULES ================= */

  const isAnySlotUnavailable = () =>
    timeSlots.some((slot) =>
      bookingSlots.some(
        (b) =>
          b.timeSlot === slot &&
          (b.status === "approved" || b.status === "pending")
      )
    );

  const isFullDayUnavailable = () =>
    bookingSlots.some(
      (b) =>
        b.timeSlot === fullDaySlot &&
        (b.status === "approved" || b.status === "pending")
    );

  const isSlotAvailable = (slot: string) => {
    if (slot !== fullDaySlot && isFullDayUnavailable()) return false;
    if (slot === fullDaySlot && isAnySlotUnavailable()) return false;

    return !bookingSlots.some(
      (b) =>
        b.timeSlot === slot &&
        (b.status === "approved" || b.status === "pending")
    );
  };

  const getSlotStyle = (slot: string) => {
    const base = [styles.slot];
    const slotBookings = bookingSlots.filter((b) => b.timeSlot === slot);

    if (
      slotBookings.some((b) => b.status === "approved") ||
      (slot !== fullDaySlot && isFullDayUnavailable())
    )
      return [...base, styles.bookedSlot];

    if (slotBookings.some((b) => b.status === "pending"))
      return [...base, styles.pendingSlot];

    return base;
  };

  const getSlotStatusText = (slot: string) => {
    if (slot !== fullDaySlot && isFullDayUnavailable())
      return "Unavailable (Full Day)";

    const slotBookings = bookingSlots.filter((b) => b.timeSlot === slot);
    if (slotBookings.some((b) => b.status === "approved")) return "Booked";
    if (slotBookings.some((b) => b.status === "pending"))
      return "Pending Approval";
    return "Available";
  };

  /* ================= CALENDAR MARKING ================= */

  const getMarkedDates = () => {
    const marked: any = {};

    MOCK_BOOKINGS.forEach((b) => {
      marked[b.date] = {
        customStyles: {
          container: {
            backgroundColor:
              b.status === "approved"
                ? "rgba(255,0,0,0.2)"
                : "rgba(255,255,0,0.2)",
            borderRadius: 20,
          },
        },
      };
    });

    marked[formatCalendarDate(selectedDate)] = {
      selected: true,
      selectedColor: "#4caf50",
    };

    return marked;
  };

  /* ================= CONTINUE ================= */

  const handleContinue = () => {
    if (!selectedSlot) return;
    router.push({
      pathname: "/screens/userDetails",
      params: {
        date: selectedDate.toISOString(),
        timeSlot: selectedSlot,
        groundType,
      },
    });
  };

  /* ================= UI ================= */

  return (
    <>
      <Stack.Screen options={{ headerTitle: "", headerTransparent: true }} />

      <View style={styles.container}>
        <Text style={styles.title}>Book Your Football Slot</Text>

        <Calendar
          minDate={
            new Date(Date.now() + 86400000).toISOString().split("T")[0]
          }
          markedDates={getMarkedDates()}
          markingType="custom"
          onDayPress={(day: { timestamp: string | number | Date; }) =>
            setSelectedDate(new Date(day.timestamp))
          }
        />

        <Text style={styles.selectedDateText}>
          Selected Date: {formatDate(selectedDate)}
        </Text>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4caf50" />
            <Text style={styles.loadingText}>Loading slots...</Text>
          </View>
        ) : (
          <ScrollView style={styles.slotsContainer}>
            {/* FULL DAY SLOT */}
            <TouchableOpacity
              style={[
                ...getSlotStyle(fullDaySlot),
                styles.fullDaySlot,
                selectedSlot === fullDaySlot &&
                  isSlotAvailable(fullDaySlot) &&
                  styles.selectedSlot,
              ]}
              disabled={!isSlotAvailable(fullDaySlot)}
              onPress={() => setSelectedSlot(fullDaySlot)}
            >
              <Text style={styles.slotText}>{fullDaySlot}</Text>
              <Text style={styles.statusText}>
                {getSlotStatusText(fullDaySlot)}
              </Text>
            </TouchableOpacity>

            <View style={styles.divider}>
              <Text style={styles.dividerText}>- OR -</Text>
            </View>

            {/* REGULAR SLOTS */}
            <View style={styles.gridContainer}>
              {timeSlots.map((slot) => (
                <TouchableOpacity
                  key={slot}
                  style={[
                    ...getSlotStyle(slot),
                    styles.gridSlot,
                    selectedSlot === slot &&
                      isSlotAvailable(slot) &&
                      styles.selectedSlot,
                  ]}
                  disabled={!isSlotAvailable(slot)}
                  onPress={() => setSelectedSlot(slot)}
                >
                  <Text style={styles.slotText}>{slot}</Text>
                  <Text style={styles.statusText}>
                    {getSlotStatusText(slot)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedSlot && styles.disabledButton,
          ]}
          disabled={!selectedSlot}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 60,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  slotsContainer: { marginBottom: 20 },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridSlot: {
    width: "48%",
    height: 90,
    marginBottom: 10,
  },
  fullDaySlot: {
    width: "100%",
    marginBottom: 10,
  },
  slot: {
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#e8f5e9",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#a5d6a7",
  },
  selectedSlot: {
    backgroundColor: "#4caf50",
    borderColor: "#2e7d32",
  },
  slotText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#333",
    textAlign: "center",
  },
  continueButton: {
    backgroundColor: "#4A90E2",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
  continueButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  bookedSlot: {
    backgroundColor: "#ffcdd2",
    borderColor: "#e57373",
  },
  pendingSlot: {
    backgroundColor: "#fff9c4",
    borderColor: "#fff176",
  },
  statusText: {
    fontSize: 13,
    marginTop: 6,
    fontWeight: "500",
    textAlign: "center",
  },
  loadingContainer: {
    alignItems: "center",
    marginTop: 30,
  },
  loadingText: {
    marginTop: 10,
    color: "#666",
  },
  divider: {
    marginVertical: 10,
    alignItems: "center",
  },
  dividerText: {
    color: "#666",
    fontWeight: "500",
  },
  selectedDateText: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 16,
    fontWeight: "500",
    color: "#4caf50",
  },
});
