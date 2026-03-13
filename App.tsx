import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ShopProvider } from './components/ShopContext';
import ProductList from './components/ProductList';
import CartView from './components/CartView';
import WishlistView from './components/WishlistView';
import ProfileView from './components/ProfileView';
import TabBar, { Tab } from './components/TabBar';

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>('Products');

  let content;
  switch (currentTab) {
    case 'Products':
      content = <ProductList />;
      break;
    case 'Cart':
      content = <CartView />;
      break;
    case 'Wishlist':
      content = <WishlistView />;
      break;
    case 'Profile':
      content = <ProfileView />;
      break;
  }

  return (
    <ShopProvider>
      <View style={styles.container}>
        {content}
        <TabBar current={currentTab} onChange={setCurrentTab} />
        <StatusBar style="auto" />
      </View>
    </ShopProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
