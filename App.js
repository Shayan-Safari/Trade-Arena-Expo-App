import * as React from 'react';
import { View, Text, Button } from 'react-native';
import { useState, useCallback, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';import AsyncStorage from '@react-native-async-storage/async-storage';


import styles from './components/Style';
import Launchpad from './components/Launchpad';
import Deals from './components/Deals';
import FullScreen from './components/FullScreen';
import Account from './components/Account';
import Like from './components/Like';
import Subscription from './components/Subscription';
import Post from './components/Post';
import Xbox from './components/Xbox';
import PlayStation from './components/PlayStation';
import Tutorial from './components/Tutorial';


//********************* */ Stacks Navigator (Launch-Pad Container)*****************
const HomeStack = createStackNavigator();
const HomeStackScreen = () => (
  <HomeStack.Navigator>

    <HomeStack.Screen 
    name="Launchpad" 
    component={Launchpad}
    options={{ headerShown: false }} 
    />

    <HomeStack.Screen 
    name="Xbox"
    title= "Xbox Games" 
    component={Xbox} 
    />
    
    <HomeStack.Screen
    name="PlayStation"
    title= "PlayStation Games" 
    component={PlayStation} 
    />

    <HomeStack.Screen
    name="Deals"
    component={Deals} 
    />

    <HomeStack.Screen
    name="Subscription"
    component={Subscription} 
    />

    <HomeStack.Screen
    name="FullScreen"
    component={FullScreen} 
    />

  </HomeStack.Navigator>
);
//********************* */ Launch-Pad finish******************************************
//********************* */ Launch-Pad finish******************************************



//********************* */ Stacks Navigator (Deals Container)*****************
const DealStack = createStackNavigator();
const DealStackScreen = () => (
  <DealStack.Navigator>

    <DealStack.Screen 
    name="Deals" 
    component={Deals} 
    options={{ headerShown: false }} 
    />

    <DealStack.Screen 
    name="FullScreen" 
    component={FullScreen} 
    />

  </DealStack.Navigator>
);
//********************* */ Deals finish******************************************
//********************* */ Deals finish******************************************


//********************* */ Stacks Navigator (Like Container)*****************
const LikeStack = createStackNavigator();
const LikeStackScreen = () => (
  <LikeStack.Navigator>

    <LikeStack.Screen 
    name="Like" 
    component={Like} 
    options={{ headerShown: false }} 
    />

    <LikeStack.Screen 
    name="FullScreen" 
    component={FullScreen} 
    />

  </LikeStack.Navigator>
);
//********************* */ Like finish******************************************
//********************* */ Like finish******************************************

//********************* */ Stacks Navigator (Account Container)*****************
const SubscribeStack = createStackNavigator();
const SubscribeStackScreen = () => (
  <SubscribeStack.Navigator>

    <SubscribeStack.Screen 
    name="Account" 
    component={Account} 
    options={{ headerShown: false }} 
    />

    <SubscribeStack.Screen 
    name="Subscription" 
    component={Subscription} 
    options={{ headerShown: false }} 
    />

    <SubscribeStack.Screen 
    name="Post" 
    component={Post} 
    options={{ headerShown: true }} 
    />

    <SubscribeStack.Screen 
    name="FullScreen" 
    component={FullScreen} 
    />

  </SubscribeStack.Navigator>
);
//********************* */ Account finish******************************************
//********************* */ Account finish******************************************




//********************* */ Bottom Tab Navigator ***
const Tab = createBottomTabNavigator();
//********************* */ Main Application ************************************
const App = () => {
    const [showTutorial, setShowTutorial] = useState(true);  

  useEffect(() => {
    const checkTutorialStatus = async () => {
      try {
        const hasSeenTutorial = await AsyncStorage.getItem('hasSeenTutorial');
        if (hasSeenTutorial === 'true') {
          setShowTutorial(false); 
        }
      } catch (error) {
        console.log("Error checking tutorial status:", error);
      }
    };

    checkTutorialStatus();
  }, []);

  const hideTutorial = async () => {
    console.log('Tutorial closed'); // Add this line to check if the function is being called
    try {
      await AsyncStorage.setItem('hasSeenTutorial', 'true');
      setShowTutorial(false); // This hides the tutorial
    } catch (error) {
      console.log("Error saving tutorial status:", error);
    }
  };


    return (

      <NavigationContainer>

        {showTutorial ? (
        <Tutorial onClose={hideTutorial} />
      ) : (
        <Tab.Navigator screenOptions={{tabBarStyle: styles.barStyle}} >

          <Tab.Screen 
          name="Launch-Pad" 
          component={HomeStackScreen} 
          options={{ 
            headerShown: false,
            tabBarLabel: 'Launch-Pad',
            tabBarLabelStyle: styles.tabBarLabel,
            tabBarIcon: ({ color }) => (
                  <View style={styles.tabBarIcon}>
                    <MaterialCommunityIcons 
                    name="diving-helmet" 
                    color={'black'} 
                    size={40} 
                    style= {styles.tabBarIcon}
                    />
                  </View>
                ),
          }}
          />
          
          <Tab.Screen 
          name="Deals" 
          component={DealStackScreen} 
          options={{ 
            headerShown: false,
            tabBarLabel: 'Deals',
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarIcon: ({ color }) => (
                  <View style={styles.tabBarIcon}>
                    <MaterialCommunityIcons 
                    name="broadcast" 
                    color={'gold'} 
                    size={38} 
                    style= {styles.tabBarIcon}
                    />
                  </View>
                ),
          }} 
          />

          <Tab.Screen 
          name="Like" 
          component={LikeStackScreen} 
          options={{ 
            headerShown: false,
            tabBarLabel: 'Favorites',
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarIcon: ({ color }) => (
                  <View style={styles.tabBarIcon}>
                    <MaterialCommunityIcons 
                    name="cards-heart-outline" 
                    color={'whitesmoke'} 
                    size={35} 
                    style= {styles.tabBarIcon}
                    />
                  </View>
                ),
          }} 
          />
          
          <Tab.Screen 
          name="Subscription" 
          component={SubscribeStackScreen} 
          options={{ 
            headerShown: false,
            tabBarLabel: 'Account',
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarIcon: ({ color }) => (
                  <View style={styles.tabBarIcon}>
                    <MaterialCommunityIcons 
                    name="account-cog" 
                    color={'gold'} 
                    size={40} 
                    style= {styles.tabBarIcon}
                    />
                  </View>
                ),
          }} 
          />

        </Tab.Navigator>
      )}
      </NavigationContainer>
    );
};



export default App;
