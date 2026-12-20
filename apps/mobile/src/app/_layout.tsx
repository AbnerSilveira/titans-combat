import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import AppTabs from '@/components/app-tabs';
import { Colors } from '@/constants/theme';
import { queryClient } from '@/lib/query-client';

const temaClaro = { ...DefaultTheme, colors: { ...DefaultTheme.colors, primary: Colors.light.primary } };
const temaEscuro = { ...DarkTheme, colors: { ...DarkTheme.colors, primary: Colors.dark.primary } };

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={colorScheme === 'dark' ? temaEscuro : temaClaro}>
        <AppTabs />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
