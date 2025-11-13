// screens/edit-animal.jsx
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
import { updateAnimal } from "../api/animalsApi";

export default function EditAnimal({ navigation, route }) {
  const { token, animal } = route.params;

  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    nombre: animal.nombre || "",
    raza: animal.raza || "",
    descripcion: animal.descripcion || "",
    urlImagen: animal.urlImagen || "",
    peso: String(animal.peso || ""),
    altura: String(animal.altura || ""),
    edad: String(animal.edad || ""),
    habitat: animal.habitat || "terrestre",
    especie: animal.especie || "perro",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpdate = async () => {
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

      const payload = {
        nombre: form.nombre.trim(),
        raza: form.raza.trim(),
        descripcion: form.descripcion.trim(),
        urlImagen: form.urlImagen.trim(),
        peso: Number(form.peso),
        altura: Number(form.altura),
        edad: Number(form.edad),
        habitat: form.habitat.trim(),
        especie: form.especie.trim(),
      };

      if (isNaN(payload.peso) || isNaN(payload.altura) || isNaN(payload.edad)) {
        Alert.alert("Error", "Peso, altura y edad deben ser números");
        return;
      }

      setSaving(true);

      const updated = await updateAnimal(token, animal._id, payload);

      if (!updated || !updated._id) {
        throw new Error("La API no aceptó los datos para actualizar");
      }

      Alert.alert("Éxito", "Animal actualizado", [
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
        onPress={handleUpdate}
        disabled={saving}
      >
        <Text style={styles.saveButtonText}>
          {saving ? "Actualizando..." : "Actualizar Animal"}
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
    backgroundColor: "#28a745",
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
