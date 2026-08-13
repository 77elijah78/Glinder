import { ButtonProps } from "@/types/type";
import { Text, TextStyle, TouchableOpacity, ViewStyle } from "react-native";

const getBgVariantStyle = (
  variant: ButtonProps['bgVariant']
): ViewStyle => {
  switch (variant) {
    case 'secondary':
      return {
        backgroundColor: '#6b7280', // bg-gray-500
      };

    case 'danger':
      return {
        backgroundColor: '#ef4444', // bg-red-500
      };

    case 'success':
      return {
        backgroundColor: '#22c55e', // bg-green-500
      };

    case 'outline':
      return {
        backgroundColor: 'transparent',
        borderColor: '#d4d4d8', // border-neutral-300
        borderWidth: 0.5,
      };

    default:
      return {
        backgroundColor: '#0286ff',
      };
  }
};

const getTextVariantStyle = (
  variant: ButtonProps['textVariant']
): TextStyle => {
  switch (variant) {
    case 'primary':
      return {
        color: '#000000', // text-black
      };

    case 'secondary':
      return {
        color: '#f3f4f6', // text-gray-100
      };

    case 'danger':
      return {
        color: '#ef4444', // text-red-100
      };

    case 'success':
      return {
        color: '#dcfce7', // text-green-100
      };

    default:
      return {
        color: '#ffffff', // text-white
      };
  }
};

const CustomButton = ({
  onPress,
  title,
  bgVariant = "primary",
  textVariant = "default",
  IconLeft,
  IconRight,
  className,
  ...props
}: ButtonProps) => (
  <TouchableOpacity
    onPress={onPress}
    style={[{
      width: "100%",
      padding: 12,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "rgba(163,163,163,0.7)",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 6,
      elevation: 4,
    },getBgVariantStyle(bgVariant)]}
    {...props}
  >
    {IconLeft && <IconLeft />}
    <Text
      style={[{
    fontSize: 18, 
    fontWeight: '700', 
    color: '#030712', 
  }, getTextVariantStyle(textVariant)]}
    >
      {title}
    </Text>

    {IconRight && <IconRight />}
  </TouchableOpacity>
);

export default CustomButton;
