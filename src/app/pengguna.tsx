import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import {
  listUsers,
  adminCreateUser,
  updateUser,
  updateUserRole,
  deleteUser,
  ROLES,
  ROLE_LABEL,
  type Profile,
  type Role,
} from "@/lib/auth";
import { notify, confirmDialog, toast } from "@/lib/alerts";
import {
  Card,
  Btn,
  Field,
  Input,
  Select,
  ModalFrame,
} from "@/components/ui";
import Icon from "@/components/Icon";

function fmtDate(iso: string | null) {
  try {
    return new Date(iso!).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "-";
  }
}
const cleanErr = (m = "") => m.replace("Firebase: ", "").trim();
const EMPTY = { name: "", email: "", password: "", role: ROLES.VIEWER as Role };

export default function PenggunaScreen() {
  const { user: me, can } = useAuth();
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ mode: "create" | "edit"; id?: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(EMPTY);

  // Guard role
  useEffect(() => {
    if (!can("users")) router.back();
  }, [can, router]);

  const refresh = async () => {
    setLoading(true);
    try {
      setUsers(await listUsers());
    } catch (err: any) {
      notify("error", "Gagal memuat", cleanErr(err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const counts = {
    total: users.length,
    admin: users.filter((u) => u.role === ROLES.ADMIN).length,
    operator: users.filter((u) => u.role === ROLES.OPERATOR).length,
    viewer: users.filter((u) => u.role === ROLES.VIEWER).length,
  };

  const isLastAdmin = (id?: string) => {
    const target = users.find((u) => u.id === id);
    const admins = users.filter((u) => u.role === ROLES.ADMIN);
    return target?.role === ROLES.ADMIN && admins.length <= 1;
  };

  const adminOptionDisabled = (currentRole: Role | null) =>
    counts.admin > 0 && currentRole !== ROLES.ADMIN;

  const roleOptions = (currentRole: Role | null) =>
    Object.values(ROLES).map((r) => ({
      label: ROLE_LABEL[r],
      value: r,
      disabled: r === ROLES.ADMIN && adminOptionDisabled(currentRole),
    }));

  const openCreate = () => {
    setForm(EMPTY);
    setError("");
    setModal({ mode: "create" });
  };
  const openEdit = (u: Profile) => {
    setForm({ name: u.name, email: u.email, password: "", role: u.role });
    setError("");
    setModal({ mode: "edit", id: u.id });
  };
  const closeModal = () => setModal(null);

  const editing = modal?.mode === "edit";
  const editingUser = editing ? users.find((u) => u.id === modal?.id) : null;

  const onSubmit = async () => {
    setError("");
    if (editing && form.role !== ROLES.ADMIN && isLastAdmin(modal?.id)) {
      setError("Tidak bisa menurunkan role admin terakhir.");
      return;
    }
    setSaving(true);
    try {
      if (modal?.mode === "create") {
        await adminCreateUser(form);
        toast("success", "Pengguna ditambahkan");
      } else {
        await updateUser(modal!.id!, { name: form.name, email: form.email, role: form.role });
        toast("success", "Data pengguna diperbarui");
      }
      setForm(EMPTY);
      closeModal();
      await refresh();
    } catch (err: any) {
      setError(cleanErr(err.message));
    } finally {
      setSaving(false);
    }
  };

  const onRole = async (id: string, role: Role) => {
    if (role !== ROLES.ADMIN && isLastAdmin(id)) {
      notify("warning", "Tidak diizinkan", "Tidak bisa menurunkan role admin terakhir.");
      return;
    }
    try {
      await updateUserRole(id, role);
      await refresh();
      toast("success", "Role diperbarui");
    } catch (err: any) {
      notify("error", "Gagal", cleanErr(err.message));
    }
  };

  const onDelete = async (id: string, name: string) => {
    const ok = await confirmDialog({
      title: "Hapus pengguna?",
      text: `Profil "${name}" akan dihapus dari aplikasi.`,
      confirmText: "Ya, hapus",
    });
    if (!ok) return;
    try {
      await deleteUser(id);
      await refresh();
      toast("success", "Pengguna dihapus");
    } catch (err: any) {
      notify("error", "Gagal menghapus", cleanErr(err.message));
    }
  };

  const SummaryCard = ({ title, value, color }: { title: string; value: number; color: string }) => (
    <View style={{ width: "47%", flexGrow: 1 }}>
      <Card>
        <Text style={{ fontSize: 14, fontWeight: "700", color: c.ink }}>{title}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
          <Text style={{ fontSize: 30, fontWeight: "800", color: c.ink }}>{value}</Text>
          <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: color, alignItems: "center", justifyContent: "center" }}>
            <Icon name="users" size={22} color="#fff" />
          </View>
        </View>
      </Card>
    </View>
  );

  const header = (
    <View>
      <View style={{ flexDirection: "row", justifyContent: "flex-end", marginBottom: 14 }}>
        <Btn label="Tambah Pengguna" icon="plus" variant="primary" onPress={openCreate} />
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14, marginBottom: 16 }}>
        <SummaryCard title="Total" value={counts.total} color="#1f5f5b" />
        <SummaryCard title="Admin" value={counts.admin} color="#ef5b25" />
        <SummaryCard title="Operator" value={counts.operator} color="#6dcfd6" />
        <SummaryCard title="Viewer" value={counts.viewer} color="#b5d33d" />
      </View>
    </View>
  );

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
        <Text style={{ fontSize: 18, fontWeight: "800", color: c.ink }}>Manajemen Pengguna</Text>
      </View>

      <FlatList
        contentContainerStyle={{ padding: 18, paddingBottom: 40 }}
        data={users}
        keyExtractor={(u) => u.id}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", color: c.muted, padding: 20 }}>
            {loading ? "Memuat data…" : "Belum ada pengguna."}
          </Text>
        }
        renderItem={({ item: u }) => (
          <Card style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "700", color: c.ink, fontSize: 15 }}>
                  {u.name}
                  {u.id === me?.id && <Text style={{ color: c.muted, fontWeight: "500" }}> (Anda)</Text>}
                </Text>
                <Text style={{ color: c.inkSoft, fontSize: 13 }}>{u.email}</Text>
                <Text style={{ color: c.muted, fontSize: 12, marginTop: 2 }}>Terdaftar {fmtDate(u.createdAt)}</Text>
              </View>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <Btn icon="edit" size="sm" onPress={() => openEdit(u)} />
                <Btn
                  icon="trash"
                  size="sm"
                  variant="danger"
                  onPress={() => onDelete(u.id, u.name)}
                  disabled={u.id === me?.id}
                />
              </View>
            </View>
            <View style={{ marginTop: 12 }}>
              <Select
                value={u.role}
                onChange={(v) => onRole(u.id, v)}
                options={roleOptions(u.role)}
              />
            </View>
          </Card>
        )}
      />

      {/* Modal create/edit */}
      <ModalFrame visible={!!modal} onClose={closeModal} title={editing ? "Edit Pengguna" : "Tambah Pengguna"}>
        <ScrollView style={{ maxHeight: 460 }} keyboardShouldPersistTaps="handled">
          {error ? (
            <View style={{ backgroundColor: "#fde7e7", borderRadius: 10, padding: 11, marginBottom: 14 }}>
              <Text style={{ color: "#b62525", fontSize: 13 }}>{error}</Text>
            </View>
          ) : null}

          <Field label="Nama lengkap">
            <Input value={form.name} onChangeText={(t) => setForm({ ...form, name: t })} />
          </Field>
          <Field
            label="Email"
            hint={editing ? "Memperbarui email profil. Email login tetap akun Firebase Auth." : undefined}
          >
            <Input
              autoCapitalize="none"
              keyboardType="email-address"
              value={form.email}
              onChangeText={(t) => setForm({ ...form, email: t })}
            />
          </Field>
          {!editing && (
            <Field label="Password">
              <Input
                placeholder="Minimal 6 karakter"
                value={form.password}
                onChangeText={(t) => setForm({ ...form, password: t })}
              />
            </Field>
          )}
          <Field
            label="Role"
            hint={
              counts.admin > 0 && (editing ? editingUser?.role !== ROLES.ADMIN : true)
                ? "Sudah ada admin — sistem dibatasi hanya 1 admin."
                : undefined
            }
          >
            <Select
              value={form.role}
              onChange={(v) => setForm({ ...form, role: v })}
              options={roleOptions(editing ? editingUser?.role ?? null : null)}
            />
          </Field>

          <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop: 6 }}>
            <Btn label="Batal" variant="ghost" onPress={closeModal} />
            <Btn
              label={saving ? "Menyimpan…" : editing ? "Simpan" : "Tambah"}
              variant="primary"
              onPress={onSubmit}
              disabled={saving}
            />
          </View>
        </ScrollView>
      </ModalFrame>
    </View>
  );
}
