import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { product } = route.params || {};
  if (!product) return <View style={styles.container}><Text>Produto não encontrado</Text></View>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.category}>Categoria: {product.category}</Text>
      <Text style={styles.price}>$ {product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center', backgroundColor: '#fff' },
  image: { width: 200, height: 200, resizeMode: 'contain', marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  category: { color: '#b2b2b2ff', marginBottom: 8 },
  price: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  desc: { textAlign: 'left' }
});
