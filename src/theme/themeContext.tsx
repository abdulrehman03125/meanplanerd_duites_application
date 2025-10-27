import React from 'react';
import useGetTheme from '@hooks/useGetTheme';
import { ColorsProps, lightColors } from './colors';

export const ThemeContext = React.createContext<ColorsProps>(lightColors);

const ThemeProvider = ({ children }: React.PropsWithChildren<{}>) => {
  const { rememberedTheme } = useGetTheme();

  const theme = rememberedTheme.theme === 'dark' ? lightColors : lightColors;

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

export default ThemeProvider;
