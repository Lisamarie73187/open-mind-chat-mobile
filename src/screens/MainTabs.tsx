import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import HomeScreen from './HomeScreen';
import Chat from './Chat';
import Mood from './Mood';
import Journal from './Journal';

const Tab = createBottomTabNavigator();

const ICONS: Record<string, string> = {
  HomeScreen: 'home-outline',
  Chat: 'chatbox-ellipses-outline',
  Mood: 'heart-outline',
  Journal: 'book-outline',
};

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="HomeScreen"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#564fbc',
        tabBarInactiveTintColor: 'grey',
        tabBarIcon: ({ color, size }) => (
          <Icon name={ICONS[route.name] ?? 'ellipse-outline'} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="HomeScreen" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="Chat" component={Chat} options={{ title: 'Chat' }} />
      <Tab.Screen name="Mood" component={Mood} options={{ title: 'Mood' }} />
      <Tab.Screen name="Journal" component={Journal} options={{ title: 'Journal' }} />
    </Tab.Navigator>
  );
};

export default MainTabs;
