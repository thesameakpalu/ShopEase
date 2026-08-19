import { useState } from 'react';
import { ScrollView, Image, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import QuantitySelector from '../../components/QuantitySelector';
import { products } from '../../constants/products';
import { useCart } from '../../context/cartContext';
import colors from '../../constants/colors';

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = products.find((p) => p.id === id)!;
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const router = useRouter();

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
    router.push('/cart');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Image source={{ uri: product.image }} style={styles.image} />
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.rating}>⭐ {product.rating}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <Text style={styles.label}>Quantity</Text>
        <QuantitySelector quantity={quantity} onIncrease={increase} onDecrease={decrease} />
      </ScrollView>
      <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
        <Text style={styles.cartBtnText}>Add to Cart • ${(product.price * quantity).toFixed(2)}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  image: { width: '100%', height: 260, borderRadius: 12, marginBottom: 16 },
  name: { fontSize: 20, fontWeight: '700', color: colors.textDark },
  price: { fontSize: 18, fontWeight: '700', color: colors.primary, marginTop: 4 },
  rating: { fontSize: 14, color: colors.textMuted, marginTop: 4 },
  description: { fontSize: 14, color: colors.textMuted, marginTop: 12, lineHeight: 20 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 20, marginBottom: 8 },
  cartBtn: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 12 },
  cartBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});