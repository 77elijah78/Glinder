import React from "react";
import { CustomRoomButtonProps } from "@/types/type";
import { styles } from "@/theme/styles";
import {
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions,
} from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";

const CustomRoomButton = ({
  title,
  deviceTitle,
  imageSource,
  onPress,
  onLongPress,
  onPressIn,
  ...props
}: CustomRoomButtonProps) => {
  const { width, height } = useWindowDimensions();

  const animatedStyle = useAnimatedStyle(() => {
    return {};
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{}}
      onLongPress={onLongPress}
      onPressIn={onPressIn}
      {...props}
    >
      <Animated.Image
        source={imageSource}
        style={[
          {
            alignSelf: "center",
            width: width * 0.21,
            height: width * 0.21,
            borderRadius: 80,
          },
          animatedStyle,
        ]}
      />
      <Text
        style={styles.roomTitle}
      >
        {title}
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <Text
          style={styles.roomDeviceCount}
        >
          Pols:{" "}
        </Text>

        <Text
          style={styles.roomDeviceCount}
        >
          {deviceTitle as number}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(CustomRoomButton);
