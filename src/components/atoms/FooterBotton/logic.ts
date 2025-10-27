import { useMemo } from "react";
import { generateSteps } from "./helpers";

export const useFooterButton = (totalSteps: number, currentStep: number) => {
  const steps = useMemo(() => generateSteps(totalSteps), [totalSteps]);
  return { steps, isLastStep: currentStep === totalSteps };
};
