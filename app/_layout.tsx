import { Stack } from 'expo-router';
import { ThemeProvider } from '@/components/ThemeProvider';
import '@/global.css';
import { PortalHost } from '@rn-primitives/portal';
import { useColorScheme } from 'nativewind';
import { StatusBar } from 'react-native';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export default function RootLayout() {
  // const { colorScheme } = useColorScheme();

  return (
    <ThemeProvider>
      {/* <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} /> */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
      <PortalHost />
    </ThemeProvider>
  );
}
