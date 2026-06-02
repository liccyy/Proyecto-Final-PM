import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import { validateUser } from './data/userDB';

const LoginScreen = ({ navigation }) => {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!correo || !password) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    const result = validateUser(correo, password);
    if (!result.ok) {
      if (result.reason === 'not_found') {
        Alert.alert('Error', 'No existe un usuario con ese correo');
      } else if (result.reason === 'wrong_password') {
        Alert.alert('Error', 'Contraseña incorrecta');
      }
      return;
    }
    navigation.navigate('HomeScreen');
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity style={styles.adminBtn} onPress={() => navigation.navigate('AdminLogin')}>
        <Text style={styles.adminBtnText}>Acceso Admin</Text>
      </TouchableOpacity>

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

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#f9a8d4"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.btn} onPress={handleLogin}>
          <Text style={styles.btnText}>Iniciar Sesión</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>¿No tienes cuenta?</Text>
        </TouchableOpacity>

        {/* Separador */}
        <View style={styles.separatorRow}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>o</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Botones sociales */}
        <TouchableOpacity style={styles.socialBtn} onPress={() => Alert.alert('Google', 'Próximamente')}>
          <Text style={styles.socialLetter}>G</Text>
          <Text style={styles.socialBtnText}>Continuar con Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.socialBtn, styles.facebookBtn]} onPress={() => Alert.alert('Facebook', 'Próximamente')}>
          <Text style={styles.socialLetterFb}>f</Text>
          <Text style={[styles.socialBtnText, { color: '#fff' }]}>Continuar con Facebook</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default LoginScreen;

const ROSA = '#E91E8C';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff5f7' },

  adminBtn: {
    position: 'absolute',
    top: 50,
    right: 16,
    backgroundColor: '#fce7f3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ROSA,
    zIndex: 10,
  },
  adminBtnText: { color: ROSA, fontSize: 12, fontWeight: '600' },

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