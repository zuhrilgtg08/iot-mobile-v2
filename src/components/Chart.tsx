import { useState, type ReactNode } from "react";
import { LayoutChangeEvent, Text, View } from "react-native";
import { LineChart, BarChart } from "react-native-chart-kit";
import { useTheme } from "@/context/ThemeContext";

// Ubah hex "#rrggbb" → rgba dengan opacity.
function withOpacity(hex: string, opacity: number) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

// Ukur lebar kontainer lalu render chart (chart-kit butuh width tetap).
function Measured({
  height,
  children,
  empty,
}: {
  height: number;
  empty?: boolean;
  children: (width: number) => ReactNode;
}) {
  const { c } = useTheme();
  const [w, setW] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width);
  return (
    <View
      onLayout={onLayout}
      style={{ height, justifyContent: "center", overflow: "hidden" }}
    >
      {empty ? (
        <Text style={{ color: c.muted, textAlign: "center", fontSize: 13 }}>
          Belum ada data…
        </Text>
      ) : w > 0 ? (
        children(w)
      ) : null}
    </View>
  );
}

function useChartConfig(accent: string, decimals: number) {
  const { c } = useTheme();
  return {
    backgroundGradientFrom: c.card,
    backgroundGradientTo: c.card,
    decimalPlaces: decimals,
    color: (o = 1) => withOpacity(accent, o),
    labelColor: () => c.muted,
    propsForBackgroundLines: { stroke: c.line, strokeDasharray: "4 6" },
    propsForDots: { r: "0" },
    fillShadowGradient: accent,
    fillShadowGradientFrom: accent,
    fillShadowGradientTo: accent,
    fillShadowGradientOpacity: 0.22,
    fillShadowGradientFromOpacity: 0.3,
    fillShadowGradientToOpacity: 0.02,
  };
}

// Buat label sparse supaya sumbu-X tidak penuh sesak.
function sparseLabels(labels: string[], keep = 5) {
  const n = labels.length;
  if (n <= keep) return labels;
  const step = Math.ceil(n / keep);
  return labels.map((l, i) => (i % step === 0 ? l : ""));
}

// ---------- Area / Line chart ----------
export function AreaChart({
  labels,
  data,
  accent,
  height = 220,
  decimals = 1,
}: {
  labels: string[];
  data: (number | null)[];
  accent: string;
  height?: number;
  decimals?: number;
}) {
  const config = useChartConfig(accent, decimals);
  const clean = data.map((v) => (v == null || Number.isNaN(v) ? 0 : v));
  const empty = clean.length === 0;
  return (
    <Measured height={height} empty={empty}>
      {(width) => (
        <LineChart
          data={{ labels: sparseLabels(labels), datasets: [{ data: clean }] }}
          width={width}
          height={height}
          chartConfig={config}
          bezier
          withDots={false}
          withInnerLines
          withOuterLines={false}
          fromZero={false}
          style={{ marginLeft: -12, borderRadius: 8 }}
        />
      )}
    </Measured>
  );
}

// ---------- Sparkline (tanpa sumbu) ----------
export function Sparkline({
  data,
  accent,
  height = 80,
}: {
  data: (number | null)[];
  accent: string;
  height?: number;
}) {
  const config = useChartConfig(accent, 1);
  const clean = data.map((v) => (v == null || Number.isNaN(v) ? 0 : v));
  const empty = clean.length < 2;
  return (
    <Measured height={height} empty={empty}>
      {(width) => (
        <LineChart
          // chart-kit reserves a 64px left gutter for y-labels; render wider
          // and shift left by the same amount so the line spans the full card.
          data={{ labels: [], datasets: [{ data: clean }] }}
          width={width + 64}
          height={height}
          chartConfig={config}
          bezier
          withDots={false}
          withInnerLines={false}
          withOuterLines={false}
          withHorizontalLabels={false}
          withVerticalLabels={false}
          style={{ marginLeft: -64 }}
        />
      )}
    </Measured>
  );
}

// ---------- Bar chart (snapshot) ----------
export function BarSnapshot({
  labels,
  data,
  colors,
  height = 220,
}: {
  labels: string[];
  data: number[];
  colors: string[];
  height?: number;
}) {
  const { c } = useTheme();
  const config = {
    backgroundGradientFrom: c.card,
    backgroundGradientTo: c.card,
    decimalPlaces: 0,
    color: (o = 1) => withOpacity(c.tealDark, o),
    labelColor: () => c.inkSoft,
    propsForBackgroundLines: { stroke: c.line, strokeDasharray: "4 6" },
    barPercentage: 0.6,
  };
  const empty = data.length === 0;
  return (
    <Measured height={height} empty={empty}>
      {(width) => (
        <BarChart
          data={{
            labels,
            datasets: [
              { data, colors: colors.map((col) => () => col) },
            ],
          }}
          width={width}
          height={height}
          chartConfig={config}
          fromZero
          withInnerLines
          withCustomBarColorFromData
          flatColor
          showValuesOnTopOfBars
          yAxisLabel=""
          yAxisSuffix=""
          style={{ marginLeft: -12, borderRadius: 8 }}
        />
      )}
    </Measured>
  );
}
