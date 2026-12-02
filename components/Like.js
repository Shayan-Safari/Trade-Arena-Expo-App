import { Text, View, Pressable, ScrollView } from 'react-native';
import React, { useState, useEffect, useCallback  } from 'react';
import { useNavigation, useFocusEffect  } from '@react-navigation/native';
import { Card } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GameCard from './Gamecard';
import styles from './Style';

export default function Like() {
  const [favorites, setFavorites] = useState([]);
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      const loadFavorites = async () => {
        try {
          const favs = await AsyncStorage.getItem('favorites');
          if (favs) {
            setFavorites(JSON.parse(favs));
          } else {
            setFavorites([]); // ensure reset if storage is empty
          }
        } catch (e) {
          console.log('Error loading favorites:', e);
        }
      };

      loadFavorites();

      // Optional cleanup function
      return () => {};
    }, [])
  );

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
    <ScrollView contentContainerStyle={styles.dealsContainer}>
      
        <Text style={styles.formText}>Your Favorite Games</Text>

        {favorites.length === 0 ? (
          <Text style={{ marginTop: 10 }}>No favorites yet. Go like some games!</Text>
        ) : (
          favorites.map((item, idx) => (
            
            <GameCard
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
      
    </ScrollView>
  );
}
