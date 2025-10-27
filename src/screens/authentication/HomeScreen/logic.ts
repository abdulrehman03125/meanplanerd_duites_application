import { useState } from "react";
import { ImageSourcePropType } from "react-native";
import { getMotivationalMessage } from "./helpers";

export const useTodayProgress = () => {
  const [message] = useState(getMotivationalMessage());
  const imageSource: ImageSourcePropType = require("../../../assets/images/fd1.jpg");

  return { message, imageSource };
};
