import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ListRenderItem,
} from "react-native";
import styles from "./styles";
const allergens = [
  "Gluten",
  "Diary",
  "Egg",
  "Soy",
  "Peanut",
  "Wheat",
  "Milk",
  "Fish",
];

const AllergenSelector: React.FC = () => {
  const [selected, setSelected] = useState<string | null>("Fish");

  const renderItem: ListRenderItem<string> = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.chip,
        selected === item && styles.chipSelected,
      ]}
      onPress={() => setSelected(item)}
    >
      <Text
        style={[
          styles.text,
          selected === item && styles.textSelected,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={allergens}
        renderItem={renderItem}
        keyExtractor={(item) => item}
        numColumns={3} // ✅ 3 items per row (adjust as needed)
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default AllergenSelector;

