import React from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { useShop } from './ShopContext';
import { CartItem } from './types';

const CartView = () => {
  const { cart, removeFromCart } = useShop();

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.row}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>Qty: {item.quantity}</Text>
      <Text>${(item.price * item.quantity).toFixed(2)}</Text>
      <Button title="Remove" color="#d9534f" onPress={() => removeFromCart(item.id)} />
    </View>
  );

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>Cart is empty</Text>}
      />
      {cart.length > 0 && <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  row: { marginBottom: 12, borderBottomWidth: 1, borderColor: '#ddd', paddingBottom: 8 },
  name: { fontWeight: '600' },
  total: { fontSize: 18, fontWeight: '600', textAlign: 'right', marginTop: 12 },
  empty: { textAlign: 'center', marginTop: 20, color: '#888' },
});

export default CartView;
