import { StyleSheet } from "react-native";


// interface Styles {
//   container: ViewStyle;
//   stepsContainer: ViewStyle;
//   step: ViewStyle;
//   activeStep: ViewStyle;
//   stepText: TextStyle;
//   activeStepText: TextStyle;
//   skipText: TextStyle;
// }

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 20,
    margin:5
  },
  stepsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  step: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  activeStep: {
    backgroundColor: '#8b5cf6', // purple color
    borderColor: '#8b5cf6',
  },
  stepText: {
    color: '#333',
    fontWeight: '500',
  },
  activeStepText: {
    color: '#fff',
  },
  skipText: {
    color: '#007bff',
    fontWeight: '500',
    fontSize:22
  },
});


 export default styles;