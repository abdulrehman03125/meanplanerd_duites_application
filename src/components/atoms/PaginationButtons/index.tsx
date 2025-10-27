import React from "react";
import { PaginationButtonsUI } from "./ui";

export interface PaginationButtonsProps {
  onNext: () => void;
  onPrevious?: () => void; // optional for convenience
}

export const PaginationButtons: React.FC<PaginationButtonsProps> = ({
  onNext,
  onPrevious = () => {},
}) => {
  return <PaginationButtonsUI onNext={onNext} onPrevious={onPrevious} />;
};
