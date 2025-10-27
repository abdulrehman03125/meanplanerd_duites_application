import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import NutritionOverview from "./NutritionOverview";
import styles from "./styles";

import { useTodayProgress } from "../../logic";
import { TodayProgressProps } from "../../types";

const TodayProgress: React.FC<TodayProgressProps> = ({ onViewMore }) => {
  const { message, imageSource } = useTodayProgress();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>Today's Progress</Text>
          <TouchableOpacity onPress={onViewMore}>
            <Text style={styles.viewMoreText}>View more</Text>
          </TouchableOpacity>
        </View>

        {/* Nutrition Overview */}
        <NutritionOverview />

        {/* Footer Message */}
        <View style={styles.footerRow}>
          <Image source={imageSource} style={styles.footerImage} />
          <Text style={styles.footerMessage}>{message}</Text>
        </View>
      </View>
    </View>
  );
};

export default TodayProgress;
