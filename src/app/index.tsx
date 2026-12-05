import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Registro = {
  id: string;
  numero: number;
  hora: string;
};

// Devuelve la hora actual con formato HH:MM:SS
function obtenerHora(): string {
  const ahora = new Date();
  const dos = (n: number) => String(n).padStart(2, "0");
  return `${dos(ahora.getHours())}:${dos(ahora.getMinutes())}:${dos(ahora.getSeconds())}`;
}

export default function App() {
  // En movil NO hay DOM: el estado interno (useState) manda sobre la pantalla
  const [contador, setContador] = useState(0);
  const [registros, setRegistros] = useState<Registro[]>([]);

  const incrementarContador = () => {
    const nuevo = contador + 1;
    setContador(nuevo);
    // El registro mas reciente va al inicio de la lista
    setRegistros([
      { id: `${Date.now()}-${nuevo}`, numero: nuevo, hora: obtenerHora() },
      ...registros,
    ]);
  };

  // RETO 1: restar un like (y quitar el ultimo registro)
  const restarContador = () => {
    if (contador === 0) return;
    setContador(contador - 1);
    setRegistros(registros.slice(1));
  };

  // RETO 1: reiniciar a cero
  const reiniciarContador = () => {
    setContador(0);
    setRegistros([]);
  };

  // RETO 2: mas de 10 likes cambia colores (reactividad por estado)
  const superaDiez = contador > 10;

  return (
    <SafeAreaView style={estilos.body}>
      <View style={[estilos.card, superaDiez && estilos.cardAlto]}>
        <Text style={estilos.titulo}>Interactividad con el DOM</Text>
        <Text style={estilos.subtitulo}>
          Haz clic en el boton para incrementar el contador y registrar la hora
          exacta del evento en la tabla.
        </Text>

        <Text style={[estilos.counterBox, superaDiez && estilos.counterAlto]}>
          {contador}
        </Text>

        {superaDiez && (
          <Text style={estilos.aviso}>Superaste los 10 likes!</Text>
        )}

        {/* Boton disparador de eventos */}
        <TouchableOpacity style={estilos.btnClick} onPress={incrementarContador}>
          <Text style={estilos.btnText}>¡Haz Clic Aquí!</Text>
        </TouchableOpacity>

        <View style={estilos.filaBotones}>
          <TouchableOpacity
            style={[estilos.btnSecundario, estilos.btnRestar]}
            onPress={restarContador}
          >
            <Text style={estilos.btnTextSmall}>Restar Like</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[estilos.btnSecundario, estilos.btnReiniciar]}
            onPress={reiniciarContador}
          >
            <Text style={estilos.btnTextSmall}>Reiniciar</Text>
          </TouchableOpacity>
        </View>

        {/* Tabla de registros */}
        <View style={estilos.tableContainer}>
          {/* Cabecera de la tabla */}
          <View style={estilos.tableHeader}>
            <Text style={[estilos.th, estilos.cellNumero]}>Nº Clic</Text>
            <Text style={[estilos.th, estilos.cellHora]}>Hora</Text>
          </View>

          {/* Cuerpo de la tabla con scroll */}
          <ScrollView style={estilos.tableBody}>
            {registros.map((item, index) => (
              <View
                key={item.id}
                style={[estilos.tr, index % 2 === 0 ? estilos.trEven : null]}
              >
                <Text style={[estilos.td, estilos.cellNumero]}>{item.numero}</Text>
                <Text style={[estilos.td, estilos.cellHora]}>{item.hora}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: "#f4f7f6",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardAlto: {
    backgroundColor: "#fff8e1",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2c3e50",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginTop: 8,
  },
  counterBox: {
    fontSize: 64,
    fontWeight: "800",
    color: "#3498db",
    marginVertical: 12,
  },
  counterAlto: {
    color: "#e74c3c",
  },
  aviso: {
    color: "#e74c3c",
    fontWeight: "700",
    marginBottom: 8,
  },
  btnClick: {
    backgroundColor: "#2ecc71",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
  },
  btnText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  filaBotones: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  btnSecundario: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  btnRestar: {
    backgroundColor: "#e67e22",
  },
  btnReiniciar: {
    backgroundColor: "#95a5a6",
  },
  btnTextSmall: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  tableContainer: {
    alignSelf: "stretch",
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    overflow: "hidden",
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f8f9fa",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  tableBody: {
    maxHeight: 170,
  },
  tr: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    backgroundColor: "#ffffff",
  },
  trEven: {
    backgroundColor: "#fafafa",
  },
  th: {
    color: "#7f8c8d",
    fontWeight: "600",
    fontSize: 14,
    padding: 10,
    textAlign: "center",
  },
  td: {
    color: "#333",
    fontSize: 14,
    padding: 10,
    textAlign: "center",
  },
  cellNumero: {
    flex: 1,
  },
  cellHora: {
    flex: 1.5,
  },
});
