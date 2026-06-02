import React, { useState } from 'react';
import { View,Text,TextInput,TouchableOpacity,StyleSheet,Alert,Modal,ScrollView} from 'react-native';
import { products, updateProduct, deleteProduct, addProduct } from './ProductsDB';

const AdminDashboard = ({ navigation }) => {

  const [lista, setLista] = useState([...products]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({
    nombre: '',
    precio: '',
    stock: '',
    categoria: '',
    imagen: '',
  });

  const totalProductos = lista.length;
  const totalStock = lista.reduce((acc, p) => acc + p.stock, 0);
  const masVendido = lista.length > 0 ? lista.reduce((a, b) => a.stock < b.stock ? a : b) : null;

  const abrirEditar = (producto) => {
    setEditando(producto);
    setForm({
      nombre: producto.nombre,
      precio: String(producto.precio),
      stock: String(producto.stock),
      categoria: producto.categoria,
      imagen: producto.imagen || '',
    });
    setModalVisible(true);
  };

  const abrirNuevo = () => {
    setEditando(null);
    setForm({ nombre: '', precio: '', stock: '', categoria: '', imagen: '' });
    setModalVisible(true);
  };

  const guardar = () => {
    if (!form.nombre || !form.precio || !form.stock || !form.categoria) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    const data = {
      nombre: form.nombre,
      precio: parseInt(form.precio),
      stock: parseInt(form.stock),
      categoria: form.categoria,
      imagen: form.imagen || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
    };
    if (editando) {
      updateProduct(editando.id, data);
    } else {
      addProduct(data);
    }
    setLista([...products]);
    setModalVisible(false);
  };

  const eliminar = (id) => {
    Alert.alert('Eliminar', '¿Seguro que deseas eliminar este producto?', [
      { text: 'Cancelar' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          deleteProduct(id);
          setLista([...products]);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Panel Admin</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.cerrarSesion}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.cardsRow}>
          <View style={styles.card}>
            <Text style={styles.cardNumber}>{totalProductos}</Text>
            <Text style={styles.cardLabel}>Productos</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardNumber}>{totalStock}</Text>
            <Text style={styles.cardLabel}>Stock total</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardNumber}>
              {masVendido ? masVendido.nombre.split(' ')[0] : '-'}
            </Text>
            <Text style={styles.cardLabel}>Menor stock</Text>
          </View>
        </View>

        {/* BOTÓN AGREGAR */}
        <TouchableOpacity style={styles.addBtn} onPress={abrirNuevo}>
          <Text style={styles.addBtnText}>+ Agregar Producto</Text>
        </TouchableOpacity>

    
        <Text style={styles.sectionTitle}>Productos</Text>

        {lista.map((item, index) => (
          <View key={index.toString()} style={styles.productCard}>

            <View style={styles.productInfo}>
              <Text style={styles.productNombre}>{item.nombre}</Text>
              <Text style={styles.productCategoria}>{item.categoria}</Text>
              <View style={styles.productRow}>
                <Text style={styles.productPrecio}>
                  ${item.precio.toLocaleString()}
                </Text>
                <Text style={[styles.productStock, item.stock < 10 && styles.stockBajo]}>
                  Stock: {item.stock}
                </Text>
              </View>
            </View>

            <View style={styles.productActions}>
              <TouchableOpacity style={styles.editBtn} onPress={() => abrirEditar(item)}>
                <Text style={styles.editBtnText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteBtn} onPress={() => eliminar(item.id)}>
                <Text style={styles.deleteBtnText}>Eliminar</Text>
              </TouchableOpacity>
            </View>

          </View>
        ))}

        <View style={{ height: 30 }} />

      </ScrollView>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <ScrollView>
            <View style={styles.modalContainer}>

              <Text style={styles.modalTitle}>
                {editando ? 'Editar Producto' : 'Nuevo Producto'}
              </Text>

              <Text style={styles.label}>Nombre</Text>
              <TextInput
                style={styles.input}
                value={form.nombre}
                onChangeText={v => setForm({ ...form, nombre: v })}
                placeholder="Nombre del producto"
                placeholderTextColor="#f9a8d4"
              />

              <Text style={styles.label}>Precio</Text>
              <TextInput
                style={styles.input}
                value={form.precio}
                onChangeText={v => setForm({ ...form, precio: v })}
                placeholder="Precio"
                placeholderTextColor="#f9a8d4"
                keyboardType="numeric"
              />

              <Text style={styles.label}>Stock</Text>
              <TextInput
                style={styles.input}
                value={form.stock}
                onChangeText={v => setForm({ ...form, stock: v })}
                placeholder="Cantidad en stock"
                placeholderTextColor="#f9a8d4"
                keyboardType="numeric"
              />

              <Text style={styles.label}>Categoría</Text>
              <TextInput
                style={styles.input}
                value={form.categoria}
                onChangeText={v => setForm({ ...form, categoria: v })}
                placeholder="Base, Labios, Ojos, Rostro, Cuidado"
                placeholderTextColor="#f9a8d4"
              />

              <Text style={styles.label}>URL Imagen (opcional)</Text>
              <TextInput
                style={styles.input}
                value={form.imagen}
                onChangeText={v => setForm({ ...form, imagen: v })}
                placeholder="https://..."
                placeholderTextColor="#f9a8d4"
              />

              <TouchableOpacity style={styles.btn} onPress={guardar}>
                <Text style={styles.btnText}>
                  {editando ? 'Guardar Cambios' : 'Agregar'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelar}>Cancelar</Text>
              </TouchableOpacity>

            </View>
          </ScrollView>
        </View>
      </Modal>

    </View>
  );
};

export default AdminDashboard;

const ROSA = '#E91E8C';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff5f7',
  },

  header: {
    backgroundColor: ROSA,
    paddingTop: 55,
    paddingBottom: 20,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  cerrarSesion: {
    color: '#fce7f3',
    fontSize: 13,
    textDecorationLine: 'underline',
  },

  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#fbcfe8',
  },
  cardNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: ROSA,
  },
  cardLabel: {
    fontSize: 11,
    color: '#be185d',
    marginTop: 4,
    textAlign: 'center',
  },

  addBtn: {
    backgroundColor: ROSA,
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  addBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#be185d',
    paddingHorizontal: 16,
    marginBottom: 8,
  },

  productCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#fbcfe8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productNombre: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222',
  },
  productCategoria: {
    fontSize: 12,
    color: '#be185d',
    marginTop: 2,
  },
  productRow: {
    flexDirection: 'row',
    marginTop: 6,
    gap: 12,
  },
  productPrecio: {
    fontSize: 13,
    fontWeight: '600',
    color: ROSA,
  },
  productStock: {
    fontSize: 13,
    color: '#555',
  },
  stockBajo: {
    color: '#ef4444',
    fontWeight: '700',
  },

  productActions: {
    gap: 6,
  },
  editBtn: {
    backgroundColor: '#fce7f3',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: ROSA,
  },
  editBtnText: {
    color: ROSA,
    fontSize: 12,
    fontWeight: '600',
  },
  deleteBtn: {
    backgroundColor: '#fee2e2',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  deleteBtnText: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: '600',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: ROSA,
    marginBottom: 10,
    textAlign: 'center',
  },

  label: {
    fontSize: 13,
    color: '#be185d',
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#fbcfe8',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#222',
    backgroundColor: '#fff5f7',
  },
  btn: {
    backgroundColor: ROSA,
    borderRadius: 25,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 20,
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  cancelar: {
    color: ROSA,
    textAlign: 'center',
    marginTop: 12,
    fontSize: 13,
    textDecorationLine: 'underline',
  },

});