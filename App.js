import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import BottomTabBar from './components/BottomTabBar';
import { COLORS } from './constants/theme';
import { INITIAL_SCREEN } from './store/navigationStore';
import HomeScreen from './screens/HomeScreen';
import CatalogScreen from './screens/CatalogScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import CartScreen from './screens/CartScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';

const SCREENS = {
  Home: HomeScreen,
  Catalog: CatalogScreen,
  Favorites: FavoritesScreen,
  Cart: CartScreen,
  Orders: OrdersScreen,
  Profile: ProfileScreen,
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState(INITIAL_SCREEN);
  const ActiveScreen = SCREENS[activeScreen] || HomeScreen;

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ActiveScreen />
      <BottomTabBar activeKey={activeScreen} onChange={setActiveScreen} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: COLORS.background } });
