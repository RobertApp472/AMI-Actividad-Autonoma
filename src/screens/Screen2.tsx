import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { globalStyles } from '../styles/Styles';

export default function Screen2() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState('');

  const dividir = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (n1 === 0 && n2 === 0) {
      setResultado('INDETERMINACIÓN');
    } else if (n2 === 0) {
      setResultado('NO EXISTE DIVISIÓN PARA CERO');
    } else {
      setResultado(`Resultado: ${n1 / n2}`);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Formulario</Text>

      <TextInput
        placeholder="Campo número 1"
        keyboardType="numeric"
        style={globalStyles.input}
        value={num1}
        onChangeText={setNum1}
      />

      <TextInput
        placeholder="Campo número 2"
        keyboardType="numeric"
        style={globalStyles.input}
        value={num2}
        onChangeText={setNum2}
      />

      <Button title="Dividir" onPress={dividir} />

      <Text style={globalStyles.resultado}>{resultado}</Text>
    </View>
  );
}