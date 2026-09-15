import React from "react";
import { EventButtonProps } from "@/types/type";
import { styles as themeStyles } from "@/theme/styles";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CustomEventButton = ({
  title,
  image,
  onPress,
  onLongPress,
}: EventButtonProps) => {
  return (
    <TouchableOpacity
      style={themeStyles.cardContainer}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.88}
    >
      {/* Background Image */}
      <Image style={localStyles.image} source={image} />

      {/* Scrim overlay */}
      <View style={themeStyles.scrim} />

      {/* Title pill */}
      <View style={themeStyles.titleRow}>
        <View style={themeStyles.pill}>
          <Text style={themeStyles.titleText}>{title}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const localStyles = StyleSheet.create({
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});

export default React.memo(CustomEventButton);