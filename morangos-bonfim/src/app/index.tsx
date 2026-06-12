import { useState } from "react";
import {
  ImageBackground,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const [bandejas, setBandejas] = useState("0");
  const [caixas, setCaixas] = useState("0");

  const total =
    Number(bandejas) * 25 +
    Number(caixas) * 50;

  const fazerPedido = () => {
    const mensagem = `Olá! Gostaria de fazer um pedido da Morangos Bonfim.%0A%0A🍓 Bandejas 500g: ${bandejas}%0A🍓 Caixas 1kg: ${caixas}%0A%0A💰 Total: R$ ${total.toFixed(
      2
    )}`;

    Linking.openURL(
      `https://wa.me/5546999259152?text=${mensagem}`
    );
  };

  return (
    <ScrollView style={styles.container}>

      {/* BANNER */}
      <ImageBackground
        source={require("../../assets/images/banner-morangos.png")}
        style={styles.banner}
      >
        <View style={styles.overlay}>
          <Text style={styles.titulo}>
            PROPRIEDADE BONFIM
          </Text>

          <Text style={styles.subtitulo}>
            Morangos Orgânicos
          </Text>

          <Text style={styles.slogan}>
            O SABOR QUE NASCE NO CAMPO
          </Text>
        </View>
      </ImageBackground>

      {/* FRASE SIMPLES (SEM HISTÓRIA) */}
      <View style={styles.infoBox}>
        <Text style={styles.sectionTitle}>
          Bem-vindo à Morangos Bonfim 🍓
        </Text>

        <Text style={styles.texto}>
          Morangos frescos, orgânicos e direto da nossa propriedade familiar em Bom Jesus do Sul - PR.
        </Text>
      </View>

      {/* PEDIDOS */}
      <View style={styles.orderSection}>

        <Text style={styles.sectionTitle}>
          Faça seu Pedido
        </Text>

        <Text style={styles.texto}>
          Escolha a quantidade e receba morangos frescos direto do campo 🍓
        </Text>

        <View style={styles.card}>
          <Text style={styles.produto}>🍓 Bandeja 500g</Text>
          <Text style={styles.preco}>R$ 25,00</Text>

          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={bandejas}
            onChangeText={setBandejas}
            placeholder="Quantidade"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.produto}>🍓 Caixanpx expo export --platform web 1kg</Text>
          <Text style={styles.preco}>R$ 50,00</Text>

          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={caixas}
            onChangeText={setCaixas}
            placeholder="Quantidade"
          />
        </View>

        <Text style={styles.total}>
          Total: R$ {total.toFixed(2)}
        </Text>

        <TouchableOpacity
          style={styles.botao}
          onPress={fazerPedido}
        >
          <Text style={styles.botaoTexto}>
            📲 Fazer Pedido no WhatsApp
          </Text>
        </TouchableOpacity>
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>
          Morangos Bonfim
        </Text>

        <Text style={styles.footerText}>
          Produção familiar de morangos orgânicos frescos direto do campo.
        </Text>

        <Text style={styles.footerLine}>
          📍 Bom Jesus do Sul - PR
        </Text>

        <Text style={styles.footerLine}>
          📞 (46) 99925-9152
        </Text>

        <Text style={styles.footerCopy}>
          © {new Date().getFullYear()} Morangos Bonfim. Todos os direitos reservados.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF8F0",
  },

  banner: {
    height: 500,
    justifyContent: "center",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  titulo: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitulo: {
    color: "#FFFFFF",
    fontSize: 22,
    marginTop: 10,
  },

  slogan: {
    color: "#FFFFFF",
    marginTop: 15,
    fontSize: 18,
  },

  sectionTitle: {
    fontSize: 28,
    color: "#D62828",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  texto: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
    textAlign: "center",
  },

  /* CAIXA SIMPLES */
  infoBox: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 22,
    borderRadius: 20,

    borderLeftWidth: 6,
    borderLeftColor: "#D62828",

    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  /* PEDIDOS */
  orderSection: {
    padding: 25,
    alignItems: "center",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,

    alignItems: "center",
    width: "90%",
    alignSelf: "center",

    borderLeftWidth: 5,
    borderLeftColor: "#D62828",

    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  produto: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  preco: {
    color: "#D62828",
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 10,
  },

  input: {
    width: "80%",
    marginTop: 10,

    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,

    padding: 12,
    textAlign: "center",
    fontSize: 16,

    backgroundColor: "#FAFAFA",
  },

  total: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#2E7D32",
  },

  botao: {
    backgroundColor: "#25D366",
    padding: 16,
    borderRadius: 25,
    alignSelf: "center",
    width: "85%",
  },

  botaoTexto: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },

  footer: {
    marginTop: 40,
    padding: 25,
    backgroundColor: "#1B4332",
    alignItems: "center",
  },

  footerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 8,
    letterSpacing: 1,
  },

  footerText: {
    color: "#D8F3DC",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 15,
    lineHeight: 20,
  },

  footerLine: {
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 5,
  },

  footerCopy: {
    color: "#95D5B2",
    fontSize: 12,
    marginTop: 15,
    textAlign: "center",
  },
});