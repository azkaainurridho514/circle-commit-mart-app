import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

import SplashScreen from '../../features/splash/presentation/screens/SplashScreen';
// import AuthNavigator from './AuthNavigator';
import DriverTabNavigator from './DriverTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Ganti dengan pengecekan token asli (misalnya dari secureStorage / AuthContext)
// const useIsLoggedIn = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
//   return { isLoggedIn, setIsLoggedIn };
// };

export default function RootNavigator() {
  // const [showSplash, setShowSplash] = useState(true);
  // const { isLoggedIn } = useIsLoggedIn();

  // if (showSplash) {
  //   return <SplashScreen onFinish={() => setShowSplash(false)} />;
  // }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
         <Stack.Screen name="DriverTab" component={DriverTabNavigator} />
        {/* {isLoggedIn ? (
          <Stack.Screen name="DriverTab" component={DriverTabNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )} */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
