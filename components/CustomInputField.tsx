import { InputProps } from "@/types/type";
import React, { useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const InputField = ({
  label,
  labelStyle,
  icon,
  secureTextEntry = false,
  containerStyle,
  inputStyle,
  iconStyle,
  className,
  placeholder,
  keyboardType,
  onChangeText,
  value,
  ...props
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "android" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View>
          <Text
            style={{
              marginVertical: 8,
              width: "100%",
              marginBottom: 10,
              marginLeft: 5,
              fontSize: 15,
              color: "#7c7a7a",
            }}
          >{`${label}`}</Text>
          <View
            style={[
              {
                borderRadius: 10,
                overflow: "hidden",
                elevation: 3,
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "white",
                borderWidth: 2,
                paddingHorizontal: 16,
                borderColor: isFocused ? "#60A5FA" : "#F5F5F5",
              },
              containerStyle,
            ]}
          >
            {icon && (
              <Image
                source={icon}
                style={[{
                  width: 24,
                  height: 24,
                  marginLeft: 8,
                }, iconStyle]}
              />
            )}
            <TextInput
              style={[{ color: "#000",flex:1,fontSize:15,paddingHorizontal:10,paddingVertical:10, }, inputStyle]}
              secureTextEntry={secureTextEntry}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={placeholder}
              placeholderTextColor={"#a1a1a1"}
              onChangeText={onChangeText}
              keyboardType={keyboardType}
              value={value}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default InputField;
