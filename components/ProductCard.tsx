// components/ProductCard.tsx
import React from 'react';
import { TouchableOpacity, Image, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../constants/products';
import colors from '../constants/colors';

type Props = {
  product: Product;
  onPress: () => void;
  bgColor: string;
};

export default function ProductCard({ product, onPress, bgColor }: Props) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: bgColor }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <TouchableOpacity style={styles.heartBtn} hitSlop={8}>
        <Ionicons name="heart-outline" size={18} color={colors.textDark} />
      </TouchableOpacity>

      <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />

      <Text style={styles.name} numberOfLines={2}>{product.name}</Text>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <View style={styles.cartIcon}>
          <Ionicons name="cart-outline" size={16} color="#fff" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '47%',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    position: 'relative',
  },
  heartBtn: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 1,
  },
  image: {
    width: '100%',
    height: 110,
    marginTop: 20,
    marginBottom: 10,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textDark,
    marginBottom: 6,
    minHeight: 34,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textDark,
  },
  cartIcon: {
    backgroundColor: colors.textDark,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
});