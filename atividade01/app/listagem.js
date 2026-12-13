import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

const URL_BASE = "https://ddragon.leagueoflegends.com";

export default function Listagem() {
  const router = useRouter();
  const [campeoes, setCampeoes] = useState([]);
  const [versao, setVersao] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        // pega a versão mais recente da API
        const respVersoes = await fetch(`${URL_BASE}/api/versions.json`);
        const versoes = await respVersoes.json();
        const ultima = versoes[0];
        setVersao(ultima);

        // lista de campeões
        const resp = await fetch(
          `${URL_BASE}/cdn/${ultima}/data/pt_BR/champion.json`
        );
        const dados = await resp.json();
        setCampeoes(Object.values(dados.data));
      } catch (e) {
        setErro(true);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#c8aa6e" />
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>Erro ao carregar os campeões.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={campeoes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() =>
              router.push({
                pathname: "/detalhes",
                params: { id: item.id, versao: versao },
              })
            }
          >
            <Image
              source={{
                uri: `${URL_BASE}/cdn/${versao}/img/champion/${item.image.full}`,
              }}
              style={styles.imagem}
            />
            <View style={styles.info}>
              <Text style={styles.nome}>{item.name}</Text>
              <Text style={styles.titulo}>
                {item.title.charAt(0).toUpperCase() + item.title.slice(1)}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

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
    padding: 12,
  },
  centro: {
    flex: 1,
    backgroundColor: "#010a13",
    alignItems: "center",
    justifyContent: "center",
  },
  texto: {
    color: "#fff",
    fontSize: 16,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0a1428",
    borderColor: "#785a28",
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
  imagem: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  info: {
    marginLeft: 12,
    flex: 1,
  },
  nome: {
    color: "#c8aa6e",
    fontSize: 18,
    fontWeight: "bold",
  },
  titulo: {
    color: "#a09b8c",
    fontSize: 14,
  },
  botao: {
    backgroundColor: "#c8aa6e",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
  },
  textoBotao: {
    color: "#010a13",
    fontSize: 16,
    fontWeight: "bold",
  },
});
