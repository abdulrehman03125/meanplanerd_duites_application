// LoginScreen/logic.ts
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
// import * as WebBrowser from 'expo-web-browser'
import * as AuthSession from 'expo-auth-session'
import { supabase } from "supabaseClient";


type RootStackParamList = {
  UnAuthNavigation: undefined;
  AuthNavigation: { screen?: string } | undefined;
};

type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const useLoginLogic = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const handleGooglePress = () => {
    console.log("Navigating to OnboardingScreen inside AuthNavigation");
    navigation.navigate("AuthNavigation", {
      screen: "OnboardingScreen",
    });
  };

  /// Google sign in 
   const signInWithGoogle = async () => {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: AuthSession.makeRedirectUri({ useProxy: true }),
        },
      })
  
      if (error) console.error('Error:', error.message)
      else console.log('Redirecting to Google...', data)
    }

  return { handleGooglePress, signInWithGoogle };
};
