import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

// 🔴 CHANGE IP IF NEEDED
const API_URL = "http://localhost/vr-gaming-backend/api/get_games.php";

export default function HomePage() {
  const router = useRouter();

  const [searchText, setSearchText] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [games, setGames] = useState<any[]>([]);

 useEffect(() => {
  fetch(API_URL)
    .then((res) => {
      console.log("RAW RESPONSE:", res);
      return res.json();   // ✅ MUST return
    })
    .then((data) => {
      console.log("JSON DATA:", data);
      setGames(data);
    })
    .catch((err) => console.log("FETCH ERROR:", err));
}, []);


  const filteredGames = games.filter((g) =>
    g?.name?.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logoText}>VR GAMING</Text>

        <View style={styles.rightArea}>
          {showSearch && (
            <TextInput
              placeholder="Search games"
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
            />
          )}

          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={22} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setShowSearch(!showSearch);
              setSearchText("");
            }}
          >
            <Ionicons
              name={showSearch ? "close" : "search"}
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* BANNER */}
        <View style={styles.banner}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1581091870627-3c3515d8a7f4",
            }}
            style={styles.bannerImage}
          />
          <Text style={styles.bannerText}>
            Immersive Online Game Booking
          </Text>
        </View>

        {/* TITLE */}
        <View style={styles.titleRow}>
          <Text style={styles.sectionTitle}>Available Games</Text>
        </View>

        {/* GAMES FROM DB */}
        {filteredGames.length > 0 &&
          filteredGames.map((game) => (
            <View key={game.id} style={styles.card}>
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1598550476439-6847785fcea6",
                }}
                style={styles.cardImage}
              />

              <View style={styles.cardBody}>
                <View style={styles.cardHeaderRow}>
                  <View>
                    <Text style={styles.cardTitle}>{game.name}</Text>
                    <Text style={styles.cardLocation}>
                      {game.duration || "Flexible duration"}
                    </Text>
                  </View>

                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>₹ {game.price}</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.gameChip}
                  onPress={() =>
                    router.push({
                      pathname: "/(tabs)/menu",
                      params: { gameName: game.name },
                    })
                  }
                >
                  <Text style={styles.gameText}>Book Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B0B0F" },

  header: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#1F1F2B",
  },

  logoText: { color: "#fff", fontSize: 16, fontWeight: "800" },

  rightArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  searchInput: {
    height: 36,
    width: 160,
    borderRadius: 18,
    backgroundColor: "#1F1F2B",
    paddingHorizontal: 12,
    color: "#fff",
  },

  banner: { margin: 16, borderRadius: 16, overflow: "hidden" },
  bannerImage: { width: "100%", height: 160 },
  bannerText: {
    position: "absolute",
    bottom: 16,
    left: 16,
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },

  titleRow: { paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },

  card: {
    marginHorizontal: 16,
    marginBottom: 28,
    borderRadius: 18,
    backgroundColor: "#1A102B",
    overflow: "hidden",
  },

  cardImage: { width: "100%", height: 200 },
  cardBody: { padding: 14 },

  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cardTitle: { color: "#fff", fontSize: 16, fontWeight: "700" },
  cardLocation: { color: "#9CA3AF", fontSize: 13 },

  ratingBadge: {
    backgroundColor: "#FACC15",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  ratingText: { fontWeight: "800", color: "#000" },

  gameChip: {
    marginTop: 12,
    backgroundColor: "#7C3AED",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    alignSelf: "flex-start",
  },

  gameText: { color: "#fff", fontSize: 13, fontWeight: "600" },
});
