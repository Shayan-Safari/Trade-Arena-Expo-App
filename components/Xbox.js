import React from 'react';
import {View, Text, StyleSheet, ScrollView, Pressable, Modal} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import styles from './Style';
import GameCard from './Gamecard';
import {data} from './GameData';

export default function Xbox( {navigation} ) {

  const xboxGames = data.filter( (games) => games.platform == 'XBOX' );
  const [games, setGames] = useState(xboxGames);
  const [showFilter, setShowFilter] = useState(false);
  const [ratingFilter, setRatingFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('');

  const filtered = () => {
  const filteredGames = xboxGames.filter((game) => {
    const matchesRating = ratingFilter ? game.rating >= ratingFilter : true;
    return matchesRating;
  });

  // Apply sorting
  if (sortOrder === 'low') {
    filteredGames.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high') {
    filteredGames.sort((a, b) => b.price - a.price);
  }

  setGames(filteredGames);
  setShowFilter(false);
};

  const cancelFilter = () => {
    setRatingFilter('');
    setSortOrder('');
    setGames(xboxGames); // Reset to PS5-only games
    setShowFilter(false);
  };
  
    
  return (

    
    <ScrollView contentContainerStyle={styles.dealsContainer}>

      <View style={styles.filter}>
        <Pressable onPress={() => setShowFilter(true)}>
          <Text style={styles.filterText}>Add Filters</Text>
        </Pressable>
        
        <Pressable onPress={() => setShowFilter(true)}>
          <FontAwesome name="sliders" size={20} color="black" />
        </Pressable>
      </View>

      { 
      games.map((x, idx) => 
      <GameCard
      key= {idx}
      idx= {idx}
      game= {x.game}
      seller= {x.seller}
      platform= {x.platform}
      rating= {x.rating}
      price= {x.price}
      image= {x.image}
      description= {x.description}
      navigation= {navigation}
      />
      ) 
      }

      <Modal visible={showFilter} animationType="slide" transparent={true}>
        <View style={styles.modalView}>

          <Text style={styles.modalTitle}>Filter Deals</Text>
          
      
            <Text style={styles.modalLabel}>Ratings:</Text>
            <View style={styles.filterRow}>
                <Pressable
          style={[styles.filterOption, ratingFilter === 4 && styles.selectedFilter]} 
                onPress={() => setRatingFilter(ratingFilter === 4 ? '' : 4)}
                >
                  <Text>Above 4</Text>
                </Pressable>

                <Pressable 
          style={[styles.filterOption, ratingFilter === 3 && styles.selectedFilter]}
                onPress={() => setRatingFilter(ratingFilter === 3 ? '' : 3)}
                >
                  <Text>Above 3</Text>
                </Pressable>

                <Pressable
          style={[styles.filterOption, ratingFilter === 2 && styles.selectedFilter]} 
                onPress={() => setRatingFilter(ratingFilter === 2 ? '' : 2)}
                >
                  <Text>Above 2</Text>
                </Pressable>
            </View>

            <Text style={styles.modalLabel}>Sort by Price:</Text>
            <View style={styles.filterRow}>
              <Pressable
          style={[styles.filterOption, sortOrder === 'low' && styles.selectedFilter]}
                onPress={() => setSortOrder(sortOrder === 'low' ? '' : 'low')}
              >
                <Text>Low to High</Text>
              </Pressable>

              <Pressable
          style={[styles.filterOption, sortOrder === 'high' && styles.selectedFilter]}
                onPress={() => setSortOrder(sortOrder === 'high' ? '' : 'high')}
              >
                <Text>High to Low</Text>
              </Pressable>
            </View>

            <Pressable style= {styles.filterButton} onPress={filtered}>
                  <Text>Apply Filters</Text>
            </Pressable>

            <Pressable style= {styles.filterButton} onPress={cancelFilter}>
                  <Text>Cancel All Filters</Text>
            </Pressable>

        </View>
      </Modal> 


    </ScrollView>

    
  );
}