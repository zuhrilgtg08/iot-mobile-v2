// Kumpulan ikon SVG (stroke = currentColor) port dari Icon.jsx dashboard.
import Svg, { Path, Circle, Rect, G } from "react-native-svg";
import { type ReactNode } from "react";
import { type ColorValue } from "react-native";

const paths: Record<string, ReactNode> = {
  dashboard: (
    <G>
      <Rect x="3" y="3" width="7" height="9" rx="1.5" />
      <Rect x="14" y="3" width="7" height="5" rx="1.5" />
      <Rect x="14" y="12" width="7" height="9" rx="1.5" />
      <Rect x="3" y="16" width="7" height="5" rx="1.5" />
    </G>
  ),
  monitoring: <Path d="M3 12h4l3 8 4-16 3 8h4" />,
  control: (
    <G>
      <Circle cx="12" cy="12" r="3" />
      <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </G>
  ),
  users: (
    <G>
      <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <Circle cx="9" cy="7" r="4" />
      <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </G>
  ),
  temp: <Path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />,
  humidity: <Path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />,
  co: (
    <G>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M8 12a4 4 0 1 1 1 2.5" />
    </G>
  ),
  co2: (
    <G>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M7 13c-1.5 0-2-3 .5-3M14 10v4M17 10v4M14 10h3M14 14h3" />
    </G>
  ),
  logout: (
    <G>
      <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <Path d="M16 17l5-5-5-5M21 12H9" />
    </G>
  ),
  alert: (
    <G>
      <Path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <Path d="M12 9v4M12 17h.01" />
    </G>
  ),
  fan: (
    <G>
      <Path d="M12 12c0-3 .5-7 3-7s2 4 0 5-3 2-3 2zM12 12c3 0 7 .5 7 3s-4 2-5 0-2-3-2-3zM12 12c0 3-.5 7-3 7s-2-4 0-5 3-2 3-2zM12 12c-3 0-7-.5-7-3s4-2 5 0 2 3 2 3z" />
      <Circle cx="12" cy="12" r="1.5" />
    </G>
  ),
  bell: (
    <G>
      <Path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9z" />
      <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </G>
  ),
  led: <Path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />,
  plus: <Path d="M12 5v14M5 12h14" />,
  edit: (
    <G>
      <Path d="M12 20h9" />
      <Path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </G>
  ),
  trash: <Path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />,
  download: <Path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />,
  sun: (
    <G>
      <Circle cx="12" cy="12" r="4" />
      <Path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </G>
  ),
  moon: <Path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />,
  clock: (
    <G>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M12 7v5l3 2" />
    </G>
  ),
  refresh: (
    <G>
      <Path d="M23 4v6h-6M1 20v-6h6" />
      <Path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </G>
  ),
  cloud: <Path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
  pin: (
    <G>
      <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <Circle cx="12" cy="10" r="3" />
    </G>
  ),
  wind: <Path d="M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2M17.6 6.6A2.5 2.5 0 1 1 19 11H2" />,
  gauge: (
    <G>
      <Path d="M12 14l4-4" />
      <Path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </G>
  ),
  eye: (
    <G>
      <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <Circle cx="12" cy="12" r="3" />
    </G>
  ),
  umbrella: (
    <G>
      <Path d="M12 2a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z" />
      <Path d="M12 11v7a2.5 2.5 0 0 1-5 0" />
    </G>
  ),
  sunrise: (
    <G>
      <Path d="M17 18a5 5 0 0 0-10 0" />
      <Path d="M12 2v7M5.2 11.2l1.4 1.4M1 18h2M21 18h2M18.4 12.6l1.4-1.4M22 22H2M8 6l4-4 4 4" />
    </G>
  ),
};

export default function Icon({
  name,
  size = 20,
  color = "#5b6b7a",
}: {
  name: string;
  size?: number;
  color?: ColorValue;
}) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] || null}
    </Svg>
  );
}
