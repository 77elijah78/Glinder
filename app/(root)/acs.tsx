import { colors, styles } from "@/theme/styles";
import React, { useCallback, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MIN_TEMP = 16;
const MAX_TEMP = 30;

const modeOptions = [
  { key: "cool", label: "Cool" },
  { key: "heat", label: "Heat" },
  { key: "auto", label: "Auto" },
  { key: "fan", label: "Fan" },
];

const fanLabels = ["Low", "Med", "High"];

const Acs = () => {
  const [powerOn, setPowerOn] = useState(true);
  const [temp, setTemp] = useState(22);
  const [mode, setMode] = useState("cool"); // could be "cool", "heat", "auto", "fan"
  const [fanSpeed, setFanSpeed] = useState(2); // 1-low, 2-med, 3-high

  const incTemp = useCallback(() =>
    setTemp((t) => (t < MAX_TEMP ? t + 1 : t)), []);
  const decTemp = useCallback(() =>
    setTemp((t) => (t > MIN_TEMP ? t - 1 : t)), []);

  const incFan = useCallback(() =>
    setFanSpeed((s) => (s < 3 ? s + 1 : 3)), []);
  const decFan = useCallback(() =>
    setFanSpeed((s) => (s > 1 ? s - 1 : 1)), []);

  return (
    <SafeAreaView style={styles.authSafeArea}>
      <View style={styles.acsContainer}>
        {/* Power Toggle */}
        <TouchableOpacity
          style={[
            styles.acsPowerButton,
            { backgroundColor: powerOn ? colors.accent.success : colors.background.elevated },
          ]}
          onPress={() => setPowerOn((on) => !on)}
        >
          <Text style={{ color: colors.text.primary, fontWeight: "bold", fontSize: 18 }}>
            {powerOn ? "Power ON" : "Power OFF"}
          </Text>
        </TouchableOpacity>

        {/* Temperature */}
        <View style={styles.tempControl}>
          <TouchableOpacity
            style={styles.acsTempButton}
            onPress={decTemp}
            disabled={!powerOn}
          >
            <Text style={styles.acsTempButtonText}>-</Text>
          </TouchableOpacity>
          <View style={styles.tempDisplay}>
            <Text style={styles.acsTempValue}>{temp}°C</Text>
            <Text style={styles.acsTempLabel}>Temperature</Text>
          </View>
          <TouchableOpacity
            style={styles.acsTempButton}
            onPress={incTemp}
            disabled={!powerOn}
          >
            <Text style={styles.acsTempButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Mode */}
        <View style={styles.modeControl}>
          <Text style={styles.acsSectionLabel}>Mode</Text>
          <View style={styles.modeRow}>
            {modeOptions.map((m) => (
              <TouchableOpacity
                key={m.key}
                style={[
                  styles.acsModeButton,
                  {
                    backgroundColor:
                      mode === m.key ? colors.accent.mode : colors.background.modeInactive,
                  },
                ]}
                onPress={() => setMode(m.key)}
                disabled={!powerOn}
              >
                <Text
                  style={{
                    color: mode === m.key ? colors.text.primary : colors.text.modeInactive,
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
          <Text style={styles.acsSectionLabel}>Fan Speed</Text>
          <View style={styles.fanRow}>
            <TouchableOpacity
              style={styles.acsFanButton}
              onPress={decFan}
              disabled={!powerOn}
            >
              <Text style={styles.acsFanButtonText}>◀</Text>
            </TouchableOpacity>
            <View style={styles.fanDisplay}>
              <Text style={styles.acsFanValue}>
                {fanLabels[fanSpeed - 1]}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.acsFanButton}
              onPress={incFan}
              disabled={!powerOn}
            >
              <Text style={styles.acsFanButtonText}>▶</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Acs;