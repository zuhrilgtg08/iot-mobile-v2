// =====================================================
// PALET WARNA — mirror dari index.css dashboard web
// :root (terang) & [data-theme="dark"] (gelap).
// Warna brand (orange, teal, dst.) sama di kedua tema.
// =====================================================

export type Palette = {
  // brand / status
  orange: string;
  orangeSoft: string;
  tealDark: string;
  teal: string;
  lime: string;
  green: string;
  red: string;
  yellow: string;
  // surfaces & text
  bg: string;
  card: string;
  ink: string;
  inkSoft: string;
  muted: string;
  line: string;
  // form & misc
  fieldBg: string;
  fieldBorder: string;
  chip: string;
  hover: string;
  switchOff: string;
};

const BRAND = {
  orange: "#ef5b25",
  orangeSoft: "#f5a26b",
  tealDark: "#1f5f5b",
  teal: "#6dcfd6",
  lime: "#b5d33d",
  green: "#27ae60",
  red: "#e23d3d",
  yellow: "#e8a200",
};

export const LIGHT: Palette = {
  ...BRAND,
  bg: "#f4f5f7",
  card: "#ffffff",
  ink: "#16202a",
  inkSoft: "#5b6b7a",
  muted: "#93a1ad",
  line: "#eceef1",
  fieldBg: "#ffffff",
  fieldBorder: "#dfe3e7",
  chip: "#eef0f2",
  hover: "#f3f5f6",
  switchOff: "#d6dbe0",
};

export const DARK: Palette = {
  ...BRAND,
  bg: "#0f151b",
  card: "#1a232d",
  ink: "#e7edf2",
  inkSoft: "#9fb0bd",
  muted: "#6b7a88",
  line: "#27313d",
  fieldBg: "#131c25",
  fieldBorder: "#2c3947",
  chip: "#131c25",
  hover: "#222d38",
  switchOff: "#38454f",
};

export type ThemeName = "light" | "dark";

export const PALETTE: Record<ThemeName, Palette> = { light: LIGHT, dark: DARK };
