import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, ActivityIndicator } from 'react-native';
import * as Font from 'expo-font';
import { 
  Nunito_400Regular, 
  Nunito_700Bold 
} from '@expo-google-fonts/nunito';
import { 
  Quicksand_600SemiBold 
} from '@expo-google-fonts/quicksand';
import { COLORS } from './src/theme';

// Screens
import Login from './src/screens/Login';
import Dashboard from './src/screens/DashboardMain';
import Policy from './src/screens/Policy';
import Claims from './src/screens/ClaimsMain';
import ManualClaim from './src/screens/ManualClaim';
import Wallet from './src/screens/WalletMain';
import Chatbot from './src/screens/ChatbotMain';
import Notifications from './src/screens/NotificationsMain';

import { RootStackParamList } from './src/types';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          Nunito_400Regular,
          Nunito_700Bold,
          Quicksand_600SemiBold,
        });
        setFontsLoaded(true);
      } catch (error) {
        console.warn('Font loading error:', error);
        // Continue without custom fonts
        setFontsLoaded(true);
      }
    }
    loadFonts();
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { 
            backgroundColor: COLORS.background,
            borderBottomWidth: 1.5,
            borderBottomColor: `${COLORS.border}80`,
            elevation: 0,
            shadowOpacity: 0.05,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 2 },
            shadowColor: COLORS.primary,
          },
          headerTintColor: COLORS.foreground,
          headerTitleStyle: {
            fontFamily: 'Quicksand_600SemiBold',
            fontWeight: '600',
            fontSize: 18,
            letterSpacing: 0.5,
          },
          cardStyle: { backgroundColor: COLORS.background },
          headerBackTitleVisible: false,
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Dashboard" component={Dashboard} options={{ headerShown: false }} />
        <Stack.Screen name="Policy" component={Policy} options={{ title: 'Policy Details' }} />
        <Stack.Screen name="Claims" component={Claims} options={{ title: 'Your Claims' }} />
        <Stack.Screen name="ManualClaim" component={ManualClaim} options={{ title: 'Submit Claim' }} />
        <Stack.Screen name="Wallet" component={Wallet} options={{ title: 'Wallet & Rewards' }} />
        <Stack.Screen name="Chatbot" component={Chatbot} options={{ title: 'GigShield Assistant' }} />
        <Stack.Screen name="Notifications" component={Notifications} options={{ title: 'Notifications' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
