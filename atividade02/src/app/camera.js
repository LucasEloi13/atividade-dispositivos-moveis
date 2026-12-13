import { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Linking,
  StyleSheet,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";

export default function Camera() {
  const router = useRouter();
  const cameraRef = useRef(null);
  const [permissao, pedirPermissao] = useCameraPermissions();
  const [lado, setLado] = useState("back");
  const [flash, setFlash] = useState("off");
  const [zoom, setZoom] = useState(0);
  const [pronta, setPronta] = useState(false);
  const [foto, setFoto] = useState(null);

  function virarCamera() {
    setLado(lado === "back" ? "front" : "back");
  }

  // off -> on -> auto -> off
  function trocarFlash() {
    if (flash === "off") setFlash("on");
    else if (flash === "on") setFlash("auto");
    else setFlash("off");
  }

  function diminuirZoom() {
    setZoom(Math.max(zoom - 0.1, 0));
  }

  function aumentarZoom() {
    setZoom(Math.min(zoom + 0.1, 1));
  }

  async function tirarFoto() {
    if (!cameraRef.current || !pronta) return;

    try {
      const resultado = await cameraRef.current.takePictureAsync({ quality: 0.7 });
      setPronta(false);
      setFoto(resultado.uri);
    } catch (e) {
      Alert.alert("Erro", "Não foi possível tirar a foto.");
    }
  }

  // ainda carregando o status da permissão
  if (!permissao) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#2e86de" />
      </View>
    );
  }

  // sem permissão
  if (!permissao.granted) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>
          O app precisa da sua permissão para usar a câmera.
        </Text>

        {permissao.canAskAgain ? (
          <TouchableOpacity style={styles.botao} onPress={pedirPermissao}>
            <Text style={styles.textoBotao}>Permitir câmera</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.botao} onPress={() => Linking.openSettings()}>
            <Text style={styles.textoBotao}>Abrir configurações</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  // mostra a foto tirada
  if (foto) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: foto }} style={styles.foto} resizeMode="contain" />

        <TouchableOpacity style={styles.botao} onPress={() => setFoto(null)}>
          <Text style={styles.textoBotao}>Tirar outra</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => router.navigate("/")}
        >
          <Text style={styles.textoBotao}>Voltar ao início</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={lado}
        flash={flash}
        zoom={zoom}
        onCameraReady={() => setPronta(true)}
      />

      <View style={styles.linha}>
        <TouchableOpacity style={styles.controle} onPress={virarCamera}>
          <Text style={styles.textoControle}>Virar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.controle} onPress={trocarFlash}>
          <Text style={styles.textoControle}>Flash: {flash}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.linha}>
        <TouchableOpacity style={styles.controle} onPress={diminuirZoom}>
          <Text style={styles.textoControle}>Zoom -</Text>
        </TouchableOpacity>

        <Text style={styles.texto}>{Math.round(zoom * 100)}%</Text>

        <TouchableOpacity style={styles.controle} onPress={aumentarZoom}>
          <Text style={styles.textoControle}>Zoom +</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.botao, !pronta && styles.desativado]}
        onPress={tirarFoto}
        disabled={!pronta}
      >
        <Text style={styles.textoBotao}>Tirar foto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 12,
  },
  centro: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  camera: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
  },
  foto: {
    flex: 1,
    borderRadius: 8,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  controle: {
    backgroundColor: "#2a2a2a",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  textoControle: {
    color: "#ffffff",
    fontSize: 15,
  },
  texto: {
    color: "#ffffff",
    fontSize: 16,
    textAlign: "center",
  },
  botao: {
    backgroundColor: "#2e86de",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
    alignSelf: "stretch",
  },
  botaoSecundario: {
    backgroundColor: "#444444",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  desativado: {
    opacity: 0.5,
  },
  textoBotao: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
