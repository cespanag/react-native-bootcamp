
import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type { Product } from '../../domain/models/Product';

interface ProductCardProps {
  product: Product;
  onPress?: (product: Product) => void;
}

export function ProductCard({
  product,
  onPress,
}: ProductCardProps) {
  return (
    <Pressable
      style={styles.container}
      onPress={() => onPress?.(product)}
      accessibilityRole="button"
      accessibilityLabel={`Ver producto ${product.title}`}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.ratingBadge}>
          <Text style={styles.star}>★</Text>
          <Text style={styles.rating}>
            {product.rating.toFixed(1)}
          </Text>
        </View>
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {product.title}
      </Text>

      <Text style={styles.price}>
        ${product.price.toFixed(2)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 150,
    marginRight: 12,
  },
  imageContainer: {
    height: 170,
    backgroundColor: '#F5F6F8',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  star: {
    color: '#F59E0B',
    marginRight: 3,
    fontSize: 11,
  },
  rating: {
    color: '#111827',
    fontSize: 11,
  },
  title: {
    color: '#111827',
    fontSize: 13,
    fontWeight: '500',
  },
  price: {
    color: '#4F936B',
    fontSize: 12,
    marginTop: 4,
  },
});
