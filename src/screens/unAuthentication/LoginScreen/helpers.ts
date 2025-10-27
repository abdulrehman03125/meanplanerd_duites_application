// LoginScreen/helpers.ts
export const getSocialButtonText = (platform: string): string => {
  switch (platform.toLowerCase()) {
    case "google":
      return "Continue with Google";
    case "facebook":
      return "Continue with Facebook";
    case "apple":
      return "Continue with Apple";
    case "email":
      return "Sign up with Email";
    default:
      return "Continue";
  }
};
