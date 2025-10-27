import React from 'react';
import { View, FlatList, Image, Dimensions } from 'react-native';
import { styles } from './styles';
import type { CustomImageGroceryProps } from './types';

const { width, height } = Dimensions.get('window');

const CustomImageGroceryUI: React.FC<CustomImageGroceryProps> = ({
  images = [],
  isHorizontal = false,
}) => {
  return (
    <View style={styles.wrapper}>
      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        horizontal={isHorizontal}
        showsHorizontalScrollIndicator={isHorizontal}
        showsVerticalScrollIndicator={!isHorizontal}
        contentContainerStyle={styles.container}
        renderItem={({ item }) => (
          <Image
            source={item.source}
            resizeMode="cover"
            style={[
              styles.image,
              isHorizontal && {
                // ✅ smaller size + spacing for horizontal layout
                width: width * 0.7,
                height: height * 0.4,
                marginHorizontal: 10,
                marginVertical: 0,
              },
            ]}
          />
        )}
      />
    </View>
  );
};

export default CustomImageGroceryUI;
