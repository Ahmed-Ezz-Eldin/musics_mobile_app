import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Dimensions, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Audio, useAudioPlayer } from "expo-audio";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import Slider from "@react-native-community/slider";

const { width } = Dimensions.get("window");

export default function AudioPlayer() {
  const item: any = useLocalSearchParams();
  const router = useRouter();

  const player = useAudioPlayer(item.url ?? "");

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // ✅ Setup background audio FIRST, then play
  useEffect(() => {
    const setupAndPlay = async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,   // ✅ keeps audio alive when screen is off
          interruptionModeIOS: 1,          // DoNotMix
          shouldDuckAndroid: true,
          interruptionModeAndroid: 1,      // DoNotMix
          playThroughEarpieceAndroid: false,
        });
        player.play();
      } catch (error) {
        console.log("Audio setup error:", error);
      }
    };

    setupAndPlay();
  }, [player]);

  // ✅ Sync progress — expo-audio returns SECONDS (not ms)
  useEffect(() => {
    const interval = setInterval(() => {
      if (player) {
        setCurrentTime(player.currentTime ?? 0);   // seconds
        setDuration(player.duration ?? 0);          // seconds
      }
    }, 500);

    return () => clearInterval(interval);
  }, [player]);

  // ✅ Format seconds → "m:ss"
  const formatTime = (seconds: number) => {
    if (!seconds || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <View className="flex-1 bg-slate-950">
      {/* Background blur image */}
      <Image
        source={{ uri: item.posterImg }}
        style={StyleSheet.absoluteFill}
        className="opacity-30"
        blurRadius={60}
      />

      <SafeAreaView className="flex-1 px-8 justify-between pb-12">

        {/* Header */}
        <View className="flex-row justify-between items-center mt-4">
          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-white/10 p-2.5 rounded-full border border-white/10"
          >
            <Ionicons name="chevron-down" size={24} color="white" />
          </TouchableOpacity>

          <Text className="text-white/40 font-bold uppercase tracking-[3px] text-[10px]">
            Now Playing
          </Text>

          <TouchableOpacity className="bg-white/10 p-2.5 rounded-full border border-white/10">
            <Ionicons name="list" size={22} color="white" />
          </TouchableOpacity>
        </View>

        {/* Album Art */}
        <View className="items-center mt-10">
          <Image
            source={{ uri: item.posterImg }}
            style={{ width: width * 0.8, height: width * 0.8, borderRadius: 48 }}
            contentFit="cover"
          />
        </View>

        {/* Track Info + Slider */}
        <View className="mt-6">
          <Text className="text-white text-4xl font-black mb-1" numberOfLines={1}>
            {item.title}
          </Text>

          <Text className="text-blue-400 text-lg font-medium">
            {item.category || "Original Soundtrack"}
          </Text>

          {/* ✅ Progress Slider — values are in seconds */}
          <View className="mt-10">
            <Slider
              style={{ width: "100%", height: 40 }}
              minimumValue={0}
              maximumValue={duration > 0 ? duration : 1}
              value={currentTime}
              onSlidingComplete={(value) => player.seekTo(value)}  // seekTo expects seconds
              minimumTrackTintColor="#3b82f6"
              maximumTrackTintColor="rgba(255,255,255,0.1)"
              thumbTintColor="#ffffff"
            />

            {/* ✅ Time labels — now display correctly */}
            <View className="flex-row justify-between mt-[-5px]">
              <Text className="text-slate-500 text-xs font-bold">
                {formatTime(currentTime)}
              </Text>
              <Text className="text-slate-500 text-xs font-bold">
                {formatTime(duration)}
              </Text>
            </View>
          </View>
        </View>

        {/* Controls */}
        <View className="flex-row justify-between items-center mb-6">
          <TouchableOpacity>
            <Ionicons name="shuffle" size={24} color="#475569" />
          </TouchableOpacity>

          <View className="flex-row items-center space-x-10">

            {/* ✅ Seek back 10 seconds */}
            <TouchableOpacity
              onPress={() => player.seekTo(Math.max(0, player.currentTime - 10))}
            >
              <Ionicons name="play-back" size={36} color="white" />
            </TouchableOpacity>

            {/* Play / Pause */}
            <TouchableOpacity
              onPress={() => player.playing ? player.pause() : player.play()}
              className="w-24 h-24 bg-white rounded-full items-center justify-center shadow-xl"
            >
              <Ionicons
                name={player.playing ? "pause" : "play"}
                size={48}
                color="black"
              />
            </TouchableOpacity>

            {/* ✅ Seek forward 10 seconds */}
            <TouchableOpacity
              onPress={() => player.seekTo(Math.min(duration, player.currentTime + 10))}
            >
              <Ionicons name="play-forward" size={36} color="white" />
            </TouchableOpacity>

          </View>

          <TouchableOpacity>
            <Ionicons name="repeat" size={24} color="#475569" />
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </View>
  );
}