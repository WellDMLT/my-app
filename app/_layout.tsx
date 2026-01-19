import { Stack, useRouter, useSegments } from 'expo-router';
import { ThemeProvider } from '@/components/ThemeProvider';
import '@/global.css';
import { PortalHost } from '@rn-primitives/portal';
import { useColorScheme } from 'nativewind';
import { StatusBar } from 'react-native';
import { ConvexProvider } from 'convex/react';
import * as SecureStore from "expo-secure-store";
import { useEffect } from 'react';

import { Platform } from 'react-native'
import { ConvexAuthProvider, useAuthActions } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import { Authenticated, Unauthenticated, useConvexAuth } from 'convex/react';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
});

const secureStorage = {
  getItem: SecureStore.getItemAsync,
  setItem: SecureStore.setItemAsync,
  removeItem: SecureStore.deleteItemAsync,
};

function RootLayoutNav() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(tabs)';

    if (!isAuthenticated && inAuthGroup) {
      // Redirect to login if not authenticated and trying to access protected routes
      router.replace('/login');
    } else if (isAuthenticated && !inAuthGroup) {
      // Redirect to tabs if authenticated and on login/register
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, segments, isLoading]);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        {/* <Stack.Screen name="edit-user" options={{
           sheetAllowedDetents: [0.5, 1],
          presentation: 'modal',
       
        }} /> */}
      </Stack>
      <PortalHost />
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <ConvexAuthProvider
        client={convex}
        storage={
          Platform.OS === "android" || Platform.OS === "ios"
            ? secureStorage
            : undefined
        }
      >
        <RootLayoutNav />
      </ConvexAuthProvider>
    </ThemeProvider>
  );
}
