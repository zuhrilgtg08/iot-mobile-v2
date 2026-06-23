import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useMqtt } from "@/context/MqttContext";
import { useTheme } from "@/context/ThemeContext";
import { TOPICS } from "@/lib/config";
import {
  Screen,
  PageHead,
  ConnBadge,
  Card,
  CardTitle,
  Banner,
  Segmented,
  Switch,
} from "@/components/ui";
import Icon from "@/components/Icon";

const LED_COLORS = [
  { key: "GREEN", label: "Hijau", color: "#27ae60" },
  { key: "YELLOW", label: "Kuning", color: "#e8a200" },
  { key: "RED", label: "Merah", color: "#e23d3d" },
  { key: "OFF", label: "Mati", color: "#93a1ad" },
];

export default function KontrolScreen() {
  const { publish, mode, connected } = useMqtt();
  const { c } = useTheme();
  const [fan, setFan] = useState(false);
  const [buzzer, setBuzzer] = useState(false);
  const [led, setLed] = useState("OFF");

  const manual = mode === "MANUAL";

  const setModeVal = (mm: string) => publish(TOPICS.ctrlMode, mm);

  const toggleFan = () => {
    if (!manual) return;
    const next = !fan;
    setFan(next);
    publish(TOPICS.ctrlFan, next ? "ON" : "OFF");
  };

  const toggleBuzzer = () => {
    if (!manual) return;
    const next = !buzzer;
    setBuzzer(next);
    publish(TOPICS.ctrlBuzzer, next ? "ON" : "OFF");
  };

  const setLedColor = (color: string) => {
    if (!manual) return;
    setLed(color);
    publish(TOPICS.ctrlLed, color);
  };

  const ledMeta = LED_COLORS.find((l) => l.key === led);

  return (
    <Screen>
      <PageHead
        title="Kontrol Aktuator"
        subtitle="Kendalikan kipas, buzzer & LED indikator ESP32"
      >
        <ConnBadge connected={connected} />
      </PageHead>

      {/* Mode */}
      <Card style={{ marginBottom: 16 }}>
        <CardTitle>Mode Operasi</CardTitle>
        <Text style={{ color: c.inkSoft, fontSize: 14, marginBottom: 14 }}>
          Mode AUTO: perangkat menentukan aktuator otomatis. Mode MANUAL: kontrol penuh
          dari aplikasi.
        </Text>
        <Segmented
          value={mode}
          onChange={setModeVal}
          options={[
            { label: "AUTO", value: "AUTO" },
            { label: "MANUAL", value: "MANUAL" },
          ]}
        />
      </Card>

      {!manual && (
        <Banner level="waspada">
          Mode saat ini AUTO. Aktifkan mode MANUAL untuk mengontrol aktuator secara langsung.
        </Banner>
      )}

      {/* Aktuator */}
      <Card style={{ marginBottom: 16, opacity: manual ? 1 : 0.55 }}>
        <CardTitle>Aktuator</CardTitle>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 14,
            borderBottomWidth: 1,
            borderBottomColor: c.line,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: 1 }}>
            <View style={[styleIc, { backgroundColor: "#6dcfd6" }]}>
              <Icon name="fan" size={22} color="#fff" />
            </View>
            <View>
              <Text style={{ fontWeight: "700", color: c.ink }}>Kipas / Ventilasi</Text>
              <Text style={{ fontSize: 13, color: c.muted }}>
                Relay — {fan ? "Menyala" : "Mati"}
              </Text>
            </View>
          </View>
          <Switch value={fan} onValueChange={toggleFan} disabled={!manual} />
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 14,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: 1 }}>
            <View style={[styleIc, { backgroundColor: "#ef5b25" }]}>
              <Icon name="bell" size={20} color="#fff" />
            </View>
            <View>
              <Text style={{ fontWeight: "700", color: c.ink }}>Buzzer Alarm</Text>
              <Text style={{ fontSize: 13, color: c.muted }}>{buzzer ? "Menyala" : "Mati"}</Text>
            </View>
          </View>
          <Switch value={buzzer} onValueChange={toggleBuzzer} disabled={!manual} />
        </View>
      </Card>

      {/* LED indikator */}
      <Card style={{ opacity: manual ? 1 : 0.55 }}>
        <CardTitle>LED Indikator</CardTitle>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <View style={[styleIc, { width: 56, height: 56, backgroundColor: ledMeta?.color || "#93a1ad" }]}>
            <Icon name="led" size={26} color="#fff" />
          </View>
          <View>
            <Text style={{ fontWeight: "700", color: c.ink }}>Status LED</Text>
            <Text style={{ fontSize: 13, color: c.muted }}>{ledMeta?.label}</Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
          {LED_COLORS.map((l) => {
            const active = led === l.key;
            return (
              <TouchableOpacity
                key={l.key}
                onPress={() => setLedColor(l.key)}
                disabled={!manual}
                style={{
                  width: "47%",
                  flexGrow: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  paddingVertical: 12,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: active ? c.orange : c.line,
                  backgroundColor: active ? c.orange : c.card,
                }}
              >
                <View style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: l.color }} />
                <Text style={{ fontWeight: "600", color: active ? "#fff" : c.ink }}>{l.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </Card>
    </Screen>
  );
}

const styleIc = {
  width: 44,
  height: 44,
  borderRadius: 12,
  alignItems: "center" as const,
  justifyContent: "center" as const,
};
