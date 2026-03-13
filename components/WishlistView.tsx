import React from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { useShop } from './ShopContext';
import { Product } from './types';

const WishlistView = () => {
  const { wishlist, removeFromWishlist, addToCart } = useShop();

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.row}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>${item.price.toFixed(2)}</Text>
      <View style={styles.buttons}>
        <Button title="Add to cart" onPress={() => addToCart(item)} />
        <Button title="Remove" color="#d9534f" onPress={() => removeFromWishlist(item.id)} />
      </View>
    </View>
  );

  return (
    <FlatList
      data={wishlist}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      ListEmptyComponent={<Text style={styles.empty}>No items in wishlist</Text>}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: { padding: 16 },
  row: { marginBottom: 12, borderBottomWidth: 1, borderColor: '#ddd', paddingBottom: 8 },
  name: { fontWeight: '600' },
  buttons: { flexDirection: 'row', marginTop: 4, justifyContent: 'space-between' },
  empty: { textAlign: 'center', marginTop: 20, color: '#888' },
});

export default WishlistView;
