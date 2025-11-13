// screens/create-animal.jsx
import { useState } from "react";
import {
  ScrollView,
  TextInput,
  StyleSheet,
  Alert,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { createAnimal } from "../api/animalsApi";

const FALLBACK_IMAGE = "https://picsum.photos/400";

export default function CreateAnimal({ navigation, route }) {
  const { token } = route.params;

  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    nombre: "",
    raza: "",
    descripcion: "",
    urlImagen: "",
    peso: "",
    altura: "",
    edad: "",
    habitat: "terrestre", // valor por defecto
    especie: "perro", // valor por defecto
  });

  const handleChange = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleCreate = async () => {
    try {
      const requiredFields = [
        "nombre",
        "raza",
        "descripcion",
        "peso",
        "altura",
        "edad",
      ];
      for (const key of requiredFields) {
        if (!form[key] || !form[key].trim()) {
          Alert.alert("Error", `El campo "${key}" es obligatorio`);
          return;
        }
      }

      const peso = Number(form.peso);
      const altura = Number(form.altura);
      const edad = Number(form.edad);

      if (isNaN(peso) || isNaN(altura) || isNaN(edad)) {
        Alert.alert("Error", "Peso, altura y edad deben ser números válidos");
        return;
      }

      setSaving(true);

      const isValidUrl = (url) => {
        try {
          new URL(url);
          return url.startsWith("http");
        } catch {
          return false;
        }
      };

      const payload = {
        nombre: form.nombre.trim(),
        raza: form.raza.trim(),
        descripcion: form.descripcion.trim(),
        urlImagen: isValidUrl(form.urlImagen)
          ? form.urlImagen.trim()
          : FALLBACK_IMAGE,
        peso,
        altura,
        edad,
        habitat: form.habitat.trim(),
        especie: form.especie.trim(),
      };

      console.log("🐾 Payload enviado:", JSON.stringify(payload, null, 2));

      const saved = await createAnimal(token, payload);

      if (!saved || !saved._id) {
        throw new Error("La API no aceptó los datos");
      }

      Alert.alert("Éxito", "Animal creado correctamente", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={styles.input}
        value={form.nombre}
        onChangeText={(text) => handleChange("nombre", text)}
      />

      <Text style={styles.label}>Raza</Text>
      <TextInput
        style={styles.input}
        value={form.raza}
        onChangeText={(text) => handleChange("raza", text)}
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={styles.input}
        value={form.descripcion}
        onChangeText={(text) => handleChange("descripcion", text)}
      />

      <Text style={styles.label}>URL Imagen</Text>
      <TextInput
        style={styles.input}
        value={form.urlImagen}
        onChangeText={(text) => handleChange("urlImagen", text)}
      />

      <Text style={styles.label}>Peso</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={form.peso}
        onChangeText={(text) => handleChange("peso", text)}
      />

      <Text style={styles.label}>Altura</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={form.altura}
        onChangeText={(text) => handleChange("altura", text)}
      />

      <Text style={styles.label}>Edad</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={form.edad}
        onChangeText={(text) => handleChange("edad", text)}
      />

      <Text style={styles.label}>Hábitat</Text>
      <Picker
        selectedValue={form.habitat}
        onValueChange={(value) => handleChange("habitat", value)}
        style={styles.input}
      >
        <Picker.Item label="Terrestre" value="terrestre" />
        <Picker.Item label="Acuático" value="acuático" />
        <Picker.Item label="Aéreo" value="aéreo" />
        <Picker.Item label="Anfibio" value="anfibio" />
      </Picker>

      <Text style={styles.label}>Especie</Text>
      <Picker
        selectedValue={form.especie}
        onValueChange={(value) => handleChange("especie", value)}
        style={styles.input}
      >
        <Picker.Item label="Perro" value="perro" />
        <Picker.Item label="Gato" value="gato" />
        <Picker.Item label="Ave" value="ave" />
        <Picker.Item label="Reptil" value="reptil" />
      </Picker>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleCreate}
        disabled={saving}
      >
        <Text style={styles.saveButtonText}>
          {saving ? "Guardando..." : "Guardar Animal"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontWeight: "bold", marginBottom: 4, color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
  },
  saveButton: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  saveButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
