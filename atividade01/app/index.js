import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo.png")} style={styles.logo} />
      <Text style={styles.titulo}>Campeões LoL</Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/listagem")}
      >
        <Text style={styles.textoBotao}>Listar Campeões</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/sobre")}
      >
        <Text style={styles.textoBotao}>Sobre</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#010a13",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 16,
  },
  titulo: {
    color: "#c8aa6e",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 40,
  },
  botao: {
    backgroundColor: "#c8aa6e",
    paddingVertical: 14,
    width: "80%",
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },
  textoBotao: {
    color: "#010a13",
    fontSize: 18,
    fontWeight: "bold",
  },
});
