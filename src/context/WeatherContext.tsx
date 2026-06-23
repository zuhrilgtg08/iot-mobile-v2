import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import {
  fetchForecast,
  getCity,
  loadCity,
  setCity as persistCity,
} from "@/lib/weather";

type WeatherCtx = {
  city: string;
  data: any;
  loading: boolean;
  error: string | null;
  now: Date;
  tz: string;
  refresh: () => void;
  setCity: (c: string) => void;
};

const WeatherContext = createContext<WeatherCtx | null>(null);

const REFRESH_MS = 10 * 60 * 1000; // refetch cuaca tiap 10 menit

// Satu sumber data cuaca untuk widget & halaman Pantau Cuaca.
export function WeatherProvider({ children }: { children: ReactNode }) {
  const [city, setCityState] = useState(getCity());
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const load = useCallback(async (q: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchForecast(q);
      setData(res);
    } catch (e: any) {
      setError(e.message || "Gagal memuat cuaca");
    } finally {
      setLoading(false);
    }
  }, []);

  // Muat kota tersimpan sekali di awal.
  useEffect(() => {
    loadCity().then((c) => setCityState(c));
  }, []);

  // Fetch saat mount / kota berubah + interval refresh.
  useEffect(() => {
    load(city);
    timerRef.current = setInterval(() => load(city), REFRESH_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [city, load]);

  // Jam realtime (detik).
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const changeCity = useCallback((c: string) => {
    if (!c) return;
    persistCity(c);
    setCityState(c);
  }, []);

  const value: WeatherCtx = {
    city,
    data,
    loading,
    error,
    now,
    tz: data?.location?.tz_id || "Asia/Jakarta",
    refresh: () => load(city),
    setCity: changeCity,
  };

  return (
    <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>
  );
}

export function useWeather() {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error("useWeather harus dipakai di dalam WeatherProvider");
  return ctx;
}
