import { Stack } from 'expo-router';
import { CartProvider } from '../context/cartContext'; // wherever you put it

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="product/[id]" options={{ headerShown: true, title: 'Details' }} />
      </Stack>
    </CartProvider>
  );
}