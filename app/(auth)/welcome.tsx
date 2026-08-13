import CustomButton from "@/components/CustomButton";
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
    <SafeAreaView className="flex h-full items-center justify-between bg-white">
      <TouchableOpacity
        onPress={() => {
          router.replace("/(auth)/sign-in");
        }}
        className=" w-full flex justify-end items-end p-5"
      >
        <Text className="text-black text-md font-bold">Skip</Text>
      </TouchableOpacity>

      <Swiper
        ref={swiperRef}
        loop={false}
        dot={<View className="w-[32px] h-[4px] mx-1 bg-[#E2E8F0]" />}
        activeDot={<View className="w-[32px] h-[4px] mx-1 bg-blue-500" />}
        onIndexChanged={(index) => setActiveIndex(index)}
      >
        {onboarding.map((item, index) => (
          <View
            key={item.id}
            className="flex-1 items-center justify-center p-5"
          >
            <Image
              source={item.image}
              className="w-full h-[300px]"
              resizeMode="contain"
            />
            <Text className="text-lg font-bold">{item.title}</Text>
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
