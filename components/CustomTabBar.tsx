import Ionicons from "@expo/vector-icons/Ionicons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { colors } from "@/theme/colors";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, { LinearTransition } from "react-native-reanimated";

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

const CustomTabBarBase = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const { height } = useWindowDimensions();

  return (
    <View style={[styles.blurContainer, { bottom: height * 0.05 }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const label =
          typeof options.tabBarLabel === "function"
            ? options.tabBarLabel({
                focused: isFocused,
                color: colors.text.primary,
                position: "beside-icon",
                children: options.title ?? route.name,
              })
            : (options.tabBarLabel ?? options.title ?? route.name);

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({ type: "tabLongPress", target: route.key });
        };

        return (
          <AnimatedTouchableOpacity
            key={route.key}
            layout={LinearTransition.springify()}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={[styles.tabButton, isFocused && styles.tabButtonFocused]}
          >
            {getIconByRouteName(route.name, colors.text.primary)}
            {isFocused &&
              (typeof label === "string" ? (
                <Text style={styles.label}>{label}</Text>
              ) : React.isValidElement(label) ? (
                label
              ) : null)}
          </AnimatedTouchableOpacity>
        );
      })}
    </View>
  );
}

export default React.memo(CustomTabBarBase);

function getIconByRouteName(routeName: string, color: string) {
  const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
    Home: "home",
    Security: "lock-closed",
    Acs: "cloud-sharp",
    Events: "invert-mode",
    Settings: "settings",
  };

  const iconName = iconMap[routeName];
  return iconName ? <Ionicons name={iconName} size={24} color={color} /> : null;
}

const styles = StyleSheet.create({
  blurContainer: {
    width: "89%",
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    alignSelf: "center",
    borderRadius: 30,
    overflow: "hidden",
    paddingVertical: 16,
    paddingHorizontal: 12,
    shadowColor: colors.shadow.card,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    shadowOpacity: 0.1,
    justifyContent: "center",
    backgroundColor: colors.background.card,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  tabButtonFocused: {
    backgroundColor: colors.accent.primary,
  },
  label: {
    color: colors.text.primary,
    overflow: "hidden",
    marginLeft: 8,
  },
});
