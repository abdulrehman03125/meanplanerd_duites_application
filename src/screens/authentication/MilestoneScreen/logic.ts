import { useState } from "react";
import { MilestoneLogicHook } from "./types";
import { formatTrialMessage } from "./helpers";

export const useMilestoneLogic = (): MilestoneLogicHook => {
  const [isVisible, setIsVisible] = useState(true);

  const trialDays = 5;
  const message = formatTrialMessage(trialDays);

  const onClose = () => setIsVisible(false);

  return { isVisible, message, trialDays, onClose };
};
