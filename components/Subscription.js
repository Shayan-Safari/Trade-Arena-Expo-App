import { Animated, Text, View, Pressable, ScrollView } from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Card } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GameCard from './Gamecard';
import MiniGameCard from './MiniGameCard';
import {data} from './GameData';
import styles from './Style';

export default function Subscription() {

  baseScale = new Animated.Value(1);
  pinchScale = new Animated.Value(1);
  scale = Animated.multiply(this.baseScale, this.pinchScale);

  useFocusEffect(
  useCallback(() => {
    const loadFavorites = async () => {
      try {
        const favs = await AsyncStorage.getItem('favorites');
          if (favs) {
            setFavorites(JSON.parse(favs));
          }
        } catch (e) {
          console.log('Error loading favorites:', e);
        }
      };

      loadFavorites();
    }, [])
  );

  Animated.timing(pinchScale, {
    toValue: 1.06,
    duration: 3500,
    useNativeDriver: true, 
  }).start();

  const [favorites, setFavorites] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const favs = await AsyncStorage.getItem('favorites');
        if (favs) {
          setFavorites(JSON.parse(favs));
        }
      } catch (e) {
        console.log('Error loading favorites:', e);
      }
    };

    loadFavorites();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.subscriptionContainer}>

      <Animated.View 
        style={[styles.animatedContainer, 
                {transform: [{perspective:0.5}, {scale: this.scale}]}]
              }
      >
        <Pressable onPress={
          () => navigation.navigate('Post', { games: data, setGames: setFavorites })
        }>
          <Text style={styles.bigText}>Post a Game in Arena</Text>
        </Pressable>
      </Animated.View>

      
      <Animated.View 
        style={[styles.animatedContainer, 
                {transform: [{perspective:0.5}, {scale: this.scale}]}]
              }
      >
      <Card style={styles.animatedContainer}>
        <Text style={styles.animatedText}>Your Favorite Games</Text>

        {favorites.length === 0 ? (
          <Text style={{ marginTop: 10 }}>No favorites yet. Go like some games!</Text>
        ) : (
          favorites.map((item, idx) => (
            <MiniGameCard
              key={idx}
              idx={item.idx}
              game={item.game}
              seller={item.seller}
              platform={item.platform}
              rating={item.rating}
              price={item.price}
              description={item.description}
              image={item.image}
              fullscreen={false}
            />
          ))
        )}
      </Card>
      </Animated.View>
  
    </ScrollView>
  );
}
