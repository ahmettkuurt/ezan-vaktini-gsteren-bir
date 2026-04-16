import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import QiblaScreen from '../screens/QiblaScreen';
import TasbihScreen from '../screens/TasbihScreen';
import CalendarScreen from '../screens/CalendarScreen';
import HadithScreen from '../screens/HadithScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const icons: Record<string, string> = {
    Vakitler: '🕌',
    Kıble: '🧭',
    Tesbih: '📿',
    Takvim: '📅',
    Ayet: '📖',
  };
  return (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>
      {icons[label] || '•'}
    </Text>
  );
}

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#111128',
          borderTopColor: 'rgba(255,215,0,0.15)',
          height: 65,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: '#FFD700',
        tabBarInactiveTintColor: '#555',
        tabBarIcon: ({ focused }) => (
          <TabIcon label={route.name} focused={focused} />
        ),
      })}
    >
      <Tab.Screen name="Vakitler" component={HomeScreen} />
      <Tab.Screen name="Kıble" component={QiblaScreen} />
      <Tab.Screen name="Tesbih" component={TasbihScreen} />
      <Tab.Screen name="Takvim" component={CalendarScreen} />
      <Tab.Screen name="Ayet" component={HadithScreen} />
    </Tab.Navigator>
  );
}
