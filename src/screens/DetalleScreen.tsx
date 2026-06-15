import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function DetalleScreen({
  route,
}: any) {

  const {
    nombre,
    ciudad,
    categoria,
    descripcion,
  } = route.params;

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        {nombre}
      </Text>

      <View style={styles.card}>

        <Text style={styles.texto}>
          Ciudad: {ciudad}
        </Text>

        <Text style={styles.texto}>
          Categoría: {categoria}
        </Text>

        <Text style={styles.descripcion}>
          {descripcion}
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F7FA',
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    elevation: 3,
  },

  texto: {
    fontSize: 18,
    marginBottom: 10,
  },

  descripcion: {
    fontSize: 16,
    marginTop: 15,
  },
});