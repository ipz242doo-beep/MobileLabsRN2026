import React from 'react';
import { View, Text, Image, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';
import HomeScreen from './screens/HomeScreen';
import GalleryScreen from './screens/GalleryScreen';
import ProfileScreen from './screens/ProfileScreen';
const Tab = createMaterialTopTabNavigator();
export default function App() {
  return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F4F8FB' }}>
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl6sKKgDMxhl6pf2f40lCf05Barkc8jdTFow&s' }} style={styles.logo} resizeMode="contain" />
            <Text style={styles.appName}>FirstMobileApp</Text>
          </View>
        </View>
        <NavigationContainer>
          <Tab.Navigator
              screenOptions={({ route }) => ({
                tabBarIcon: ({ color }) => {
                  const icons = { 'Головна': 'home', 'Фотогалерея': 'images', 'Профіль': 'person' };
                  return <Ionicons name={icons[route.name]} size={20} color={color} />;
                },
                tabBarActiveTintColor: '#0F766E',
                tabBarInactiveTintColor: '#64748B',
                tabBarIndicatorStyle: { backgroundColor: '#0F766E', height: 3, borderRadius: 3 },
                tabBarStyle: { backgroundColor: '#F8FAFC' },
                tabBarLabelStyle: { fontSize: 11, fontWeight: '700', textTransform: 'none' },
                tabBarShowIcon: true,
              })}
          >
            <Tab.Screen name="Головна" component={HomeScreen} />
            <Tab.Screen name="Фотогалерея" component={GalleryScreen} />
            <Tab.Screen name="Профіль" component={ProfileScreen} />
          </Tab.Navigator>
        </NavigationContainer>
        <View style={styles.footer}>
          <Text style={styles.footerText}>Довгач Олександр, ІПЗ-24-2, ipz242_doo@student.ztu.edu.ua</Text>
        </View>
      </SafeAreaView>
  );
}
