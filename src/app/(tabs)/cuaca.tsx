import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { useWeather } from "@/context/WeatherContext";
import { useTheme } from "@/context/ThemeContext";
import {
  iconUrl,
  formatTime,
  AQI_US,
  searchCity,
  translateCondition,
} from "@/lib/weather";
import { Screen, PageHead, Card, CardTitle, Btn, Banner, Input } from "@/components/ui";
import { AreaChart } from "@/components/Chart";
import Icon from "@/components/Icon";

const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function dayName(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const tgl = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(d);
  return `${HARI[d.getDay()]}, ${tgl}`;
}

function Metric({ icon, label, value, color }: { icon: string; label: string; value: string; color?: string }) {
  const { c } = useTheme();
  return (
    <View
      style={{
        width: "47%",
        flexGrow: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: c.card,
        borderWidth: 1,
        borderColor: c.line,
        borderRadius: 12,
        padding: 14,
      }}
    >
      <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: c.chip, alignItems: "center", justifyContent: "center" }}>
        <Icon name={icon} size={18} color={c.tealDark} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: "800", color: color || c.ink }}>{value}</Text>
        <Text style={{ fontSize: 12, color: c.inkSoft }}>{label}</Text>
      </View>
    </View>
  );
}

export default function CuacaScreen() {
  const { data, loading, error, now, tz, setCity, refresh } = useWeather();
  const { c } = useTheme();
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<any[]>([]);

  const cur = data?.current;
  const loc = data?.location;
  const forecast = data?.forecast?.forecastday || [];
  const alerts = data?.alerts?.alert || [];
  const aqiIndex = cur?.air_quality?.["us-epa-index"];
  const aqi = AQI_US[aqiIndex];

  const hours =
    forecast[0]?.hour?.map((h: any) => ({
      time: h.time.split(" ")[1],
      temp: Math.round(h.temp_c),
    })) || [];

  const onSearch = async (v: string) => {
    setTerm(v);
    if (v.trim().length < 2) return setResults([]);
    try {
      setResults(await searchCity(v));
    } catch {
      setResults([]);
    }
  };

  const pick = (name: string) => {
    setCity(name);
    setTerm("");
    setResults([]);
  };

  return (
    <Screen>
      <PageHead title="Pantau Cuaca" subtitle="Cuaca terkini, ramalan & kualitas udara">
        <View style={{ flex: 1, minWidth: 200, position: "relative" }}>
          <Input placeholder="Cari kota…" value={term} onChangeText={onSearch} autoCapitalize="words" />
          {results.length > 0 && (
            <View
              style={{
                position: "absolute",
                top: 48,
                left: 0,
                right: 0,
                backgroundColor: c.card,
                borderWidth: 1,
                borderColor: c.line,
                borderRadius: 12,
                overflow: "hidden",
                zIndex: 30,
              }}
            >
              {results.slice(0, 6).map((r) => (
                <TouchableOpacity
                  key={r.id}
                  onPress={() => pick(r.name)}
                  style={{ paddingVertical: 11, paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: c.line }}
                >
                  <Text style={{ color: c.ink }}>
                    {r.name}, {r.region || r.country}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
        <Btn label="Perbarui" icon="refresh" size="sm" onPress={refresh} />
      </PageHead>

      {error && <Banner level="bahaya">Gagal memuat data cuaca: {error}</Banner>}

      {alerts.length > 0 && (
        <Banner level="waspada">
          {alerts[0].headline || "Peringatan cuaca"}
          {alerts[0].event ? ` — ${alerts[0].event}` : ""}
        </Banner>
      )}

      {!data && loading && (
        <Card>
          <Text style={{ textAlign: "center", color: c.muted }}>Memuat data cuaca…</Text>
        </Card>
      )}

      {cur && loc && (
        <>
          {/* Hero */}
          <View
            style={{
              backgroundColor: c.tealDark,
              borderRadius: 18,
              padding: 18,
              marginBottom: 16,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <Image source={{ uri: iconUrl(cur.condition?.icon) }} style={{ width: 72, height: 72 }} contentFit="contain" />
                <View>
                  <Text style={{ color: "#fff", fontSize: 44, fontWeight: "800" }}>{Math.round(cur.temp_c)}°</Text>
                  <Text style={{ color: "#dceeec", fontSize: 14, fontWeight: "600" }}>
                    {translateCondition(cur.condition?.text)}
                  </Text>
                </View>
              </View>
            </View>
            <View style={{ marginTop: 14 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                <Icon name="pin" size={15} color="#fff" />
                <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>
                  {loc.name}
                  {loc.region ? `, ${loc.region}` : ""} · {loc.country}
                </Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6, marginTop: 6 }}>
                <Text style={{ color: "#fff", fontSize: 28, fontWeight: "800" }}>{formatTime(now, tz)}</Text>
                {tz === "Asia/Jakarta" && <Text style={{ color: "#cfe6e3", fontWeight: "700" }}>WIB</Text>}
              </View>
              <Text style={{ color: "#dceeec", fontSize: 14, marginTop: 2 }}>
                Terasa seperti {Math.round(cur.feelslike_c)}°C
              </Text>
            </View>
          </View>

          {/* Metrik */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
            <Metric icon="humidity" label="Kelembaban" value={`${cur.humidity}%`} />
            <Metric icon="wind" label="Angin" value={`${cur.wind_kph} km/j`} />
            <Metric icon="gauge" label="Tekanan" value={`${cur.pressure_mb} mb`} />
            <Metric icon="eye" label="Jarak Pandang" value={`${cur.vis_km} km`} />
            <Metric icon="sun" label="Indeks UV" value={`${cur.uv}`} />
            <Metric icon="umbrella" label="Curah Hujan" value={`${cur.precip_mm} mm`} />
            <Metric icon="cloud" label="Tutupan Awan" value={`${cur.cloud}%`} />
            {aqi && <Metric icon="co2" label="Kualitas Udara" value={aqi.label} color={aqi.color} />}
          </View>

          {/* Grafik suhu jam-an */}
          <Card style={{ marginBottom: 16 }}>
            <CardTitle>Suhu Per Jam (Hari Ini)</CardTitle>
            <AreaChart
              labels={hours.map((h: any) => h.time)}
              data={hours.map((h: any) => h.temp)}
              accent="#ef5b25"
              decimals={0}
              height={220}
            />
          </Card>

          {/* Ramalan */}
          <Card>
            <CardTitle>Ramalan {forecast.length} Hari</CardTitle>
            {forecast.map((f: any) => (
              <View
                key={f.date}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                  paddingVertical: 10,
                  borderBottomWidth: 1,
                  borderBottomColor: c.line,
                }}
              >
                <Text style={{ width: 96, fontWeight: "700", color: c.ink, fontSize: 14 }}>{dayName(f.date)}</Text>
                <Image source={{ uri: iconUrl(f.day.condition?.icon) }} style={{ width: 34, height: 34 }} contentFit="contain" />
                <Text style={{ flex: 1, fontSize: 13, color: c.inkSoft }} numberOfLines={1}>
                  {translateCondition(f.day.condition?.text)}
                </Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                  <Icon name="umbrella" size={13} color={c.tealDark} />
                  <Text style={{ fontSize: 13, color: c.tealDark }}>{f.day.daily_chance_of_rain}%</Text>
                </View>
                <Text style={{ fontSize: 15, color: c.ink }}>
                  <Text style={{ fontWeight: "800" }}>{Math.round(f.day.maxtemp_c)}°</Text>
                  <Text style={{ color: c.muted }}>  {Math.round(f.day.mintemp_c)}°</Text>
                </Text>
              </View>
            ))}
            {forecast[0]?.astro && (
              <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 14, paddingTop: 14, borderTopWidth: 1, borderTopColor: c.line }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Icon name="sunrise" size={15} color={c.inkSoft} />
                  <Text style={{ color: c.inkSoft, fontSize: 13 }}>Terbit {forecast[0].astro.sunrise}</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Icon name="sun" size={15} color={c.inkSoft} />
                  <Text style={{ color: c.inkSoft, fontSize: 13 }}>Terbenam {forecast[0].astro.sunset}</Text>
                </View>
              </View>
            )}
          </Card>
        </>
      )}
    </Screen>
  );
}
