import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PALETTE, type Palette, type ThemeName } from "@/theme/colors";

type ThemeCtx = {
  theme: ThemeName;
  toggle: () => void;
  c: Palette;
};

const ThemeContext = createContext<ThemeCtx | null>(null);
const KEY = "airdash_theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [theme, setTheme] = useState<ThemeName>(system === "dark" ? "dark" : "light");

  // Muat preferensi tersimpan (override pilihan sistem).
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((saved) => {
      if (saved === "light" || saved === "dark") setTheme(saved);
    });
  }, []);

  const toggle = () => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      AsyncStorage.setItem(KEY, next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle, c: PALETTE[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme harus dipakai di dalam ThemeProvider");
  return ctx;
}
