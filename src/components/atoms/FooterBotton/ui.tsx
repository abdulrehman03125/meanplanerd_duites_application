import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import styles from "./styles";
import { FooterButtonProps } from "./types";

interface FooterButtonUIProps extends FooterButtonProps {
  steps: unknown[];
}

export const FooterButtonUI: React.FC<FooterButtonUIProps> = ({
  steps,
  currentStep,
  onNext,
  buttonLabelNext,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.dotsContainer}>
        {steps.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, index === currentStep - 1 && styles.activeDot]}
          />
        ))}
      </View>
      <TouchableOpacity style={styles.nextButton} onPress={onNext}>
        <Text style={styles.nextText}>{buttonLabelNext || "Next"}</Text>
      </TouchableOpacity>
    </View>
  );
};
