import CustomButton from "@/components/CustomButton";
import CustomHomeButton from "@/components/CustomHomeButton";
import { icons } from "@/constants";
import { deleteLoginDetail } from "@/database/deleteQueries";
import { getLoginDetailPhone } from "@/database/getQueries";
import WebSocketService from "@/services/SocketManager";
import { router } from "expo-router";
import { goBack } from "expo-router/build/global-state/routing";
import React, { useCallback } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const settingsOptions = [
  {
    title: "User Settings",
    icon: icons.lock,
    onPress: ()=>{},
  },
  {
    title: "Device Connections",
    icon: icons.lock,
    onPress: ()=>{},
  },
];

const Settings = () => {
  const { height, width } = useWindowDimensions();

  const logOut = useCallback(async () => {
    try {
      const phoneNumber = await getLoginDetailPhone();
      await deleteLoginDetail(phoneNumber);
      const socket = WebSocketService.getInstance();
      socket.disconnect();
      router.replace("/(auth)/sign-in");
    } catch (error) {
      // Optionally, show error to user
      console.error("Logout failed", error);
    }
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <CustomHomeButton
          icon={icons.backarrow2}
          style={styles.backBtn}
          iconStyle={styles.backIcon}
          onPress={goBack}
        />
        <Text style={styles.headerText}>Settings</Text>
      </View>
      <View style={styles.optionsContainer}>
        {settingsOptions.map((opt) => (
          <CustomButton
            key={opt.title}
            title={opt.title}
            style={[styles.optionButton, { height: height * 0.055 }]}
            icon={opt.icon}
            active={false}
            mode={""}
            onPress={opt.onPress}
            iconStyle={styles.optionIcon}
            disabled
          />
        ))}
        <CustomButton
          title={"Log Out"}
          style={[styles.optionButton, styles.logoutButton, { height: height * 0.055 }]}
          icon={icons.close}
          iconStyle={styles.logoutIcon}
          active={false}
          mode={""}
          onPress={logOut}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    width: "100%",
    backgroundColor: "#121816",
    paddingVertical: 8,
    paddingHorizontal: 0,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    paddingHorizontal: 16,
    width: "100%",
    position: "relative",
    height: 54,
  },
  backBtn: {
    width: 50,
    height: 50,
    borderRadius: 15,
    borderColor: "#fff",
    borderWidth: 1,
    justifyContent: "center",
    backgroundColor: "#1B2421",
    marginRight: 14,
  },
  backIcon: {
    width: 22,
    height: 22,
    alignSelf: "center",
  },
  headerText: {
    fontWeight: "bold",
    fontSize: 24,
    color: "#fff",
    letterSpacing: 1,
    position: "absolute",
    alignSelf: "center",
    left: "50%",
    transform: [{ translateX: -48 }],
  },
  optionsContainer: {
    flex: 1,
    justifyContent: "flex-start",
    paddingHorizontal: 22,
    paddingTop: 38,
  },
  optionButton: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1B2421",
    borderRadius: 15,
    borderColor: "#fff",
    borderWidth: 1,
    marginVertical: 13,
    flexDirection: "row",
    elevation: 4,
    paddingLeft: 8,
  },
  optionIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  logoutButton: {
    backgroundColor: "#212b28",
    borderColor: "#ef4848",
    marginTop: 22,
  },
  logoutIcon: {
    width: 21,
    height: 21,
    tintColor: "#ef4848",
    marginRight: 7,
  },
});

export default Settings;
