import { Text, View } from 'react-native';
import styles from './styles';
// import FooterButton from '@components/atoms/FooterBotton';
// import type { PropsWithNavigation } from '@types/navigation'; // optional, if you use global types


const OnboardingSetP0 = () => {
  return (
    <View>
      {/* Middle: Text Section */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Enjoy your lunch time</Text>
        <Text style={styles.subtitle}>
          Just relax and not overthink what to eat. This is on our side with our
          personalized meal plans just prepared and adapted to your needs.
        </Text>
      </View>
    </View>
  );
};

export default OnboardingSetP0;
