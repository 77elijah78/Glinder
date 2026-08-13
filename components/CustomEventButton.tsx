import { EventButtonProps } from "@/types/type";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CustomEventButton = ({
  title,
  image,
  onPress,
  onLongPress,
}: EventButtonProps) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.88}
    >
      {/* Background Image */}
      <Image style={styles.image} source={image} />

      {/* Scrim overlay */}
      <View style={styles.scrim} />

      {/* Title pill */}
      <View style={styles.titleRow}>
        <View style={styles.pill}>
          <Text style={styles.titleText}>{title}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 210,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 10,
    backgroundColor: "#111",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  titleRow: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  pill: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.28)",
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  titleText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.4,
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});

export default CustomEventButton;