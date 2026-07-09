import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '@react-native-vector-icons/feather';
import { DriverTabParamList } from './types';
``
import HomeScreen from '../../features/attendance/presentation/screens/HomeScreen';
import ProductListScreen from '../../features/products/presentation/screens/ProductScreen';
import OrderListScreen from '../../features/orders/presentation/screens/OrderScreen';
import AccountScreen from '../../features/account/presentation/screens/AccountScreen';

const Tab = createBottomTabNavigator<DriverTabParamList>();

type FeatherIconName = React.ComponentProps<typeof Icon>['name'];

const TAB_ICONS: Record<keyof DriverTabParamList, FeatherIconName> = {
  Beranda: 'home',
  Produk: 'package',
  Pesanan: 'list',
  Akun: 'user',
};

export default function DriverTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#185FA5',
        tabBarInactiveTintColor: '#888780',
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
          borderTopWidth: 0.5,
          borderTopColor: 'rgba(0,0,0,0.1)',
        },
        tabBarLabelStyle: {
          fontSize: 11,
        },
        tabBarIcon: ({ color, size }) => (
          <Icon
            name={TAB_ICONS[route.name]}
            color={color}
            size={size ?? 20}
          />
        ),
      })}
    >
      <Tab.Screen name="Beranda" component={HomeScreen} />
      <Tab.Screen name="Produk" component={ProductListScreen} />
      <Tab.Screen name="Pesanan" component={OrderListScreen} />
      <Tab.Screen name="Akun" component={AccountScreen} />
    </Tab.Navigator>
  );
}
