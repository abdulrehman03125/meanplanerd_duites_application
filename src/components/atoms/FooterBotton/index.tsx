import React from "react";
import { FooterButtonProps } from "./types";
import { useFooterButton } from "./logic";
import { FooterButtonUI } from "./ui";

const FooterButton: React.FC<FooterButtonProps> = ({
  totalSteps,
  currentStep,
  onNext,
  buttonLabelNext,
}) => {
  const { steps } = useFooterButton(totalSteps, currentStep);

  return (
    <FooterButtonUI
      totalSteps={totalSteps}
      currentStep={currentStep}
      onNext={onNext}
      buttonLabelNext={buttonLabelNext}
      steps={steps}
    />
  );
};

export default FooterButton;
