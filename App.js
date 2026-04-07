import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

export default function App() {

  const [valor1, setValor1] = useState('');
  const [valor2, setValor2] = useState('');
  const [resultado, setResultado] = useState(0);

  function somar() {
    setResultado(Number(valor1) + Number(valor2));
  }

  function subtrair() {
    setResultado(Number(valor1) - Number(valor2));
  }

  function multiplicar() {
    setResultado(Number(valor1) * Number(valor2));
  }

  function dividir() {
    if (Number(valor2) === 0) {
      setResultado("Erro");
    } else {
      setResultado(Number(valor1) / Number(valor2));
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.caixa}>
        
        <Text style={styles.titulo}>CALCULADORA</Text>

        <TextInput
          style={styles.input}
          placeholder="valor 1"
          placeholderTextColor="#999"
          keyboardType="numeric"
          onChangeText={setValor1}
        />

        <TextInput
          style={styles.input}
          placeholder="valor 2"
          placeholderTextColor="#999"
          keyboardType="numeric"
          onChangeText={setValor2}
        />

        <View style={styles.linhaBotoes}>
          <TouchableOpacity style={[styles.botao, styles.verde]} onPress={somar}>
            <Text style={styles.textoBotao}>SOMAR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, styles.rosa]} onPress={subtrair}>
            <Text style={styles.textoBotao}>SUBTRAIR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, styles.vermelho]} onPress={multiplicar}>
            <Text style={styles.textoBotao}>MULTIPLICAR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, styles.azul]} onPress={dividir}>
            <Text style={styles.textoBotao}>DIVIDIR</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.resultado}>
          <Text style={styles.textoResultado}>{resultado}</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },

  caixa: {
    width: 300,
    padding: 20,
    backgroundColor: '#eee',
    borderRadius: 10,
    alignItems: 'center',
  },

  titulo: {
    fontSize: 20,
    marginBottom: 15,
    backgroundColor: '#c5d3e6',
    padding: 10,
    borderRadius: 8,
    width: '100%',
    textAlign: 'center',
  },

  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },

  linhaBotoes: {
    flexDirection: 'row',
    width: '100%',
    marginVertical: 10,
  },

  botao: {
    flex: 1,
    padding: 10,
    marginHorizontal: 2,
    borderRadius: 4,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  verde: { backgroundColor: 'green' },
  rosa: { backgroundColor: 'magenta' },
  vermelho: { backgroundColor: 'red' },
  azul: { backgroundColor: 'blue' },

  resultado: {
    width: '100%',
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
    alignItems: 'center',
  },

  textoResultado: {
    color: '#fff',
    fontSize: 20,
  },
});