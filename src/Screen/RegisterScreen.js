import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import { saveUser } from './data/userDB';

const RegisterScreen = ({ navigation }) => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!nombre || !correo || !password) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    const ok = saveUser(nombre, correo, password);
    if (!ok) {
      Alert.alert('Error', 'Ya existe un usuario con ese correo');
      return;
    }
    Alert.alert('Registro exitoso', 'Ahora puedes iniciar sesión', [
      { text: 'Ir a Login', onPress: () => navigation.navigate('Login') },
    ]);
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
      </View>

      <View style={styles.body}>

        <Text style={styles.label}>Correo electrónico</Text>
        <TextInput
          style={styles.input}
          placeholder="correo@ejemplo.com"
          placeholderTextColor="#f9a8d4"
          keyboardType="email-address"
          autoCapitalize="none"
          value={correo}
          onChangeText={setCorreo}
        />

        <Text style={styles.label}>Fecha de nacimiento</Text>
        <TextInput
          style={styles.input}
          placeholder="dd/mm/aaaa"
          placeholderTextColor="#f9a8d4"
          value={nombre}
          onChangeText={setNombre}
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

        <TouchableOpacity style={styles.btn} onPress={handleRegister}>
          <Text style={styles.btnText}>Crear Cuenta</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>¿Ya tienes cuenta?</Text>
        </TouchableOpacity>

        {/* Separador */}
        <View style={styles.separatorRow}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>o</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Botones sociales */}
        <TouchableOpacity style={styles.socialBtn} onPress={() => Alert.alert('Google', 'Mas adelante')}>
          <Text style={styles.socialLetter}>G</Text>
          <Text style={styles.socialBtnText}>Continuar con Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.socialBtn, styles.facebookBtn]} onPress={() => Alert.alert('Facebook', 'Mas adelante')}>
          <Text style={styles.socialLetterFb}>f</Text>
          <Text style={[styles.socialBtnText, { color: '#fff' }]}>Continuar con Facebook</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default RegisterScreen;

const ROSA = '#E91E8C';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff5f7' },
  header: {
    alignItems: 'center',
    paddingTop: 60,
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
  body: { paddingHorizontal: 28, paddingTop: 20 },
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
  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 8,
  },
  separatorLine: { flex: 1, height: 1, backgroundColor: '#fbcfe8' },
  separatorText: { marginHorizontal: 10, color: '#be185d', fontSize: 13 },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fbcfe8',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 12,
    backgroundColor: '#fff',
  },
  facebookBtn: {
    backgroundColor: '#1877F2',
    borderColor: '#1877F2',
  },
  socialLetter: {
    fontSize: 16,
    fontWeight: '700',
    color: '#E91E8C',
    marginRight: 10,
  },
  socialLetterFb: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginRight: 10,
  },
  socialBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
});