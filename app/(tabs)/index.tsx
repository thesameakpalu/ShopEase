// app/(tabs)/index.tsx
import { FlatList, Text, View, Image, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import ProductCard from '../../components/ProductCard';
import { products } from '../../constants/products';
import colors from '../../constants/colors';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        ListHeaderComponent={
          <>
            {/* Top bar */}
            <View style={styles.topBar}>
              <Ionicons name="menu" size={24} color={colors.textDark} />
              <View style={styles.brand}>
                <Ionicons name="bag-handle" size={20} color={colors.accent} />
                <Text style={styles.brandText}>ShopEase</Text>
              </View>
            </View>

            {/* Hero banner */}
            <View style={styles.hero}>
<Image
  source={{ uri: 'https://loremflickr.com/600/300/wristwatch,luxury' }}
  style={StyleSheet.absoluteFillObject}
  resizeMode="cover"
/>
              <View style={styles.heroOverlay} />
              <Text style={styles.heroLabel}>New Release</Text>
              <Text style={styles.heroTitle}>Premium Watches</Text>
            </View>

            {/* Sort / Filter / Cart / Search row */}
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.pillBtn}>
                <Text style={styles.pillText}>Sort By</Text>
                <Ionicons name="chevron-down" size={14} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.pillBtn}>
                <Text style={styles.pillText}>Filter</Text>
                <Ionicons name="options-outline" size={14} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cartBtn}
                onPress={() => router.push('/cart')}
              >
                <Ionicons name="cart" size={18} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.searchBtn}>
                <Ionicons name="search" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          </>
        }
        renderItem={({ item, index }) => (
          <ProductCard
            product={item}
            bgColor={colors.cardColors[index % colors.cardColors.length]}
            onPress={() => router.push(`/product/${item.id}`)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brandText: { fontWeight: '700', fontSize: 16, color: colors.textDark },
  hero: {
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    justifyContent: 'flex-end',
    padding: 16,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  heroLabel: { color: '#fff', fontSize: 13, fontWeight: '600' },
  heroTitle: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 2 },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  pillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.textDark,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  pillText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  cartBtn: {
    backgroundColor: colors.accent,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBtn: {
    backgroundColor: colors.textDark,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 'auto',
  },
});