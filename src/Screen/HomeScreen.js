import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity,
  StyleSheet, ScrollView, TextInput
} from 'react-native';
import { products } from './ProductsDB';

const HomeScreen = ({ navigation }) => {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  const categorias = ['Todos', 'Base', 'Labios', 'Ojos', 'Rostro', 'Cuidado'];

  const productosFiltrados = products.filter(p => {
    const matchCat = categoriaSeleccionada === 'Todos' || p.categoria === categoriaSeleccionada;
    const matchBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return matchCat && matchBusqueda;
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Banner bienvenida */}
      <View style={styles.banner}>
        <Text style={styles.bannerSub}>Bienvenida a</Text>
        <Text style={styles.bannerTitle}>Rare Beauty</Text>
        <Text style={styles.bannerMsg}>Porque tu belleza merece lo mejor ✨</Text>
        <Image
          source={require('./images/image.png')}
          style={styles.bannerLogo}
          resizeMode="contain"
        />
      </View>

      {/* Buscador */}
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar productos..."
          placeholderTextColor="#f9a8d4"
          value={busqueda}
          onChangeText={setBusqueda}
        />
      </View>

      {/* Categorías */}
      <Text style={styles.sectionTitle}>Categorías</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriasRow}>
        {categorias.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.catBtn, categoriaSeleccionada === cat && styles.catBtnActive]}
            onPress={() => setCategoriaSeleccionada(cat)}
          >
            <Text style={[styles.catBtnText, categoriaSeleccionada === cat && styles.catBtnTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Productos */}
      <Text style={styles.sectionTitle}>Productos</Text>
      <View style={styles.grid}>
        {productosFiltrados.map(item => (
          <View key={item.id} style={styles.card}>
            <Image
              source={{ uri: item.imagen }}
              style={styles.cardImg}
              resizeMode="cover"
            />
            <View style={styles.cardBody}>
              <Text style={styles.cardNombre}>{item.nombre}</Text>
              <Text style={styles.cardCategoria}>{item.categoria}</Text>
              <Text style={styles.cardPrecio}>${item.precio.toLocaleString()}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

export default HomeScreen;

const ROSA = '#E91E8C';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff5f7' },

  banner: {
    backgroundColor: ROSA,
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  bannerSub: { color: '#fce7f3', fontSize: 14, letterSpacing: 1 },
  bannerTitle: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: 2 },
  bannerMsg: { color: '#fce7f3', fontSize: 13, marginTop: 6, fontStyle: 'italic' },
  bannerLogo: { width: 60, height: 60, marginTop: 12, tintColor: '#fff' },

  searchWrap: {
    paddingHorizontal: 16, marginTop: 16, marginBottom: 4,
  },
  searchInput: {
    backgroundColor: '#fff', borderRadius: 25,
    borderWidth: 1, borderColor: '#fbcfe8',
    paddingVertical: 10, paddingHorizontal: 18,
    fontSize: 14, color: '#333',
  },

  sectionTitle: {
    fontSize: 16, fontWeight: '700', color: '#be185d',
    paddingHorizontal: 16, marginTop: 20, marginBottom: 10,
  },

  categoriasRow: { paddingLeft: 16, marginBottom: 4 },
  catBtn: {
    borderWidth: 1, borderColor: '#fbcfe8',
    borderRadius: 20, paddingVertical: 7,
    paddingHorizontal: 16, marginRight: 8,
    backgroundColor: '#fff',
  },
  catBtnActive: { backgroundColor: ROSA, borderColor: ROSA },
  catBtnText: { fontSize: 13, color: '#be185d', fontWeight: '500' },
  catBtnTextActive: { color: '#fff' },

  grid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 12, justifyContent: 'space-between',
  },
  card: {
    width: '48%', backgroundColor: '#fff',
    borderRadius: 12, marginBottom: 14,
    borderWidth: 1, borderColor: '#fbcfe8',
    overflow: 'hidden',
  },
  cardImg: { width: '100%', height: 140 },
  cardBody: { padding: 10 },
  cardNombre: { fontSize: 13, fontWeight: '700', color: '#222' },
  cardCategoria: { fontSize: 11, color: '#be185d', marginTop: 2 },
  cardPrecio: { fontSize: 14, fontWeight: '800', color: ROSA, marginTop: 4 },
});