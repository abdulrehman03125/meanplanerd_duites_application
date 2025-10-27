export interface ImageItem {
  id: string;
  source: any; // because require() returns a number type
}

export interface CustomImageGroceryProps {
  images: { id: string; source: any }[];
  isHorizontal?: boolean; // optional prop for scroll direction
}


