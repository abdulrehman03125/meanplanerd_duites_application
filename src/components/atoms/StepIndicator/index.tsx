import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import styles from "./styles";
interface StepIndicatorProps {
  totalSteps?: number;
  currentStep?: number;
  onSkip?: () => void;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({
  totalSteps = 4,
  currentStep = 1,
  onSkip,
}) => {
  return (
    <View style={styles.container}>
      {/* Step circles */}
      <View style={styles.stepsContainer}>
        {Array.from({ length: totalSteps }, (_, index) => {
          const step = index + 1;
          const isActive = step === currentStep;
          return (
            <View
              key={step}
              style={[styles.step, isActive && styles.activeStep]}
            >
              <Text
                style={[styles.stepText, isActive && styles.activeStepText]}
              >
                {step}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Skip button */}
      <TouchableOpacity onPress={onSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
    </View>
  );
};

export default StepIndicator;

// interface Styles {
//   container: ViewStyle;
//   stepsContainer: ViewStyle;
//   step: ViewStyle;
//   activeStep: ViewStyle;
//   stepText: TextStyle;
//   activeStepText: TextStyle;
//   skipText: TextStyle;
// }

// const styles = StyleSheet.create<Styles>({
//   container: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     marginTop: 20,
//   },
//   stepsContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   step: {
//     width: 28,
//     height: 28,
//     borderRadius: 14,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f2f2f2',
//   },
//   activeStep: {
//     backgroundColor: '#8b5cf6', // purple color
//     borderColor: '#8b5cf6',
//   },
//   stepText: {
//     color: '#333',
//     fontWeight: '500',
//   },
//   activeStepText: {
//     color: '#fff',
//   },
//   skipText: {
//     color: '#007bff',
//     fontWeight: '500',
//   },
// });
