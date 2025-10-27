import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import styles from "./styles";

interface UIProps {
  onNext: () => void;
  onPrevious: () => void;
}

export const PaginationButtonsUI: React.FC<UIProps> = ({ onNext, onPrevious }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.previousButton} onPress={onPrevious}>
        <Text style={styles.previousText}>Previous</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nextButton} onPress={onNext}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
};
