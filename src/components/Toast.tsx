import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { registerToast, type ToastType } from "@/lib/alerts";
import Icon from "@/components/Icon";

const COLORS: Record<ToastType, string> = {
  success: "#27ae60",
  error: "#e23d3d",
  warning: "#e8a200",
  info: "#1f5f5b",
};

const ICONS: Record<ToastType, string> = {
  success: "dashboard",
  error: "alert",
  warning: "alert",
  info: "clock",
};

const ToastContext = createContext<null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState<{ type: ToastType; message: string } | null>(
    null
  );
  const opacity = useRef(new Animated.Value(0)).current;
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    registerToast((type, message) => {
      setToast({ type, message });
      if (hideTimer.current) clearTimeout(hideTimer.current);
      Animated.timing(opacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }).start();
      hideTimer.current = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 220,
          useNativeDriver: true,
        }).start(() => setToast(null));
      }, 2600);
    });
    return () => registerToast(null);
  }, [opacity]);

  return (
    <ToastContext.Provider value={null}>
      {children}
      {toast && (
        <Animated.View
          pointerEvents="none"
          style={[styles.wrap, { top: insets.top + 10, opacity }]}
        >
          <View style={[styles.toast, { borderLeftColor: COLORS[toast.type] }]}>
            <View style={[styles.iconWrap, { backgroundColor: COLORS[toast.type] }]}>
              <Icon name={ICONS[toast.type]} size={16} color="#fff" />
            </View>
            <Text style={styles.msg} numberOfLines={2}>
              {toast.message}
            </Text>
          </View>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 100,
  },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderLeftWidth: 4,
    paddingVertical: 12,
    paddingHorizontal: 14,
    maxWidth: 360,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  msg: { flex: 1, fontSize: 14, fontWeight: "600", color: "#16202a" },
});
