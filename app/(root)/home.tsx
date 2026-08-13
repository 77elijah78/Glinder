import CustomButton from "@/components/CustomButton";
import CustomHomeButton from "@/components/CustomHomeButton";
import CustomRoomButton from "@/components/CustomRoomButton";
import { config } from "@/config";
import { icons, images } from "@/constants";
import { deleteAllButtonsRoom, deleteRoom } from "@/database/deleteQueries";
import {
  getButtonCountByRoom,
  getLoginDetailClientId,
  getLoginDetailPass,
  getLoginDetailPhone,
  getRooms,
} from "@/database/getQueries";
import { insertRoom } from "@/database/insertQueries";
import WebSocketService from "@/services/SocketManager";
import type { Room, weather } from "@/types/type";
import { RootStackParamList } from "@/types/type";
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetTextInput,
  BottomSheetView,
  TouchableWithoutFeedback,
} from "@gorhom/bottom-sheet";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import * as ImagePicker from "expo-image-picker";
import { useFocusEffect } from "expo-router";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ActivityIndicator } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const [weather, setWeather] = useState<weather>();
  async function deviceCount(clientId: string) {
    try {
      const res = await fetch(`${config.serverAddress}/api/getcondevices`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ clientId: clientId }),
      });
      console.log(clientId);

      const data = await res.json();
      console.log(data);

      return data;
    } catch (error) {
      console.log("err");
      return null;
    }
  }

  async function getCityFromIP() {
    try {
      const res = await fetch("https://ipinfo.io/json", {
        headers: {
          Authorization: "Bearer 2d7a671f026228",
        },
      });

      const data = await res.json();
      return data;
    } catch (error) {
      return null;
    }
  }

  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const ws = WebSocketService.getInstance();

    const unsubscribe = ws.subscribeReadyState(setConnected);

    return unsubscribe;
  }, []);

  useEffect(() => {
    getCityFromIP().then((data) => {
      if (data) {
        console.log(data);
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${data.city}&units=metric&appid=e84b482d774301f9d1bf9b3706fa5f02`,
        )
          .then((response) => response.json())
          .then((data) => {
            setWeather(data);
          })
          .catch((error) => console.error(error));
      }
    });
  }, []);

  const [cd, setcd] = useState<any>();
  const [clientId, setClientId] = useState<any>();

  const getClientId = async () => {
    const clientId = await getLoginDetailClientId();
    setClientId(clientId);
  };

  const setDeviceCount = async () => {
    const c = await getClientId().then(() => {
      const data = deviceCount(clientId).then(setcd);
    });
  };

  useEffect(() => {
    setDeviceCount();
  }, []);

  const condition = weather?.weather[0].main;

  const [time, setTime] = useState(new Date());

  const getLoginDetails = async () => {
    try {
      const token = await getLoginDetails();
    } catch (error) {}
  };

  const [image, setImage] = useState<string>("");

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

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      getLoginDetails().then(() => setLoaded(true));
    }
  }, [loaded]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const formattedTime = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const [rooms, setRooms] = useState<Room[]>([]);
  const [devices, setDevices] = useState();

  const [buttonCounts, setButtonCounts] = useState<Record<string, number>>({});

  useFocusEffect(
    useCallback(() => {
      const loadCounts = async () => {
        const counts: Record<string, number> = {};
        for (const room of rooms) {
          counts[room.id] = await getButtonCountByRoom(room.id);
        }
        setButtonCounts(counts);
      };

      void loadCounts();
    }, [rooms]),
  );

  useEffect(() => {
    const loadData = async () => {
      const roomData = await getRooms();
      setRooms(roomData);
    };

    void loadData();
  }, []);

  const handleDeleteRoom = async (roomId: string) => {
    await deleteRoom(roomId);
    await deleteAllButtonsRoom(roomId);
    const updatedRooms = await getRooms();
    setRooms(updatedRooms);
   
  };

  const { width, height } = useWindowDimensions();

  const screenHeight = Dimensions.get("window").height;
  const itemSpacing = screenHeight * 0.02;

  const [form, setForm] = useState({
    roomName: "",
    devicesNumber: "",
  });

  const navigation =
    useNavigation<StackNavigationProp<RootStackParamList, "Devices">>();

  const addNewPage = async (
    name: string,
    id: string,
    image: string,
    setRooms: (rooms: Room[]) => void,
  ) => {
    await insertRoom(id, name, image);
    const updatedRooms = await getRooms();

    setRooms(updatedRooms);
    console.log(updatedRooms);
  };

  const snapPoints = useMemo(() => ["50%", "75%"], []);
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const openBottomSheet = () => bottomSheetRef.current?.present();
  const closeBottomSheet = () => bottomSheetRef.current?.close();

  const handleSheetChanges = useCallback((index: number) => {}, []);

  const reConnectSocket = async () => {
    if (WebSocketService.getInstance().readyState === false) {
      const phoneNumber = await getLoginDetailPhone();
      const pass = await getLoginDetailPass();

      try {
        const response = await fetch(`${config.serverAddress}/api/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phoneNumber: `${phoneNumber}`,
            password: `${pass}`,
          }),
        });

        const token = response.headers.get("x-auth-token");
        if (token != null) {
          const socket = WebSocketService.getInstance();

          socket.connect(config.webSocketAddress, token);
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  const [visible, setVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState({
    message: "",
  });
  const slideAnim = useRef(new Animated.Value(1200)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: true,
      }).start();
    }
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

  const [selectedIndex, setSelectedIndex] = useState<Number | null>(null);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <SafeAreaView
          style={{
            backgroundColor: "#121816",
            flex: 1,
            paddingHorizontal: 15,
          }}
        >
          <View
            style={{
              padding: 10,
            }}
          >
            <View
              style={{
                justifyContent: "space-between",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flexDirection: "column",
                }}
              >
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "bold",
                    color: "#fff",
                  }}
                >
                  Hello Reza{" "}
                </Text>

                <Text
                  style={{
                    fontSize: 12,
                    marginTop: 5,
                    fontWeight: "light",
                    color: "#8d8d8dff",
                  }}
                  onPress={() => {
                    setDeviceCount();
                  }}
                >
                  Connected Devices: {cd}
                </Text>

              </View>
              <TouchableWithoutFeedback
                onPress={() => {
                  reConnectSocket();
                }}
              >
                {connected ? (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        color: "green",
                        marginRight: 10,
                      }}
                    >
                      Connected
                    </Text>
                    <Image source={icons.connection} />
                  </View>
                ) : (
                  <ActivityIndicator
                    style={{
                      marginTop: 10,
                    }}
                  />
                )}
              </TouchableWithoutFeedback>
            </View>

            <View
              style={{
                width: "100%",
                height: height * 0.25,
                borderRadius: 20,
                elevation: 5,
                alignSelf: "center",
                overflow: "hidden",
                backgroundColor: "#1B2421",
                marginTop: 20,
                paddingHorizontal: 20,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  paddingVertical: 10,
                }}
              >
                <Image source={images.snow} />
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    flexDirection: "column",
                  }}
                >
                  <Text
                    style={{
                      marginTop: 20,
                      color: "#fff",
                      fontSize: 20,
                      marginHorizontal: 10,
                    }}
                  >
                    {weather ? weather.weather[0].main : "Loading..."}
                  </Text>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 20,
                      marginHorizontal: 10,
                    }}
                  >
                    {weather ? weather.name : "Loading..."} , {}
                    {weather ? weather.sys.country : "Loading..."}
                  </Text>
                </View>
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 35,
                    marginTop: 30,
                  }}
                >
                  {weather ? Math.round(weather.main.temp) : "?"} °
                </Text>
              </View>

              {weather ? (
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <View
                    style={{
                      alignItems: "center",
                      flexDirection: "column",
                      paddingVertical: 10,
                      justifyContent: "space-between",
                    }}
                  >
                    <Text
                      style={{
                        color: "#fff",
                        fontSize: 15,
                        marginVertical: 8,
                      }}
                    >
                      {weather ? weather.wind.speed : "Loading..."} KM/H
                    </Text>
                    <Text
                      style={{
                        color: "#727272ff",
                        fontSize: 15,
                      }}
                    >
                      Wind
                    </Text>
                  </View>
                  <View
                    style={{
                      alignItems: "center",
                      flexDirection: "column",
                      paddingVertical: 10,
                      justifyContent: "space-between",
                    }}
                  >
                    <Text
                      style={{
                        color: "#fff",
                        fontSize: 15,
                        marginVertical: 8,
                      }}
                    >
                      {weather ? weather.main.humidity : "Loading..."}
                    </Text>
                    <Text
                      style={{
                        color: "#727272ff",
                        fontSize: 15,
                      }}
                    >
                      Humidity
                    </Text>
                  </View>
                  <View
                    style={{
                      alignItems: "center",
                      flexDirection: "column",
                      paddingVertical: 10,
                      justifyContent: "space-between",
                    }}
                  >
                    <Text
                      style={{
                        color: "#fff",
                        fontSize: 15,
                        marginVertical: 8,
                      }}
                    >
                      {weather
                        ? Math.round(weather.main.temp_max)
                        : "Loading..."}{" "}
                      °
                    </Text>
                    <Text
                      style={{
                        color: "#727272ff",
                        fontSize: 15,
                      }}
                    >
                      Max temp
                    </Text>
                  </View>
                </View>
              ) : (
                <Text>Loading...</Text>
              )}
            </View>
            <View
              style={{
                marginVertical: 20,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "bold",
                  alignSelf: "flex-start",
                  color: "#fdfcfc",
                }}
              >
                Rooms
              </Text>

              <CustomHomeButton
                style={{
                  width: 60,
                  height: 30,
                  borderRadius: 50,
                  backgroundColor: "#64B666",
                  elevation: 5,
                  justifyContent: "center",
                }}
                iconStyle={{
                  width: 20,
                  height: 20,
                  alignSelf: "center",
                }}
                icon={icons.add}
                onPress={openBottomSheet}
              />
            </View>
          </View>
          <FlatList<Room>
            style={{
              flex: 1,
            }}
            data={rooms}
            numColumns={2}
            keyExtractor={(item) => item.id}
            ListFooterComponent={<View style={{ height: 150 }} />}
            ItemSeparatorComponent={() => (
              <View
                style={{
                  height: itemSpacing,
                }}
              />
            )}
            renderItem={({ item, index }) => {
              const isHovered = selectedIndex === index;
              return (
                <View
                  style={{
                    flex: 1,
                    alignItems: "center",
                  }}
                >
                  <View>
                    <CustomRoomButton
                      title={item.name}
                      imageSource={{ uri: item.image }}
                      deviceTitle={buttonCounts[item.id] ?? 0}
                      style={{
                        width: width * 0.43,
                        height: height * 0.2,
                        borderRadius: 25,
                        backgroundColor: "#1B2421",
                        padding: 10,
                        borderWidth: 1,
                        borderColor: isHovered ? "#64B666" : "#1B2421",
                      }}
                      onPress={() => {
                        navigation.navigate("Devices", {
                          name: item.name,
                          roomId: item.id,
                        });
                      }}
                      onLongPress={() => {
                        void handleDeleteRoom(item.id);
                      }}
                      onPressIn={() => setSelectedIndex(index)}
                      onPressOut={() => setSelectedIndex(null)}
                    />
                  </View>
                </View>
              );
            }}
          />

          <BottomSheetModal
            snapPoints={snapPoints}
            style={{
              flex: 1,
              backgroundColor: "#fff",
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
            }}
            ref={bottomSheetRef}
            index={1}
            onChange={handleSheetChanges}
            enablePanDownToClose={true}
            detached={false}
          >
            <BottomSheetView
              style={{
                flex: 1,
                padding: 36,
                backgroundColor: "#fff",
              }}
            >
              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 15,
                  alignItems: "flex-start",
                  marginLeft: "5%",
                }}
              >
                Room Name :
              </Text>
              <BottomSheetTextInput
                style={{
                  borderColor: "#000",
                  borderWidth: 1,
                  width: "100%",
                  borderRadius: 15,
                  paddingLeft: 20,
                  marginVertical: "5%",
                  color: "#000",
                }}
                placeholder="Name"
                placeholderTextColor={"#000"}
                onChangeText={(value: any) => {
                  setForm({ ...form, roomName: value });
                }}
              />
              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 15,
                  alignItems: "flex-start",
                  marginLeft: "5%",
                }}
              >
                Id :
              </Text>
              <BottomSheetTextInput
                style={{
                  borderColor: "#000",
                  borderWidth: 1,
                  width: "100%",
                  borderRadius: 15,
                  paddingLeft: 20,
                  marginVertical: "5%",
                  color: "#000",
                }}
                placeholder="Id"
                placeholderTextColor={"#000"}
                keyboardType="numeric"
                onChangeText={(value: any) => {
                  setForm({ ...form, devicesNumber: value });
                }}
              />

              <TouchableOpacity
                style={{
                  flex: 1,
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
                style={{
                  borderRadius: 15,
                  marginVertical: "5%",
                  backgroundColor: "#64B666",
                  width: "100%",
                  height: 40,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                title={"Add"}
                onPress={() => {
                  addNewPage(
                    form.roomName,
                    form.devicesNumber,
                    image,
                    setRooms,
                  );
                  closeBottomSheet();
                }}
                active={false}
                mode={""}
              />
            </BottomSheetView>
          </BottomSheetModal>
          <Modal transparent visible={visible} animationType="none">
            <TouchableOpacity
              style={{
                flex: 1,
                justifyContent: "flex-end",
              }}
              onPress={hideAlert}
              activeOpacity={1}
            >
              <Animated.View
                style={{
                  backgroundColor: "red",
                  padding: 20,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    marginBottom: 10,
                    color: "#fff",
                  }}
                >
                  {alertMessage.message}
                </Text>
              </Animated.View>
            </TouchableOpacity>
          </Modal>
        </SafeAreaView>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
};

export default Home;
