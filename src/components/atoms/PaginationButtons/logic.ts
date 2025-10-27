import { useCallback } from "react";
import type { NavigationProp } from "@react-navigation/native";

export const usePaginationLogic = (navigation: NavigationProp<any>) => {
  const handleNext = useCallback(() => {
    navigation.navigate("OnboardingStepScreen2"); // 👈 Goes to HomeScreen
  }, [navigation]);

  const handlePrevious = useCallback(() => {
    navigation.goBack(); // 👈 Goes to previous screen
  }, [navigation]);

  return { handleNext, handlePrevious };
};