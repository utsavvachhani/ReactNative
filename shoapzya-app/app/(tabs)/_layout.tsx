import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';
import { Home, Search, Heart, User } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';

export default function TabLayout() {
  const { colorScheme } = useTheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#E8305E',
        tabBarInactiveTintColor: isDark ? '#475569' : '#94A3B8',
        headerShown: false,
        tabBarStyle: {
          borderTopWidth: isDark ? 1 : 0,
          borderTopColor: isDark ? '#22181A' : 'transparent',
          elevation: 20,
          height: Platform.OS === 'ios' ? 95 : 75,
          paddingBottom: Platform.OS === 'ios' ? 32 : 15,
          paddingTop: 12,
          backgroundColor: isDark ? '#12080A' : '#FFFFFF',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          borderTopRightRadius: 32,
          borderTopLeftRadius: 32,
          shadowColor: isDark ? '#000' : '#000',
          shadowOffset: { width: 0, height: -10 },
          shadowOpacity: isDark ? 0.3 : 0.05,
          shadowRadius: 20,
        },
        tabBarLabelStyle: {
          fontFamily: 'Outfit_700Bold',
          fontSize: 10,
          marginTop: 4,
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home {...{ size: 24, color } as any} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Search {...{ size: 24, color } as any} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color }) => <Heart {...{ size: 24, color } as any} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User {...{ size: 24, color } as any} />,
        }}
      />
    </Tabs>
  );
}
