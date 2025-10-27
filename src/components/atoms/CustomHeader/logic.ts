import { useCallback } from "react";
import { Alert } from "react-native";
import { UserType } from "./types";

export const useHeaderLogic = () => {
  const user: UserType = {
    id: "1",
    name: "Jane Doe",
    image:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=100&h=100&fit=crop",
  };

  const handleMenuPress = useCallback(() => {
    Alert.alert("Menu", "Menu button pressed!");
  }, []);

  const handleProfilePress = useCallback(() => {
    Alert.alert("Profile", `Hello ${user.name}`);
  }, [user]);

  return { handleMenuPress, handleProfilePress, user };
};
