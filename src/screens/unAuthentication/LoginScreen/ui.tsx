// LoginScreen/LoginScreenUI.tsx
import React from "react";
import {
  View,
  Text,
  ImageBackground,
  Image,
  TouchableOpacity,
} from "react-native";
// import styles from "./styles";
import styles from "./styles";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLoginLogic } from "./logic";


const LoginScreenUI = () => {
  const { handleGooglePress , signInWithGoogle } = useLoginLogic();


  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Background gradient */}
      <ImageBackground
        source={require("../../../assets/images/gradient.png")}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Foreground image */}
        <Image
          source={require("../../../assets/images/edgar.png")}
          style={styles.topImage}
          resizeMode="contain"
        />

        {/* Social Buttons */}
        <View style={styles.socialContainer}>
          {/* Email */}
          <TouchableOpacity   onPress={handleGooglePress}
            style={[styles.socialButton, { backgroundColor: "#000000ff" }]}
          >
            <Image
              source={require("../../../assets/images/gmail.png")}
              style={styles.socialIcon}
            />
            <Text style={[styles.socialText, { color: "#ffffffff" }]}>
              Sign up with Email
            </Text>
          </TouchableOpacity>

          {/* Google */}
          <TouchableOpacity
            style={styles.socialButton}
            onPress={signInWithGoogle}
          >
            <Image
              source={require("../../../assets/images/goolge.png")}
              style={styles.socialIcon}
            />
            <Text style={styles.socialText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Facebook */}
          <TouchableOpacity
            style={[styles.socialButton, { backgroundColor: "#fcfdfdff" }]}
          >
            <Image
              source={require("../../../assets/images/Facebook1.png")}
              style={styles.socialIcon}
            />
            <Text style={[styles.socialText, { color: "#000000ff" }]}>
              Continue with Facebook
            </Text>
          </TouchableOpacity>

          {/* Apple */}
          <TouchableOpacity
            style={[styles.socialButton, { backgroundColor: "#ffffffff" }]}
          >
            <Image
              source={require("../../../assets/images/apple.png")}
              style={styles.socialIcon}
            />
            <Text style={[styles.socialText, { color: "#000000ff" }]}>
              Continue with Apple
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default LoginScreenUI;
