import React from "react";
import {
  ImageSourcePropType,
  TextStyle,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  bgVariant?: "primary" | "secondary" | "danger" | "outline" | "success";
  textVariant?: "primary" | "default" | "secondary" | "danger" | "success";
  IconLeft?: React.ComponentType<any>;
  IconRight?: React.ComponentType<any>;
  className?: string;
  icon?: ImageSourcePropType;
  iconStyle?: ImageStyle;
  onToggle?: (isActive: boolean) => void;
  active: boolean;
  mode: string;
}

export interface ButtonHomeProps extends TouchableOpacityProps {
  className?: string;
  icon?: ImageSourcePropType;
  iconStyle?: ImageStyle;
}

export interface InputProps extends TouchableOpacityProps {
  label: string;
  labelStyle?: React.CSSProperties;
  icon?: ImageSourcePropType;
  secureTextEntry?: boolean;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  iconStyle?: ImageStyle;
  className?: string;
  placeholder: string;
  value?: any;
  onChangeText?: any;
  keyboardType?: any;
}

export interface CustomRoomButtonProps extends TouchableOpacityProps {
  title: string;
  deviceTitle: number;
  imageSource?: ImageSourcePropType;
  onPressIn?: () => void;
}

export interface CustomSwitchProps extends TouchableOpacityProps {
  active: boolean;
  activeColor: string;
  inActiveColor: string;
  thumbColor?: string;
  duration?: number;
  scale?: number;
  onToggle?: (isActive: boolean) => void;
  style?: ViewStyle;
}

export interface IconCheckBoxProps {
  active: boolean;
}

export interface DimmerProps {
  title: string;
  icon: ImageSourcePropType;
  onLongPress?: () => void;
  val?: number;
  onChange?: (val: number) => void;
  progressFromStore: number;
}

export interface EventButtonProps {
  title: string;
  image: ImageSourcePropType;
  onPress?: () => void;
  onLongPress?: () => void;
}
export type RootStackParamList = {
  Devices: { name: string; roomId: string };
};

export type CustomBottomSheetProps = {
  children?: ReactNode;
};

export type Button = {
  id: number;
  name: string;
  icon: ImageSourcePropType;
  roomId: string;
  buttonId: string;
  state: boolean | number;
  option: string;
  roomName: string;
};

export type Room = {
  id: string;
  name: string;
  image: string;
};

export type Event = {
  id: number;
  name: string;
  eventId: number;
  image: string;
};

export type LoginDetail = {
  passWord: string;
  phoneNumber: string;
  clientId: string;
  token: string;
};

export type weather = {
  base: string;
  clouds: { all: number };
  cod: number;
  coord: { lat: number; lon: number };
  dt: number;
  id: number;
  main: {
    feels_like: number;
    grnd_level: number;
    humidity: number;
    pressure: number;
    sea_level: number;
    temp: number;
    temp_max: number;
    temp_min: number;
  };
  name: string;
  sys: {
    country: string;
    id: number;
    sunrise: number;
    sunset: number;
    type: number;
  };
  timezone: number;
  visibility: number;
  weather: {
    description: string;
    icon: string;
    id: number;
    main: string;
  }[];
  wind: { deg: number; gust: number; speed: number };
};
