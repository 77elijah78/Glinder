import CustomButton from "@/components/CustomButton";
import CustomHomeButton from "@/components/CustomHomeButton";
import CustomInputField from "@/components/CustomInputField";
import { config } from "@/config";
import { icons, images } from "@/constants";
import { insertSignUpDetail } from "@/database/insertQueries";
import { colors, styles } from "@/theme/styles";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { ReactNativeModal } from "react-native-modal";

const SignUp = () => {
  const { width, height } = useWindowDimensions();
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    phoneNumber: "",
    password: "",
  });

  const [verificaton, setVerificaton] = useState({
    state: "defult",
    error: "",
    code: "",
  });

  const [showSucsessModal, setShowSucsessModal] = useState(false);
  const [message, setMessage] = useState("");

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

  const sendPostRequest = async () => {
    try {
      const response = await fetch(`${config.serverAddress}/api/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: `${form.firstname}`,
          lastName: `${form.lastname}`,
          phoneNumber: `${form.phoneNumber}`,
          password: `${form.password}`,
        }),
      });

      const data = await response.json();
      setMessage(data.message);

      if (data.verification === "set") {
        setVerificaton({ ...verificaton, state: "pending" });
      } else if (data.error === "User already exists") {
        setAlertMessage({
          ...alertMessage,
          message: "PhoneNumber already exists !",
        });
        showAlert();
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const navigation = useNavigation();
  return (
    <View style={{ backgroundColor: colors.background.auth }}>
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
              backgroundColor: colors.accent.danger,
              padding: 20,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                marginBottom: 10,
                color: colors.text.primary,
              }}
            >
              {alertMessage.message}
            </Text>
          </Animated.View>
        </TouchableOpacity>
      </Modal>

      <CustomHomeButton
        icon={icons.backarrow2}
        style={styles.authBackButton}
        iconStyle={styles.authBackIcon}
        onPress={() => {
          router.replace("/(auth)/sign-in");
        }}
      />

      <View>
        <View style={{ width: "100%", paddingLeft: 25 }}>
          <Text
            style={styles.authTitle}
          >
            Sign up now to access your smart home account
          </Text>
          <Text
            style={styles.authSubtitle}
          >
            Sign up to access your account and exclusive features .
          </Text>
        </View>
      </View>

      <View
        style={styles.authScrollView}
      >
        <CustomInputField
          label={"First Name"}
          placeholder={"First Name"}
          style={{
            marginRight: 10,
          }}
          value={form.firstname}
          onChangeText={(value: any) => setForm({ ...form, firstname: value })}
          icon={icons.person}
        />
        <CustomInputField
          label={"Last Name"}
          placeholder={"Last Name"}
          style={{}}
          value={form.lastname}
          onChangeText={(value: any) => setForm({ ...form, lastname: value })}
          icon={icons.person}
        />

        <CustomInputField
          label={"PhoneNumber"}
          placeholder={"PhoneNumber"}
          icon={icons.phone}
          style={{
            borderColor: colors.text.secondary,
          }}
          value={form.phoneNumber}
          keyboardType="numeric"
          onChangeText={(value: any) =>
            setForm({ ...form, phoneNumber: value })
          }
        />

        <CustomInputField
          label={"Password"}
          placeholder={"********"}
          icon={icons.lock}
          style={{
            borderColor: colors.text.secondary,
          }}
          value={form.password}
          onChangeText={(value: any) => setForm({ ...form, password: value })}
          secureTextEntry={true}
        />

        <CustomButton
          title={"Register"}
          style={{
            marginTop: 30,
            backgroundColor: colors.background.auth,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 15,
            height: 40,
          }}
          onPress={() => {
            sendPostRequest();
          }}
          active={false}
          mode={""}
        />
        <View
          style={{
            marginTop: 10,
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={styles.authBottomText}>
            Alread have a account ?{" "}
          </Text>
          <Text
            style={styles.authLink}
            onPress={() => {
              router.replace("/(auth)/sign-in");
            }}
          >
            Log in
          </Text>
        </View>
      </View>

      <ReactNativeModal
        isVisible={verificaton.state === "pending"}
        onModalHide={() => {
          if (verificaton.state === "seccess") {
            setShowSucsessModal(true);
          }
        }}
        className="items-center justify-center"
      >
        <View
          style={styles.verificationModal}
        >
          <Text
            style={{
              fontWeight: "bold",
              fontSize: 30,
            }}
          >
            Verification
          </Text>

          <Text
            style={styles.verificationText}
          >
            we are sent a verification code to {form.phoneNumber}
          </Text>
          <CustomInputField
            label={"Code"}
            placeholder={"123456"}
            keyboardType="numeric"
            onChangeText={(value: any) =>
              setVerificaton({ ...verificaton, code: value })
            }
            style={{
              backgroundColor: colors.background.input,
            }}
            icon={icons.lock}
          />

          <CustomButton
            title={"Verify"}
            style={{
              marginTop: 30,
              backgroundColor: colors.background.auth,
              borderRadius: 15,
              alignItems: "center",
              justifyContent: "center",
              height: 40,
            }}
            onPress={() => {
              const verificationRequest = async () => {
                try {
                  const response = await fetch(
                    "http://192.168.1.4:3000/api/verification",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        phoneNumber: form.phoneNumber,
                        code: `${verificaton.code}`,
                      }),
                    },
                  );
                  console.log(verificaton.code);

                  const data = await response.json();
                  if (data.message === "موفق") {
                    setVerificaton({ ...verificaton, state: "seccess" });
                    insertSignUpDetail(
                      form.firstname,
                      form.lastname,
                      form.phoneNumber,
                    );
                  } else {
                    setVerificaton({ ...verificaton, error: "Invalid code" });
                  }
                  console.log(data);
                } catch (error) {}
              };
              verificationRequest();
            }}
            active={false}
            mode={""}
          />
        </View>
      </ReactNativeModal>

      <ReactNativeModal
        onModalHide={() => setVerificaton({ ...verificaton, state: "defult" })}
        isVisible={showSucsessModal}
        className="items-center justify-center"
      >
        <View
          style={styles.verificationModal}
        >
          <Image
            source={images.check}
            style={{
              width: 120,
              height: 120,
              alignSelf: "center",
            }}
          />

          <CustomButton
            title={"Log In"}
            style={{
              marginTop: 30,
              backgroundColor: colors.background.auth,
              borderRadius: 15,
              alignItems: "center",
              justifyContent: "center",
              height: 40,
            }}
            onPress={() => {
              router.replace("/(auth)/sign-in");
            }}
            active={false}
            mode={""}
          />
        </View>
      </ReactNativeModal>
    </View>
  );
};

export default SignUp;
