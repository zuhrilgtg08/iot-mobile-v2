import { useState } from "react";
import { Text, View } from "react-native";
import { useMqtt } from "@/context/MqttContext";
import { useTheme } from "@/context/ThemeContext";
import {
  METRICS,
  levelOf,
  LEVEL_LABEL,
  LEVEL_COLOR,
  type MetricKey,
} from "@/lib/thresholds";
import { exportCsv } from "@/lib/csv";
import { toast } from "@/lib/alerts";
import {
  Screen,
  PageHead,
  ConnBadge,
  StatCard,
  StatusPill,
  Card,
  Btn,
  Select,
} from "@/components/ui";
import { AreaChart, BarSnapshot } from "@/components/Chart";

const KEYS: MetricKey[] = ["temp", "humidity", "co", "co2"];
const fmt = (v: number | null, d = 1) =>
  v == null || Number.isNaN(v) ? "—" : v.toFixed(d);

export default function DashboardScreen() {
  const { values, history, connected, status, mode } = useMqtt();
  const { c } = useTheme();
  const [metric, setMetric] = useState<MetricKey>("temp");
  const m = METRICS[metric];

  const snapshot = KEYS.map((key) => ({
    name: METRICS[key].label.split(" ")[0],
    value: values[key] ?? 0,
    fill: METRICS[key].accent,
  }));

  const exportReport = async () => {
    const rows: (string | number)[][] = [["waktu", "suhu", "kelembaban", "co", "co2"]];
    history.forEach((h) =>
      rows.push([h.time, h.temp ?? "", h.humidity ?? "", h.co ?? "", h.co2 ?? ""])
    );
    try {
      await exportCsv("laporan-sensor.csv", rows);
    } catch {
      toast("error", "Gagal mengekspor CSV");
    }
  };

  return (
    <Screen>
      <PageHead
        title="Monitoring Udara"
        subtitle="Suhu, kelembaban & kualitas gas (CO / CO₂) real-time"
      >
        <ConnBadge connected={connected} />
        <Btn label="Ekspor CSV" icon="download" size="sm" onPress={exportReport} />
      </PageHead>

      {(status === "BAHAYA" || status === "WASPADA") && (
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            alignItems: "center",
            backgroundColor: status === "BAHAYA" ? "#fde7e7" : "#fdf3dc",
            borderColor: status === "BAHAYA" ? "#f5c6c6" : "#f1dca6",
            borderWidth: 1,
            borderRadius: 16,
            padding: 14,
            marginBottom: 16,
          }}
        >
          <Text style={{ flex: 1, fontWeight: "600", color: status === "BAHAYA" ? "#b62525" : "#946a00" }}>
            Status sistem: {status} — periksa kondisi lingkungan.
            {status === "BAHAYA" ? " Ventilasi/kipas sebaiknya diaktifkan." : ""}
          </Text>
        </View>
      )}

      {/* KPI cards 2x2 */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14, marginBottom: 18 }}>
        {KEYS.map((key) => {
          const meta = METRICS[key];
          const val = values[key];
          const lvl = levelOf(key, val);
          return (
            <View key={key} style={{ width: "47%", flexGrow: 1 }}>
              <StatCard
                title={meta.label}
                value={fmt(val, key === "co2" || key === "co" ? 0 : 1)}
                unit={meta.unit}
                badgeColor={meta.accent}
                icon={meta.icon}
                foot={LEVEL_LABEL[lvl]}
                footColor={LEVEL_COLOR[lvl]}
              />
            </View>
          );
        })}
      </View>

      {/* Trend chart */}
      <Card style={{ marginBottom: 16 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <Text style={{ fontSize: 16, fontWeight: "800", color: c.ink }}>Tren Sensor</Text>
          <Select
            value={metric}
            onChange={(v) => setMetric(v)}
            width={150}
            options={Object.values(METRICS).map((mm) => ({ label: mm.label, value: mm.key }))}
          />
        </View>
        <AreaChart
          labels={history.map((h) => h.time)}
          data={history.map((h) => h[metric])}
          accent={m.accent}
          decimals={metric === "co" || metric === "co2" ? 0 : 1}
          height={230}
        />
      </Card>

      {/* Snapshot bar chart */}
      <Card>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <Text style={{ fontSize: 16, fontWeight: "800", color: c.ink }}>Nilai Terkini</Text>
          <StatusPill level={(status?.toLowerCase?.() as any) || "aman"} />
        </View>
        <BarSnapshot
          labels={snapshot.map((s) => s.name)}
          data={snapshot.map((s) => Number(s.value) || 0)}
          colors={snapshot.map((s) => s.fill)}
          height={230}
        />
        <Text style={{ marginTop: 8, fontSize: 13, color: c.inkSoft }}>
          Mode perangkat: <Text style={{ fontWeight: "700" }}>{mode}</Text>
        </Text>
      </Card>
    </Screen>
  );
}
