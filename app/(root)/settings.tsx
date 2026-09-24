import CustomButton from "@/components/CustomButton";
import CustomHomeButton from "@/components/CustomHomeButton";
import { styles } from "@/theme/styles";
import { icons } from "@/constants";
import { deleteLoginDetail } from "@/database/deleteQueries";
import { getLoginDetails } from "@/database/getQueries";
import WebSocketService from "@/services/SocketManager";
import { router } from "expo-router";
import { goBack } from "expo-router/build/global-state/routing";
import React, { useCallback } from "react";
import { Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const settingsOptions = [
  {
    title: "User Settings",
    icon: icons.lock,
    onPress: () => {},
  },
  {
    title: "Device Connections",
    icon: icons.lock,
    onPress: () => {},
  },
];

const Settings = () => {
  const { height, width } = useWindowDimensions();

  const logOut = useCallback(async () => {
    try {
      const loginDetails = await getLoginDetails();
      const phoneNumber = loginDetails?.phoneNumber ?? null;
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

export default Settings;
