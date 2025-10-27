import React from "react";
import { View, TouchableOpacity, Image } from "react-native";
import { HeaderUIProps } from "./types";
import { styles } from "./style";
import { Ionicons } from "@expo/vector-icons";

export const HeaderUI: React.FC<HeaderUIProps> = ({
  user,
  onMenuPress,
  onProfilePress,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onProfilePress}>
        <Image source={{ uri: user.image }} style={styles.avatar} />
      </TouchableOpacity>

      <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
        <Ionicons name="menu" size={28} color="#000" />
      </TouchableOpacity>
    </View>
  );
};
