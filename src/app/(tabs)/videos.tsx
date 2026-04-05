import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { videoData } from "../data/videos";

export default function VideosScreen() {
  return (
    <LinearGradient colors={["#020617", "#0f172a", "#000000"]} className="flex-1">
    <SafeAreaView edges={["top", "bottom"]} className="flex-1">
 <FlatList
        data={videoData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 60, paddingBottom: 120 }}
        ListHeaderComponent={() => (
          <View className="mb-8">
            <Text className="text-white text-4xl font-black tracking-tighter">Cinema</Text>
            <Text className="text-slate-500 text-lg mt-1 font-medium">Watch premium content</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              router.push({
                pathname: "/player/video",
                params: item,
              })
            }
            className="mb-10"
          >
            {/* Video Thumbnail Container */}
            <View className="relative shadow-2xl shadow-black">
              <Image
                source={{ uri: item.posterImg }}
                style={{ width: '100%', height: 210, borderRadius: 32 }}
                contentFit="cover"
                transition={300}
              />
              
              {/* Play Button Overlay */}
              <View className="absolute inset-0 items-center justify-center bg-black/10 rounded-[32px]">
                <BlurView intensity={20} tint="light" className="p-4 rounded-full border border-white/20">
                  <Ionicons name="play" size={32} color="white" className="ml-1" />
                </BlurView>
              </View>

              {/* Category Badge */}

            </View>

            {/* Video Info */}
            <View className="mt-4 px-2">
              <View className="flex-row justify-between items-start">
                <View className="flex-1">
                  <Text className="text-white text-2xl font-bold" numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text className="text-slate-400 text-sm mt-1 leading-5" numberOfLines={2}>
                    {item.desc}
                  </Text>
                </View>
                <TouchableOpacity className="ml-4 mt-1">
                  <Ionicons name="ellipsis-vertical" size={20} color="#64748b" />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
     
    </LinearGradient>
  );
}