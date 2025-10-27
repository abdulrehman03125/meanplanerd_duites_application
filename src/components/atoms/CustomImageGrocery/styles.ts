import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  wrapper: {
    marginTop:20,
    padding:15
  },
  container: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  image: {
    width: width * 0.9,
    height: height * 0.5,
    borderRadius: 12,
    marginVertical: 10,
    backgroundColor: '#ddd',
  },
});
