// ThemeProvider.tsx
import { useColorScheme } from 'nativewind';
import { View } from 'react-native';
import { lightTheme, darkTheme } from '@/theme';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeProviderProps {
  children: React.ReactNode;
}

const THEME_STORAGE_KEY = '@app_theme';

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { colorScheme, setColorScheme } = useColorScheme();

  // Carregar tema salvo ao iniciar o app
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
          setColorScheme(savedTheme);
        }
      } catch (error) {
        console.error('Erro ao carregar tema:', error);
      }
    };

    loadTheme();
  }, []);

  const themeVars = colorScheme === 'dark' ? darkTheme : lightTheme;

  return (
      <View style={themeVars} className={`${colorScheme} flex-1 bg-background`}>
        {children}
      </View>
  );
}
