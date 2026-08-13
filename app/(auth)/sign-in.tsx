import CustomButton from "@/components/CustomButton";
import CustomInputField from "@/components/CustomInputField";
import { config } from "@/config";
import { icons } from "@/constants";
import { insertLoginDetail } from "@/database/insertQueries";
import WebSocketService from "@/services/SocketManager";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  const [form, setForm] = useState({
    phoneNumber: "",
    password: "",
  });

  const [message, setMessage] = useState([]);

  const [visible, setVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState({
    message: "",
  });
  const slideAnim = useRef(new Animated.Value(1200)).current;

  const insertLoginDetails = async (
    phoneNumber: any,
    passWord: any,
    token: any,
    clientId: any,
  ) => {
    await insertLoginDetail(phoneNumber, passWord, clientId, token);
  };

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

  const sendPostRequest = async () => {
    try {
      const response = await fetch(`${config.serverAddress}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: `${form.phoneNumber}`,
          password: `${form.password}`,
        }),
      });

      const data = await response.json();
      console.log(data.user._id);
      const token = response.headers.get("x-auth-token");
      if (token != null) {
        const socket = WebSocketService.getInstance();

        socket.connect(config.webSocketAddress, token);

        insertLoginDetails(
          data.user.phoneNumber,
          form.password,
          data.user._id,
          token,
        );
        router.replace("/(root)/home");
      }

      showAlert();
      setAlertMessage({
        ...alertMessage,
        message: "PhoneNumber or password are incorrect ! ",
      });
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <SafeAreaView style={{ backgroundColor: "#0c3434" }}>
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

      <View style={{ marginTop: 60, width: "100%" }}>
        <View style={{ width: "100%", paddingLeft: 25 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#ffffff",
              marginTop: 40,
              width: "60%",
            }}
          >
            Sign in to access your smart home account
          </Text>
          <Text
            style={{
              fontSize: 12,
              fontWeight: "300",
              color: "#777575",
              marginTop: 10,
            }}
          >
            Sign in to access your account and exclusive features .
          </Text>
        </View>
      </View>

      <ScrollView
        style={{
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          width: "100%",
          backgroundColor: "#f9fbfc",
          height: "100%",
          marginTop: 40,
          padding: 20,
          paddingTop: 40,
        }}
      >
        <CustomInputField
          label={"PhoneNumber"}
          placeholder={"PhoneNumber"}
          icon={icons.phone}
          value={form.phoneNumber}
          onChangeText={(value: any) =>
            setForm({ ...form, phoneNumber: value })
          }
          style={{
            borderColor: "#7c7a7a",
          }}
        />

        <CustomInputField
          label={"Password"}
          placeholder={"********"}
          icon={icons.lock}
          value={form.password}
          onChangeText={(value: any) => setForm({ ...form, password: value })}
          style={{
            borderColor: "#7c7a7a",
          }}
          secureTextEntry={true}
        />
        <View className="w-full ">
          <Text
            style={{
              color: "#7c7a7a",
              textDecorationLine: "underline",
              alignSelf: "flex-end",
            }}
          >
            Forget Password?
          </Text>
        </View>

        <CustomButton
          title={"Log In"}
          style={{
            marginTop: 40,
            height: 40,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#0c3434",
            borderRadius: 15,
          }}
          onPress={sendPostRequest}
          active={false}
          mode={""}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "70%",
          }}
        >
          <Text style={{ fontSize: 13, color: "#7c7a7a" }}>
            Dont have a account yet ?{" "}
          </Text>
          <Text
            style={{ fontSize: 13, color: "#2c95ffff" }}
            onPress={() => {
              router.replace("/(auth)/sign-up");
            }}
          >
            Sign Up
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;
