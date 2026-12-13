import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Câmera App</Text>
      <Text style={styles.subtitulo}>
        Exemplo de acesso e controle da câmera com expo-camera
      </Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.push("/camera")}>
        <Text style={styles.textoBotao}>Abrir câmera</Text>
      </TouchableOpacity>

      <Text style={styles.rodape}>
        Equipe 2: Ana Carolina, Lucas Gabriel e Heloize Mafra
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  titulo: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitulo: {
    color: "#bbbbbb",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 40,
  },
  botao: {
    backgroundColor: "#2e86de",
    paddingVertical: 14,
    width: "80%",
    borderRadius: 8,
    alignItems: "center",
  },
  textoBotao: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  rodape: {
    color: "#777777",
    fontSize: 13,
    position: "absolute",
    bottom: 32,
  },
});
