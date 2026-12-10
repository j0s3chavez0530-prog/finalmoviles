import Ionicons from "@expo/vector-icons/Ionicons";
import { Drawer } from "expo-router/drawer";
import { ComponentProps } from "react";
import { ColorValue, Text, View } from "react-native";
import { colors } from "../constants/theme";

type IconName = ComponentProps<typeof Ionicons>["name"];


const tituloConIcono = (icono: IconName, texto: string) => () => (
  <View style={{ flexDirection: "row", alignItems: "center" }}>
    <Ionicons name={icono} size={22} color="white" style={{ marginRight: 8 }} />
    <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>{texto}</Text>
  </View>
);

const iconoDrawer =
  (icono: IconName) =>
  ({ color, size }: { focused: boolean; color: ColorValue; size: number }) => (
    <Ionicons name={icono} size={size} color={color as string} />
  );

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: colors.rojo },
        headerTintColor: "white",
        headerTitleStyle: { fontWeight: "bold" },
        drawerActiveTintColor: colors.rojo,
      }}
    >
      <Drawer.Screen
        name="index"
        options={{ headerShown: false, swipeEnabled: false, drawerItemStyle: { display: "none" } }}
      />
      <Drawer.Screen
        name="inicio"
        options={{
          drawerLabel: "Inicio",
          title: "INICIO",
          drawerIcon: iconoDrawer("home-outline"),
          headerTitle: tituloConIcono("home-outline", "INICIO"),
        }}
      />
      <Drawer.Screen
        name="nosotros"
        options={{
          drawerLabel: "Nosotros",
          title: "NOSOTROS",
          drawerIcon: iconoDrawer("people-outline"),
          headerTitle: tituloConIcono("people-outline", "NOSOTROS"),
        }}
      />
      <Drawer.Screen
        name="productos"
        options={{
          drawerLabel: "Productos",
          title: "PRODUCTOS",
          drawerIcon: iconoDrawer("fast-food-outline"),
          headerTitle: tituloConIcono("fast-food-outline", "PRODUCTOS"),
        }}
      />
      <Drawer.Screen
        name="contactos"
        options={{
          drawerLabel: "Contactos",
          title: "CONTACTOS",
          drawerIcon: iconoDrawer("call-outline"),
          headerTitle: tituloConIcono("call-outline", "CONTACTOS"),
        }}
      />
      <Drawer.Screen
        name="login"
        options={{
          drawerLabel: "Login",
          title: "LOGIN",
          drawerIcon: iconoDrawer("log-in-outline"),
          headerTitle: tituloConIcono("log-in-outline", "LOGIN"),
        }}
      />
      <Drawer.Screen
        name="signup"
        options={{
          drawerLabel: "Registro",
          title: "REGISTRO",
          drawerItemStyle: { display: "none" },
          drawerIcon: iconoDrawer("person-add-outline"),
          headerTitle: tituloConIcono("person-add-outline", "REGISTRO"),
        }}
      />
    </Drawer>
  );
}