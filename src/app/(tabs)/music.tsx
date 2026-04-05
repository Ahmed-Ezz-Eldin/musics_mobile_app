import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image"; // Better performance than standard Image
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { FlatList, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { musicData } from "../data/music";

export default function MusicScreen() {
  // Extracting a "Featured" item for the top header
  const featured = musicData[0];

  const renderHeader = () => (
    <View className="mb-8">
      <Text className="text-white text-4xl font-black mb-6 tracking-tighter">
        Discover
      </Text>
      
      {/* Featured Artist Card */}
      <TouchableOpacity 
        activeOpacity={0.9}
        onPress={() => router.push({ pathname: "/player/audio", params: featured })}
        className="relative h-56 rounded-[40px] overflow-hidden border border-white/10"
      >
        <Image 
          source={{ uri: featured.posterImg }} 
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
        />
        <LinearGradient
          colors={["transparent", "rgba(15, 23, 42, 0.9)"]}
          className="absolute inset-0 p-6 justify-end"
        >
          <View className="bg-blue-500 self-start px-3 py-1 rounded-full mb-2">
            <Text className="text-white text-[10px] font-bold uppercase tracking-wider">New Release</Text>
          </View>
          <Text className="text-white text-3xl font-bold">{featured.title}</Text>
          <Text className="text-slate-300 text-sm">Featured track of the week</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Quick Category Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-8 flex-row">
        {["All", "Relax", "Workout", "Focus", "Party"].map((cat, i) => (
          <TouchableOpacity 
            key={cat} 
            className={`mr-3 px-6 py-2.5 rounded-full border ${i === 0 ? 'bg-blue-600 border-blue-500' : 'bg-white/5 border-white/10'}`}
          >
            <Text className={`font-bold ${i === 0 ? 'text-white' : 'text-slate-400'}`}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <LinearGradient colors={["#020617", "#0f172a", "#000000"]} className="flex-1">
      <SafeAreaView edges={["top", "bottom"]} className="flex-1">
        <FlatList
        data={musicData}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 60, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push({ pathname: "/player/audio", params: item })}
            className="flex-row items-center mb-5 bg-white/5 p-3 rounded-[28px] border border-white/5"
          >
            <Image
              source={{ uri: item.posterImg }}
              style={{ width: 64, height: 64, borderRadius: 20 }}
              contentFit="cover"
              transition={200}
            />
            <View className="ml-4 flex-1">
              <Text className="text-white text-lg font-bold" numberOfLines={1}>{item.title}</Text>
              <Text className="text-slate-500 text-xs mt-0.5" numberOfLines={1}>{item.category || "Single"}</Text>
            </View>
            <View className="bg-white/10 p-2.5 rounded-full">
               <Ionicons name="play" size={18} color="white" />
            </View>
          </TouchableOpacity>
        )}
      />
      </SafeAreaView>
    </LinearGradient>
  );
}