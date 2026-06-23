import AsyncStorage from "@react-native-async-storage/async-storage";

export const DEFAULT_BROKER = "ws://10.24.149.27:9001";
const KEY = "broker_url";

// Cache sinkron supaya useMQTT bisa connect tanpa menunggu await.
let cachedBroker = DEFAULT_BROKER;

// Dipanggil sekali saat app start agar cache terisi dari storage.
export async function loadBrokerUrl() {
  try {
    const v = await AsyncStorage.getItem(KEY);
    if (v) cachedBroker = v;
  } catch {
    // abaikan — pakai default
  }
  return cachedBroker;
}

export function getBrokerUrl() {
  return cachedBroker;
}

export async function setBrokerUrl(url: string) {
  if (url) {
    cachedBroker = url;
    await AsyncStorage.setItem(KEY, url);
  } else {
    cachedBroker = DEFAULT_BROKER;
    await AsyncStorage.removeItem(KEY);
  }
}

// Topik harus identik dengan sketch ESP32 (Kode_Sending_MQTT_ESP32V1)
export const TOPICS = {
  // monitoring (subscribe)
  temp: "iot/monitoring/temp",
  humidity: "iot/monitoring/humidity",
  co2: "iot/monitoring/co2",
  co: "iot/monitoring/co",
  status: "iot/status",
  modeStatus: "iot/mode/status",
  // kontrol (publish)
  ctrlFan: "iot/control/fan",
  ctrlBuzzer: "iot/control/buzzer",
  ctrlLed: "iot/control/led",
  ctrlMode: "iot/control/mode",
};
