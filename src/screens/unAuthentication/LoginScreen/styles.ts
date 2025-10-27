import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
   backgroundImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex:100
  },
  topImage: {
    position: 'absolute',
    top: 0, // adjust as needed
    zIndex: -600,
    width: '100%',
    height: 400,
    resizeMode:'cover'
  },
 
  socialContainer: {
    marginTop: 80, // move below the image
    width: '100%',
    alignItems: 'center',
    gap: 18,
  },
  
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 18,
    borderRadius: 15,
    width: '90%',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  socialIcon: {
    width: 28,
    height: 28,
    marginRight: 30,
  },
  socialText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000ff',
  },
})

export default styles
