import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from './src/context/AppContext';
import BottomTabs from './src/navigation/BottomTabs';

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <BottomTabs />
      </NavigationContainer>
    </AppProvider>
  );
}
