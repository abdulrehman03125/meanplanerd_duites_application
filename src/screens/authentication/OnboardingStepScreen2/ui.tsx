
import AllDietsSelector from './AllDietsSelector';
import { useNavigation } from '@react-navigation/native';
import StepIndicator from '@components/atoms/StepIndicator';
import { PaginationButtons } from '@components/atoms/PaginationButtons';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// type Props = NativeStackNavigationProp<>
const OnboardingStepScreenUI2 = () => {
    const navigation = useNavigation();
  return (
    <SafeAreaView>
      <StepIndicator totalSteps={4} currentStep={1} />
      <AllDietsSelector />
       <PaginationButtons onNext={() => navigation.navigate("BottomNavigation"  as never)} />
    </SafeAreaView>
  );
};

export default OnboardingStepScreenUI2;
