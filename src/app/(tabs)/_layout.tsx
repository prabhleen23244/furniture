import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Platform, SafeAreaView } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialIcons, FontAwesome, AntDesign } from '@expo/vector-icons';

const RootLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIconStyle: styles.tabIcon,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '',
          header: () => (
            <SafeAreaView style={styles.headerContainer}>
              <View style={styles.header}>
                {/* Left: Menu */}
                <TouchableOpacity style={styles.leftIcon} onPress={() => alert('Menu pressed')}>
                  <Ionicons name="menu" size={28} color="black" />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Furniture</Text>


                <View style={styles.rightIcons}>
                  <TouchableOpacity onPress={() => alert('Search pressed')} style={styles.iconButton}>
                    <Ionicons name="search" size={24} color="black" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => alert('Add pressed')} style={styles.iconButton}>
                    <AntDesign name="shopping" size={24} color="black" />
                  </TouchableOpacity>
                </View>
              </View>
            </SafeAreaView>
          ),
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="categories"
        options={{
          title: 'Categories',
          tabBarIcon: ({ color, size }) => <MaterialIcons name="category" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="favourite"
        options={{
          title: 'Favourites',
          tabBarIcon: ({ color, size }) => <FontAwesome name="heart-o" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
};

export default RootLayout;

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
    marginTop:20
  },
  leftIcon: {
    width: 40,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  rightIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 15,
  },
  tabBar: {
    backgroundColor: '#fff',
    height: Platform.OS === 'ios' ? 65 : 60,
    paddingBottom: Platform.OS === 'ios' ? 10 : 5,
  },
  tabLabel: {
    fontSize: 12,
    marginBottom: 5,
  },
  tabIcon: {
    marginBottom: 2,
  },
});
