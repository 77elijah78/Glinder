import { CustomBottomSheetModal } from "@/components/CustomBottomSheetModal";
import CustomButton from "@/components/CustomButton";

import { CustomDimmerButton } from "@/components/CustomDimmerButton";
import CustomHomeButton from "@/components/CustomHomeButton";
import PolButtonView from "@/components/CustomPolButton";
import { icons } from "@/constants";
import { useAppSelector } from "@/hooks/reduxHooks";
import { useDevices } from "@/hooks/useDevices";
import { setDimmerValue } from "@/redux/slices.ts/dimmerSlice";
import { colors, styles } from "@/theme/styles";
import WebSocketService from "@/services/SocketManager";
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import { goBack } from "expo-router/build/global-state/routing";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  ImageSourcePropType,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { PaperProvider } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";

const { width, height } = Dimensions.get("window");

const Devices = ({ route }: { route: any }) => {
  const socket = WebSocketService.getInstance();
  const dispatch = useDispatch();
  const itemSpacing = height * 0.015;

  const { name, roomId } = route.params;

  const {
    deviceMap,
    devices,
    reload,
    toggleDevice,
    addDevice,
    updateButton,
    deleteButtonByRoom,
    updateState,
  } = useDevices(roomId);

  useEffect(() => {
    reload();
  }, []);

  const [showAddModal, setShowAddModal] = useState(false);
  const [updatedName, setUpdatedName] = useState<string>("");
  const [updatedId, setUpdatedId] = useState<string>("");
  const [itemId, setItemId] = useState<number>(1);
  const [options, setOptions] = useState("");

  const dimmerValues = useAppSelector((state) => state.dimmers.values);

  const [form, setForm] = useState({
    name: "",
    devicesId: "",
    icon: null,
  });

  const iconData = [
    { key: "A/C", value: icons.ac },
    { key: "Bulb", value: icons.bulb },
    { key: "Chandelier", value: icons.chandelier },
    { key: "Dimmer", value: icons.dimmer },
  ];

  const optionData = [
    { key: "Dimmer", value: "Dimmer" },
    { key: "Momentry", value: "Momentry" },
  ];

  const [selectedIcon, setSelectedIcon] = useState<ImageSourcePropType>(
    icons.bulb,
  );

  const translateY = useRef(new Animated.Value(500)).current;

  useEffect(() => {
    if (showAddModal) {
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [showAddModal]);

  useEffect(() => {
    const handler = async (event: MessageEvent) => {
      const message = typeof event.data === "string" ? event.data : "";
      let dataStr = message;
      console.log(message);

      try {
        const maybeJson = JSON.parse(message);
        if (typeof maybeJson === "string") {
          dataStr = maybeJson;
        }
      } catch (error) {
        console.error("Error parsing message:", error);
      }

      const flPart = dataStr.includes("FL=") ? dataStr.split("FL=")[1] : "";
      const char = Number(flPart.split("&")[0]);

      const aPart = dataStr.includes("A=") ? dataStr.split("A=")[1] : "";
      const action = Number(aPart.split("#")[0]);

      updateState(char, action);
    };

    socket.setOnMessage(handler);

    return () => {
      socket.setOnMessage(() => {});
    };
  }, [socket, updateState]);

  const [visible, setVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState({
    message: "",
  });
  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (!visible) return;

    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 1200,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }, 3000);

    return () => clearTimeout(timer);
  }, [visible]);

  const showAlert = () => setVisible(true);
  const hideAlert = () => setVisible(false);

  const bottomSheetRefA = useRef<BottomSheetModal>(null);
  const bottomSheetRefB = useRef<BottomSheetModal>(null);

  const openBottomSheetA = () => bottomSheetRefA.current?.present();
  const openBottomSheetB = () => bottomSheetRefB.current?.present();
  const closeBottomSheetA = () => bottomSheetRefA.current?.forceClose();
  const closeBottomSheetB = () => bottomSheetRefB.current?.forceClose();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider>
        <BottomSheetModalProvider>
          <SafeAreaView style={styles.mainContainer}>
            <CustomBottomSheetModal ref={bottomSheetRefB}>
              <Text style={styles.bottomSheetTitle}>Pol Name :</Text>

              <BottomSheetTextInput
                style={styles.bottomSheetTextInput}
                placeholder="Name"
                placeholderTextColor={colors.text.inverse}
                onChangeText={setUpdatedName}
                value={updatedName}
              />
              <Text style={styles.bottomSheetTitle}>Pol Id :</Text>
              <BottomSheetTextInput
                style={styles.bottomSheetTextInput}
                placeholder="Id"
                placeholderTextColor={colors.text.inverse}
                keyboardType="numeric"
                onChangeText={setUpdatedId}
                value={updatedId}
              />
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={styles.bottomSheetTitle}>Pol Icon :</Text>
                <Text style={[styles.bottomSheetTitle, { width: "40%" }]}>
                  Pol Options :
                </Text>
              </View>
              <View style={styles.bottomSheetDropDownContainer}>
                <Dropdown
                  style={[styles.bottomSheetDropDown, { width: "45%" }]}
                  placeholder={
                    selectedIcon
                      ? iconData.find((item) => item.value === selectedIcon)
                          ?.key
                      : "Select Icon"
                  }
                  containerStyle={{
                    borderRadius: 15,
                  }}
                  data={iconData}
                  onChange={(item: any) => {
                    setSelectedIcon(item.value);
                  }}
                  labelField={"key"}
                  valueField={"value"}
                />

                <Dropdown
                  style={[styles.bottomSheetDropDown, { width: "45%" }]}
                  placeholder={
                    options ? `Selected: ${options}` : "Select option"
                  }
                  containerStyle={{
                    borderRadius: 15,
                  }}
                  data={optionData}
                  onChange={(item: any) => {
                    setOptions(item.value);
                  }}
                  labelField={"key"}
                  valueField={"value"}
                />
              </View>

              <View style={styles.bottomSheetButtonContainer}>
                <CustomButton
                  style={[
                    styles.bottomSheetButton,
                    { backgroundColor: colors.accent.primary, borderColor: colors.accent.primary },
                  ]}
                  title={"Save"}
                  onPress={() => {
                    updateButton(
                      itemId,
                      updatedName,
                      selectedIcon,
                      updatedId,
                      options,
                    );
                    closeBottomSheetB();
                  }}
                  active={false}
                  mode={""}
                />

                <CustomButton
                  style={styles.bottomSheetButton}
                  textVariant="danger"
                  title={"Delete"}
                  onPress={() => {
                    deleteButtonByRoom(itemId);
                    closeBottomSheetB();
                  }}
                  active={false}
                  mode={""}
                />
              </View>
            </CustomBottomSheetModal>

            <CustomBottomSheetModal ref={bottomSheetRefA}>
              <Text style={styles.bottomSheetTitle}>Pol Name :</Text>

              <BottomSheetTextInput
                style={styles.bottomSheetTextInput}
                placeholder="Name"
                placeholderTextColor={colors.text.inverse}
                onChangeText={(value: any) => {
                  setForm({ ...form, name: value });
                }}
              />

              <Text style={styles.bottomSheetTitle}>Pol Id :</Text>

              <BottomSheetTextInput
                style={styles.bottomSheetTextInput}
                placeholder="Id"
                placeholderTextColor={colors.text.inverse}
                keyboardType="numeric"
                onChangeText={(value: any) => {
                  setForm({ ...form, devicesId: value });
                }}
              />

              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={styles.bottomSheetTitle}>Pol Icon :</Text>
                <Text style={[styles.bottomSheetTitle, { marginRight: 10 }]}>
                  Pol Options :
                </Text>
              </View>
              <View style={styles.bottomSheetDropDownContainer}>
                <Dropdown
                  style={[styles.bottomSheetDropDown, { width: "45%" }]}
                  containerStyle={{
                    borderRadius: 15,
                  }}
                  placeholder={
                    selectedIcon
                      ? iconData.find((item) => item.value === selectedIcon)
                          ?.key
                      : "Select Icon"
                  }
                  data={iconData}
                  onChange={(item: any) => {
                    setSelectedIcon(item.value);
                  }}
                  labelField={"key"}
                  valueField={"value"}
                />

                <Dropdown
                  style={[styles.bottomSheetDropDown, { width: "45%" }]}
                  containerStyle={{
                    borderRadius: 15,
                  }}
                  value={options}
                  placeholder={
                    options ? `Selected: ${options}` : "Select option"
                  }
                  data={optionData}
                  onChange={(item: any) => {
                    setOptions(item.value);
                  }}
                  labelField={"key"}
                  valueField={"value"}
                />
              </View>

              <CustomButton
                style={[
                  styles.bottomSheetButton,
                  { backgroundColor: colors.accent.primary, borderColor: colors.accent.primary },
                ]}
                title={"Add"}
                onPress={() => {
                  addDevice(
                    form.devicesId,
                    form.name,
                    selectedIcon,
                    name,
                    options,
                  );
                  closeBottomSheetA();
                }}
                active={false}
                mode={""}
              />
            </CustomBottomSheetModal>
            <View style={styles.headerContainer}>
              <CustomHomeButton
                icon={icons.backarrow2}
                style={styles.headerButton}
                iconStyle={{
                  width: 20,
                  height: 20,
                  alignSelf: "center",
                }}
                onPress={() => {
                  goBack();
                }}
              />
              <Text style={styles.headerTitle}>{name}</Text>
              <CustomHomeButton
                icon={icons.add}
                style={styles.headerButton}
                iconStyle={{
                  width: 20,
                  height: 20,
                  alignSelf: "center",
                }}
                onPress={openBottomSheetA}
              />
            </View>

            <FlatList
              style={{
                height: "100%",
                marginTop: height * 0.03,
              }}
              extraData={devices.length}
              data={devices}
              ItemSeparatorComponent={() => (
                <View
                  style={{
                    height: itemSpacing,
                  }}
                />
              )}
              numColumns={2}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => {
                if (item.option == "Dimmer") {
                  return (
                    <View
                      style={{
                        alignItems: "center",
                        flex: 1,
                        justifyContent: "center",
                      }}
                    >
                      <CustomDimmerButton
                        title={item.name}
                        icon={item.icon}
                        onLongPress={() => {
                          setUpdatedName(item.name);
                          setUpdatedId(item.buttonId);
                          setItemId(item.id);
                          openBottomSheetB();
                        }}
                        onChange={(value) => {
                          dispatch(
                            setDimmerValue({ id: item.buttonId, value }),
                          );
                          updateState(item.id, value);
                        }}
                        progressFromStore={dimmerValues[item.buttonId] ?? 10}
                        val={dimmerValues[item.buttonId] ?? 10}
                      />
                    </View>
                  );
                } else {
                  return (
                    <View
                      style={{
                        flex: 1,
                        alignItems: "center",
                      }}
                    >
                      <PolButtonView
                        title={item.name}
                        icon={item.icon}
                        active={!item.state}
                        onLongPress={() => {
                          setUpdatedName(item.name);
                          setUpdatedId(item.buttonId);
                          setItemId(item.id);
                          openBottomSheetB();
                        }}
                        onPress={() => {
                          toggleDevice(item.buttonId, !item.state);
                        }}
                        onToggle={() => {
                          toggleDevice(item.buttonId, !item.state);
                        }}
                        mode={"Dimmer"}
                      />
                    </View>
                  );
                }
              }}
            />
            <Modal transparent visible={visible} animationType="none">
              <TouchableOpacity
                style={styles.errModalContainer}
                onPress={hideAlert}
                activeOpacity={1}
              >
                <Animated.View style={styles.errViewContainer}>
                  <Text style={styles.errText}>{alertMessage.message}</Text>
                </Animated.View>
              </TouchableOpacity>
            </Modal>
          </SafeAreaView>
        </BottomSheetModalProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
};

export default Devices;
