import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

interface HeaderNavProps {
  onBack?: () => void;
  onSkip?: () => void;
  skipText?: string;
}

const HeaderNav: React.FC<HeaderNavProps> = ({
  onBack,
  onSkip,
  skipText = "Skip",
}) => {
  return (
    <View style={styles.container}>
      {/* Back Arrow */}
      <TouchableOpacity onPress={onBack} style={styles.iconButton}>
        <Icon name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>

      {/* Skip Button */}
      <TouchableOpacity onPress={onSkip}>
        <Text style={styles.skipText}>{skipText}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HeaderNav;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 15,
    margin:15
    // backgroundColor: "#F6F0FF", // light purple (like your image)
  },
  iconButton: {
    padding: 4,
  },
  skipText: {
    color: "#6C2CF8", // purple text color
    fontWeight: "bold",
    fontSize: 18,
    
  },
});
