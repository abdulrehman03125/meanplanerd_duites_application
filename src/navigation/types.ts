import { NavigatorScreenParams } from "@react-navigation/native";

// Screens inside UnAuthNavigation
export type UnAuthStackParamList = {
  LoginScreen: undefined;
};

// 👇 All the screens in AuthNavigation
export type AuthStackParamList = {
  OnboardingScreen: undefined;
  OnboardingStepScreen1: undefined;
  OnboardingStepScreen2: undefined;
  BottomNavigation: NavigatorScreenParams<BottomTabParamList> | undefined; // 👈 if BottomNavigation has its own tabs
};
// Root navigator (MainNavigation)
export type RootStackParamList = {
  AuthNavigation: NavigatorScreenParams<AuthStackParamList>;
  UnAuthNavigation: NavigatorScreenParams<UnAuthStackParamList>;
};

/**
 * 👇 Bottom Tabs
 */
export type BottomTabParamList = {
  HomeScreen: undefined;
  MilestoneScreen: undefined;
  ChatScreen: undefined;
  GroceryListScreen?: undefined;
};


