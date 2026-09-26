import CustomHomeButton from "@/components/CustomHomeButton";
import { styles } from "@/theme/styles";
import { icons } from "@/constants";
import { goBack } from "expo-router/build/global-state/routing";
import React, { useCallback, useState } from "react";
import { Text, TouchableOpacity, useWindowDimensions, Vibration, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PIN_LENGTH = 4;

// First 3 rows are standard keypad, 3 columns
// Fourth row: 0 centered below the middle column, delete below right column
const dialPadRows = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
];

const VIBRATION_DURATION = 25; // milliseconds

const Security = () => {
  const { width, height } = useWindowDimensions();
  const [value, setValue] = useState("");

  // Vibrate and handle dial press
    const handlePress = useCallback((digit: string) => {
    Vibration.vibrate(VIBRATION_DURATION);
    if (digit === "delete") {
      setValue((prev) => prev.slice(0, -1));
    } else if (digit && value.length < PIN_LENGTH) {
      setValue((prev) => prev + digit);
    }
  }, [value.length]);

  const renderPinDots = useCallback(
    () => (
      <View style={styles.pinRow}>
        {[...Array(PIN_LENGTH)].map((_, idx) => (
          <View
            key={idx}
            style={[styles.pinDot, value.length > idx && styles.pinDotFilled]}
          />
        ))}
      </View>
    ),
    [value.length],
  );

  const renderDialPad = useCallback(
    () => (
    <View style={styles.dialPadContainer}>
      {/* Standard 3 rows of 3 buttons each */}
      {dialPadRows.map((row, rowIdx) => (
        <View style={styles.dialPadRow} key={rowIdx}>
          {row.map((item, colIdx) => (
            <TouchableOpacity
              key={item + "-keypad"}
              style={[
                styles.dialPadButton,
                item === "delete" && styles.deleteButton,
              ]}
              activeOpacity={0.7}
              disabled={
                (item === "delete" && value.length === 0) ||
                (item !== "delete" && value.length >= PIN_LENGTH)
              }
              onPress={() => item && handlePress(item)}
            >
              {item === "delete"
                ? <Text style={styles.securityDialPadButtonDelete}>⌫</Text>
                : <Text style={styles.securityDialPadButtonText}>{item}</Text>}
            </TouchableOpacity>
          ))}
        </View>
      ))}
      {/* 4th row: "0" centered under the middle column, "delete" under the right column */}
      <View style={styles.dialPadRow}>
        {/* Left cell: empty */}
        <View style={styles.dialPadButtonInactive} />
        {/* Middle cell: 0 */}
        <TouchableOpacity
          style={styles.dialPadButton}
          activeOpacity={0.7}
          disabled={value.length >= PIN_LENGTH}
          onPress={() => handlePress("0")}
        >
          <Text style={styles.securityDialPadButtonText}>0</Text>
        </TouchableOpacity>
        {/* Right cell: delete */}
        <TouchableOpacity
          style={[styles.dialPadButton, styles.deleteButton]}
          activeOpacity={0.7}
          disabled={value.length === 0}
          onPress={() => handlePress("delete")}
        >
          <Text style={styles.securityDialPadButtonDelete}>⌫</Text>
        </TouchableOpacity>
      </View>
    </View>
  ), [value.length, handlePress]);

  return (
    <SafeAreaView style={styles.authSafeArea}>
      {/* Header Bar */}
      <View style={styles.headerRow}>
        <CustomHomeButton
          icon={icons.backarrow2}
          style={styles.backBtn}
          iconStyle={styles.backIcon}
          onPress={goBack}
        />
        <Text style={styles.headerText}>Security</Text>
      </View>

      {/* Lock Icon */}
      <View style={styles.iconWrapper}>
        <CustomHomeButton
          icon={icons.unlock}
          style={[
            styles.lockIcon,
            { width: width * 0.4, height: width * 0.4, borderRadius: width * 0.23 },
          ]}
          iconStyle={{ width: 72, height: 72, alignSelf: "center" }}
        />
      </View>

      {/* PIN Dot Input */}
      <View style={styles.securityPinContainer}>{renderPinDots()}</View>

      {/* Custom Keypad */}
      {renderDialPad()}
    </SafeAreaView>
  );
};

export default Security;