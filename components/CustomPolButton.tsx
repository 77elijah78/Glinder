import { ButtonProps } from "@/types/type";
import { colors } from "@/theme/colors";
import React, { useEffect, useState } from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import CustomSwitch from "./CustomSwitch";

const PolButtonView = ({
  title,
  icon,
  onPress,
  className,
  onToggle,
  active,
  mode,
  ...props
}: ButtonProps) => {
  const { height, width } = useWindowDimensions();
  const [dimmer, setDimmer] = useState<boolean>(false);

  if (mode === "Dimmer") {
    useEffect(() => {
      setDimmer(true);
    }, [true]);
  } else {
    useEffect(() => {
      setDimmer(false);
    }, [false]);
  }
  return (
    <View
      style={[
        {
          width: width * 0.44,
          height: height * 0.22,
          borderRadius: 40,
          backgroundColor: colors.background.card,
          padding: width * 0.04,
        },
        props.style,
      ]}
    >
      <TouchableOpacity
        style={{
          width: "100%",
        }}
        onPress={onPress}
        {...props}
      >
        <View>
          {icon && (
            <Image
              source={icon}
              style={{
                width: width * 0.15,
                height: height * 0.08,
                alignSelf: "center",
              }}
            />
          )}

          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              height: 40,
            }}
          >
            <Text
              style={{
                fontSize: height * 0.025,
                marginTop: height * 0.01,
                alignSelf: "center",
                justifyContent: "center",
                alignContent: "center",
                textAlign: "center",
                color: dimmer ? colors.text.onAccent : colors.text.inactive,
              }}
              numberOfLines={1}
              adjustsFontSizeToFit={true}
              minimumFontScale={1}
            >
              {title}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      <View
        pointerEvents="box-none"
        style={{
          paddingRight: 10,
          paddingLeft: 10,
        }}
      >
        <CustomSwitch
          active={active}
          activeColor={colors.accent.switchActive}
          inActiveColor={colors.accent.switchInactive}
          onToggle={onToggle}
          style={{
            alignSelf: "flex-end",
            position: "absolute",
          }}
          id={undefined}
        />
      </View>
    </View>
  );
};
export default PolButtonView;
