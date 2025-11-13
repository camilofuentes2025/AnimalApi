import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { getAnimals, deleteAnimal } from "../api/animalsApi";
import AnimalCard from "../components/AnimalCard";

export default function AnimalsScreen({ navigation, route }) {
  const { token } = route.params;

  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAnimals = async () => {
    try {
      setLoading(true);
      const data = await getAnimals(token);
      setAnimals(data.data);
    } catch (error) {
      Alert.alert("Error", "No se pudieron cargar los animales");
      console.error("Error al cargar animales:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadAnimals);
    return unsubscribe;
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007BFF" />
        <Text>Cargando animales...</Text>
      </View>
    );
  }

  const handleDelete = async (id) => {
    try {
      await deleteAnimal(token, id);
      loadAnimals();
    } catch (e) {
      Alert.alert("Error", "No se pudo eliminar el animal");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate("Create", { token })}
      >
        <Text style={styles.createButtonText}>➕ Crear Animal</Text>
      </TouchableOpacity>

      <FlatList
        data={animals}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <AnimalCard
            item={item}
            onEdit={() => navigation.navigate("Edit", { token, animal: item })}
            onDelete={() => handleDelete(item._id)}
            onPress={() => navigation.navigate("Edit", { token, animal: item })}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 10 },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  createButton: {
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  createButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
