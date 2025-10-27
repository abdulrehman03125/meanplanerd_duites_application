import React from "react";
import { View, Text } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import styles from "./styles";

const NutritionOverview = () => {
  return (
    <View style={styles.container}>
      {/* LEFT SIDE: Calories */}
      <View style={styles.leftContainer}>
        <Text style={styles.calTitle}>Calories</Text>
        <View style={styles.calRow}>
          <Text style={styles.icon}>💧</Text>
          <Text style={styles.calValue}>1,284</Text>
        </View>
      </View>

      {/* RIGHT SIDE: Progress Rings */}
      <View style={styles.rightContainer}>
        <View style={styles.circleGroup}>
          <AnimatedCircularProgress
            size={70}
            width={6}
            fill={29}
            tintColor="#F5C247"
            backgroundColor="#eee"
            rotation={0}
          >
            {(fill) => <Text style={styles.percent}>{Math.round(fill)}%</Text>}
          </AnimatedCircularProgress>
          <Text style={styles.label}>Fat</Text>
        </View>

        <View style={styles.circleGroup}>
          <AnimatedCircularProgress
            size={70}
            width={6}
            fill={65}
            tintColor="#3AA0FF"
            backgroundColor="#eee"
            rotation={0}
          >
            {(fill) => <Text style={styles.percent}>{Math.round(fill)}%</Text>}
          </AnimatedCircularProgress>
          <Text style={styles.label}>Pro</Text>
        </View>

        <View style={styles.circleGroup}>
          <AnimatedCircularProgress
            size={70}
            width={6}
            fill={85}
            tintColor="#7C57FF"
            backgroundColor="#eee"
            rotation={0}
          >
            {(fill) => <Text style={styles.percent}>{Math.round(fill)}%</Text>}
          </AnimatedCircularProgress>
          <Text style={styles.label}>Carb</Text>
        </View>
      </View>
    </View>
  );
};

export default NutritionOverview;
