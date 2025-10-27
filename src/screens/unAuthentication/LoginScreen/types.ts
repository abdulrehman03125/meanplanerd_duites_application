// LoginScreen/types.ts
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackParamList } from "src/navigation/types";
// import { AuthStackParamList } from "@navigation/types"; // path to your Auth stack types

export type AuthNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  "OnboardingScreen"
>;

export interface LoginScreenUIProps {
  onGooglePress: () => void;
}