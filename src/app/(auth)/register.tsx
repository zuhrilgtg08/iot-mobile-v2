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

export default function RegisterScreen() {
  const { register } = useAuth();
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    setError("");
    if (form.password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }
    setBusy(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password });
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
            Buat akun baru
          </Text>
          <Text style={{ color: c.inkSoft, marginTop: 4, marginBottom: 22 }}>
            Daftar untuk mulai memantau perangkat IoT Anda.
          </Text>

          {error ? (
            <View style={{ backgroundColor: "#fde7e7", borderRadius: 10, padding: 12, marginBottom: 16 }}>
              <Text style={{ color: "#b62525", fontSize: 13 }}>{error}</Text>
            </View>
          ) : null}

          <Field label="Nama lengkap">
            <Input
              placeholder="Nama Anda"
              value={form.name}
              onChangeText={(t) => setForm({ ...form, name: t })}
            />
          </Field>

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
              placeholder="Minimal 6 karakter"
              value={form.password}
              onChangeText={(t) => setForm({ ...form, password: t })}
            />
          </Field>

          <Field label="Konfirmasi password">
            <Input
              secureTextEntry
              placeholder="Ulangi password"
              value={form.confirm}
              onChangeText={(t) => setForm({ ...form, confirm: t })}
            />
          </Field>

          <Btn
            label={busy ? "Memproses…" : "Daftar"}
            variant="primary"
            onPress={onSubmit}
            disabled={busy}
            style={{ paddingVertical: 13, marginTop: 4 }}
          />

          <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 18 }}>
            <Text style={{ color: c.inkSoft }}>Sudah punya akun? </Text>
            <Link href="/(auth)/login" style={{ color: c.orange, fontWeight: "700" }}>
              Masuk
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
              Akun baru berperan Viewer. Admin dapat mengubah role di menu Pengguna.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
