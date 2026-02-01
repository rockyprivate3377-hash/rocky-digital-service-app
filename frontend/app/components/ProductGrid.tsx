import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProductCard from './ProductCard';
import { Item } from '../types';

interface ProductGridProps {
  items: Item[];
  title?: string;
  onProductPress: (item: Item) => void;
}

export default function ProductGrid({ items, title, onProductPress }: ProductGridProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.grid}>
        {items.map((item) => (
          <ProductCard key={item.id} item={item} onPress={onProductPress} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
