import { ImageItem } from "./types";

export const useImageData = (): ImageItem[] => {
  return [
    { id: "1", source: require("../../../assets/images/edgar-castrejon-1SPu0KT-Ejg-unsplash 13.png") },
    { id: "2", source: require("../../../assets/images/Rectangle 89.png") },
    { id: "3", source: require("../../../assets/images/Rectangle 90.png") },
    { id: "4", source: require("../../../assets/images/edgar-castrejon-1SPu0KT-Ejg-unsplash 9.png") },
    { id: "5", source: require("../../../assets/images/Rectangle 89.png") },
  ];
};