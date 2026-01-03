import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

/* ---------- TYPES ---------- */
type Slot = {
  id: number;
  time: string;
  capacity: number;
};

/* ---------- HELPERS ---------- */
const getMonthMatrix = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const matrix: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) matrix.push(null);
  for (let d = 1; d <= daysInMonth; d++) matrix.push(d);

  return matrix;
};

// 🔴 WEB = localhost | MOBILE = IP ADDRESS
const API_SLOTS = "http://localhost/vr-gaming-backend/api/get_slots.php";

export default function SlotSelection() {
  const router = useRouter();
  const { gameName, price, duration } = useLocalSearchParams();

  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<Date | null>(today);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);

  const monthMatrix = getMonthMatrix(year, month);

  /* ---------- FETCH SLOTS FROM DB ---------- */
  useEffect(() => {
    if (!gameName) return;

    fetch(`${API_SLOTS}?game=${gameName}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.slots)) {
          setSlots(json.slots);
        } else {
          setSlots([]);
        }
      })
      .catch((err) => console.log("SLOT FETCH ERROR:", err))
      .finally(() => setLoading(false));
  }, [gameName]);

  const changeMonth = (dir: number) => {
    if (month + dir < 0) {
      setMonth(11);
      setYear(year - 1);
    } else if (month + dir > 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + dir);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: "Select Time Slot",
          headerShown: true,
          headerStyle: { backgroundColor: "#0B0B0F" },
          headerTintColor: "#FFFFFF",
          headerBackTitle: "",
          headerTitleStyle: { fontWeight: "800", fontSize: 18 },
        }}
      />

      <StatusBar barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.content}>
        {/* GAME INFO */}
        <View style={styles.gameCard}>
          <Text style={styles.gameTitle}>🎮 {gameName}</Text>
          <Text style={styles.gameMeta}>
            ⏱ {duration} • ₹{price}
          </Text>
        </View>

        {/* CALENDAR */}
        <View style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            <TouchableOpacity onPress={() => changeMonth(-1)}>
              <Text style={styles.arrow}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.monthText}>
              {new Date(year, month).toLocaleString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </Text>

            <TouchableOpacity onPress={() => changeMonth(1)}>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.weekRow}>
            {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
              <Text key={d} style={styles.weekText}>
                {d}
              </Text>
            ))}
          </View>

          <View style={styles.dateGrid}>
            {monthMatrix.map((d, i) => {
              if (!d) return <View key={i} style={styles.dateEmpty} />;

              const dateObj = new Date(year, month, d);
              const active =
                selectedDate &&
                dateObj.toDateString() === selectedDate.toDateString();

              return (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.dateCell,
                    active && styles.dateActive,
                  ]}
                  onPress={() => {
                    setSelectedDate(dateObj);
                    setSelectedSlot(null);
                  }}
                >
                  <Text
                    style={[
                      styles.dateText,
                      active && styles.dateTextActive,
                    ]}
                  >
                    {d}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* TIME SLOTS */}
        <Text style={styles.sectionTitle}>Available Time Slots</Text>

        {loading && (
          <Text style={{ color: "#9CA3AF" }}>Loading slots...</Text>
        )}

        {!loading && slots.length === 0 && (
          <Text style={{ color: "#EF4444" }}>No slots available</Text>
        )}

        {!loading &&
          slots.map((slot) => {
            const active = selectedSlot === slot.time;

            return (
              <TouchableOpacity
                key={slot.id}
                style={[styles.slotCard, active && styles.slotActive]}
                onPress={() => setSelectedSlot(slot.time)}
              >
                <Text
                  style={[
                    styles.slotText,
                    active && styles.slotTextActive,
                  ]}
                >
                  {slot.time}
                </Text>
              </TouchableOpacity>
            );
          })}

        {/* CONTINUE */}
        <TouchableOpacity
          disabled={!selectedSlot || !selectedDate}
          style={[
            styles.continueBtn,
            (!selectedSlot || !selectedDate) && { opacity: 0.5 },
          ]}
          onPress={() =>
            router.push({
              pathname: "/screens/userDetails",
              params: {
                gameName,
                price,
                duration,
                date: selectedDate?.toDateString(),
                timeSlot: selectedSlot,
              },
            })
          }
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B0B0F" },
  content: { padding: 16 },

  gameCard: {
    backgroundColor: "#1A102B",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  gameTitle: { color: "#fff", fontWeight: "700", fontSize: 16 },
  gameMeta: { marginTop: 6, color: "#A855F7", fontWeight: "600" },

  calendarCard: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 14,
    marginBottom: 20,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  arrow: { fontSize: 28, color: "#A855F7", fontWeight: "800" },
  monthText: { color: "#fff", fontSize: 16, fontWeight: "800" },

  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  weekText: { color: "#9CA3AF", width: "14%", textAlign: "center" },

  dateGrid: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  dateCell: {
    width: "14%",
    height: 42,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
    borderRadius: 10,
  },
  dateActive: { backgroundColor: "#7C3AED" },
  dateText: { color: "#E5E7EB", fontWeight: "600" },
  dateTextActive: { color: "#fff", fontWeight: "800" },
  dateEmpty: { width: "14%", height: 42 },

  sectionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  slotCard: {
    backgroundColor: "#111827",
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  slotActive: { backgroundColor: "#7C3AED" },
  slotText: { color: "#E5E7EB", fontWeight: "600" },
  slotTextActive: { color: "#fff", fontWeight: "800" },

  continueBtn: {
    marginTop: 20,
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  continueText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});
