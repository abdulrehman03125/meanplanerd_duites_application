import { View, Text } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import StepIndicator from "@components/atoms/StepIndicator";
import AllergenSelector from "./AllergenSelector";
import { PaginationButtons } from "@components/atoms/PaginationButtons";
import { useNavigation } from "@react-navigation/native";

// import { useNavigation } from "@react-navigation/native";


const OnboardingStepScreenUI1 = () => {
   const navigation = useNavigation();
    // const handleSkip = () => {
    //   console.log("Skip pressed!");
    // };
  return (
    <SafeAreaView>
         {/* <StepIndicator totalSteps={4} currentStep={1} onSkip={handleSkip} /> */}
          <StepIndicator totalSteps={4} currentStep={1}  />
   
         <View style={{}}>
           <Text
             style={{
               fontSize: 22,
               fontWeight: "bold",
               marginLeft: 5,
               marginTop: 25,
               paddingHorizontal: 40,
             }}
           >
             Any ingredient allergies?
           </Text>
           <Text
             style={{
               fontSize: 13,
               fontWeight: "normal",
               marginLeft: 5,
               marginTop: 30,
               paddingHorizontal: 35,
             }}
           >
             To offer you the best tailored diet experience we need to know more
             information about you.
           </Text>
         </View>
         <View>
           <AllergenSelector/>
         </View>
         <View>
           <PaginationButtons onNext={() => navigation.navigate("OnboardingStepScreen2")} />
         </View>
       </SafeAreaView>
  )
}

export default OnboardingStepScreenUI1