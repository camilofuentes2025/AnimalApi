// App.js
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "./src/screens/Login";
import Animals from "./src/screens/Animals";
import CreateAnimal from "./src/screens/CreateAnimal";
import EditAnimal from "./src/screens/EditAnimal";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Animals"
          component={Animals}
          options={{ title: "Lista de Animales 🐾" }}
        />
        <Stack.Screen
          name="Create"
          component={CreateAnimal}
          options={{ title: "Crear Animal" }}
        />
        <Stack.Screen
          name="Edit"
          component={EditAnimal}
          options={{ title: "Editar Animal" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
