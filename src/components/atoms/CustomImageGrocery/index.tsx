import React from "react";
import {  View } from "react-native";
import { useImageData } from "./helpers";
import CustomImageGroceryUI from "./ui";

const CustomImageGrocery = () => {
  const images = useImageData();

  return (
    <View  >
      <CustomImageGroceryUI images={images} isHorizontal={true}  />
    </View>
  );
};

export default CustomImageGrocery;
