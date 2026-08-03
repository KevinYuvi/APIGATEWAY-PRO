import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { supabase } from '../lib/supabase';

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleLogin =async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Debes llenar todos los campos');
      return;
    }
    setCargando(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setCargando(false);

    if (error) {
    Alert.alert('Error de acceso', error.message);
    return;
  }
    onLogin(data.user.email);
  };

  // Registro: crea una cuenta nueva en Supabase con el mismo correo y contraseña
  const handleRegistro = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Debes llenar todos los campos');
      return;
    }
    setCargando(true);
    const { error } = await supabase.auth.signUp({ email, password });
    setCargando(false);

    if (error) {
      Alert.alert('Error de registro', error.message);
      return;
    }
    Alert.alert('Cuenta creada', 'Ya puedes iniciar sesión');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido a la Tri</Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.boton} onPress={handleLogin} disabled={cargando}>
        <Text style={styles.botonTexto}>{cargando ? 'Entrando...' : 'Entrar'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonSecundario} onPress={handleRegistro} disabled={cargando}>
        <Text style={styles.botonSecundarioTexto}>Crear cuenta nueva</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#F8F8F8' },
  titulo: { fontSize: 26, fontWeight: '800', textAlign: 'center', marginBottom: 24, color: '#0033A0' },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', borderRadius: 10,
    padding: 12, marginBottom: 12, fontSize: 15,
  },
  boton: { backgroundColor: '#ff0000', padding: 14, borderRadius: 10, alignItems: 'center' },
  botonTexto: { color: '#fff', fontWeight: '800', fontSize: 16 },
  botonSecundario: {
    marginTop: 12, padding: 14, borderRadius: 10, alignItems: 'center',
    borderWidth: 1, borderColor: '#0033A0', backgroundColor: 'transparent',
  },
  botonSecundarioTexto: { color: '#0033A0', fontWeight: '700', fontSize: 15 },
});