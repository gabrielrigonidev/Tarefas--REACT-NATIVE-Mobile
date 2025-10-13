import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    if (!email || !password) {
      Alert.alert('Preencha o email e senha');
      return;
    }
    try {
      const async = await AsyncStorage.getItem('users');
      const users = async ? JSON.parse(async) : [];
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) {
        Alert.alert('Credenciais inválidas');
        return;
      }
      await AsyncStorage.setItem('loggedInEmail', email);
      navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
    } catch (e) {
      Alert.alert('Erro no login');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text>Email</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Text>Senha</Text>
      <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
      <Button title="Entrar" onPress={login} />
      <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Register')}>
        <Text style={{ color: 'blue' }}>Não tem cadastro? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, justifyContent: 'center', backgroundColor: '#fff' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 4, marginBottom: 12 },
  title: { fontSize: 24, marginBottom: 16, textAlign: 'center' },
  link: { marginTop: 12, alignItems: 'center' }
});
