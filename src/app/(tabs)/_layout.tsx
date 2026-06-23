import { Tabs, useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import { MqttProvider } from "@/context/MqttContext";
import { WeatherProvider } from "@/context/WeatherContext";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import Icon from "@/components/Icon";

function AccountButton() {
  const { c } = useTheme();
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => router.push("/akun")}
      style={{ paddingHorizontal: 14, paddingVertical: 6 }}
      hitSlop={8}
    >
      <Icon name="users" size={22} color={c.inkSoft} />
    </TouchableOpacity>
  );
}

export default function TabsLayout() {
  const { can } = useAuth();
  const { c } = useTheme();

  return (
    <MqttProvider>
      <WeatherProvider>
        <Tabs
          screenOptions={{
            tabBarActiveTintColor: c.orange,
            tabBarInactiveTintColor: c.muted,
            tabBarStyle: {
              backgroundColor: c.card,
              borderTopColor: c.line,
            },
            tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
            headerStyle: { backgroundColor: c.card },
            headerTitleStyle: { color: c.ink, fontWeight: "800" },
            headerTintColor: c.ink,
            headerShadowVisible: false,
            headerRight: () => <AccountButton />,
            sceneStyle: { backgroundColor: c.bg },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Dashboard",
              tabBarLabel: "Dashboard",
              tabBarIcon: ({ color }) => <Icon name="dashboard" size={22} color={color} />,
            }}
          />
          <Tabs.Screen
            name="monitoring"
            options={{
              title: "Monitoring",
              tabBarIcon: ({ color }) => <Icon name="monitoring" size={22} color={color} />,
            }}
          />
          <Tabs.Screen
            name="riwayat"
            options={{
              title: "Riwayat",
              tabBarIcon: ({ color }) => <Icon name="clock" size={22} color={color} />,
            }}
          />
          <Tabs.Screen
            name="kontrol"
            options={{
              title: "Kontrol",
              // Sembunyikan untuk role yang tidak punya akses kontrol.
              href: can("control") ? "/(tabs)/kontrol" : null,
              tabBarIcon: ({ color }) => <Icon name="control" size={22} color={color} />,
            }}
          />
          <Tabs.Screen
            name="cuaca"
            options={{
              title: "Cuaca",
              tabBarIcon: ({ color }) => <Icon name="cloud" size={22} color={color} />,
            }}
          />
        </Tabs>
      </WeatherProvider>
    </MqttProvider>
  );
}
