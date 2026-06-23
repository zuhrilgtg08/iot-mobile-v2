import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { Link } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import AuthHero from "@/components/AuthHero";
import { Btn, Field, Input } from "@/components/ui";

const cleanErr = (m = "") =>
  m.replace("Firebase: ", "").replace(/\(auth.*\)\.?/, "").trim() ||
  "Terjadi kesalahan.";

export default function LoginScreen() {
  const { login } = useAuth();
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    setError("");
    setBusy(true);
    try {
      await login(form);
      // Redirect ditangani RootNavigator setelah user ter-set.
    } catch (err: any) {
      setError(cleanErr(err.message));
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: c.bg }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={{ paddingBottom: 30 }}
        keyboardShouldPersistTaps="handled"
        style={{ marginTop: -insets.top }}
      >
        <View style={{ paddingTop: insets.top }}>
          <AuthHero />
        </View>

        <View style={{ padding: 22 }}>
          <Text style={{ fontSize: 24, fontWeight: "800", color: c.ink }}>
            Selamat datang 👋
          </Text>
          <Text style={{ color: c.inkSoft, marginTop: 4, marginBottom: 22 }}>
            Masuk untuk mengakses dashboard Anda.
          </Text>

          {error ? (
            <View style={{ backgroundColor: "#fde7e7", borderRadius: 10, padding: 12, marginBottom: 16 }}>
              <Text style={{ color: "#b62525", fontSize: 13 }}>{error}</Text>
            </View>
          ) : null}

          <Field label="Email">
            <Input
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="nama@email.com"
              value={form.email}
              onChangeText={(t) => setForm({ ...form, email: t })}
            />
          </Field>

          <Field label="Password">
            <Input
              secureTextEntry
              placeholder="••••••••"
              value={form.password}
              onChangeText={(t) => setForm({ ...form, password: t })}
            />
          </Field>

          <Btn
            label={busy ? "Memproses…" : "Masuk"}
            variant="primary"
            onPress={onSubmit}
            disabled={busy}
            style={{ paddingVertical: 13, marginTop: 4 }}
          />

          <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 18 }}>
            <Text style={{ color: c.inkSoft }}>Belum punya akun? </Text>
            <Link href="/(auth)/register" style={{ color: c.orange, fontWeight: "700" }}>
              Daftar di sini
            </Link>
          </View>

          <View
            style={{
              marginTop: 22,
              backgroundColor: c.chip,
              borderWidth: 1,
              borderColor: c.fieldBorder,
              borderStyle: "dashed",
              borderRadius: 12,
              padding: 13,
            }}
          >
            <Text style={{ color: c.inkSoft, fontSize: 13 }}>
              Login menggunakan akun Firebase. Belum punya admin? Akun pertama yang
              mendaftar otomatis menjadi Admin.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
