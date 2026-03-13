import React from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { useShop } from './ShopContext';
import { Product } from './types';

const ProductList = () => {
  const { products, addToCart, wishlist, addToWishlist, removeFromWishlist } = useShop();

  const renderItem = ({ item }: { item: Product }) => {
    const inWishlist = wishlist.some(p => p.id === item.id);
    return (
      <View style={styles.row}>
        <Text style={styles.name}>{item.name}</Text>
        <Text>${item.price.toFixed(2)}</Text>
        <View style={styles.buttons}>
          <Button title="Add to cart" onPress={() => addToCart(item)} />
          <Button
            title={inWishlist ? 'Remove ❤' : 'Wishlist'}
            onPress={() => (inWishlist ? removeFromWishlist(item.id) : addToWishlist(item))}
          />
        </View>
      </View>
    );
  };

  return (
    <FlatList
      data={products}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: { padding: 16 },
  row: { marginBottom: 12, borderBottomWidth: 1, borderColor: '#ddd', paddingBottom: 8 },
  name: { fontWeight: '600' },
  buttons: { flexDirection: 'row', marginTop: 4, justifyContent: 'space-between' },
});

export default ProductList;
