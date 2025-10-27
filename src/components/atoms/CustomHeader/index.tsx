import React from "react";
import { View } from "react-native";
import { useHeaderLogic } from "./logic";
import { HeaderUI } from "./ui";
import { styles } from "./style";


const CustomHeader = () => {
  const { handleMenuPress, handleProfilePress, user } = useHeaderLogic();

  return (
    <View style={{marginLeft:15, marginRight:15}}>
      <HeaderUI
        user={user}
        onMenuPress={handleMenuPress}
        onProfilePress={handleProfilePress}
      />
    </View>
  );
};

export default CustomHeader;
