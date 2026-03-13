import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useShop } from './ShopContext';

export type Tab = 'Products' | 'Cart' | 'Wishlist' | 'Profile';

interface Props {
  current: Tab;
  onChange: (tab: Tab) => void;
}

const TabBar: React.FC<Props> = ({ current, onChange }) => {
  const { cart, wishlist } = useShop();
  const tabs: Tab[] = ['Products', 'Cart', 'Wishlist', 'Profile'];
  const label = (tab: Tab) => {
    if (tab === 'Cart' && cart.length) return `Cart (${cart.length})`;
    if (tab === 'Wishlist' && wishlist.length) return `Wishlist (${wishlist.length})`;
    return tab;
  };
  return (
    <View style={styles.container}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, current === tab && styles.active]}
          onPress={() => onChange(tab as Tab)}
        >
          <Text style={current === tab ? styles.activeText : styles.text}>{label(tab)}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#ccc',
    height: 50,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: '#555' },
  active: { backgroundColor: '#eee' },
  activeText: { color: '#000', fontWeight: '600' },
});

export default TabBar;
