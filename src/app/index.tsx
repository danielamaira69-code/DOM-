import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  // En movil NO hay DOM: el estado interno (useState) manda sobre la pantalla
  const [contador, setContador] = useState(0);

  const incrementarContador = () => {
    setContador(contador + 1);
  };

  return (
    <SafeAreaView style={estilos.body}>
      <View style={estilos.card}>
        <Text style={estilos.titulo}>Interactividad con el DOM</Text>

        <Text style={estilos.counterBox}>{contador}</Text>

        {/* Boton disparador de eventos */}
        <TouchableOpacity style={estilos.btnClick} onPress={incrementarContador}>
          <Text style={estilos.btnText}>¡Haz Clic Aquí!</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  body: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
  },
  counterBox: {
    fontSize: 64,
    fontWeight: "800",
    marginVertical: 12,
  },
  btnClick: {
    backgroundColor: "#2ecc71",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  btnText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
