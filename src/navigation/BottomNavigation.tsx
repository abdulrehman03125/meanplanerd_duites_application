import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  Ionicons,
  AntDesign,
  MaterialCommunityIcons,
  FontAwesome,
} from '@expo/vector-icons';
import ChatScreen from '@screens/authentication/ChatScreen';
import HomeScreen from '@screens/authentication/HomeScreen';
import MilestoneScreen from '@screens/authentication/MilestoneScreen';
import GroceryListScreen from '@screens/authentication/GroceryListScreen';
import { BottomTabParamList } from './types';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // hide top header
        tabBarShowLabel: true, // show labels
        tabBarActiveTintColor: '#0733f7ff',
        tabBarInactiveTintColor: '#000000ff',
      }}
    >
      <Tab.Screen
        options={{
          tabBarLabel: 'Today',
          tabBarIcon: () => <AntDesign name="home" size={24} color="black" />,
        }}
        name="HomeScreen"
        component={HomeScreen}
      />
      <Tab.Screen
        options={{
          tabBarLabel: 'Meal Plan',
          tabBarIcon: () => (
            <AntDesign name="calendar" size={24} color="black" />
          ),
        }}
        name="MilestoneScreen"
        component={MilestoneScreen}
      />
      <Tab.Screen
        options={{
          tabBarLabel: 'Chat',
          tabBarIcon: () => (
            <MaterialCommunityIcons
              name="message-text-clock"
              size={24}
              color="black"
            />
          ),
        }}
        name="ChatScreen"
        component={ChatScreen}
      />
    </Tab.Navigator>
  );
};
