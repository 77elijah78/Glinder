import { ButtonHomeProps } from "@/types/type";
import React from "react";
import { Image, TouchableOpacity } from 'react-native';


const CustomHomeButton = ({
                              icon
                              , onPress
                              , className,
                              iconStyle,
                              ...props
                          }: ButtonHomeProps) =>
    <TouchableOpacity
        onPress={onPress}
        style={{
            width:"100%",
            padding: 12,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
        }}
        {...props}
    >


        {icon && (<Image source={icon}
                         style={iconStyle}
            />
        )}

    </TouchableOpacity>

export default CustomHomeButton;