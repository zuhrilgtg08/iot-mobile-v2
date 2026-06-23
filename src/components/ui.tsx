import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  type TextInputProps,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import { LEVEL_LABEL, LEVEL_COLOR, type Level } from "@/lib/thresholds";
import Icon from "@/components/Icon";

// ---------- Screen wrapper ----------
export function Screen({
  children,
  scroll = true,
  refreshing,
}: {
  children: ReactNode;
  scroll?: boolean;
  refreshing?: ReactNode;
}) {
  const { c } = useTheme();
  if (!scroll) {
    return <View style={{ flex: 1, backgroundColor: c.bg }}>{children}</View>;
  }
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.bg }}
      contentContainerStyle={{ padding: 18, paddingBottom: 40 }}
      keyboardShouldPersistTaps="handled"
    >
      {refreshing}
      {children}
    </ScrollView>
  );
}

// ---------- Page header ----------
export function PageHead({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  const { c } = useTheme();
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={{ fontSize: 24, fontWeight: "800", color: c.ink }}>{title}</Text>
      {subtitle && (
        <Text style={{ color: c.inkSoft, marginTop: 4, fontSize: 14 }}>{subtitle}</Text>
      )}
      {children && (
        <View style={styles.headActions}>{children}</View>
      )}
    </View>
  );
}

// ---------- Card ----------
export function Card({
  children,
  style,
  padded = true,
}: {
  children: ReactNode;
  style?: any;
  padded?: boolean;
}) {
  const { c } = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: c.card,
          borderRadius: 18,
          borderWidth: 1,
          borderColor: c.line,
          padding: padded ? 18 : 0,
          shadowColor: "#10202a",
          shadowOpacity: 0.05,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 6 },
          elevation: 2,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  const { c } = useTheme();
  return (
    <Text style={{ fontSize: 17, fontWeight: "800", color: c.ink, marginBottom: 14 }}>
      {children}
    </Text>
  );
}

// ---------- Connection badge ----------
export function ConnBadge({ connected }: { connected: boolean }) {
  const { c } = useTheme();
  return (
    <View style={styles.row8}>
      <View
        style={[
          styles.dot,
          { backgroundColor: connected ? c.green : c.muted },
        ]}
      />
      <Text style={{ fontSize: 13, fontWeight: "600", color: c.inkSoft }}>
        {connected ? "Broker terhubung" : "Broker terputus"}
      </Text>
    </View>
  );
}

// ---------- Status pill ----------
export function StatusPill({ level }: { level: Level | string }) {
  const lvl = (level as Level) in LEVEL_COLOR ? (level as Level) : "aman";
  const color = LEVEL_COLOR[lvl];
  return (
    <View style={[styles.pill, { backgroundColor: color + "22" }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={{ color, fontWeight: "700", fontSize: 13 }}>
        {LEVEL_LABEL[lvl] || level}
      </Text>
    </View>
  );
}

export function Pill({
  text,
  color,
}: {
  text: string;
  color: string;
}) {
  return (
    <View style={[styles.pill, { backgroundColor: color + "22" }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={{ color, fontWeight: "700", fontSize: 13 }}>{text}</Text>
    </View>
  );
}

// ---------- KPI / Stat card ----------
export function StatCard({
  title,
  value,
  unit,
  badgeColor,
  icon,
  foot,
  footColor,
}: {
  title: string;
  value: string | number;
  unit?: string;
  badgeColor: string;
  icon: string;
  foot?: string;
  footColor?: string;
}) {
  const { c } = useTheme();
  return (
    <Card style={{ flex: 1, minHeight: 132 }}>
      <Text style={{ fontSize: 15, fontWeight: "700", color: c.ink }}>{title}</Text>
      <View style={styles.kpiBody}>
        <View style={{ flexDirection: "row", alignItems: "baseline", flexShrink: 1 }}>
          <Text style={{ fontSize: 30, fontWeight: "800", color: c.ink }}>{value}</Text>
          {unit && (
            <Text style={{ fontSize: 13, fontWeight: "600", color: c.inkSoft, marginLeft: 4 }}>
              {unit}
            </Text>
          )}
        </View>
        <View style={[styles.kpiBadge, { backgroundColor: badgeColor }]}>
          <Icon name={icon} size={24} color="#fff" />
        </View>
      </View>
      {foot && (
        <Text style={{ fontSize: 13, fontWeight: "600", color: footColor || c.inkSoft }}>
          {foot}
        </Text>
      )}
    </Card>
  );
}

// ---------- Banner ----------
export function Banner({
  level,
  children,
}: {
  level: "bahaya" | "waspada";
  children: ReactNode;
}) {
  const bg = level === "bahaya" ? "#fde7e7" : "#fdf3dc";
  const fg = level === "bahaya" ? "#b62525" : "#946a00";
  const border = level === "bahaya" ? "#f5c6c6" : "#f1dca6";
  return (
    <View style={[styles.banner, { backgroundColor: bg, borderColor: border }]}>
      <Icon name="alert" size={20} color={fg} />
      <Text style={{ color: fg, fontWeight: "600", flex: 1 }}>{children}</Text>
    </View>
  );
}

// ---------- Button ----------
export function Btn({
  label,
  icon,
  onPress,
  variant = "default",
  size = "md",
  disabled,
  style,
}: {
  label?: string;
  icon?: string;
  onPress?: () => void;
  variant?: "default" | "primary" | "ghost" | "danger";
  size?: "md" | "sm";
  disabled?: boolean;
  style?: any;
}) {
  const { c } = useTheme();
  let bg = c.card;
  let fg = c.ink;
  let border = c.line;
  if (variant === "primary") {
    bg = c.orange;
    fg = "#fff";
    border = c.orange;
  } else if (variant === "ghost") {
    bg = "transparent";
    border = "transparent";
  } else if (variant === "danger") {
    bg = "#fdf1f1";
    fg = c.red;
    border = "#f3d3d3";
  }
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.btn,
        size === "sm" && styles.btnSm,
        { backgroundColor: bg, borderColor: border, opacity: disabled ? 0.5 : 1 },
        style,
      ]}
    >
      {icon && <Icon name={icon} size={size === "sm" ? 15 : 17} color={fg} />}
      {label && (
        <Text style={{ color: fg, fontWeight: "600", fontSize: size === "sm" ? 13 : 14 }}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

// ---------- Segmented (AUTO/MANUAL) ----------
export function Segmented({
  options,
  value,
  onChange,
}: {
  options: { label: string; value: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  const { c } = useTheme();
  return (
    <View style={[styles.seg, { backgroundColor: c.chip }]}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <TouchableOpacity
            key={o.value}
            onPress={() => onChange(o.value)}
            style={[
              styles.segBtn,
              active && { backgroundColor: c.card, shadowOpacity: 0.08 },
            ]}
          >
            <Text
              style={{
                fontWeight: "700",
                fontSize: 14,
                color: active ? c.ink : c.inkSoft,
              }}
            >
              {o.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ---------- Switch (animated) ----------
export function Switch({
  value,
  onValueChange,
  disabled,
}: {
  value: boolean;
  onValueChange: () => void;
  disabled?: boolean;
}) {
  const { c } = useTheme();
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(anim, {
      toValue: value ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [value, anim]);
  const translateX = anim.interpolate({ inputRange: [0, 1], outputRange: [3, 25] });
  const bg = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [c.switchOff, c.green],
  });
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onValueChange} disabled={disabled}>
      <Animated.View style={[styles.switch, { backgroundColor: bg as any }]}>
        <Animated.View style={[styles.knob, { transform: [{ translateX }] }]} />
      </Animated.View>
    </TouchableOpacity>
  );
}

// ---------- Field + Input ----------
export function Field({
  label,
  children,
  hint,
}: {
  label?: string;
  children: ReactNode;
  hint?: string;
}) {
  const { c } = useTheme();
  return (
    <View style={{ marginBottom: 16 }}>
      {label && (
        <Text style={{ fontSize: 13, fontWeight: "600", color: c.inkSoft, marginBottom: 7 }}>
          {label}
        </Text>
      )}
      {children}
      {hint && <Text style={{ color: c.muted, fontSize: 12, marginTop: 5 }}>{hint}</Text>}
    </View>
  );
}

export function Input(props: TextInputProps) {
  const { c } = useTheme();
  return (
    <TextInput
      placeholderTextColor={c.muted}
      {...props}
      style={[
        {
          borderWidth: 1,
          borderColor: c.fieldBorder,
          backgroundColor: c.fieldBg,
          borderRadius: 12,
          paddingHorizontal: 13,
          paddingVertical: 11,
          fontSize: 14,
          color: c.ink,
        },
        props.style,
      ]}
    />
  );
}

// ---------- Select (modal picker) ----------
export function Select({
  value,
  options,
  onChange,
  width,
}: {
  value: string | number;
  options: { label: string; value: string | number; disabled?: boolean }[];
  onChange: (v: any) => void;
  width?: number;
}) {
  const { c } = useTheme();
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value);
  return (
    <>
      <TouchableOpacity
        onPress={() => setOpen(true)}
        style={[
          styles.select,
          { borderColor: c.fieldBorder, backgroundColor: c.fieldBg, width },
        ]}
      >
        <Text style={{ color: c.ink, fontSize: 14, fontWeight: "600" }} numberOfLines={1}>
          {current?.label ?? "—"}
        </Text>
        <Icon name="monitoring" size={14} color={c.muted} />
      </TouchableOpacity>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.modalBack} onPress={() => setOpen(false)}>
          <View style={[styles.menu, { backgroundColor: c.card, borderColor: c.line }]}>
            {options.map((o) => (
              <TouchableOpacity
                key={String(o.value)}
                disabled={o.disabled}
                onPress={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                style={[
                  styles.menuItem,
                  { borderBottomColor: c.line },
                  o.value === value && { backgroundColor: c.hover },
                ]}
              >
                <Text
                  style={{
                    color: o.disabled ? c.muted : c.ink,
                    fontSize: 15,
                    fontWeight: o.value === value ? "700" : "500",
                  }}
                >
                  {o.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

// ---------- Modal frame ----------
export function ModalFrame({
  visible,
  onClose,
  title,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.modalBack} onPress={onClose}>
        <Pressable
          style={[
            styles.modalCard,
            { backgroundColor: c.card, marginTop: insets.top + 40 },
          ]}
          onPress={() => {}}
        >
          <Text style={{ fontSize: 19, fontWeight: "800", color: c.ink, marginBottom: 16 }}>
            {title}
          </Text>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  headActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    alignItems: "center",
    marginTop: 14,
  },
  row8: { flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { width: 9, height: 9, borderRadius: 5 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    alignSelf: "flex-start",
  },
  kpiBody: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12,
    gap: 10,
  },
  kpiBadge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 15,
    marginBottom: 18,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  btnSm: { paddingVertical: 8, paddingHorizontal: 12 },
  seg: { flexDirection: "row", borderRadius: 12, padding: 4 },
  segBtn: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 9,
    shadowColor: "#000",
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  switch: {
    width: 52,
    height: 30,
    borderRadius: 999,
    justifyContent: "center",
  },
  knob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  select: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  modalBack: {
    flex: 1,
    backgroundColor: "rgba(16,32,42,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  menu: {
    width: "100%",
    maxWidth: 340,
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  menuItem: { paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1 },
  modalCard: {
    width: "100%",
    maxWidth: 440,
    borderRadius: 18,
    padding: 22,
    alignSelf: "center",
  },
});
