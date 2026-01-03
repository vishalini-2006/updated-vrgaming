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
  date: string;
  groundType: string;
}

/* ================= DATE HELPERS ================= */

const formatDate = (date: Date) =>
  `${date.getDate().toString().padStart(2, "0")}-${(
    date.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${date.getFullYear()}`;

const formatDateForCalendar = (date: Date) =>
  `${date.getFullYear()}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

/* ================= MOCK BOOKINGS (NO FIREBASE) ================= */

const MOCK_BOOKINGS: BookingSlot[] = [
  {
    id: "1",
    date: "2025-01-20",
    timeSlot: "09:00 AM - 05:00 PM",
    status: "approved",
    groundType: "cricket",
  },
  {
    id: "2",
    date: "2025-01-22",
    timeSlot: "09:00 AM - 05:00 PM",
    status: "pending",
    groundType: "cricket",
  },
];

/* ================= COMPONENT ================= */

export default function CricketBooking() {
  const [selectedDate, setSelectedDate] = useState<Date>(
    new Date(Date.now() + 86400000)
  );
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingSlots, setBookingSlots] = useState<BookingSlot[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const timeSlots = ["09:00 AM - 05:00 PM"];
  const groundType = "cricket";

  /* ================= LOAD MOCK DATA ================= */

  useEffect(() => {
    loadBookingsForDate();
  }, [selectedDate]);

  const loadBookingsForDate = () => {
    setIsLoading(true);

    setTimeout(() => {
      const selectedDateStr = formatDateForCalendar(selectedDate);
      const slots = MOCK_BOOKINGS.filter(
        (b) =>
          b.groundType === groundType && b.date === selectedDateStr
      );
      setBookingSlots(slots);
      setSelectedSlot(null);
      setIsLoading(false);
    }, 500);
  };

  /* ================= SLOT LOGIC ================= */

  const isSlotAvailable = (slot: string) => {
    const slotBookings = bookingSlots.filter((b) => b.timeSlot === slot);
    if (slotBookings.length === 0) return true;

    return !slotBookings.some(
      (b) => b.status === "approved" || b.status === "pending"
    );
  };

  const getSlotStatusText = (slot: string) => {
    const slotBookings = bookingSlots.filter((b) => b.timeSlot === slot);
    if (slotBookings.some((b) => b.status === "approved")) return "Booked";
    if (slotBookings.some((b) => b.status === "pending"))
      return "Pending Approval";
    return "Available";
  };

  const getSlotStyle = (slot: string) => {
    const slotBookings = bookingSlots.filter((b) => b.timeSlot === slot);
    if (slotBookings.some((b) => b.status === "approved"))
      return [styles.slot, styles.bookedSlot];
    if (slotBookings.some((b) => b.status === "pending"))
      return [styles.slot, styles.pendingSlot];
    return [styles.slot];
  };

  /* ================= CALENDAR MARKS ================= */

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

    const selected = formatDateForCalendar(selectedDate);
    marked[selected] = {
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
      <Stack.Screen
        options={{
          headerTitle: "",
          headerTransparent: true,
        }}
      />

      <View style={styles.container}>
        <Text style={styles.title}>Book Your Cricket Slot</Text>

        <Calendar
          minDate={
            new Date(Date.now() + 86400000).toISOString().split("T")[0]
          }
          markingType="custom"
          markedDates={getMarkedDates()}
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
            {timeSlots.map((slot) => {
              const available = isSlotAvailable(slot);
              const status = getSlotStatusText(slot);

              return (
                <TouchableOpacity
                  key={slot}
                  style={[
                    ...getSlotStyle(slot),
                    selectedSlot === slot &&
                      available &&
                      styles.selectedSlot,
                  ]}
                  disabled={!available}
                  onPress={() => setSelectedSlot(slot)}
                >
                  <Text
                    style={[
                      styles.slotText,
                      selectedSlot === slot &&
                        available &&
                        styles.selectedSlotText,
                    ]}
                  >
                    {slot}
                  </Text>
                  <Text
                    style={[
                      styles.statusText,
                      status === "Booked" && styles.bookedStatusText,
                      status === "Pending Approval" &&
                        styles.pendingStatusText,
                    ]}
                  >
                    {status}
                  </Text>
                </TouchableOpacity>
              );
            })}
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
  slotsContainer: { marginTop: 20 },
  slot: {
    padding: 16,
    borderRadius: 8,
    marginVertical: 6,
    alignItems: "center",
    backgroundColor: "#e8f5e9",
  },
  selectedSlot: {
    backgroundColor: "#4caf50",
  },
  slotText: {
    fontSize: 16,
    color: "#333",
  },
  selectedSlotText: {
    color: "#fff",
    fontWeight: "bold",
  },
  bookedSlot: {
    backgroundColor: "#ffcdd2",
  },
  pendingSlot: {
    backgroundColor: "#fff9c4",
  },
  statusText: {
    marginTop: 6,
    fontSize: 14,
  },
  bookedStatusText: {
    color: "#b71c1c",
    fontWeight: "bold",
  },
  pendingStatusText: {
    color: "#f57f17",
    fontWeight: "bold",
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
  loadingContainer: {
    marginTop: 30,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#666",
  },
  selectedDateText: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 16,
    fontWeight: "500",
    color: "#4caf50",
  },
});
