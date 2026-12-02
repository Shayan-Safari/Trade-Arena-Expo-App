import { Text, View, StyleSheet, Image, ImageBackground, Pressable, Animated, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRef, useEffect } from 'react';
import styles from './Style';

export default function Launchpad() {

  const navigation = useNavigation(); 
  const scaleAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnimation, {
          toValue: 1.16,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnimation, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const instagram = () => {
    console.log('Jump to INTAGRAM');
    alert('You will be directed to INSTAGRAM');
  };

  const twitter = () => {
    console.log('Jump to X');
    alert('You will be directed to Twitter known as X');
  };

  const facebook = () => {
    console.log('Jump to FACEBOOK');
    alert('You will be directed to FACEBOOK');
  };

  const twitch = () => {
    console.log('Jump to TWITCH');
    alert('You will be directed to TWITCH');
  };


  return (

    <ImageBackground 
    source={require('../assets/background11.png')} 
    style={styles.background} 
    resizeMode='cover'
    >

      <View style={styles.launchPadContainer}>

        <View style={styles.logoContainer}>

          <Pressable onPress={() => navigation.navigate('Xbox')}>
            <Animated.Image 
            style={ [ styles.logoXbox, { transform: [{scale: scaleAnimation}] } ] } 
            source={require('../assets/logo2.png')}
            />
          </Pressable>

          <Pressable onPress={() => navigation.navigate('PlayStation')}>
            <Animated.Image 
            style={ [ styles.logoPs, { transform: [{scale: scaleAnimation}] } ] } 
            source={require('../assets/logo3.png')}
            />
          </Pressable>

        </View>

        <Pressable onPress={() => navigation.navigate('Deals')}>
          <Animated.Text 
          style={ [ styles.header, {transform: [{scale: scaleAnimation}]} ] }>
            Trade Arena
          </Animated.Text>
        </Pressable>

        <Pressable onPress={() => navigation.navigate('Subscription')}>
          <Text style={styles.inLine}>
            Join the Gaming Community at 
          </Text>
        </Pressable>

        <View style={styles.logoContainerBottom}>
          <Pressable onPress={instagram}>
            <Animated.Image 
            style={ [ styles.socialLogo, { transform: [{scale: scaleAnimation}] } ] }
            source={require('../assets/logo5.png')}
            />
          </Pressable>
          
          <Pressable onPress={twitter}>
            <Animated.Image
            style={ [ styles.socialLogo, { transform: [{scale: scaleAnimation}] } ] }
            source={require('../assets/logo4.png')}
            />
          </Pressable>
          
          <Pressable onPress={facebook}>
            <Animated.Image 
            style={ [ styles.socialLogo, { transform: [{scale: scaleAnimation}] } ] } 
            source={require('../assets/logo6.png')}
            />
          </Pressable>
          
          <Pressable onPress={twitch}>
            <Animated.Image 
            style={ [ styles.socialLogo, { transform: [{scale: scaleAnimation}] } ] } 
            source={require('../assets/logo7.png')}
            />
          </Pressable>
        </View>
      
      </View>
    
    </ImageBackground>
  );
}

