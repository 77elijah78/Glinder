import { CustomSwitchProps } from "@/types/type";
import { colors } from "@/theme/colors";
import React, { useCallback, useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const CustomSwitch = ({
  active,
  activeColor = colors.accent.switchActive,
  inActiveColor = colors.accent.switchInactive,
  thumbColor = colors.accent.switchInactive,
  duration = 350,
  scale = 1,
  onToggle,
  style,
  ...props
}: CustomSwitchProps) => {
  const isActive = useSharedValue(active);

  const handleToggle = useCallback(() => {
    if (onToggle) {
      onToggle(isActive.value);
    }
  }, [onToggle, isActive]);

  useEffect(() => {
    isActive.value = active;
  }, [active]);

  const thumbStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withSpring(isActive.value ? -22 : 1, {
            damping: 30,
            stiffness: 150,
          }),
        },
      ],
    };
  });

  const trackStyles = useAnimatedStyle(() => ({
    backgroundColor: isActive.value ? activeColor : inActiveColor,
  }));

  return (
    <Pressable onPress={handleToggle}>
      <View style={styles.mainContainer}>
        <View style={styles.CustomSwitchContainer} {...props}>
          <Animated.View
            style={[
              styles.AnimatedView,
              thumbStyles,
              trackStyles,
              { backgroundColor: thumbColor },
            ]}
          />
        </View>
        <Text style={styles.text}>{active ? "ON" : "OFF"}</Text>
      </View>
    </Pressable>
  );
};

export default React.memo(CustomSwitch);

const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
    flexDirection: "row",
    marginTop: 15,
    justifyContent: "space-between",
  },
  CustomSwitchContainer: {
    width: 42,
    height: 20,
    borderRadius: 30,
    justifyContent: "center",
    backgroundColor: colors.accent.switchInactive,
    elevation: 2,
  },
  AnimatedView: {
    alignSelf: "flex-end",
    width: 19,
    height: 19,
    borderRadius: 30,
    backgroundColor: colors.background.input,
    shadowColor: colors.shadow.card,
    shadowOpacity: 0.2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 4,
  },
  text: {
    alignSelf: "center",
    color: colors.text.primary,
    fontWeight: "bold",
  },
});
