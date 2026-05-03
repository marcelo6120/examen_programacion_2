import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { loginUsuario, registrarUsuario } from '../../services/api';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) return Alert.alert("Error", "Llena todos los campos");
    
    setLoading(true);
    try {
      await loginUsuario({ username, password });
      Alert.alert("Bienvenido", `Hola de nuevo, ${username}`);
      router.replace('/explore'); 
    } catch (error) {
      Alert.alert("Acceso Denegado", "Usuario o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegistro = async () => {
    if (!username || !password) return Alert.alert("Error", "Llena todos los campos");
    
    setLoading(true);
    try {
      await registrarUsuario({ username, password });
      Alert.alert("Éxito", "Usuario registrado. ¡Inicia sesión ahora!");
    } catch (error) {
      Alert.alert("Error", "No se pudo registrar. ¿El usuario ya existe?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Colegio</Text>
      
      <TextInput 
        placeholder="Nombre de usuario" 
        value={username}
        onChangeText={setUsername} 
        style={styles.input} 
        autoCapitalize="none"
      />
      <TextInput 
        placeholder="Contraseña" 
        value={password}
        secureTextEntry 
        onChangeText={setPassword} 
        style={styles.input} 
      />

      {loading ? (
        <ActivityIndicator size="large" color="#2980b9" style={{ marginVertical: 20 }} />
      ) : (
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.customBtn, { backgroundColor: '#2980b9' }]} 
            onPress={handleLogin}
          >
            <Text style={styles.btnText}>Iniciar Sesión</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.customBtn, { backgroundColor: '#27ae60' }]} 
            onPress={handleRegistro}
          >
                        <Text style={styles.btnText}>Crear Cuenta Nueva</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.footer}>Gestiona tus productos de forma segura</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#f8f9fa' },
  title: { fontSize: 36, fontWeight: 'bold', marginBottom: 40, textAlign: 'center', color: '#2c3e50' },
  input: { 
    backgroundColor: '#fff',
    borderWidth: 1, 
    borderColor: '#dcdde1', 
    marginBottom: 15, 
    padding: 15, 
    borderRadius: 10,
    fontSize: 16
  },
  buttonContainer: { marginTop: 10 },
  customBtn: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 25, color: '#95a5a6', fontSize: 13 }
});