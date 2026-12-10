import { useEffect } from "react";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import Logo from "../components/Logo";
import { colors } from "../constants/theme";


export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.replace("/inicio"), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.oscuro, alignItems: "center", justifyContent: "center" }}>
      <Logo size={140} />
      <Text style={{ color: colors.blanco, fontSize: 30, fontWeight: "bold", marginTop: 20 }}>
        Sabor Express
      </Text>
      <Text style={{ color: colors.naranja, marginTop: 4 }}>Comida a domicilio</Text>
    </View>
  );
}
