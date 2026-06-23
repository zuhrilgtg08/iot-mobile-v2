import { createContext, useContext, type ReactNode } from "react";
import { useMQTT, type MqttState } from "@/hooks/useMQTT";

const MqttContext = createContext<MqttState | null>(null);

// Satu koneksi MQTT dibagi ke seluruh halaman dalam tab layout.
export function MqttProvider({ children }: { children: ReactNode }) {
  const mqtt = useMQTT();
  return <MqttContext.Provider value={mqtt}>{children}</MqttContext.Provider>;
}

export function useMqtt() {
  const ctx = useContext(MqttContext);
  if (!ctx) throw new Error("useMqtt harus dipakai di dalam MqttProvider");
  return ctx;
}
