import "../../global.css";
import React, { useEffect, useRef } from "react";
import { Dimensions, ImageBackground, Text, TouchableOpacity, View, Animated, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function HeroScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Ken Burns Effect (Slow Scale)
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.1, duration: 15000, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 15000, useNativeDriver: true }),
      ])
    ).start();

    // Text Entrance
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 1000, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View className="flex-1 bg-black">
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale: scaleAnim }] }]}>
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17' }} 
          style={{ width, height }}
        />
      </Animated.View>

      <LinearGradient
        colors={["transparent", "rgba(2, 6, 23, 0.6)", "#020617"]}
        className="flex-1 px-8 pb-20 justify-end"
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <View className="bg-blue-500 w-12 h-1.5 rounded-full mb-6 shadow-lg shadow-blue-500/50" />
          
          <View className="mb-12">
            <Text className="text-white text-6xl font-black leading-[60px] tracking-tighter">
              Feel the{"\n"}
              <Text className="text-blue-500">Rhythm.</Text>
            </Text>
            <Text className="text-slate-400 text-xl mt-4 leading-8 font-medium">
              Listen to music and watch premium videos seamlessly in one place.
            </Text>
          </View>

          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => router.replace("/(tabs)/music")}
            className="bg-blue-600 rounded-[24px] py-5 flex-row items-center justify-center"
          >
            <Text className="text-white text-xl font-bold mr-2">Get Started</Text>
            <Ionicons name="arrow-forward" size={22} color="white" />
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}