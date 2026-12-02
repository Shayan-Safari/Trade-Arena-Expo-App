import { Text, TextInput, View, StyleSheet, Image, Button, ImageBackground, ScrollView, Pressable, Alert, Easing, Animated, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';
import { Card } from 'react-native-paper';
import styles from './Style';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function Account() {

  const testUser = {
    email: "shayan@gmail.com",
    password: "herts2025",
  };


  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userData, setUserData] = useState({});
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [signUpHeight] = useState(new Animated.Value(0));
  const [loginHeight] = useState(new Animated.Value(0));
  const [showSignUp, setShowSignUp] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const toggleSignUp = () => {
    const toValue = showSignUp ? 0 : 1;
    setShowSignUp(!showSignUp);
    Animated.timing(signUpHeight, {
      toValue,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false,
    }).start();
  };


  const toggleLogin = () => {
    const toValue = showLogin ? 0 : 1;
    setShowLogin(!showLogin);
    Animated.timing(loginHeight, {
      toValue,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false,
    }).start();
  };
  
  const signUpAnimatedStyle = {
    height: signUpHeight.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 400], // adjust to form content height
    }),
    opacity: signUpHeight,
    overflow: 'hidden',
  };

  const loginAnimatedStyle = {
    height: loginHeight.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 200], // adjust to form content height
    }),
    opacity: loginHeight,
    overflow: 'hidden',
  };

  useEffect( () => {
    const firstLoad = async () => {
      try{
        const savedName = await AsyncStorage.getItem("@name");
        setName(savedName);

        const savedSurname = await AsyncStorage.getItem("@surname");
        setSurname(savedSurname);

        const savedEmail = await AsyncStorage.getItem("@email");
        setEmail(savedEmail);

        const savedPassword = await AsyncStorage.getItem("@password");
        setPassword(savedPassword);

        const savedConfirmPassword = await AsyncStorage.getItem("@confirmpassword");
        setConfirmPassword(savedConfirmPassword);
      }catch(e){
        console.log(e);
      }
    };
    firstLoad();
  } , []);

  const saveUser = async () => {
    try{
      console.log("Button Pressed");
      if (!name || !surname || !email || !password || !confirmPassword) {
        Alert.alert("Missing Info", "Please fill out all fields.");
        return;
      }

      if (password !== confirmPassword) {
        Alert.alert("Error", "Passwords do not match.");
        return;
      }
      await AsyncStorage.setItem("@name", name);
      await AsyncStorage.setItem("@surname", surname);
      await AsyncStorage.setItem("@email", email);
      await AsyncStorage.setItem("@password", password);
      await AsyncStorage.setItem("@confirmpassword", confirmPassword);

      Alert.alert("Success", "User info saved!");
    }catch(e){
      console.log(e);
      Alert.alert("Error", "Failed to save user info.");
    }
    Keyboard.dismiss();
  };

  const fetchAllUserData = async () => {
    try {
      const keys = ['@name', '@surname', '@email', '@password', '@confirmpassword'];
      const data = await AsyncStorage.multiGet(keys);

      const formattedData = {};
      data.forEach(([key, value]) => {
        if (key && value !== null) {
          formattedData[key] = value;
        }
      });

      console.log("Fetched user data:", formattedData);
      setUserData(formattedData); // 👈 Save it to component state
      } catch (e) {
        console.log('Error fetching data:', e);
      }
    };


  const clearUserData = async () => {
    try {
        await AsyncStorage.multiRemove([
          '@name',
          '@surname',
          '@email',
          '@password',
          '@confirmpassword',
        ]);
        console.log("User data cleared.");
        Alert.alert('Data Cleared', 'All user data has been deleted.');

        // Optionally, reset input fields too
        setName('');
        setSurname('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      } catch (e) {
        console.log("Error clearing user data:", e);
        Alert.alert('Error', 'Failed to clear user data.');
      }
    };


  return (
    
    <ImageBackground 
    source={require('../assets/background12.png')} 
    style={styles.background} 
    resizeMode='cover'
    >
    <View contentContainerStyle={styles.accountContainer}>

      <Card style={styles.formContainer}>
          <Pressable onPress={toggleSignUp}>
            <Text style={styles.bigText}>
              {showSignUp ? '− ' : '+ '}Create an account
            </Text>
          </Pressable>

        <Animated.View style={signUpAnimatedStyle}>
          
              <View style={styles.form}>

                <TextInput
                  style={styles.formText}
                  placeholder= "Enter your first Name"
                  value={name}
                  onChangeText= {setName}
                />

                <TextInput
                  style={styles.formText}
                  placeholder= "Enter your Surname"
                  value={surname}
                  onChangeText= {setSurname}
                />

                <TextInput
                  style={styles.formText}
                  placeholder= "Enter your Email"
                  keyboardType="email-address"
                  value={email}
                  onChangeText= {setEmail}
                />

                <TextInput
                  style={styles.formText}
                  placeholder= "Create a Password"
                  secureTextEntry
                  value={password}
                  onChangeText= {setPassword}
                />

                <TextInput
                  style={styles.formText}
                  placeholder= "Confirm the Password"
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText= {setConfirmPassword}
                />

                <View style= {styles.button}>
                  <Button title="Sign Up"onPress={saveUser} />
                </View>

                <View style= {styles.button}>
                <Button title="Clear the form" color="grey" onPress={clearUserData}/>
                </View>
                
                <View style= {styles.button}>
                  <Button title="Debug: Log Saved User" onPress={fetchAllUserData}/>
                </View>

              </View>
        </Animated.View>          
      </Card>


      <Card style={styles.formContainer}>
          <Pressable onPress={toggleLogin}>
            <Text style={styles.bigText}>
              {showSignUp ? '− ' : '+ '}Log in Here
            </Text>
          </Pressable>

        <Animated.View style={loginAnimatedStyle}>
          
              <View style={styles.form}>    

                <TextInput
                  style={styles.formText}
                  placeholder="Email"
                  keyboardType="email-address"
                  value={loginEmail}
                  onChangeText={setLoginEmail}
                />

                <TextInput
                  style={styles.formText}
                  placeholder="Password"
                  secureTextEntry
                  value={loginPassword}
                  onChangeText={setLoginPassword}
                />
                
                <View style= {styles.button}>
                <Button 
                  title="Log In"
                  onPress={() => {
                    if (loginEmail === testUser.email && loginPassword === testUser.password) {
                      Alert.alert("Login Successful");
                      navigation.navigate('Subscription');
                    } else {
                      Alert.alert("Login Failed", "Incorrect email or password.");
                    }
                  }} 
                />

                </View>  
              </View>  
          
        </Animated.View>      
      </Card>

    </View>
    </ImageBackground>

  );
}


