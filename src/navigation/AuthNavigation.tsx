import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BottomNavigation } from "./BottomNavigation";
import OnboardingScreen from "@screens/authentication/OnboardingScreen";
import OnboardingStepScreen1 from "@screens/authentication/OnboardingStepScreen1";
import OnboardingStepScreen2 from "@screens/authentication/OnboardingStepScreen2";
import { AuthStackParamList } from "./types";


const Stack = createNativeStackNavigator<AuthStackParamList>();
const AuthNavigation = () => {
  return (
    <Stack.Navigator  screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OnboardingScreen" component={OnboardingScreen}/>
      <Stack.Screen name="OnboardingStepScreen1"  component={OnboardingStepScreen1}/>
      <Stack.Screen name="OnboardingStepScreen2" component={OnboardingStepScreen2}/>
      <Stack.Screen name="BottomNavigation" component={BottomNavigation} />
    </Stack.Navigator>
  );
};

export default AuthNavigation;
