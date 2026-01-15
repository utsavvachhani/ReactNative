import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { BookmarkProvider } from '@/context/BookmarkContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  // Force dark theme
  const colorScheme = 'dark';

  return (
    <BookmarkProvider>
      <ThemeProvider value={DarkTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="user/[username]"
            options={{
              title: 'User Details',
              headerStyle: {
                backgroundColor: '#1E293B',
              },
              headerTintColor: '#E5E7EB',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          />
        </Stack>
        <StatusBar style="light" />
      </ThemeProvider>
    </BookmarkProvider>
  );
}
