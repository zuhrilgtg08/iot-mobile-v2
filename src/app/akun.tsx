import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { ROLE_LABEL } from "@/lib/auth";
import { getBrokerUrl, setBrokerUrl, DEFAULT_BROKER } from "@/lib/config";
import { Btn, Card, CardTitle, Field, Input } from "@/components/ui";
import Icon from "@/components/Icon";
import { toast } from "@/lib/alerts";

function initials(name = "") {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function AkunScreen() {
  const { user, logout, can } = useAuth();
  const { theme, toggle, c } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [broker, setBroker] = useState(getBrokerUrl());

  const saveBroker = async () => {
    await setBrokerUrl(broker.trim() || DEFAULT_BROKER);
    toast("success", "Broker tersimpan. Buka ulang app untuk terhubung.");
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top }}>
      {/* Top bar */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          paddingHorizontal: 12,
          paddingVertical: 10,
          backgroundColor: c.card,
          borderBottomWidth: 1,
          borderBottomColor: c.line,
        }}
      >
        <TouchableOpacity onPress={() => router.back()} hitSlop={8} style={{ padding: 6 }}>
          <Icon name="logout" size={22} color={c.ink} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: c.ink }}>Akun & Pengaturan</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40, gap: 18 }}>
        {/* Profil */}
        <Card>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: c.tealDark,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "800", fontSize: 18 }}>
                {initials(user?.name)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontWeight: "800", color: c.ink }}>
                {user?.name}
              </Text>
              <Text style={{ color: c.inkSoft, fontSize: 13 }}>{user?.email}</Text>
              <View
                style={{
                  alignSelf: "flex-start",
                  marginTop: 6,
                  backgroundColor: c.orange + "22",
                  borderRadius: 999,
                  paddingHorizontal: 10,
                  paddingVertical: 3,
                }}
              >
                <Text style={{ color: c.orange, fontWeight: "700", fontSize: 12 }}>
                  {ROLE_LABEL[user?.role ?? "viewer"]}
                </Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Pengaturan */}
        <Card>
          <CardTitle>Tampilan</CardTitle>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Icon name={theme === "dark" ? "moon" : "sun"} size={20} color={c.inkSoft} />
              <Text style={{ color: c.ink, fontWeight: "600" }}>
                Mode {theme === "dark" ? "Gelap" : "Terang"}
              </Text>
            </View>
            <Btn
              label={theme === "dark" ? "Ke Terang" : "Ke Gelap"}
              icon={theme === "dark" ? "sun" : "moon"}
              size="sm"
              onPress={toggle}
            />
          </View>
        </Card>

        {/* Broker MQTT */}
        <Card>
          <CardTitle>Broker MQTT</CardTitle>
          <Field label="URL Broker (WebSocket)" hint="Contoh: ws://192.168.1.10:9001">
            <Input
              autoCapitalize="none"
              placeholder={DEFAULT_BROKER}
              value={broker}
              onChangeText={setBroker}
            />
          </Field>
          <Btn label="Simpan Broker" variant="primary" icon="download" onPress={saveBroker} />
        </Card>

        {/* Admin: manajemen pengguna */}
        {can("users") && (
          <Card>
            <CardTitle>Manajemen</CardTitle>
            <Btn
              label="Kelola Pengguna"
              icon="users"
              onPress={() => router.push("/pengguna")}
            />
          </Card>
        )}

        <Btn label="Keluar" variant="danger" icon="logout" onPress={() => logout()} />
      </ScrollView>
    </View>
  );
}
