export type UserType = {
  id: string;
  name: string;
  image: string;
};

export type HeaderUIProps = {
  user: UserType;
  onMenuPress: () => void;
  onProfilePress: () => void;
};
