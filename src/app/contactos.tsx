import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../constants/theme";


const TELEFONO = "999 888 777";
const CORREO = "hola@sabor.com";
const DIRECCION = "Av. Lima 123";
const HORARIO = "10 am a 10 pm";

export default function Contactos() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <View style={styles.tarjeta}>
        <Text style={styles.etiqueta}>Teléfono</Text>
        <Text style={styles.valor}>{TELEFONO}</Text>
        <Text style={styles.etiqueta}>Correo</Text>
        <Text style={styles.valor}>{CORREO}</Text>
        <Text style={styles.etiqueta}>Dirección</Text>
        <Text style={styles.valor}>{DIRECCION}</Text>
        <Text style={styles.etiqueta}>Horario</Text>
        <Text style={styles.valor}>{HORARIO}</Text>
      </View>

      <TouchableOpacity style={styles.boton}>
        <Text style={styles.botonTexto}>Escribir por WhatsApp</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.boton, styles.botonBorde]}>
        <Text style={[styles.botonTexto, { color: colors.rojo }]}>Llamar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.crema 
  },

  tarjeta: { 
    backgroundColor: "white", 
    borderRadius: 14, 
    padding: 18, 
    borderWidth: 1, 
    borderColor: "#E7E5E4" 
  },

  etiqueta: { 
    color: colors.rojo, 
    fontWeight: "bold", 
    fontSize: 13 
  },

  valor: { 
    color: colors.oscuro, 
    fontSize: 16, 
    marginTop: 2, 
    marginBottom: 12 
  },

  boton: { 
    backgroundColor: colors.rojo, 
    padding: 14, 
    borderRadius: 12, 
    alignItems: "center", 
    marginTop: 12 
  },

  botonBorde: { 
    backgroundColor: "transparent", 
    borderWidth: 2, 
    borderColor: colors.rojo 
  },

  botonTexto: { 
    color: "white", 
    fontWeight: "bold", 
    fontSize: 16 
  },
});
