export const Colours = {
  // primaryMain: '#5EBB99',
  primaryMain: '#222323',
  primarySecondary: '#9BEAC8',
  // primaryThird: '#CFF9E5',
  primaryThird: '#a7a7a7',
  primaryFourth: '#F0F9F5',
  grey1: '#CFCFCF',
  grey2: '#E7E7E7',
  grey3: '#DDDDDD',
  grey4: '#F5F5F5',
  grey5: '#E2E2E2',
  greyMain: '#7B7C7C',
  greyMedium: '#C1BFBF',
  greyDark: '#757575',
  blackDark: '#272727',
  textFieldBlack: '#64748B',
  labelSecondary: '#3C3C43',
  violetdark1: '#4F4A89',
  violetdark2: '#BBBAE2',
  violetdark3: '#E2E2F2',
  bluegreydark1: '#11404F',
  bluegreydark2: '#B7C6CC',
  bluegreydark3: '##E7EDED',
  yellow1: '#DDCD05',
  yellow2: '#EAE3A0',
  yellow3: '#EAE3A0',
  orange: '#FA7B06',
  white: '#ffffff',
  searchTextField: '#F8FAFC',
  red: '#FF2C20',
  navigationTextColor: '#020617',
  backdropColor: 'rgba(66, 65, 65, 0.68)',
  tabBarBorderColor: '#E2E8F0',
  colorMeetblue: '#075E87',
};

export interface ColorsProps {
  dark: boolean;
  colors: {
    background: string;
    primary: string;
    textBlack: string;
    textLabelSecondary: string;
    border: string;
    headerText: string;
    placeholderText: string;
    shiftBorderColor: string;
    tabBarColor: string;
    tabIconColor: string;
    greyIcon: string;
    separator: string;
    shimmerColors: string[];
    card: string;
    text: string;
    notification: string;
  };
}

// Light theme colors
export const lightColors: ColorsProps = {
  dark: false,
  colors: {
    background: Colours.white,
    primary: Colours.primaryMain,
    textBlack: Colours.blackDark,
    textLabelSecondary: Colours.labelSecondary,
    border: Colours.grey1,
    headerText: Colours.blackDark,
    placeholderText: Colours.labelSecondary,
    shiftBorderColor: Colours.grey1,
    tabBarColor: Colours.white,
    tabIconColor: Colours.greyMedium,
    greyIcon: Colours.greyMedium,
    separator: Colours.grey1,
    shimmerColors: ['#ebebeb', '#d7d7d7', '#ebebeb'],
    card: Colours.white,
    text: Colours.blackDark,
    notification: Colours.yellow1,
  },
};

// Dark theme colors
export const darkColors: ColorsProps = {
  dark: true,
  colors: {
    //incase there is a dark theme in future replace these values
    background: Colours.white,
    primary: Colours.primaryMain,
    textBlack: Colours.blackDark,
    textLabelSecondary: Colours.labelSecondary,
    border: Colours.grey1,
    headerText: Colours.blackDark,
    placeholderText: Colours.labelSecondary,
    shiftBorderColor: Colours.grey1,
    tabBarColor: Colours.white,
    tabIconColor: Colours.greyMedium,
    greyIcon: Colours.greyMedium,
    separator: Colours.grey1,
    shimmerColors: ['#ebebeb', '#d7d7d7', '#ebebeb'],
    card: Colours.white,
    text: Colours.blackDark,
    notification: Colours.yellow1,
  },
};
