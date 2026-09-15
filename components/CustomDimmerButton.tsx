import React from "react";
import { DimmerProps } from "@/types/type";
import { colors } from "@/theme/colors";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import CustomDimmerSlider from "./CustomDimmerSlider";

const CustomDimmerButtonBase = ({
  title,
  icon,
  onLongPress,
  onChange,
  val,
  progressFromStore,
}: DimmerProps) => {
  const { width, height } = useWindowDimensions();

  return (
    <View
      style={[
        styles.container,
        {
          width: width * 0.44,
          height: height * 0.22,
        },
      ]}
    >
      <CustomDimmerSlider
        title={title}
        icon={icon}
        onLongPress={onLongPress}
        onChange={onChange}
        val={val}
        progressFromStore={progressFromStore}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 40,
    backgroundColor: colors.background.card,
    overflow: "hidden",
    elevation: 5,
    shadowColor: colors.shadow.card,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
  },
});

export const CustomDimmerButton = React.memo(CustomDimmerButtonBase);
