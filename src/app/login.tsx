import { router } from "expo-router";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Logo from "../components/Logo";
import { colors } from "../constants/theme";
import { auth } from "../firebase/firebase";

export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [usuario, setUsuario] = useState<any>(null);

  useEffect(() => {
    const dejarDeEscuchar = onAuthStateChanged(auth, (u) => setUsuario(u));
    return dejarDeEscuchar;
  }, []);

  const handleSignin = async () => {
    setLoading(true);

    await signInWithEmailAndPassword(auth, email.trim(), password)
      .then(() => {
        alert("Acceso Correcto");
        setPassword("");
        router.replace("/inicio");
      })
      .catch((err) => {
        alert("Credenciales incorrectas");
        console.log(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const cerrarSesion = async () => {
    await signOut(auth);
    router.replace("/inicio");
  };

  if (usuario) {
    return (
      <View style={styles.container}>
        <Logo size={80} />
        <Text style={{ fontSize: 24, fontWeight: "bold", marginTop: 10 }}>Sesión iniciada</Text>
        <Text style={{ marginVertical: 15 }}>{usuario.email}</Text>
        <TouchableOpacity style={[styles.loginButton, { maxWidth: 420 }]} onPress={cerrarSesion}>
          <Text style={styles.loginButtonText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.loginHeader}>
        <Logo size={80} />
        <Text style={{ fontSize: 24, fontWeight: "bold", marginTop: 10 }}>Ingresa aqui</Text>
      </View>

      <View style={styles.loginContainer}>
        <View style={styles.emailContainer}>
          <Text style={styles.emailText}>Email:</Text>
          <TextInput
            placeholder="Coloca tu Correo Electronico"
            style={styles.emailInput}
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={(text) => setEmail(text)}
            value={email}
          ></TextInput>
        </View>
        <View style={styles.passwordContainer}>
          <Text style={styles.passwordText}>Contraseña:</Text>
          <TextInput
            placeholder="Coloca tu Contraseña"
            style={styles.passwordInput}
            secureTextEntry={true}
            autoCapitalize="none"
            onChangeText={(text) => setPassword(text)}
            value={password}
          ></TextInput>
        </View>

        {/*Boton Login*/}
        <View style={styles.loginButton}>
          <TouchableOpacity onPress={handleSignin}>
            <Text style={styles.loginButtonText}>{loading ? "Loading" : "Login"}</Text>
          </TouchableOpacity>
        </View>

        {/*SignUp */}
        <View style={styles.signupGroup}>
          <TouchableOpacity onPress={() => router.push("/signup")}>
            <Text style={styles.signup}>CREAR CUENTA</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: colors.crema,
    alignItems: "center",
    paddingHorizontal: 25,
  },
  loginHeader: {
    marginBottom: 25,
    alignItems: "center",
  },
  loginContainer: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "white",
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E7E5E4",
  },
  emailContainer: {
    marginBottom: 20,
  },
  emailInput: {
    width: "100%",
    minHeight: 50,
    backgroundColor: colors.crema,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  passwordContainer: {},
  passwordInput: {
    marginTop: 10,
    width: "100%",
    minHeight: 50,
    backgroundColor: colors.crema,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  emailText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.oscuro,
    marginBottom: 10,
  },
  passwordText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.oscuro,
    marginBottom: 10,
  },
  loginButton: {
    marginTop: 20,
    width: "100%",
    height: 50,
    backgroundColor: colors.rojo,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  loginButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  signupGroup: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  signup: {
    color: colors.rojo,
    fontWeight: "bold",
    fontSize: 18,
  },
});
