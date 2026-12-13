import { View, Text, TouchableOpacity, Linking, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const LINK = "https://developer.riotgames.com/docs/lol#data-dragon";

export default function Sobre() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Data Dragon (Riot Games)</Text>
      <Text style={styles.texto}>
        API pública da Riot Games com os dados estáticos de League of Legends,
        como campeões, itens e imagens. Neste app ela é usada para listar os
        campeões e mostrar os detalhes de cada um. Não precisa de chave de
        acesso.
      </Text>

      <TouchableOpacity onPress={() => Linking.openURL(LINK)}>
        <Text style={styles.link}>{LINK}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.navigate("/")}>
        <Text style={styles.textoBotao}>Voltar ao início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#010a13",
    padding: 24,
  },
  titulo: {
    color: "#c8aa6e",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  texto: {
    color: "#f0e6d2",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  link: {
    color: "#0397ab",
    fontSize: 16,
    textDecorationLine: "underline",
  },
  botao: {
    backgroundColor: "#c8aa6e",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 32,
  },
  textoBotao: {
    color: "#010a13",
    fontSize: 16,
    fontWeight: "bold",
  },
});
