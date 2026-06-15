import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
} from 'react-native';

export default function NuevoLugarScreen({ navigation, lugares, setLugares }: any) {
  const [nombre, setNombre] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const guardarLugar = () => {
    // ✅ Validación clara y funcional
    if (!nombre.trim() || !ciudad.trim() || !categoria.trim() || !descripcion.trim()) {
      console.log('Campos incompletos'); // Verifica en consola
      Alert.alert('Campos incompletos', 'Debe completar todos los campos.');
      return;
    }

    const nuevoLugar = {
      id: Date.now(),
      nombre,
      ciudad,
      categoria,
      descripcion,
    };

    setLugares([...lugares, nuevoLugar]);

    Alert.alert('Éxito', 'Lugar guardado correctamente', [
      {
        text: 'Aceptar',
        onPress: () => navigation.navigate('Home'), // 👈 Regresa al Home
      },
    ]);

    // Limpia los campos
    setNombre('');
    setCiudad('');
    setCategoria('');
    setDescripcion('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Nuevo Lugar</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del lugar"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Ciudad"
        value={ciudad}
        onChangeText={setCiudad}
      />

      <TextInput
        style={styles.input}
        placeholder="Categoría"
        value={categoria}
        onChangeText={setCategoria}
      />

      <TextInput
        style={[styles.input, styles.descripcion]}
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />

      <TouchableOpacity style={styles.boton} onPress={guardarLugar}>
        <Text style={styles.textoBoton}>Guardar Lugar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  descripcion: {
    height: 100,
    textAlignVertical: 'top',
  },
  boton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
  },
  textoBoton: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
