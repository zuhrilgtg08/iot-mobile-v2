import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { useWeather } from "@/context/WeatherContext";
import {
  iconUrl,
  formatDate,
  formatTime,
  translateCondition,
} from "@/lib/weather";
import Icon from "@/components/Icon";

// Widget ringkas: lokasi + cuaca terkini + tanggal + jam realtime.
export default function WeatherWidget() {
  const { data, loading, error, now, tz, city } = useWeather();
  const cur = data?.current;
  const loc = data?.location;

  return (
    <View style={styles.widget}>
      <View style={styles.row}>
        {cur ? (
          <Image
            style={styles.icon}
            source={{ uri: iconUrl(cur.condition?.icon) }}
            contentFit="contain"
          />
        ) : (
          <View style={[styles.icon, styles.iconPh]}>
            <Icon name="cloud" size={22} color="#fff" />
          </View>
        )}
        <View style={{ flex: 1, minWidth: 0 }}>
          <View style={styles.loc}>
            <Icon name="pin" size={13} color="#fff" />
            <Text style={styles.locTxt} numberOfLines={1}>
              {loc?.name || city}
            </Text>
          </View>
          <Text style={styles.cond} numberOfLines={1}>
            {error
              ? "Cuaca tak tersedia"
              : cur
              ? `${Math.round(cur.temp_c)}°C · ${translateCondition(cur.condition?.text)}`
              : loading
              ? "Memuat cuaca…"
              : "—"}
          </Text>
        </View>
      </View>

      <View style={styles.clockRow}>
        <Text style={styles.clock}>{formatTime(now, tz)}</Text>
        {tz === "Asia/Jakarta" && <Text style={styles.tz}>WIB</Text>}
      </View>
      <Text style={styles.date}>{formatDate(now, tz)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  widget: {
    backgroundColor: "#1f5f5b",
    borderRadius: 16,
    padding: 16,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  icon: { width: 40, height: 40 },
  iconPh: { alignItems: "center", justifyContent: "center", opacity: 0.9 },
  loc: { flexDirection: "row", alignItems: "center", gap: 4 },
  locTxt: { color: "#fff", fontSize: 13, fontWeight: "700" },
  cond: { color: "#dceeec", fontSize: 12, marginTop: 2 },
  clockRow: { flexDirection: "row", alignItems: "baseline", gap: 6, marginTop: 12 },
  clock: { color: "#fff", fontSize: 26, fontWeight: "800" },
  tz: { color: "#cfe6e3", fontSize: 11, fontWeight: "700" },
  date: { color: "#cfe6e3", fontSize: 12, marginTop: 2 },
});
