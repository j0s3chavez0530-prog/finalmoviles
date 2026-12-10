import { Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { colors } from "../constants/theme";

const inicio = () => {
  const { width } = useWindowDimensions();
  return (
    <ScrollView style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0 }}
      >
        <Image
          source={require("../../assets/imagenes/hamburguesa.png")}
          style={{ width: width, height: 200 }}
          resizeMode="contain"
        />
  
      </ScrollView>
      <View style={styles.contenido}>
        <Text style={styles.titulo}>BIENVENIDO A SABOR EXPRESS</Text>
        <Text style={styles.texto}>
          Somos un negocio de comida a domicilio con sabor casero. Pide tus platos favoritos y
          recíbelos calientes en la puerta de tu casa.
        </Text>
        
      </View>
    </ScrollView>
  );
};

export default inicio;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.crema,
  },
  contenido: {
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.oscuro,
    marginBottom: 12,
  },
  texto: {
    fontSize: 16,
    color: colors.oscuro,
    marginBottom: 12,
  },
});
