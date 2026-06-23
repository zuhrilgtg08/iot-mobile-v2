import { useEffect, useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { fetchHistory, type HistoryRow } from "@/lib/history";
import { METRICS, type MetricKey } from "@/lib/thresholds";
import { exportCsv } from "@/lib/csv";
import { notify, toast } from "@/lib/alerts";
import {
  PageHead,
  StatCard,
  StatusPill,
  Card,
  Btn,
  Select,
} from "@/components/ui";
import { AreaChart } from "@/components/Chart";

const LIMITS = [50, 100, 200, 500];
const fmtNum = (v: number | null, d = 1) =>
  v == null || Number.isNaN(v) ? "—" : Number(v).toFixed(d);

function fmtTime(date: Date | null) {
  if (!date) return "-";
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
function clock(date: Date | null) {
  if (!date) return "";
  return date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

export default function RiwayatScreen() {
  const { c } = useTheme();
  const [rows, setRows] = useState<HistoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [max, setMax] = useState(100);
  const [metric, setMetric] = useState<MetricKey>("temp");
  const m = METRICS[metric];

  const load = async (n: number) => {
    setLoading(true);
    try {
      setRows(await fetchHistory(n));
    } catch (err: any) {
      notify("error", "Gagal memuat riwayat", err.message?.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(max);
  }, [max]);

  const chartData = useMemo(
    () => [...rows].reverse().map((r) => ({ t: clock(r.time), value: r[metric] })),
    [rows, metric]
  );

  const summary = useMemo(() => {
    const xs = rows.map((r) => r[metric]).filter((v) => v != null) as number[];
    if (!xs.length) return { min: null, max: null, avg: null };
    return {
      min: Math.min(...xs),
      max: Math.max(...xs),
      avg: xs.reduce((a, b) => a + b, 0) / xs.length,
    };
  }, [rows, metric]);

  const dec = metric === "co" || metric === "co2" ? 0 : 1;

  const exportReport = async () => {
    const rowsCsv: (string | number)[][] = [
      ["waktu", "suhu", "kelembaban", "co", "co2", "status", "mode"],
    ];
    rows.forEach((r) =>
      rowsCsv.push([
        r.time ? r.time.toISOString() : "",
        r.temp ?? "",
        r.humidity ?? "",
        r.co ?? "",
        r.co2 ?? "",
        r.status,
        r.mode,
      ])
    );
    try {
      await exportCsv("riwayat-sensor.csv", rowsCsv);
    } catch {
      toast("error", "Gagal mengekspor CSV");
    }
  };

  const header = (
    <View>
      <PageHead
        title="Riwayat Sensor"
        subtitle="Data historis tersimpan di Firestore"
      >
        <Select
          value={max}
          onChange={(v) => setMax(Number(v))}
          width={160}
          options={LIMITS.map((n) => ({ label: `${n} data terakhir`, value: n }))}
        />
        <Btn label="Muat ulang" icon="refresh" size="sm" onPress={() => load(max)} disabled={loading} />
        <Btn label="Ekspor CSV" icon="download" size="sm" onPress={exportReport} disabled={!rows.length} />
      </PageHead>

      {/* Ringkasan */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14, marginBottom: 16 }}>
        <View style={{ width: "47%", flexGrow: 1 }}>
          <StatCard title="Jumlah Data" value={rows.length} unit="baris" badgeColor="#1f5f5b" icon="clock" />
        </View>
        <View style={{ width: "47%", flexGrow: 1 }}>
          <StatCard title={`Min ${m.label}`} value={fmtNum(summary.min, dec)} unit={m.unit} badgeColor={m.accent} icon={m.icon} />
        </View>
        <View style={{ width: "47%", flexGrow: 1 }}>
          <StatCard title={`Rata² ${m.label}`} value={fmtNum(summary.avg, dec)} unit={m.unit} badgeColor={m.accent} icon={m.icon} />
        </View>
        <View style={{ width: "47%", flexGrow: 1 }}>
          <StatCard title={`Max ${m.label}`} value={fmtNum(summary.max, dec)} unit={m.unit} badgeColor={m.accent} icon={m.icon} />
        </View>
      </View>

      {/* Trend */}
      <Card style={{ marginBottom: 16 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <Text style={{ fontSize: 16, fontWeight: "800", color: c.ink }}>Tren Historis</Text>
          <Select
            value={metric}
            onChange={(v) => setMetric(v)}
            width={150}
            options={Object.values(METRICS).map((mm) => ({ label: mm.label, value: mm.key }))}
          />
        </View>
        <AreaChart
          labels={chartData.map((d) => d.t)}
          data={chartData.map((d) => d.value)}
          accent={m.accent}
          decimals={dec}
          height={230}
        />
      </Card>

      {/* Tabel header */}
      <View style={{ flexDirection: "row", paddingHorizontal: 4, paddingBottom: 8 }}>
        <Text style={[th, { flex: 1.4, color: c.muted }]}>WAKTU</Text>
        <Text style={[th, { flex: 1, textAlign: "right", color: c.muted }]}>SUHU</Text>
        <Text style={[th, { flex: 1, textAlign: "right", color: c.muted }]}>CO</Text>
        <Text style={[th, { flex: 1, textAlign: "right", color: c.muted }]}>CO₂</Text>
        <Text style={[th, { flex: 1.1, textAlign: "right", color: c.muted }]}>STATUS</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: c.bg }}
      contentContainerStyle={{ padding: 18, paddingBottom: 40 }}
      data={rows}
      keyExtractor={(r) => r.id}
      ListHeaderComponent={header}
      ListEmptyComponent={
        <Text style={{ textAlign: "center", color: c.muted, padding: 24 }}>
          {loading ? "Memuat data…" : "Belum ada data riwayat. Pastikan backend mqtt-firestore berjalan."}
        </Text>
      }
      renderItem={({ item: r }) => (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingVertical: 12,
            paddingHorizontal: 4,
            borderBottomWidth: 1,
            borderBottomColor: c.line,
          }}
        >
          <Text style={[td, { flex: 1.4, fontWeight: "600", color: c.ink }]}>{fmtTime(r.time)}</Text>
          <Text style={[td, { flex: 1, textAlign: "right", color: c.inkSoft }]}>{fmtNum(r.temp, 1)}</Text>
          <Text style={[td, { flex: 1, textAlign: "right", color: c.inkSoft }]}>{fmtNum(r.co, 0)}</Text>
          <Text style={[td, { flex: 1, textAlign: "right", color: c.inkSoft }]}>{fmtNum(r.co2, 0)}</Text>
          <View style={{ flex: 1.1, alignItems: "flex-end" }}>
            <StatusPill level={(r.status || "aman").toLowerCase()} />
          </View>
        </View>
      )}
    />
  );
}

const th = { fontSize: 11, fontWeight: "700" as const, letterSpacing: 0.4 };
const td = { fontSize: 13 };
