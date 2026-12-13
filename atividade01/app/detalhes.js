import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

const URL_BASE = "https://ddragon.leagueoflegends.com";

export default function Detalhes() {
  const router = useRouter();
  const { id, versao } = useLocalSearchParams();
  const [campeao, setCampeao] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        // detalhes de um campeão
        const resp = await fetch(
          `${URL_BASE}/cdn/${versao}/data/pt_BR/champion/${id}.json`
        );
        const dados = await resp.json();
        setCampeao(dados.data[id]);
      } catch (e) {
        setErro(true);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [id, versao]);

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#c8aa6e" />
      </View>
    );
  }

  if (erro || !campeao) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>Erro ao carregar o campeão.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: `${URL_BASE}/cdn/img/champion/loading/${id}_0.jpg` }}
        style={styles.imagem}
      />
      <Text style={styles.nome}>{campeao.name}</Text>
      <Text style={styles.titulo}>
        {campeao.title.charAt(0).toUpperCase() + campeao.title.slice(1)}
      </Text>

      <Text style={styles.secao}>Funções</Text>
      <Text style={styles.texto}>{campeao.tags.join(", ")}</Text>

      <Text style={styles.secao}>Atributos</Text>
      <Text style={styles.texto}>Vida: {campeao.stats.hp}</Text>
      <Text style={styles.texto}>Armadura: {campeao.stats.armor}</Text>
      <Text style={styles.texto}>Dano de ataque: {campeao.stats.attackdamage}</Text>
      <Text style={styles.texto}>
        Velocidade de movimento: {campeao.stats.movespeed}
      </Text>

      <Text style={styles.secao}>História</Text>
      <Text style={styles.texto}>{campeao.lore}</Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.navigate("/")}>
        <Text style={styles.textoBotao}>Voltar ao início</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center",
  },
  centro: {
    flex: 1,
    backgroundColor: "#010a13",
    alignItems: "center",
    justifyContent: "center",
  },
  imagem: {
    width: 240,
    height: 440,
    borderRadius: 8,
    borderColor: "#785a28",
    borderWidth: 2,
  },
  nome: {
    color: "#c8aa6e",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 12,
  },
  titulo: {
    color: "#a09b8c",
    fontSize: 16,
    marginBottom: 8,
  },
  secao: {
    color: "#c8aa6e",
    fontSize: 18,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginTop: 16,
    marginBottom: 4,
  },
  texto: {
    color: "#f0e6d2",
    fontSize: 15,
    alignSelf: "flex-start",
    lineHeight: 22,
  },
  botao: {
    backgroundColor: "#c8aa6e",
    paddingVertical: 12,
    width: "100%",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 24,
  },
  textoBotao: {
    color: "#010a13",
    fontSize: 16,
    fontWeight: "bold",
  },
});
