import { View, Animated, Easing } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";

export function CapybaraLoader() {
  const moveBody = useRef(new Animated.Value(0)).current;
  const moveLeg = useRef(new Animated.Value(0)).current;
  const moveLine = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(moveBody, {
          toValue: 1,
          duration: 500,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(moveBody, {
          toValue: 0,
          duration: 500,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(moveLeg, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(moveLeg, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(moveLine, {
        toValue: 1,
        duration: 10000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const bodyTranslate = moveBody.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 6],
  });

  const legRotate = moveLeg.interpolate({
    inputRange: [0, 1],
    outputRange: ["-45deg", "45deg"],
  });

  const lineTranslate = moveLine.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -280],
  });

  return (
    <View className="w-[220px] h-[160px] items-center justify-center">
      {/* Capybara */}
      <Animated.View
        style={{ transform: [{ translateX: bodyTranslate }] }}
        className="relative w-full h-[120px]"
      >
        {/* Body */}
        <LinearGradient
          colors={["#cc7d2d", "#53381c"]}
          className="absolute bottom-0 w-[85%] h-full rounded-[60px]"
        />

        {/* Head */}
        <Animated.View
          style={{ transform: [{ translateX: bodyTranslate }] }}
          className="absolute right-0 bottom-0 w-[120px] h-[110px] bg-[#cc7d2d] rounded-full"
        >
          {/* Ears */}
          <View className="absolute top-0 left-0 w-[30px] h-[30px] bg-[#cc7d2d] rounded-full" />
          <View className="absolute top-0 right-2 w-[30px] h-[30px] bg-[#cc7d2d] rounded-full" />

          {/* Eyes */}
          <View className="absolute left-6 top-[50px] w-[32px] h-[6px] bg-[#53381c] rounded-full rotate-45" />
          <View className="absolute right-6 top-[50px] w-[28px] h-[6px] bg-[#53381c] rounded-full -rotate-45" />

          {/* Mouth */}
          <View className="absolute bottom-3 left-[40px] w-[55px] h-[30px] bg-[#53381c] rounded-full flex-row items-center justify-around px-2">
            <View className="w-[4px] h-[14px] bg-[#cc7d2d] rounded-full -rotate-45" />
            <View className="w-[4px] h-[14px] bg-[#cc7d2d] rounded-full rotate-45" />
          </View>
        </Animated.View>

        {/* Legs */}
        <Animated.View
          style={{ transform: [{ rotate: legRotate }] }}
          className="absolute bottom-0 left-[10px] w-[30px] h-[60px] bg-[#cc7d2d] rounded-xl"
        />
        <Animated.View
          style={{ transform: [{ rotate: legRotate }] }}
          className="absolute bottom-0 left-[50px] w-[25px] h-[45px] bg-[#cc7d2d] rounded-xl"
        />
      </Animated.View>

      {/* Loader line */}
      <View className="w-full h-[30px] overflow-hidden mt-2">
        <Animated.View
          style={{ transform: [{ translateX: lineTranslate }] }}
          className="w-[600px] h-[6px] border-t-4 border-dashed border-[#53381c]"
        />
      </View>
    </View>
  );
}
