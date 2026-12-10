import { View, Text } from "react-native";
import { colors } from "../constants/theme";

export default function Logo({ size = 80 }: { size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.rojo,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ color: colors.blanco, fontSize: size * 0.5, fontWeight: "bold" }}>S</Text>
    </View>
  );
}