// screens/login.jsx
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { globalStyles } from "../styles/AnimalStyles";
import { loginUser } from "../api/animalsApi";

export default function Login({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const data = await loginUser(username, password);
      console.log("DATA LOGIN FINAL:", data);

      if (!data.token) {
        Alert.alert("Error", "Credenciales incorrectas");
        return;
      }

      navigation.reset({
        index: 0,
        routes: [{ name: "Animals", params: { token: data.token } }],
      });
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={globalStyles.loginContainer}>
      <Text style={globalStyles.loginTitle}>🐾 AnimalApp</Text>

      <Text style={styles.label}>Usuario</Text>
      <TextInput
        placeholder="Ej: admin"
        style={globalStyles.loginInput}
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />

      <Text style={styles.label}>Contraseña</Text>
      <TextInput
        placeholder="Ej: admin123"
        style={globalStyles.loginInput}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={[styles.loginButton, loading && styles.loginButtonDisabled]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.loginButtonText}>
          {loading ? "Entrando..." : "Iniciar Sesión"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontWeight: "bold",
    marginBottom: 4,
    color: "#333",
  },
  loginButton: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  loginButtonDisabled: {
    backgroundColor: "#6c757d",
  },
  loginButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
