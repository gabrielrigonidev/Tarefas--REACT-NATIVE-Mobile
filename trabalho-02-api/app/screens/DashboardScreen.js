import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Button, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DashboardScreen({ navigation }) {
  const [name, setName] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const email = await AsyncStorage.getItem('loggedInEmail');
        if (!email) {
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
          return;
        }
        const async = await AsyncStorage.getItem('users');
        const users = async ? JSON.parse(async) : [];
        const user = users.find(u => u.email === email);
        setName(user ? user.name : '');

        const res = await fetch('https://fakestoreapi.com/products');
        const data = await res.json();
        setProducts(data);
      } catch (e) {
        console.warn(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [navigation]);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('loggedInEmail');
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Details', { product: item })}>
      <Image source={{ uri: item.image }} style={styles.thumb} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>$ {item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.welcome}>Olá, {name}</Text>
        <Button title="Logout" onPress={handleLogout} />
      </View>
      {loading ? <ActivityIndicator size="large" /> :
        <FlatList data={products} keyExtractor={p => String(p.id)} renderItem={renderItem} contentContainerStyle={{ paddingBottom: 16 }} />
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  welcome: { fontSize: 18 },
  card: { flexDirection: 'row', padding: 8, borderWidth: 1, borderColor: '#eee', borderRadius: 6, marginBottom: 10, alignItems: 'center' },
  thumb: { width: 60, height: 60, resizeMode: 'contain' },
  title: { fontWeight: '600' },
  price: { marginTop: 6, color: '#00103aff' }
});
