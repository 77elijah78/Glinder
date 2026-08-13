import CustomHomeButton from "@/components/CustomHomeButton";
import { icons } from "@/constants";
import { goBack } from "expo-router/build/global-state/routing";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, useWindowDimensions, Vibration, View } from "react-native";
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
  const handlePress = (digit: string) => {
    Vibration.vibrate(VIBRATION_DURATION);
    if (digit === "delete") {
      setValue((prev) => prev.slice(0, -1));
    } else if (digit && value.length < PIN_LENGTH) {
      setValue((prev) => prev + digit);
    }
  };

  // PIN Dots representation
  const renderPinDots = () => (
    <View style={styles.pinRow}>
      {[...Array(PIN_LENGTH)].map((_, idx) => (
        <View
          key={idx}
          style={[styles.pinDot, value.length > idx && styles.pinDotFilled]}
        />
      ))}
    </View>
  );

  // Custom Keypad (3x3 + 4th row: 0, delete positioned as per instructions)
  const renderDialPad = () => (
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
                ? <Text style={styles.dialPadButtonTextDelete}>⌫</Text>
                : <Text style={styles.dialPadButtonText}>{item}</Text>}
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
          <Text style={styles.dialPadButtonText}>0</Text>
        </TouchableOpacity>
        {/* Right cell: delete */}
        <TouchableOpacity
          style={[styles.dialPadButton, styles.deleteButton]}
          activeOpacity={0.7}
          disabled={value.length === 0}
          onPress={() => handlePress("delete")}
        >
          <Text style={styles.dialPadButtonTextDelete}>⌫</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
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
      <View style={styles.pinContainer}>{renderPinDots()}</View>

      {/* Custom Keypad */}
      {renderDialPad()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#121816",
    justifyContent: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 5,
    position: "relative",
    width: "100%",
    height: 54,
  },
  backBtn: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignSelf: "flex-start",
    borderColor: "#fff",
    borderWidth: 1,
    justifyContent: "center",
    backgroundColor: "#1B2421",
  },
  backIcon: {
    width: 24,
    height: 24,
    alignSelf: "center",
  },
  headerText: {
    fontWeight: "bold",
    fontSize: 24,
    color: "#fff",
    position: "absolute",
    left: "50%",
    transform: [{ translateX: -48 }],
    letterSpacing: 1.1,
  },
  iconWrapper: {
    alignSelf: "center",
    alignItems: "center",
    marginVertical: 36,
  },
  lockIcon: {
    backgroundColor: "#1B2421",
    borderColor: "green",
    borderWidth: 4,
    justifyContent: "center",
    alignItems: "center",
    elevation: 14,
    shadowColor: "green",
    shadowOpacity: 0.17,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 7 },
  },
  pinContainer: {
    alignSelf: "center",
    alignItems: "center",
    marginBottom: 18,
    marginTop: 8,
    backgroundColor: "#232e28",
    width: "74%",
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 12,
    elevation: 8,
    borderWidth: 1.6,
    borderColor: "#36413c",
  },
  pinRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 18,
  },
  pinDot: {
    height: 18,
    width: 18,
    borderRadius: 9,
    backgroundColor: "#414d48",
    marginHorizontal: 7,
    borderWidth: 2,
    borderColor: "#7dece1",
  },
  pinDotFilled: {
    backgroundColor: "#63ffcb",
    borderColor: "#05f",
  },
  dialPadContainer: {
    alignSelf: "center",
    marginTop: 5,
    width: "99%",
    maxWidth: 400,
    backgroundColor: "#16201d",
    borderRadius: 16,
    paddingVertical: 10,
    elevation: 8,
  },
  dialPadRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "100%",
    marginBottom: 0,
  },
  dialPadButton: {
    backgroundColor: "#37c978",
    margin:5,
    borderRadius: 32,
    width: 62,
    height: 62,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    borderWidth: 2,
    borderColor: "#1B2421",
    shadowColor: "#63ffcb",
    shadowOpacity: 0.09,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  dialPadButtonInactive: {
    width: 62,
    height: 62,
    margin: 8,
    borderRadius: 32,
    backgroundColor: "transparent",
  },
  dialPadButtonText: {
    color: "#151818",
    fontSize: 28,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  dialPadButtonTextDelete: {
    color: "#ef4848",
    fontSize: 28,
    fontWeight: "bold",
  },
  deleteButton: {
    backgroundColor: "#e9e9ea",
    borderColor: "#ef4848",
  },
});

export default Security;