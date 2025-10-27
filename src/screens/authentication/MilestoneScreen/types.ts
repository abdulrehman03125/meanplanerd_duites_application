export interface MilestoneNotificationUIProps {
  message: string;
  trialDays: number;
  onClose: () => void;
}

export interface MilestoneLogicHook {
  isVisible: boolean;
  message: string;
  trialDays: number;
  onClose: () => void;
}
