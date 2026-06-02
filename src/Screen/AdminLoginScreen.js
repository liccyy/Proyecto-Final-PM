import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';

const ADMIN_USER = 'admin';
const ADMIN_PASSWORD = 'Admin123';

const AdminLoginScreen = ({ navigation }) => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');

  const handleAdminLogin = () => {
    if (!usuario || !password) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    if (usuario === ADMIN_USER && password === ADMIN_PASSWORD) {
         navigation.navigate('AdminDashboard');
}
    else {
      Alert.alert('Error', 'Credenciales de administrador incorrectas');
    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image
          source={require('./images/image.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.brandName}>Rare Beauty</Text>
        <Text style={styles.subtitle}>Panel de Administrador</Text>
      </View>

      <View style={styles.body}>

        <Text style={styles.label}>Usuario</Text>
        <TextInput
          style={styles.input}
          placeholder="usuario admin"
          placeholderTextColor="#f9a8d4"
          autoCapitalize="none"
          value={usuario}
          onChangeText={setUsuario}
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#f9a8d4"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.btn} onPress={handleAdminLogin}>
          <Text style={styles.btnText}>Ingresar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>← Volver al Login</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default AdminLoginScreen;

const ROSA = '#E91E8C';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff5f7' },
  header: {
    alignItems: 'center',
    paddingTop: 70,
    paddingBottom: 10,
  },
  logo: { width: 170, height: 150 },
  brandName: {
    fontSize: 22,
    fontWeight: '700',
    color: ROSA,
    marginTop: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: '#be185d',
    marginTop: 6,
    letterSpacing: 0.5,
    fontStyle: 'italic',
  },
  body: { paddingHorizontal: 28, paddingTop: 30 },
  label: { fontSize: 13, color: '#be185d', marginTop: 16, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#fbcfe8',
    borderRadius: 8,
    padding: 11,
    fontSize: 14,
    color: '#222',
    backgroundColor: '#fff',
  },
  btn: {
    backgroundColor: ROSA,
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 28,
  },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  link: {
    color: ROSA,
    textAlign: 'center',
    marginTop: 16,
    fontSize: 13,
    textDecorationLine: 'underline',
  },
});