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
import { useRouter } from "expo-router";

// 🔴 WEB = localhost | MOBILE = IP address
const API_URL = "http://localhost/vr-gaming-backend/api/get_menu_games.php";

type Game = {
  id: number;
  title: string;
  description: string | null;
  duration: string | null;
  price: number;
};

export default function MenuPage() {
  const router = useRouter();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setGames(json.games);
        }
      })
      .catch((err) => console.log("FETCH ERROR:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Choose Your Game</Text>
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {loading && (
          <Text style={{ color: "#9CA3AF", textAlign: "center" }}>
            Loading games...
          </Text>
        )}

        {!loading &&
          games.map((game) => (
            <View key={game.id} style={styles.card}>
              <View style={styles.cardRow}>
                <Text style={styles.icon}>🎮</Text>

                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{game.title}</Text>

                  <Text style={styles.cardDesc}>
                    {game.description || "Exciting VR experience"}
                  </Text>

                  <View style={styles.metaRow}>
                    <Text style={styles.meta}>
                      ⏱ {game.duration || "Flexible"}
                    </Text>

                    <View style={styles.priceBadge}>
                      <Text style={styles.priceText}>₹{game.price}</Text>
                    </View>
                  </View>
                </View>
              </View>

              <TouchableOpacity
                style={styles.bookBtn}
                onPress={() =>
                  router.push({
                    pathname: "/screens/slotSelection",
                    params: {
                      gameId: game.id,
                      gameName: game.title,
                      price: game.price,
                      duration: game.duration,
                    },
                  })
                }
              >
                <Text style={styles.bookText}>Book Now →</Text>
              </TouchableOpacity>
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
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },

  contentContainer: {
    padding: 16,
  },

  card: {
    backgroundColor: "#1A102B",
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
  },

  cardRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  icon: {
    fontSize: 42,
    marginRight: 14,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  cardDesc: {
    marginTop: 6,
    color: "#9CA3AF",
    fontSize: 14,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 12,
  },

  meta: {
    fontSize: 13,
    color: "#A855F7",
    fontWeight: "600",
  },

  priceBadge: {
    backgroundColor: "#FACC15",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 10,
  },

  priceText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#000",
  },

  bookBtn: {
    marginTop: 18,
    backgroundColor: "#7C3AED",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  bookText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
