export interface FooterButtonProps {
  totalSteps: number;
  currentStep: number;
  onNext: () => void;
  buttonLabelNext?: string;
}