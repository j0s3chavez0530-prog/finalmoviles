import { ScrollView, StyleSheet, Text, View } from "react-native";
import Logo from "../components/Logo";
import { colors } from "../constants/theme";


const equipo = ["Ian Matias", "José Chavez", "Joseph Segovia"];

export default function Nosotros() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <View style={{ alignItems: "center", marginBottom: 20 }}>
        <Logo size={90} />
        <Text style={styles.titulo}>Sabor Express</Text>
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.tarjetaTitulo}>¿Quiénes somos?</Text>
        <Text style={styles.tarjetaTexto}>Somos un negocio de comida a domicilio con sabor casero.</Text>
      </View>
      <View style={styles.tarjeta}>
        <Text style={styles.tarjetaTitulo}>Misión</Text>
        <Text style={styles.tarjetaTexto}>Entregar comida rica y rápida.</Text>
      </View>
      <View style={styles.tarjeta}>
        <Text style={styles.tarjetaTitulo}>Visión</Text>
        <Text style={styles.tarjetaTexto}>Ser el delivery favorito de la ciudad.</Text>
      </View>

      <Text style={styles.subtitulo}>Equipo</Text>
      {equipo.map((nombre) => (
        <View key={nombre} style={styles.integrante}>
          <View style={styles.inicial}>
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 18 }}>{nombre.charAt(0)}</Text>
          </View>
          <Text style={{ color: colors.oscuro, fontSize: 16 }}>{nombre}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: { 
    flex: 1, 
    backgroundColor: colors.crema 
  }, 

  titulo: { 
    color: colors.oscuro, 
    fontSize: 26,
    fontWeight: "bold", 
    marginTop: 12 },
    
  tarjeta: { 
    backgroundColor: "white", 
    borderRadius: 14, 
    padding: 16, 
    marginBottom: 12, 
    borderWidth: 1, 
    borderColor: "#E7E5E4"
   },

  tarjetaTitulo: { 
    color: colors.rojo, 
    fontWeight: "bold", 
    fontSize: 16, 
    marginBottom: 4 
  },

  tarjetaTexto: { 
    color: colors.oscuro, 
    fontSize: 15, 
    lineHeight: 22 
  },

  subtitulo: { 
    color: colors.oscuro, 
    fontSize: 20, 
    fontWeight: "bold", 
    marginTop: 12, 
    marginBottom: 12 
  },

  integrante: { 
    backgroundColor: "white", 
    borderRadius: 14, 
    padding: 14, 
    marginBottom: 10, 
    borderWidth: 1, 
    borderColor: "#E7E5E4", 
    flexDirection: "row", 
    alignItems: "center" 
  },
  inicial: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    backgroundColor: colors.rojo, 
    alignItems: "center", 
    justifyContent: "center", 
    marginRight: 12
   },
});
