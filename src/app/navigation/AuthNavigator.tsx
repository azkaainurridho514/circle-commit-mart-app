import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from './types';
import { View } from 'react-native';

// Nanti ganti dengan import screen asli dari features/auth/presentation/screens
// import LoginScreen from '../features/auth/presentation/screens/LoginScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* <Stack.Screen name="Login" component={LoginScreen} /> */}
      <View></View>
    </Stack.Navigator>
  );
}
