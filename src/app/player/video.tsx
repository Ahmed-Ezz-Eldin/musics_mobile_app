import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Slider from "@react-native-community/slider";

const { width } = Dimensions.get("window");

// ✅ Format seconds → "m:ss"
const formatTime = (seconds: number) => {
  if (!seconds || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

export default function VideoPlayer() {
  const item: any = useLocalSearchParams();
  const router = useRouter();

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const [sliderValue, setSliderValue] = useState(0);

  const player = useVideoPlayer(item.url ?? "", (p) => {
    p.loop = true;
    // ✅ Allow background playback
    p.staysActiveInBackground = true;
    p.play();
  });

  // ✅ Sync progress every 500ms
  useEffect(() => {
    const interval = setInterval(() => {
      if (player && !isSeeking) {
        const ct = player.currentTime ?? 0;        // seconds
        const dur = player.duration ?? 0;           // seconds
        setCurrentTime(ct);
        setDuration(dur);
        setSliderValue(ct);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [player, isSeeking]);

  return (
    <View className="flex-1 bg-black">
      {/* Background Ambient Glow */}
      <View className="absolute top-0 left-0 right-0 h-1/2 opacity-20">
        <LinearGradient colors={["#1e40af", "transparent"]} className="flex-1" />
      </View>

      <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="px-6 py-4 flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => router.back()}
            className="overflow-hidden rounded-full"
          >
            <BlurView intensity={30} tint="light" className="p-3">
              <Ionicons name="chevron-down" size={24} color="white" />
            </BlurView>
          </TouchableOpacity>

          <View className="items-center">
            <Text className="text-white/40 font-bold uppercase tracking-[4px] text-[10px]">
              Cinema Mode
            </Text>
          </View>

          <TouchableOpacity className="p-3">
            <Ionicons name="share-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Video Theater */}
        <View className="flex-1 justify-center items-center px-2">
          <View
            className="w-full shadow-2xl shadow-blue-900/50"
            style={{
              borderRadius: 24,
              overflow: "hidden",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.1)",
            }}
          >
            <VideoView
              player={player}
              style={{ width: "100%", height: width * 0.56 }}
              allowsPictureInPicture
              contentFit="cover"
            />
          </View>

          {/* ✅ Progress Bar + Time */}
          <View className="w-full px-2 mt-5">
            <Slider
              style={{ width: "100%", height: 40 }}
              minimumValue={0}
              maximumValue={duration > 0 ? duration : 1}
              value={sliderValue}
              onSlidingStart={() => setIsSeeking(true)}
              onValueChange={(val) => setSliderValue(val)}
              onSlidingComplete={(val) => {
                player.currentTime = val;   // ✅ expo-video uses assignment to seek
                setCurrentTime(val);
                setIsSeeking(false);
              }}
              minimumTrackTintColor="#3b82f6"
              maximumTrackTintColor="rgba(255,255,255,0.12)"
              thumbTintColor="#ffffff"
            />

            {/* ✅ Time labels */}
            <View className="flex-row justify-between mt-[-6px] px-1">
              <Text className="text-slate-500 text-xs font-bold">
                {formatTime(currentTime)}
              </Text>
              <Text className="text-slate-500 text-xs font-bold">
                {formatTime(duration)}
              </Text>
            </View>
          </View>

          {/* ✅ Playback Controls */}
          <View className="flex-row items-center justify-center space-x-10 mt-4">
            {/* Seek back 10s */}
            <TouchableOpacity
              onPress={() => {
                const t = Math.max(0, player.currentTime - 10);
                player.currentTime = t;
                setCurrentTime(t);
                setSliderValue(t);
              }}
            >
              <Ionicons name="play-back" size={32} color="white" />
            </TouchableOpacity>

            {/* Play / Pause */}
            <TouchableOpacity
              onPress={() => (player.playing ? player.pause() : player.play())}
              className="w-20 h-20 bg-white rounded-full items-center justify-center shadow-xl"
            >
              <Ionicons
                name={player.playing ? "pause" : "play"}
                size={40}
                color="black"
              />
            </TouchableOpacity>

            {/* Seek forward 10s */}
            <TouchableOpacity
              onPress={() => {
                const t = Math.min(duration, player.currentTime + 10);
                player.currentTime = t;
                setCurrentTime(t);
                setSliderValue(t);
              }}
            >
              <Ionicons name="play-forward" size={32} color="white" />
            </TouchableOpacity>
          </View>

          {/* Reflection Light */}
          <View className="w-4/5 h-1 bg-blue-500/20 blur-xl mt-4 rounded-full" />
        </View>

        {/* Video Info Panel */}
        <View className="px-8 pb-12">
          <View className="bg-blue-600 self-start px-3 py-1 rounded-full mb-4">
            <Text className="text-white text-[10px] font-black uppercase tracking-widest">
              {item.category || "Premium 4K"}
            </Text>
          </View>

          <Text className="text-white text-4xl font-black mb-3">{item.title}</Text>

          <Text className="text-slate-400 text-lg leading-7 mb-8">
            {item.desc || "Experience this cinematic masterpiece in high definition."}
          </Text>

          {/* Quick Action Controls */}
          <View className="flex-row space-x-4">
            <TouchableOpacity className="flex-1 bg-white py-4 rounded-2xl items-center flex-row justify-center">
              <Ionicons name="download-outline" size={20} color="black" />
              <Text className="text-black font-bold ml-2">Download</Text>
            </TouchableOpacity>

            <TouchableOpacity className="bg-white/10 px-6 py-4 rounded-2xl border border-white/10 items-center justify-center">
              <Ionicons name="heart-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}