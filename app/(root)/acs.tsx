import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MIN_TEMP = 16;
const MAX_TEMP = 30;

const Acs = () => {
  const [powerOn, setPowerOn] = useState(true);
  const [temp, setTemp] = useState(22);
  const [mode, setMode] = useState("cool"); // could be "cool", "heat", "auto", "fan"
  const [fanSpeed, setFanSpeed] = useState(2); // 1-low, 2-med, 3-high

  const modeOptions = [
    { key: "cool", label: "Cool" },
    { key: "heat", label: "Heat" },
    { key: "auto", label: "Auto" },
    { key: "fan", label: "Fan" },
  ];

  const fanLabels = ["Low", "Med", "High"];

  const incTemp = () =>
    setTemp((t) => (t < MAX_TEMP ? t + 1 : t));
  const decTemp = () =>
    setTemp((t) => (t > MIN_TEMP ? t - 1 : t));

  const incFan = () =>
    setFanSpeed((s) => (s < 3 ? s + 1 : 3));
  const decFan = () =>
    setFanSpeed((s) => (s > 1 ? s - 1 : 1));

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Power Toggle */}
        <TouchableOpacity
          style={[
            styles.powerButton,
            { backgroundColor: powerOn ? "#37c978" : "#444" },
          ]}
          onPress={() => setPowerOn((on) => !on)}
        >
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 18 }}>
            {powerOn ? "Power ON" : "Power OFF"}
          </Text>
        </TouchableOpacity>

        {/* Temperature */}
        <View style={styles.tempControl}>
          <TouchableOpacity
            style={styles.tempButton}
            onPress={decTemp}
            disabled={!powerOn}
          >
            <Text style={styles.tempButtonText}>-</Text>
          </TouchableOpacity>
          <View style={styles.tempDisplay}>
            <Text style={styles.tempValue}>{temp}°C</Text>
            <Text style={styles.tempLabel}>Temperature</Text>
          </View>
          <TouchableOpacity
            style={styles.tempButton}
            onPress={incTemp}
            disabled={!powerOn}
          >
            <Text style={styles.tempButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Mode */}
        <View style={styles.modeControl}>
          <Text style={styles.sectionLabel}>Mode</Text>
          <View style={styles.modeRow}>
            {modeOptions.map((m) => (
              <TouchableOpacity
                key={m.key}
                style={[
                  styles.modeButton,
                  {
                    backgroundColor:
                      mode === m.key ? "#3889ec" : "#292f2c",
                  },
                ]}
                onPress={() => setMode(m.key)}
                disabled={!powerOn}
              >
                <Text
                  style={{
                    color: mode === m.key ? "#fff" : "#bebebe",
                    fontWeight: mode === m.key ? "bold" : "normal",
                  }}
                >
                  {m.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Fan Speed */}
        <View style={styles.fanControl}>
          <Text style={styles.sectionLabel}>Fan Speed</Text>
          <View style={styles.fanRow}>
            <TouchableOpacity
              style={styles.fanButton}
              onPress={decFan}
              disabled={!powerOn}
            >
              <Text style={styles.fanButtonText}>◀</Text>
            </TouchableOpacity>
            <View style={styles.fanDisplay}>
              <Text style={styles.fanValue}>
                {fanLabels[fanSpeed - 1]}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.fanButton}
              onPress={incFan}
              disabled={!powerOn}
            >
              <Text style={styles.fanButtonText}>▶</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#121816",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    width: "92%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1b2421",
    borderRadius: 24,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  powerButton: {
    borderRadius: 48,
    paddingVertical: 14,
    paddingHorizontal: 38,
    marginBottom: 28,
    marginTop: 18,
    alignSelf: "center",
    shadowColor: "#333",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.19,
    shadowRadius: 5,
    elevation: 4,
  },
  tempControl: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
  },
  tempButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#232b25",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 16,
    elevation: 2,
  },
  tempButtonText: {
    color: "#c1e7fa",
    fontSize: 32,
    fontWeight: "bold",
  },
  tempDisplay: {
    alignItems: "center",
    minWidth: 80,
  },
  tempValue: {
    color: "#e8f7fa",
    fontSize: 34,
    fontWeight: "700",
    marginBottom: 2,
  },
  tempLabel: {
    color: "#aaa",
    fontSize: 13,
  },
  sectionLabel: {
    color: "#91dafb",
    fontWeight: "bold",
    fontSize: 17,
    alignSelf: "flex-start",
    marginBottom: 8,
    marginLeft: 8,
    marginTop: 2,
  },
  modeControl: {
    width: "100%",
    alignItems: "flex-start",
    marginBottom: 25,
  },
  modeRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  modeButton: {
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 22,
    marginHorizontal: 3,
  },
  fanControl: {
    width: "100%",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  fanRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
  },
  fanButton: {
    width: 48,
    height: 48,
    borderRadius: 25,
    backgroundColor: "#232b25",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 12,
    elevation: 2,
  },
  fanButtonText: {
    color: "#c1e7fa",
    fontSize: 27,
    fontWeight: "bold",
  },
  fanDisplay: {
    paddingHorizontal: 24,
  },
  fanValue: {
    color: "#ecf6fd",
    fontSize: 21,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});

export default Acs;