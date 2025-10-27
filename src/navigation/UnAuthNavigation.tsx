
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from "../screens/unAuthentication/LoginScreen";
import { UnAuthStackParamList } from './types';

const Stack = createNativeStackNavigator<UnAuthStackParamList>();
const UnAuthNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="LoginScreen" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      </Stack.Navigator>
  );
};

export default UnAuthNavigation;

