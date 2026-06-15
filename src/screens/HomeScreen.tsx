import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function HomeScreen({ navigation, lugares, setLugares }: any) {
  const eliminarLugar = (id: number) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de que deseas eliminar este lugar?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            setLugares(lugares.filter((lugar: any) => lugar.id !== id));
            Alert.alert('Eliminado', 'El lugar fue eliminado correctamente.');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MIS LUGARES FAVORITOS</Text>

      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nombre}>📍 {item.nombre}</Text>
            <Text>Ciudad: {item.ciudad}</Text>
            <Text>Categoría: {item.categoria}</Text>

            <View style={styles.botones}>
              <TouchableOpacity
                style={styles.btnDetalle}
                onPress={() => navigation.navigate('Detalle', item)}
              >
                <Text style={styles.textoBoton}>Ver Detalle</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.btnEliminar}
                onPress={() => eliminarLugar(item.id)}
              >
                <Text style={styles.textoBoton}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.flotante}
        onPress={() => navigation.navigate('NuevoLugar')}
      >
        <Text style={styles.mas}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#F5F7FA' },
  titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  card: { backgroundColor: '#FFF', padding: 15, borderRadius: 10, marginBottom: 12, elevation: 3 },
  nombre: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  botones: { flexDirection: 'row', marginTop: 10, justifyContent: 'space-between' },
  btnDetalle: { backgroundColor: '#4CAF50', padding: 10, borderRadius: 8, width: '48%' },
  btnEliminar: { backgroundColor: '#F44336', padding: 10, borderRadius: 8, width: '48%' },
  textoBoton: { color: '#FFF', textAlign: 'center', fontWeight: 'bold' },
  flotante: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#2196F3',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mas: { color: 'white', fontSize: 30, fontWeight: 'bold' },
});
