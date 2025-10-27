
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomImageGrocery from '@components/atoms/CustomImageGrocery'
import FooterButton from '@components/atoms/FooterBotton'
import { useNavigation } from '@react-navigation/native'
import OnboardingSetP0 from './sbcomponents/OnboardingSetoP0'


const OnboardingUI = () => {
   const navigation = useNavigation();
  return (
    <SafeAreaView>
        <CustomImageGrocery isHorizontal={true} />
      <OnboardingSetP0/>
        <FooterButton
          totalSteps={4}
          currentStep={1}
          onNext={() => navigation.navigate('OnboardingStepScreen1')}
        />
    </SafeAreaView>
  )
}

export default OnboardingUI