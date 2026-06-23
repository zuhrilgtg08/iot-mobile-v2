import { StyleSheet, Text, View } from "react-native";
import Icon from "@/components/Icon";

// Versi ringkas dari AuthSide web — banner hijau di atas form auth.
export default function AuthHero() {
  return (
    <View style={styles.hero}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Icon name="humidity" size={22} color="#fff" />
        </View>
        <View>
          <Text style={styles.name}>AirDash</Text>
          <Text style={styles.sub}>IoT Monitoring Udara</Text>
        </View>
      </View>
      <Text style={styles.title}>Pantau kualitas udara secara cerdas.</Text>
      <Text style={styles.desc}>
        Sistem monitoring & kontrol lingkungan berbasis ESP32. Data sensor langsung
        dari perangkat melalui protokol MQTT.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: "#1f5f5b",
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 30,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 22 },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "#ef5b25",
    alignItems: "center",
    justifyContent: "center",
  },
  name: { color: "#fff", fontWeight: "800", fontSize: 18 },
  sub: { color: "#9fc4c1", fontSize: 12 },
  title: { color: "#fff", fontSize: 26, fontWeight: "800", lineHeight: 32 },
  desc: { color: "#c8e0de", fontSize: 14, marginTop: 10, lineHeight: 20 },
});
