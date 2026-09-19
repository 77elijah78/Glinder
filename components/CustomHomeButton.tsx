import { ButtonHomeProps } from "@/types/type";
import { styles } from "@/theme/styles";
import React from "react";
import { Image, TouchableOpacity, ViewStyle } from "react-native";


const CustomHomeButtonBase = ({
                              icon
                              , onPress
                              , className,
                              iconStyle,
                              ...props
                          }: ButtonHomeProps) =>
    <TouchableOpacity
        onPress={onPress}
        style={[styles.homeButton, props.style as ViewStyle]}
        {...props}
    >


        {icon && (<Image source={icon}
                         style={iconStyle}
            />
        )}

    </TouchableOpacity>

export default React.memo(CustomHomeButtonBase);