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
import { Screen, PageHead, ConnBadge, Card } from "@/components/ui";
import { Sparkline } from "@/components/Chart";
import Icon from "@/components/Icon";

const KEYS: MetricKey[] = ["temp", "humidity", "co", "co2"];
const fmt = (v: number | null, d = 1) =>
  v == null || Number.isNaN(v) ? "—" : v.toFixed(d);

function stat(history: any[], key: MetricKey, fn: (xs: number[]) => number) {
  const xs = history.map((h) => h[key]).filter((v) => v != null) as number[];
  if (!xs.length) return null;
  return fn(xs);
}

export default function MonitoringScreen() {
  const { values, history, connected } = useMqtt();
  const { c } = useTheme();

  return (
    <Screen>
      <PageHead
        title="Monitoring Sensor"
        subtitle="Detail pembacaan tiap sensor & riwayat singkat"
      >
        <ConnBadge connected={connected} />
      </PageHead>

      <View style={{ gap: 16 }}>
        {KEYS.map((key) => {
          const meta = METRICS[key];
          const val = values[key];
          const lvl = levelOf(key, val);
          const d = key === "co2" || key === "co" ? 0 : 1;
          const min = stat(history, key, (xs) => Math.min(...xs));
          const max = stat(history, key, (xs) => Math.max(...xs));
          const avg = stat(history, key, (xs) => xs.reduce((a, b) => a + b, 0) / xs.length);
          const color = LEVEL_COLOR[lvl];

          return (
            <Card key={key}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <View
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 14,
                    backgroundColor: meta.accent,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name={meta.icon} size={24} color="#fff" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: "700", fontSize: 16, color: c.ink }}>{meta.label}</Text>
                  <Text style={{ color: c.muted, fontSize: 13 }}>Ambang batas sensor</Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    backgroundColor: color + "22",
                    borderRadius: 999,
                    paddingHorizontal: 11,
                    paddingVertical: 5,
                  }}
                >
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }} />
                  <Text style={{ color, fontWeight: "700", fontSize: 13 }}>{LEVEL_LABEL[lvl]}</Text>
                </View>
              </View>

              <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6 }}>
                <Text style={{ fontSize: 38, fontWeight: "800", color: c.ink }}>{fmt(val, d)}</Text>
                <Text style={{ color: c.inkSoft, fontWeight: "600" }}>{meta.unit}</Text>
              </View>

              <Sparkline
                data={history.map((h) => h[key])}
                accent={meta.accent}
                height={70}
              />

              <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
                <Text style={{ color: c.inkSoft, fontSize: 13 }}>
                  Min: <Text style={{ fontWeight: "700" }}>{fmt(min, d)}</Text>
                </Text>
                <Text style={{ color: c.inkSoft, fontSize: 13 }}>
                  Rata²: <Text style={{ fontWeight: "700" }}>{fmt(avg, d)}</Text>
                </Text>
                <Text style={{ color: c.inkSoft, fontSize: 13 }}>
                  Max: <Text style={{ fontWeight: "700" }}>{fmt(max, d)}</Text>
                </Text>
              </View>
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}
