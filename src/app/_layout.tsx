import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    // Add any custom fonts here
  });
const [appReady, setAppReady] = useState(false);
  useEffect(() => {
    if (loaded || error) {
      setAppReady(true);
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  const onLayoutRootView = useCallback(async () => {
    if (appReady) {
      await SplashScreen.hideAsync();
    }
  }, [appReady]);

  // Step 3: Don't render anything until ready
  if (!appReady) {
    return null;
  }


  return (
     <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
 <Stack screenOptions={{ headerShown: false }}>
    {/* 1. The Hero/Entry Screen */}
    <Stack.Screen name="index" /> 

    {/* 2. The Main Tab Navigation */}
    <Stack.Screen name="(tabs)" />

    {/* 3. The Swipable Modal Player */}
    <Stack.Screen 
      name="player/audio" 
      options={{ 
        presentation: 'modal',
        animation: 'slide_from_bottom',
        gestureEnabled: true, // Allows swiping down to close
      }} 
    />
  </Stack>
     </View>

  );
}