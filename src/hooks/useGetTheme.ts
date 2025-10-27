import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

// Todo: set your default theme here light or dark

const useGetTheme = () => {
  const rememberedTheme = { theme: 'light' }; // Placeholder for remembered theme logic replace it with redux and local storage
  const scheme = useColorScheme();

  useEffect(() => {}, [scheme]);

  return { rememberedTheme };
};

export default useGetTheme;
