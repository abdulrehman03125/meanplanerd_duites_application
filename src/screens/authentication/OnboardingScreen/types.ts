import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  OnboardingSetp0: undefined;
  OnboardingStepScreen1: undefined;
  OnboardingStepScreen2: undefined;
  HomeNavigation: undefined;
  // add other screens here
};

export type OnboardingNavigationProp =
  NativeStackNavigationProp<RootStackParamList, 'OnboardingSetp0'>;