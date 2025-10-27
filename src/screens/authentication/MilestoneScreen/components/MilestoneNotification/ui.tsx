import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "./styles";
import { MilestoneNotificationUIProps } from "./types";
import { Ionicons } from "@expo/vector-icons";

export const MilestoneNotificationUI: React.FC<MilestoneNotificationUIProps> = ({
  message,
  trialDays,
  onClose,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="trophy" size={28} color="#FFD700" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Wow! You made it</Text>
        <Text style={styles.subtitle}>{message}</Text>
      </View>
      <TouchableOpacity onPress={onClose} style={styles.closeButton}>
        <Ionicons name="close" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};
