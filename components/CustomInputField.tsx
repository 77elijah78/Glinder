import { InputProps } from "@/types/type";
import { colors, styles } from "@/theme/styles";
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
            style={[
              styles.inputLabel,
              labelStyle,
            ]}
          >{`${label}`}</Text>
           <View
             style={[
               {
                 borderRadius: 10,
                 overflow: "hidden",
                 elevation: 3,
                 flexDirection: "row",
                 alignItems: "center",
                 backgroundColor: colors.background.input,
                 borderWidth: 2,
                 paddingHorizontal: 16,
                 borderColor: isFocused ? colors.border.focused : colors.border.unfocused,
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
              style={[{ color: colors.text.inverse, flex: 1, fontSize: 15, paddingHorizontal: 10, paddingVertical: 10, }, inputStyle]}
              secureTextEntry={secureTextEntry}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={placeholder}
              placeholderTextColor={colors.text.secondary}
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

export default React.memo(InputField);
