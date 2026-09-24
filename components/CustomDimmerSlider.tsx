import { DimmerProps } from "@/types/type";
import { colors } from "@/theme/colors";
import * as Haptics from "expo-haptics";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Image,
  LayoutChangeEvent,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedProps,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

const AnimatedPath = Animated.createAnimatedComponent(Path);

const MIN_VALUE = 0;
const MAX_VALUE = 10;
const STROKE_WIDTH = 6;
const THUMB_SIZE = 18;

const SPRING = { damping: 22, stiffness: 320, mass: 0.35 };

// Clamp function
const clamp = (value: number, min: number, max: number) => {
  "worklet";
  return Math.min(Math.max(value, min), max);
};

// Convert value to [0,1] progress
const valueToProgress = (value: number) => {
  "worklet";
  return clamp(value, MIN_VALUE, MAX_VALUE) / MAX_VALUE;
};

const progressToValue = (progress: number) => {
  "worklet";
  return Math.round(clamp(progress, 0, 1) * MAX_VALUE);
};

// Map progress [0,1] to angle [PI,0] with 0 (max) on RHS
const progressToAngle = (progress: number) => {
  "worklet";
  return Math.PI * (1 - progress);
};

// Given angle and arc, find (x,y)
const pointOnArc = (
  angle: number,
  radius: number,
  centerX: number,
  centerY: number,
) => {
  "worklet";
  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY - radius * Math.sin(angle),
  };
};

// Convert touch to progress by angle
const angleToProgress = (angle: number, touchX: number, centerX: number) => {
  "worklet";
  let resolvedAngle = angle;
  if (resolvedAngle < 0) {
    resolvedAngle = touchX < centerX ? Math.PI : 0;
  }
  return clamp(1 - resolvedAngle / Math.PI, 0, 1);
};

// Compute the arc metrics for current width and height
type ArcMetrics = {
  radius: number;
  centerX: number;
  centerY: number;
  svgHeight: number;
  arcPath: string;
  arcLength: number;
};

const computeArcMetrics = (width: number, height: number): ArcMetrics | null => {
  if (width <= 0 || height <= 0) {
    return null;
  }

  // Make the arc zone more "flat", so the arc is visually less tall for space for icon/value inside
  const radius = Math.min(
    (width - STROKE_WIDTH) / 2,
    height * 0.5 - STROKE_WIDTH // reduce height occupancy
  );

  if (radius <= 8) {
    return null;
  }

  const centerX = width / 2;
  // centerY much closer to bottom so more space in the arc "cutout"
  const centerY = radius + STROKE_WIDTH / 2 + 10;
  const left = pointOnArc(Math.PI, radius, centerX, centerY);
  const right = pointOnArc(0, radius, centerX, centerY);

  return {
    radius,
    centerX,
    centerY,
    svgHeight: centerY + radius + STROKE_WIDTH / 2,
    arcPath: `M ${left.x} ${left.y} A ${radius} ${radius} 0 1 1 ${right.x} ${right.y}`,
    arcLength: Math.PI * radius,
  };
};

function CustomDimmerSlider({
  title,
  icon,
  onLongPress,
  onChange,
  val,
  progressFromStore,
}: DimmerProps) {
  const gradientId = useRef(`dimmer-grad-${Math.random().toString(36).slice(2, 11)}`).current;
  const isDragging = useSharedValue(false);
  const [arcLayout, setArcLayout] = useState({ width: 0, height: 0 });

  // We want arcMetrics to always exist so that icon and arc show up
  // To ensure this, let's set a minimum default arc size if arcLayout is not yet measured
  // This way, the icon and arc always render

  // Fallback minimum size for initial render
  const MIN_ARC_WIDTH = 130;
  const MIN_ARC_HEIGHT = 82;

  // Use fallback size until layout event fires with real size
  const effectiveWidth =
    arcLayout.width > 0 ? arcLayout.width : MIN_ARC_WIDTH;
  const effectiveHeight =
    arcLayout.height > 0 ? arcLayout.height : MIN_ARC_HEIGHT;

  const arcMetrics = computeArcMetrics(effectiveWidth, effectiveHeight);

  const externalValue = progressFromStore ?? val ?? MAX_VALUE;
  const progress = useSharedValue(valueToProgress(externalValue));
  const isPressed = useSharedValue(false);
  const arcRadius = useSharedValue(arcMetrics ? arcMetrics.radius : 0);
  const arcCenterX = useSharedValue(arcMetrics ? arcMetrics.centerX : 0);
  const arcCenterY = useSharedValue(arcMetrics ? arcMetrics.centerY : 0);
  const arcLength = useSharedValue(arcMetrics ? arcMetrics.arcLength : 0);

  // Set dragging for haptics logic etc
  const setDragging = useCallback((dragging: boolean) => {
    isDragging.value = dragging;
  }, []);

  const handleChange = useCallback(
    (nextValue: number) => {
      onChange?.(nextValue);
    },
    [onChange]
  );

  const triggerHaptic = useCallback(() => {
    Haptics.selectionAsync();
  }, []);

  const handleLongPress = useCallback(() => {
    onLongPress?.();
  }, [onLongPress]);

  const commitValue = useCallback(
    (nextValue: number) => {
      handleChange(nextValue);
      triggerHaptic();
    },
    [handleChange, triggerHaptic]
  );

  const targetValue = useSharedValue(externalValue);

  useAnimatedReaction(
    () => externalValue,
    (current) => {
      "worklet";
      targetValue.value = current;
    },
  );

  useEffect(() => {
    // Keep arc metrics in sync after layout updates
    if (arcMetrics) {
      arcRadius.value = arcMetrics.radius;
      arcCenterX.value = arcMetrics.centerX;
      arcCenterY.value = arcMetrics.centerY;
      arcLength.value = arcMetrics.arcLength;
    }
  }, [arcMetrics, arcRadius, arcCenterX, arcCenterY, arcLength]);

  useAnimatedReaction(
    () => targetValue.value,
    (current) => {
      "worklet";
      if (!isDragging.value) {
        progress.value = withSpring(valueToProgress(current), SPRING);
      }
    }
  );

  useAnimatedReaction(
    () => progressToValue(progress.value),
    (current, previous) => {
      if (current !== previous && isPressed.value) {
        runOnJS(handleChange)(current);
        runOnJS(triggerHaptic)();
      }
    }
  );

  const updateProgressFromTouch = (x: number, y: number) => {
    "worklet";
    const xPrime = x - arcCenterX.value;
    const yPrime = -(y - arcCenterY.value);
    const angle = Math.atan2(yPrime, xPrime);

    progress.value = angleToProgress(angle, x, arcCenterX.value);
  };

  // --- Gestures
  const panGesture = Gesture.Pan()
    .onBegin(() => {
      isPressed.value = true;
      runOnJS(setDragging)(true);
    })
    .onUpdate(({ x, y }) => {
      updateProgressFromTouch(x, y);
    })
    .onFinalize(() => {
      isPressed.value = false;
      runOnJS(setDragging)(false);
    });

  const tapGesture = Gesture.Tap().onEnd(({ x, y }) => {
    updateProgressFromTouch(x, y);
    runOnJS(commitValue)(progressToValue(progress.value));
  });

  const longPressGesture = Gesture.LongPress()
    .minDuration(400)
    .onStart(() => {
      runOnJS(handleLongPress)();
    });

  const sliderGesture = Gesture.Simultaneous(
    Gesture.Race(panGesture, tapGesture),
    longPressGesture
  );

  const onArcLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setArcLayout({ width, height });
    // arc metrics are updated by effect above
  };

  const animatedPathProps = useAnimatedProps(() => {
    const filled = progress.value * arcLength.value;
    const remaining = Math.max(arcLength.value - filled, 0);

    return {
      strokeDasharray: [filled, remaining],
    };
  });

  const thumbStyle = useAnimatedStyle(() => {
    const coords = pointOnArc(
      progressToAngle(progress.value),
      arcRadius.value,
      arcCenterX.value,
      arcCenterY.value,
    );
    const scale = withSpring(isPressed.value ? 1.12 : 1, SPRING);

    return {
      transform: [
        { translateX: coords.x - THUMB_SIZE / 2 },
        { translateY: coords.y - THUMB_SIZE / 2 },
        { scale },
      ],
    };
  });

  const thumbGlowStyle = useAnimatedStyle(() => {
    const coords = pointOnArc(
      progressToAngle(progress.value),
      arcRadius.value,
      arcCenterX.value,
      arcCenterY.value,
    );

    return {
      opacity: withSpring(isPressed.value ? 0.45 : 0.18, SPRING),
      transform: [
        { translateX: coords.x - THUMB_SIZE / 2 },
        { translateY: coords.y - THUMB_SIZE / 2 },
        { scale: withSpring(isPressed.value ? 1.22 : 1, SPRING) },
      ],
    };
  });

  const displayedValue = val ?? externalValue;

  return (
    <View style={styles.container}>
      <View style={styles.topSpacer} />
      <View style={styles.centerDimmerZone}>
        <GestureDetector gesture={sliderGesture}>
          {/* 
            Use fallback minimum arc metrics for initial render, so icon 
            and arc will show up immediately even before layout event.
          */}
          <View
            style={styles.arcZone}
            onLayout={onArcLayout}
          >
            {arcMetrics ? (
              <View
                // Provide a minimum width/height even if not measured
                style={[
                  styles.arcCanvas,
                  {
                    width: effectiveWidth,
                    height: arcMetrics.svgHeight,
                  },
                ]}
              >
                <Svg width={effectiveWidth} height={arcMetrics.svgHeight}>
                  <Defs>
                    <LinearGradient
                      id={gradientId}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <Stop offset="0%" stopColor={colors.accent.dimmerStart} />
                      <Stop offset="100%" stopColor={colors.accent.dimmerEnd} />
                    </LinearGradient>
                  </Defs>
                  <Path
                    d={arcMetrics.arcPath}
                    fill="none"
                    stroke={colors.overlay.dimmerBadge}
                    strokeWidth={STROKE_WIDTH}
                    strokeLinecap="round"
                  />
                  <AnimatedPath
                    animatedProps={animatedPathProps}
                    d={arcMetrics.arcPath}
                    fill="none"
                    stroke={`url(#${gradientId})`}
                    strokeWidth={STROKE_WIDTH}
                    strokeLinecap="round"
                  />
                </Svg>
                <View
                  style={[
                    styles.gestureLayer,
                    {
                      width: effectiveWidth,
                      height: arcMetrics.svgHeight,
                    },
                  ]}
                >
                  <Animated.View
                    style={[styles.thumbGlow, thumbGlowStyle]}
                    pointerEvents="none"
                  />
                  <Animated.View
                    style={[styles.thumb, thumbStyle]}
                    pointerEvents="none"
                  />
                </View>
                {/* Always render icon & value in center */}
                <View
                  pointerEvents="none"
                  style={[
                    styles.arcCenterContent,
                    { top: arcMetrics.centerY - 38 },
                  ]}
                >
                  {icon ? (
                    <Image
                      source={icon}
                      style={styles.iconLarge}
                      resizeMode="contain"
                    />
                  ) : null}
                  <View style={styles.valueBadge}>
                    <Text style={styles.valueText}>{displayedValue}</Text>
                  </View>
                </View>
              </View>
            ) : (
              // Always show at least icon & value, even if arc can't be measured (should not happen)
              <View
                style={[
                  styles.arcCanvas,
                  { width: MIN_ARC_WIDTH, height: MIN_ARC_HEIGHT },
                ]}
              >
                <View
                  pointerEvents="none"
                  style={[
                    styles.arcCenterContent,
                    { top: MIN_ARC_HEIGHT / 2 - 38 },
                  ]}
                >
                  {icon ? (
                    <Image
                      source={icon}
                      style={styles.iconLarge}
                      resizeMode="contain"
                    />
                  ) : null}
                  <View style={styles.valueBadge}>
                    <Text style={styles.valueText}>{displayedValue}</Text>
                  </View>
                </View>
              </View>
            )}
          </View>
        </GestureDetector>
      </View>
      <Text style={styles.titleBelow} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

export default React.memo(CustomDimmerSlider);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 8,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  topSpacer: {
    height: 8,
  },
  centerDimmerZone: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    width: "100%",
    // no marginBottom so arc is drawn near icon/value center
  },
  arcZone: {
    flex: 1,
    justifyContent: "flex-end",
    minHeight: 82,
  },
  arcCanvas: {
    position: "relative",
    alignSelf: "center",
    minWidth: 100, // Ensure some width for fallback
    minHeight: 82,
  },
  gestureLayer: {
    position: "absolute",
    left: 0,
    top: 0,
  },
  arcCenterContent: {
    position: "absolute",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    width: 74,
    // top set dynamically
  },
  iconLarge: {
    width: 46,
    height: 46,
    alignSelf: "center",
    marginBottom: 4,
  },
  valueBadge: {
    minWidth: 26,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: colors.overlay.dimmerBadge,
    alignItems: "center",
    marginTop: 2,
  },
  valueText: {
    color: colors.text.onAccent,
    fontSize: 13,
    fontWeight: "700",
  },
  titleBelow: {
    color: colors.text.onAccent,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 1,
    marginBottom: 5,
  },
  thumb: {
    position: "absolute",
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: colors.text.onAccent,
    borderWidth: 2,
    borderColor: colors.accent.dimmerStart,
    shadowColor: colors.accent.dimmerStart,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 5,
  },
  thumbGlow: {
    position: "absolute",
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: colors.accent.dimmerStart,
  },
});