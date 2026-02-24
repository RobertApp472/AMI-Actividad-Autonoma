import React from 'react';
import { View, Text, Button, Image } from 'react-native';
import { globalStyles } from '../styles/Styles';

export default function Screen1({ navigation }: any) {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Bienvenido</Text>

      <Image
        source={require('../../assets/aplicaciones.png')}
        style={globalStyles.image}
      />

      <Button
        title="Acceder"
        onPress={() => navigation.navigate('Screen2')}
      />
    </View>
  );
}