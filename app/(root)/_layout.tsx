import ACS from "@/app/(root)/acs";
import Home from "@/app/(root)/home";
import Security from "@/app/(root)/security";
import TabBar from "@/components/CustomTabBar";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import React from "react";
import { View } from "react-native";

import Events from "@/app/(root)/events";
import Devices from "./devices";
import Settings from "./settings";
import { colors } from "@/theme/styles";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabLayout() {
  return (
    <View
      style={styles.rootView}
    >
      <Tab.Navigator
        tabBar={(props) => <TabBar {...props} />}
        screenOptions={{
          headerShown: false,
          animation: "none",
        }}
        initialRouteName="Home"
      >
        <Tab.Screen
          name="Acs"
          component={ACS}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Security"
          component={Security}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Home"
          component={Home}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Events"
          component={Events}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Settings"
          component={Settings}
          options={{ headerShown: false }}
        />
      </Tab.Navigator>
    </View>
  );
}

function AppLayout() {
  return (
    <View
      style={styles.rootView}
    >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "ios_from_left",
        }}
      >
        <Stack.Screen
          name="Tabs"
          component={TabLayout}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Devices"
          component={Devices}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </View>
  );
}

const layout = () => {
  return <AppLayout />;
};

export default layout;

const styles = {
  rootView: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
};
