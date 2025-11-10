// Aqui importamos as dependências do nosso app
import React, { useState } from 'react';
import { SafeAreaView, Text, TextInput, StyleSheet } from 'react-native';


function factorial(num) {
  
  // Retorna um erro se for menor que 0
  if (num < 0) {
    return 'Erro: número negativo';
  }

  // Matematicamente, o fatorial de 0 é igual a 1, então se passarmos 0 como um argumento, retornaremos 1 
  if (num === 0) {
    return 1;
  }

  // Faremos o loop do fatorial até que i chegue ao valor de 0
  // Nesse caso, iniciamos result como 1 e iremos multiplicar ele pelo valor do número, que a cada iteração diminuirá
  // A variável result irá aumentar seu valor a cada iteração enquanto i diminui seu valor até chegar a 0
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}

// Função para mostrar o cálculo na tela
function buildFactorialString(num) {
  
  if (num < 0) {
    return 'Erro! Digite um número maior que 0';
  }

  if (num === 0) {
    return '0!';
  }

  // Faremos um for loop para mostrar esse cálculo e armazenamos numa string, indo do número que passamos como argumento até chegar a 1
  // Quando chegamos a 1, nós nõa printaremos mais o número e o x após
  let calcString = '';
  for (let i = num; i >= 1; i--) {
    calcString += `${i}`;

    if (i > 1) {
      calcString += ' x ';
    }
  }

  return calcString;
}


// Aqui rodamos a aplicação Principal
export default function MainApp() {

  // Aqui usamos o useState que importamos, e dizemos que o estado, nesse moment, é uma string vazia
  const [num, setNum] = useState('');

  // Aqui convertemos o valor para inteiro, já que era uma string
  // E deixamos o valor padrão como 0
  const numInt = parseInt(num, 10) || 0;

  // Chamamos a função para mostrar a string que armazenamos o "cálculo"
  const calcString = buildFactorialString(numInt);

  // Chamamos a função do fatorial para retornar o valor de verdade
  const result = factorial(numInt);

  return (

    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>Calculadora de Fatorial</Text>

      <Text style={styles.label}>Digite um número:</Text>

      // Aqui iremos permitir o input do usuário
      <TextInput
        style={styles.input} // Aqui dizemos que o estilo é o input que estilizamos abaixo, sendo uma caixa de texto
        onChangeText={setNum} // Usado quando digitamos um valor
        value={num} // Valor será o número que digitaremos
        keyboardType="numeric" // Tipo do teclado para numérico
        placeholder="Ex: 10"  // Placeholder para mostrar um exemplo
      />

      // Mostramos o número digitado
      <Text style={styles.text}>
        {`Número escolhido: ${num || '0'}`}
      </Text>

      <Text style={styles.text}>O fatorial desse número será:</Text>

      // Mostramos a operação feita com o builder e o resultado final feito pela função do fatorial
      <Text style={styles.text}>{`${calcString} = ${result}`}</Text>
      
    </SafeAreaView>
  );
}


// Estilos
const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#606060',
    padding: 20,
  },

  title: {
    fontSize: 24,
    color: '#ffff',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  label: {
    fontSize: 18,
    marginBottom: 10,
    color: '#ffff'
  },

  input: {
    height: 40,
    width: '80%',
    borderColor: 'grey',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 20,
  },

  text: {
    fontSize: 16,
    color: '#ffff',
    textAlign: 'center',
    marginVertical: 5,
  },
});
