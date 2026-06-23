// =====================================================
// Pengganti SweetAlert2 di mobile.
// notify/confirm pakai RN Alert; toast pakai komponen in-app
// (ToastProvider mendaftarkan handler-nya lewat registerToast).
// =====================================================
import { Alert } from "react-native";

export type ToastType = "success" | "error" | "warning" | "info";

type ToastHandler = (type: ToastType, message: string) => void;

let toastHandler: ToastHandler | null = null;

export function registerToast(fn: ToastHandler | null) {
  toastHandler = fn;
}

// Notifikasi tengah layar
export function notify(_icon: ToastType, title: string, text?: string) {
  Alert.alert(title, text);
}

// Dialog konfirmasi (Promise<boolean>)
export function confirmDialog({
  title,
  text,
  confirmText = "Ya",
  cancelText = "Batal",
}: {
  title: string;
  text?: string;
  icon?: string;
  confirmText?: string;
  cancelText?: string;
}): Promise<boolean> {
  return new Promise((resolve) => {
    Alert.alert(
      title,
      text,
      [
        { text: cancelText, style: "cancel", onPress: () => resolve(false) },
        { text: confirmText, style: "destructive", onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) }
    );
  });
}

// Toast pojok atas
export function toast(type: ToastType, message: string) {
  toastHandler?.(type, message);
}
