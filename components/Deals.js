import { Text, View, ScrollView, Pressable, Modal } from 'react-native';
import { useState, useCallback, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';
import styles from './Style';
import GameCard from './Gamecard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { data } from './GameData';

export default function Deals({ navigation }) {

  const [games, setGames] = useState([]); 
  const [showFilter, setShowFilter] = useState(false);
  const [platformFilter, setPlatformFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('');

  useFocusEffect(
    useCallback(() => {
      const loadGames = async () => {
        try {
          const storedGames = await AsyncStorage.getItem('games');
          let gamesList = storedGames ? JSON.parse(storedGames) : [];

          if (gamesList.length === 0) {
            gamesList = data;
            await AsyncStorage.setItem('games', JSON.stringify(data));
          }

          const filteredGames = gamesList.filter((game) => {
            const matchesPlatform = platformFilter ? game.platform.toUpperCase() === platformFilter : true;
            const matchesRating = ratingFilter ? game.rating >= ratingFilter : true;
            return matchesPlatform && matchesRating;
          });

          if (sortOrder === 'low') {
            filteredGames.sort((a, b) => a.price - b.price);
          } else if (sortOrder === 'high') {
            filteredGames.sort((a, b) => b.price - a.price);
          }

          setGames(filteredGames);
        } catch (e) {
          console.log("Failed to load games:", e);
        }
      };

      loadGames();
    }, [platformFilter, ratingFilter, sortOrder])  // Rerun when filters/sort change
  );

  
  const filtered = () => {
    const filteredGames = data.filter((game) => {
      const matchesPlatform = platformFilter ? game.platform.toUpperCase() === platformFilter : true;
      const matchesRating = ratingFilter ? game.rating >= ratingFilter : true;
      return matchesPlatform && matchesRating;
    });

    if (sortOrder === 'low') {
      filteredGames.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high') {
      filteredGames.sort((a, b) => b.price - a.price);
    }

    setGames(filteredGames);
    setShowFilter(false);
  };

  const cancelFilter = () => {
    setPlatformFilter('');
    setRatingFilter('');
    setGames(data); 
    setShowFilter(false);
  };

  const deleteGame = async (idx) => {
    try {
      const updatedGames = games.filter((_, i) => i !== idx);
      setGames(updatedGames); 

      await AsyncStorage.setItem('games', JSON.stringify(updatedGames)); 
    } catch (e) {
      console.log('Failed to delete game:', e);
    }
  };


  

  return (
    <ScrollView contentContainerStyle={styles.dealsContainer}>
      <View style={styles.filter}>

        <View style={styles.selectedFilterContainer}>
          {platformFilter !== '' && <Text>{platformFilter}</Text>}
          {ratingFilter !== '' && <Text>{`Above ${ratingFilter}`}</Text>}
          {sortOrder !== '' && 
          <Text>{sortOrder === 'low' ? 'Low to High' : 'High to Low'}</Text>
          }
        </View>

        <View style={styles.filterWrapper}>
          <Pressable onPress={() => setShowFilter(true)}>
            <Text style={styles.filterText}>Add Filters</Text>
          </Pressable>

          <Pressable onPress={() => setShowFilter(true)}>
            <FontAwesome name="sliders" size={20} color="black" />
          </Pressable>
        </View>

      </View>

      {games.map((x, idx) => (
        <GameCard
          key={idx}
          idx={idx}
          game={x.game}
          seller={x.seller}
          platform={x.platform}
          rating={x.rating}
          price={x.price}
          description={x.description}
          image={x.image}
          navigation={navigation}
          deleteGame={() => deleteGame(idx)}
        />
      ))}

      <Modal visible={showFilter} animationType="slide" transparent={true}>

        <View style={styles.modalView}>

          <Text style={styles.modalTitle}>Filter Deals</Text>

          <Text style={styles.modalLabel}>Platform:</Text>

          <View style={styles.filterRow}>
            <Pressable
    style={[styles.filterOption, platformFilter === 'XBOX' && styles.selectedFilter]}
    onPress={() => setPlatformFilter(platformFilter === 'XBOX' ? '' : 'XBOX')}
            >
              <Text>XBOX</Text>
            </Pressable>

            <Pressable
      style={[styles.filterOption, platformFilter === 'PS5' && styles.selectedFilter]}
      onPress={() => setPlatformFilter(platformFilter === 'PS5' ? '' : 'PS5')}
            >
              <Text>PS5</Text>
            </Pressable>
          </View>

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

          <Pressable style={styles.filterButton} onPress={filtered}>
            <Text>Apply Filters</Text>
          </Pressable>

          <Pressable style={styles.filterButton} onPress={cancelFilter}>
            <Text>Cancel All Filters</Text>
          </Pressable>
        </View>
      </Modal>
      
    </ScrollView>
  );
}
