import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";
import { COLORS } from "../lib/theme";

export default function GradientScreen({ children }: any) {
  return (
    <LinearGradient
      colors={COLORS.bgGradient}
      style={{ flex: 1 }}
    >
      {children}
    </LinearGradient>import {
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  View,
  Text,
  Linking,
  Platform,
  StatusBar,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { COLORS } from "../../lib/theme";

export default function CollegeGroundScreen() {
  const router = useRouter();

  const ground = {
    id: 1,
    name: "FISAT COLLEGE GROUND",
    description:
      "The beautiful and well-maintained infrastructure for sports facilities are perfect for the sportive mind.",
    image: require("../../assets/images/crick_ground.png"),
    location: "Hormis Nagar, Mookkannoor, Angamaly",
    coordinates: { latitude: 10.23, longitude: 76.41 },
    facilities: ["Football", "Cricket"],
  };

  return (
    <LinearGradient colors={COLORS.gradient} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Ground Booking</Text>
            <Text style={styles.subtitle}>
              All details about our sports facility
            </Text>
          </View>

          {/* CARD */}
          <View style={styles.card}>
            <Image source={ground.image} style={styles.image} />

            <Text style={styles.name}>{ground.name}</Text>
            <Text style={styles.desc}>{ground.description}</Text>

            <Text style={styles.location}>📍 {ground.location}</Text>

            <Text style={styles.section}>Facilities</Text>
            <View style={styles.facilities}>
              {ground.facilities.map((f, i) => (
                <View key={i} style={styles.tag}>
                  <Text style={styles.tagText}>{f}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={styles.bookBtn}
              onPress={() => router.push("/(tabs)/menu")}
            >
              <Text style={styles.bookText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

  );
}
