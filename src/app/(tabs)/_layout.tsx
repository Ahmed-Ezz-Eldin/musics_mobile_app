import { Ionicons } from "@expo/vector-icons";
import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationEventMap,
  MaterialTopTabNavigationOptions,
} from "@react-navigation/material-top-tabs";
import { ParamListBase, TabNavigationState } from "@react-navigation/native";
import { withLayoutContext } from "expo-router";
import { View } from "react-native";

const { Navigator } = createMaterialTopTabNavigator();

const MaterialBottomSwipeTabs = withLayoutContext<
  MaterialTopTabNavigationOptions,
  typeof Navigator,
  TabNavigationState<ParamListBase>,
  MaterialTopTabNavigationEventMap
>(Navigator);

export default function TabsLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: "#020617" }}>
      <MaterialBottomSwipeTabs
  screenOptions={{
          swipeEnabled: true,
          animationEnabled: true,

          tabBarStyle: {
            position: "absolute",
            bottom: 10,
            left: 20, // Optional: Added margin for a "floating" look
            right: 20, 
            
            backgroundColor: "#0f172a",
            height: 70,

            // ✅ REMOVE ALL BORDERS
            borderTopWidth: 0,
            borderBottomWidth: 0,
            borderWidth: 0,
            
            // ✅ REMOVE NATIVE SHADOWS (Android & iOS)
            elevation: 0,
            shadowOpacity: 0,
            
            borderRadius: 20, // Added for a modern premium look
          },

          tabBarActiveTintColor: "#3b82f6",
          tabBarInactiveTintColor: "#64748b",

          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "700",
            textTransform: "capitalize",
          },

          // ✅ Indicator configuration
          tabBarIndicatorStyle: {
            backgroundColor: "#3b82f6",
            height: 3,
            top: 0,
            // If you want to hide the blue line border too:
            // height: 0 
          },

          tabBarShowIcon: true,
        }}
      >
        <MaterialBottomSwipeTabs.Screen
          name="music"
          options={{
            title: "Music",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "musical-notes" : "musical-notes-outline"}
                size={24}
                color={color}
              />
            ),
          }}
        />

        <MaterialBottomSwipeTabs.Screen
          name="videos"
          options={{
            title: "Videos",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "videocam" : "videocam-outline"}
                size={24}
                color={color}
              />
            ),
          }}
        />
      </MaterialBottomSwipeTabs>
    </View>
  );
}
