import CustomButton from "@/components/CustomButton";
import { colors } from "@/theme/styles";
import { onboarding } from "@/constants";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";

const Welcome = () => {
  const swiperRef = useRef<Swiper>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isLastSlide = activeIndex === onboarding.length - 1;
  return (
    <SafeAreaView style={{ flex: 1, alignItems: "center", justifyContent: "space-between", backgroundColor: colors.background.input }}>
      <TouchableOpacity
        onPress={() => {
          router.replace("/(auth)/sign-in");
        }}
        style={{ width: "100%", flexDirection: "row", justifyContent: "flex-end", alignItems: "center", padding: 16 }}
      >
        <Text style={{ color: colors.text.inverse, fontSize: 14, fontWeight: "bold" }}>Skip</Text>
      </TouchableOpacity>

      <Swiper
        ref={swiperRef}
        loop={false}
        dot={<View style={{ width: 32, height: 4, marginHorizontal: 4, backgroundColor: colors.text.muted }} />}
        activeDot={<View style={{ width: 32, height: 4, marginHorizontal: 4, backgroundColor: colors.accent.mode }} />}
        onIndexChanged={(index) => setActiveIndex(index)}
      >
        {onboarding.map((item, index) => (
          <View
            key={item.id}
            style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 20 }}
          >
            <Image
              source={item.image}
              style={{ width: "100%", height: 300 }}
              resizeMode="contain"
            />
            <Text style={{ fontSize: 18, fontWeight: "bold", color: colors.text.inverse }}>{item.title}</Text>
          </View>
        ))}
      </Swiper>ss
      <CustomButton
        title={isLastSlide ? "Get Started" : "Next"}
        onPress={() => isLastSlide
          ? router.replace("/(auth)/sign-up")
          : swiperRef.current?.scrollBy(1)}
        style={{ width: "91.66%", marginTop: 10 }}
        active={false} mode={""}      />
    </SafeAreaView>
  );
};

export default Welcome;