import { CustomBottomSheetModal } from "@/components/CustomBottomSheetModal";
import CustomButton from "@/components/CustomButton";
import CustomEventButton from "@/components/CustomEventButton";
import CustomHomeButton from "@/components/CustomHomeButton";
import { icons, images } from "@/constants";
import { getButtons } from "@/database/getQueries";
import { useEvents } from "@/hooks/useEvents";
import { colors, styles } from "@/theme/styles";
import type { Button, Event } from "@/types/type";
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetTextInput,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import * as ImagePicker from "expo-image-picker";
import { goBack } from "expo-router/build/global-state/routing";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { MultiSelect } from "react-native-element-dropdown";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

const Events = () => {
  const { events, reload, addEvent, addPolsToEvents, delEvent, toggleEvent } =
    useEvents();
  const screenHeight = Dimensions.get("window").height;
  const itemSpacing = screenHeight * 0.02;

  useEffect(() => {
    reload();
  }, []);

  const { width, height } = useWindowDimensions();

  const [buttons, setButtons] = useState<Button[]>([]);
  const [image, setImage] = useState("");
  const [delayTime, setDelayTime] = useState(500);

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      alert("Permission is required!");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const [eventN, setEventN] = useState({
    name: "",
    eventId: "0",
  });

  const [selectedOnButtons, setSelectedOnButtons] = useState<string[]>([]);
  const [selectedOffButtons, setSelectedOffButtons] = useState<string[]>([]);

  useEffect(() => {
    const getAllButtons = async () => {
      const load = await getButtons();
      setButtons(load);
    };
    void getAllButtons();
  }, []);

  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const openBottomSheet = useCallback(
    () => bottomSheetRef.current?.present(),
    [],
  );
  const closeBottomSheet = useCallback(
    () => bottomSheetRef.current?.close(),
    [],
  );

  const renderEventItem = useCallback(
    ({ item }: { item: Event }) => {
      return (
        <View
          style={{
            flex: 1,
            paddingHorizontal: width * 0.035,
          }}
        >
          <CustomEventButton
            title={item.name}
            image={{ uri: item.image }}
            onPress={() => {
              toggleEvent(item.eventId, delayTime);
            }}
            onLongPress={() => {
              try {
                delEvent(item.eventId);
              } catch (error) {
                console.error("Failed to delete event:", error);
              }
            }}
          ></CustomEventButton>
        </View>
      );
    },
    [toggleEvent, delEvent, delayTime],
  );

  const renderSeparator = useCallback(
    () => <View style={{ height: itemSpacing }} />,
    [itemSpacing],
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <SafeAreaView style={styles.mainContainer}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: height * 0.01,
              paddingHorizontal: 15,
            }}
          >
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

            <Text style={styles.headerTitle}>Events</Text>

            <CustomHomeButton
              icon={icons.add}
              style={styles.headerButton}
              iconStyle={{
                width: 20,
                height: 20,
                alignSelf: "center",
              }}
              onPress={() => {
                openBottomSheet();
              }}
            />
          </View>
          <FlatList
            data={events}
            style={{
              marginTop: height * 0.03,
            }}
            keyExtractor={(item) => item.id.toString()}
            numColumns={1}
             ItemSeparatorComponent={renderSeparator}
              renderItem={renderEventItem}
          />
          <CustomBottomSheetModal ref={bottomSheetRef}>
            <BottomSheetView
              style={{
                flex: 1,
                padding: 36,
                backgroundColor: colors.background.input,
              }}
            >
              <Text style={styles.bottomSheetTitle}>Event name: </Text>
              <BottomSheetTextInput
              placeholderTextColor={colors.text.secondary}
                style={styles.bottomSheetTextInput}
                onChangeText={(value) => {
                  setEventN({
                    ...eventN,
                    name: value,
                  });
                }}
                placeholder="Name"
              />
              <Text style={styles.bottomSheetTitle}>Event ID: </Text>
              <BottomSheetTextInput
              placeholderTextColor={colors.text.secondary}
                style={styles.bottomSheetTextInput}
                onChangeText={(value) => {
                  setEventN({
                    ...eventN,
                    eventId: value,
                  });
                }}
                keyboardType="number-pad"
                placeholder="Event ID"
              />
              <MultiSelect
                data={buttons}
                placeholder="Select On Pols"
                placeholderStyle={{ color: colors.text.secondary }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={((items: any) => {
                  setSelectedOnButtons(items.map((b: Button) => b.buttonId));
                }) as (value: string[]) => void}
                style={styles.bottomSheetDropDown}
                value={selectedOnButtons}
                labelField={"name"}
                valueField={"buttonId"}
                containerStyle={{
                  borderRadius: 15,
                  padding: 10,
                }}
                selectedStyle={{ borderRadius: 15 }}
                itemContainerStyle={{
                  width: "100%",
                  padding: 10,
                  backgroundColor: colors.background.card,
                  borderRadius: 15,
                  marginVertical: 5,
                  flexDirection: "row",
                }}
                renderItem={(item) => (
                  <View
                    style={{
                      flexDirection: "row",
                      borderRadius: 15,
                    }}
                  >
                    <Text style={{ width: "30%" }}> {item.name} </Text>
                    <Text
                      style={{
                        width: "60%",
                        fontSize: 14,
                        color: colors.text.inverse,
                      }}
                    >
                      Room : {item.roomName}
                    </Text>
                    <Image
                      source={item.icon}
                      style={{ height: 20, width: 20 }}
                    />
                  </View>
                )}
              />

              <MultiSelect
                data={buttons}
                placeholder="Select Off Pols"
                placeholderStyle={{ color: colors.text.secondary }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={((items: any) => {
                  setSelectedOffButtons(items.map((b: Button) => b.buttonId));
                }) as (value: string[]) => void}
                style={styles.bottomSheetDropDown}
                value={selectedOffButtons}
                labelField={"name"}
                valueField={"buttonId"}
                containerStyle={{
                  borderRadius: 15,
                  padding: 10,
                }}
                selectedStyle={{ borderRadius: 15 }}
                itemContainerStyle={{
                  width: "100%",
                  padding: 10,
                  backgroundColor: colors.background.card,
                  borderRadius: 15,
                  marginVertical: 5,
                  flexDirection: "row",
                }}
                renderItem={(item) => (
                  <View
                    style={{
                      flexDirection: "row",
                      borderRadius: 15,
                    }}
                  >
                    <Text style={{ width: "30%" }}> {item.name} </Text>
                    <Text
                      style={{
                        width: "60%",
                        fontSize: 14,
                        color: colors.text.inverse,
                      }}
                    >
                      Room : {item.roomName}
                    </Text>
                    <Image
                      source={item.icon}
                      style={{ height: 20, width: 20 }}
                    />
                  </View>
                )}
              />
              <BottomSheetTextInput
                style={styles.bottomSheetTextInput}
                placeholder="Change Delay"
                keyboardType="numeric"
                placeholderTextColor={colors.text.secondary}
                onChange={(value) => {
                  setDelayTime(Number(value));
                }}
              ></BottomSheetTextInput>
              <Text style={[styles.bottomSheetTitle, { fontSize: 12 }]}>
                bitween 500 to 2000{" "}
              </Text>

              <TouchableOpacity
                style={{
                  flex: 1,
                  marginTop: 5,
                }}
                onPress={pickImage}
              >
                <Image
                  style={{
                    width: 100,
                    height: 100,
                    alignSelf: "center",
                    borderRadius: 50,
                    marginVertical: "5%",
                    borderWidth: 1,
                  }}
                  source={image ? { uri: image } : images.bms}
                />
              </TouchableOpacity>

              <CustomButton
                title={"Add"}
                active={false}
                mode={""}
                style={[
                  styles.bottomSheetButton,
                  {
                    backgroundColor: colors.accent.primary,
                    borderColor: colors.accent.primary,
                    width: "100%",
                  },
                ]}
                onPress={() => {
                  addEvent(eventN.name, Number(eventN.eventId), image);
                  addPolsToEvents(
                    selectedOnButtons,
                    selectedOffButtons,
                    Number(eventN.eventId),
                  );
                  closeBottomSheet();
                }}
              />
            </BottomSheetView>
          </CustomBottomSheetModal>
        </SafeAreaView>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
};

export default Events;
