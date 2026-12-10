import { router } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { colors } from "../constants/theme";
import { auth, db } from "../firebase/firebase";

export default function Productos() {
  const [codigo, setCodigo] = useState<string>("");
  const [nombre, setNombre] = useState<string>("");
  const [precio, setPrecio] = useState<string>("");
  const [descripcion, setDescripcion] = useState<string>("");
  const [lista, setLista] = useState<any[]>([]);
  const [usuario, setUsuario] = useState<any>(null);

  useEffect(() => {
    const dejarDeEscuchar = onAuthStateChanged(auth, (u) => {
      setUsuario(u);
      if (u) {
        Listar();
      } else {
        setLista([]);
      }
    });
    return dejarDeEscuchar;
  }, []);

  const limpiar = () => {
    setCodigo("");
    setNombre("");
    setPrecio("");
    setDescripcion("");
  };


  const Listar = async () => {
    try {
      const snap = await getDocs(collection(db, "products"));
      setLista(snap.docs.map((d) => ({ ...d.data(), id: d.id })));
    } catch (error: any) {
      console.log("Error al listar productos", error);
    }
  };

  const Create = async () => {
    const id = codigo.trim();
    const valor = parseFloat(precio.replace(",", "."));
    if (!id || !nombre.trim() || isNaN(valor) || valor <= 0) {
      alert("Completa el código, el nombre y un precio mayor a 0");
      return;
    }
    try {
      await setDoc(doc(db, "products", id), {
        Codigo: id,
        Nombre: nombre.trim(),
        Precio: valor,
        Descripcion: descripcion.trim(),
      });
      alert("Producto Agregado");
      limpiar();
      Listar();
    } catch (error: any) {
      console.log("Error al crear Documento", error);
      alert("No se pudo crear el producto");
    }
  };

  const Read = async () => {
    try {
      const docRef = doc(db, "products", codigo.trim());
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        console.log("Documento encontrado", docSnap.data());
        setNombre(docSnap.data().Nombre ?? "");
        setPrecio(String(docSnap.data().Precio ?? ""));
        setDescripcion(docSnap.data().Descripcion ?? "");
      } else {
        alert("Producto no encontrado");
      }
    } catch (error: any) {
      console.log("Error en leer documento", error);
    }
  };

  const Update = async () => {
    const id = codigo.trim();
    const valor = parseFloat(precio.replace(",", "."));
    if (!id || !nombre.trim() || isNaN(valor) || valor <= 0) {
      alert("Completa el código, el nombre y un precio mayor a 0");
      return;
    }
    const datosActualizados = {
      Nombre: nombre.trim(),
      Precio: valor,
      Descripcion: descripcion.trim(),
    };

    try {
      await updateDoc(doc(db, "products", id), datosActualizados);
      alert("Producto Modificado");
      limpiar();
      Listar();
    } catch (error) {
      console.log("Error al actualizar", error);
      alert("No se pudo actualizar, verifica el código");
    }
  };

  const Delete = async () => {
    try {
      await deleteDoc(doc(db, "products", codigo.trim()));
      alert("Producto Eliminado");
      limpiar();
      Listar();
    } catch (error: any) {
      console.log("Error al Eliminar", error);
    }
  };

  // Al tocar un producto de la lista se llenan los campos para actualizar o eliminar
  const seleccionar = (p: any) => {
    setCodigo(p.id);
    setNombre(p.Nombre ?? "");
    setPrecio(String(p.Precio ?? ""));
    setDescripcion(p.Descripcion ?? "");
  };

  if (!usuario) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ fontSize: 18, textAlign: "center", marginBottom: 16 }}>
          Inicia sesión para administrar los productos
        </Text>
        <TouchableOpacity
          style={[styles.button, { flex: 0, paddingHorizontal: 30 }]}
          onPress={() => router.push("/login")}
        >
          <Text style={{ color: "white" }}>Ir a Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <View style={styles.container}>
        <Text style={styles.titulo}>PRODUCTOS DELIVERY</Text>
        <Text style={styles.ayuda}>Administra el menú de platos de Sabor Express</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Código del producto</Text>
          <TextInput
            placeholder="Ej. P001"
            style={styles.input}
            onChangeText={(text) => setCodigo(text)}
            value={codigo}
          ></TextInput>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nombre del plato</Text>
          <TextInput
            placeholder="Ej. 1/4 Pollo a la brasa"
            style={styles.input}
            onChangeText={(text) => setNombre(text)}
            value={nombre}
          ></TextInput>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Precio (S/)</Text>
          <TextInput
            placeholder="Ej. 18.50"
            style={styles.input}
            keyboardType="decimal-pad"
            onChangeText={(text) => setPrecio(text)}
            value={precio}
          ></TextInput>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            placeholder="Ej. Con papas fritas y ensalada"
            style={styles.input}
            onChangeText={(text) => setDescripcion(text)}
            value={descripcion}
          ></TextInput>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={Create}>
            <Text style={styles.buttonText}>AGREGAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={Read}>
            <Text style={styles.buttonText}>CONSULTAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={Update}>
            <Text style={styles.buttonText}>MODIFICAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={Delete}>
            <Text style={styles.buttonText}>ELIMINAR</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={limpiar}>
          <Text style={styles.limpiar}>Limpiar campos</Text>
        </TouchableOpacity>

        {/* Productos creados: toca uno para actualizarlo o eliminarlo */}
        <View style={styles.datosContainer}>
          <Text style={styles.subtitulo}>MENÚ DE PRODUCTOS</Text>
          {lista.length === 0 && <Text>Aún no hay productos.</Text>}
          {lista.map((p) => (
            <TouchableOpacity key={p.id} style={styles.tarjeta} onPress={() => seleccionar(p)}>
              <Text style={styles.nombre}>{p.Nombre}</Text>
              <Text style={styles.precio}>S/ {Number(p.Precio).toFixed(2)}</Text>
              <Text>Código: {p.id}</Text>
              <Text>{p.Descripcion}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.crema,
    padding: 10,
  },
  titulo: {
    textAlign: "center",
    fontSize: 28,
    color: colors.oscuro,
  },
  ayuda: {
    textAlign: "center",
    color: "#57534E",
    marginTop: 4,
    marginBottom: 6,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.oscuro,
    marginBottom: 6,
  },
  inputContainer: {
    marginTop: 14,
  },
  input: {
    backgroundColor: "white",
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 16,
  },
  button: {
    flex: 1,
    marginHorizontal: 3,
    backgroundColor: colors.rojo,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },
  limpiar: {
    textAlign: "center",
    fontWeight: "bold",
    color: colors.oscuro,
    marginBottom: 24,
  },
  datosContainer: {},
  subtitulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.oscuro,
    marginBottom: 12,
  },
  tarjeta: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E7E5E4",
  },
  nombre: {
    color: colors.oscuro,
    fontSize: 20,
    fontWeight: "600",
  },
  precio: {
    color: colors.rojo,
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 4,
  },
});
