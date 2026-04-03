import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
  Policy: undefined;
  Claims: undefined;
  ManualClaim: undefined;
  Wallet: undefined;
  Chatbot: undefined;
  Notifications: undefined;
};

export type NavigationProp<RouteName extends keyof RootStackParamList> = 
  StackNavigationProp<RootStackParamList, RouteName>;

export interface ScreenProps<RouteName extends keyof RootStackParamList> {
  navigation: NavigationProp<RouteName>;
}
