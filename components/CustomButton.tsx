import React from "react";
import { ButtonProps } from "@/types/type";
import { colors } from "@/theme/colors";
import { Text, TextStyle, TouchableOpacity, ViewStyle } from "react-native";

const getBgVariantStyle = (
  variant: ButtonProps['bgVariant']
): ViewStyle => {
  switch (variant) {
    case 'secondary':
      return {
        backgroundColor: colors.accent.danger,
      };

    case 'danger':
      return {
        backgroundColor: colors.accent.danger,
      };

    case 'success':
      return {
        backgroundColor: colors.accent.success,
      };

    case 'outline':
      return {
        backgroundColor: 'transparent',
        borderColor: colors.border.unfocused,
        borderWidth: 0.5,
      };

    default:
      return {
        backgroundColor: colors.accent.mode,
      };
  }
};

const getTextVariantStyle = (
  variant: ButtonProps['textVariant']
): TextStyle => {
  switch (variant) {
    case 'primary':
      return {
        color: colors.text.inverse,
      };

    case 'secondary':
      return {
        color: colors.text.primary,
      };

    case 'danger':
      return {
        color: colors.accent.danger,
      };

    case 'success':
      return {
        color: colors.text.onAccent,
      };

    default:
      return {
        color: colors.text.primary,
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
      shadowColor: colors.shadow.button,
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
    color: colors.text.inverse, 
  }, getTextVariantStyle(textVariant)]}
    >
      {title}
    </Text>

    {IconRight && <IconRight />}
  </TouchableOpacity>
);

export default React.memo(CustomButton);
