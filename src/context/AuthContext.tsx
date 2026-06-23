import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import * as authLib from "@/lib/auth";
import type { Profile } from "@/lib/auth";

type AuthCtx = {
  user: Profile | null;
  ready: boolean;
  login: (creds: { email: string; password: string }) => Promise<Profile>;
  register: (data: {
    name: string;
    email: string;
    password: string;
  }) => Promise<Profile>;
  logout: () => Promise<void>;
  can: (feature: string) => boolean;
};

const AuthContext = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const profile = await authLib.resolveProfile(fbUser);
          setUser(profile);
        } catch (e) {
          console.error("Gagal memuat profil", e);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setReady(true);
    });
    return unsub;
  }, []);

  const value: AuthCtx = {
    user,
    ready,
    login: (creds) => authLib.login(creds),
    register: (data) => authLib.register(data),
    logout: () => authLib.logout(),
    can: (feature) => (user ? authLib.can(user.role, feature) : false),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
