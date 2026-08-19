import React from 'react';
import { FlatList, View, Text, Image, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useCart } from '../../context/cartContext';
import colors from '../../constants/colors';

export default function CartScreen() {
  const { items, removeFromCart, total } = useCart();

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.emptyText}>Your cart is empty</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.qty}>Qty: {item.quantity}</Text>
              <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Text style={styles.remove}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: ${total.toFixed(2)}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: colors.textMuted, fontSize: 16 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  image: { width: 60, height: 60, borderRadius: 8 },
  name: { fontSize: 14, fontWeight: '600' },
  qty: { fontSize: 12, color: colors.textMuted },
  price: { fontSize: 14, fontWeight: '700', color: colors.primary },
  remove: { color: 'red', fontSize: 12 },
  footer: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12 },
  totalText: { fontSize: 18, fontWeight: '700', textAlign: 'right' },
});