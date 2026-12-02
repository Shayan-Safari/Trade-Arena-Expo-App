import { Text, View, StyleSheet, Image, Pressable, TouchableOpacity, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Card } from 'react-native-paper';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import styles from './Style';

export default function GameCard( 
  {
  game, seller, platform,
  rating, price, description,
  image, idx, fullscreen, deleteGame 
  } ){
  
  // Using useNavigation to get the navigation  object
  const navigation = useNavigation(); 
  const [liked, setLiked] = useState(false);

  const like = async () => {
  setLiked(!liked);
    try {
        const favs = await AsyncStorage.getItem('favorites');
        let parsedFavs = favs ? JSON.parse(favs) : [];

        if (!liked) {
          parsedFavs.push({
            idx,
            game,
            seller,
            platform,
            rating,
            price,
            description,
            image,
          });
        } else {
          parsedFavs = parsedFavs.filter(item => item.idx !== idx);
        }

        await AsyncStorage.setItem('favorites', JSON.stringify(parsedFavs));
      } catch (e) {
        console.log('Error saving favorite:', e);
      }
  };

  useEffect(() => {
    const loadLiked = async () => {
      try {
        const favorites = await AsyncStorage.getItem('favorites');
        if (favorites) {
          const parsed = JSON.parse(favorites);
          const isFav = parsed.some(g => g.game === game);
          setLiked(isFav);
        }
      } catch (e) {
        console.log('Error loading liked status:', e);
      }
    };
    loadLiked();
  }, []);

  const share = () => {
    console.log('You can share this seller info through ...!');
    alert('Thanks for sharing our content.');
  };

  const info = () => {
    navigation.navigate('FullScreen', {
      idx,
      game,
      seller,
      platform,
      rating,
      price,
      description,
      image,
    });
  };

  const trash = () => {
    console.log('trash pressed');
    Alert.alert(
      'Delete Game',
      'Are you sure you want to delete this game?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteGame(idx)}
      ]
    );
  };

  return(

    <Card style={[styles.card, fullscreen]}>

            <View style={styles.gameContainer}>
              <View style={styles.wrapper}>
                <View style={[styles.gameInformation,fullscreen &&styles.fsgameInfo]}>
                    <Text style={styles.gameInfoText}>
                      <Text style={styles.gameTextTitle}>Title: </Text>
                      {game}
                    </Text>

                    <Text style={styles.gameInfoText}>
                      <Text style={styles.gameTextTitle}>Seller: </Text>
                      {seller}
                    </Text>

                    <Text style={styles.gameInfoText}>
                      <Text style={styles.gameTextTitle}>Platform: </Text>
                      {platform}
                    </Text>

                    <Text style={styles.gameInfoText}>
                      <Text style={styles.gameTextTitle}>Rating: </Text>
                      {rating}
                    </Text>

                    { fullscreen && (
                      <Text style={styles.gameInfoText}>
                        <Text style={styles.gameTextTitle}>Description: </Text>
                        {description}
                      </Text>
                    ) }

                </View>

                <View style={[styles.heart, fullscreen && styles.fsHeart]}>
                    <View style={styles.fontAwesome}>
                      <Pressable onPress={like}>
                      <FontAwesome 
                      name="heart" 
                      size={17} 
                      color={liked ? 'crimson' : 'white'}
                      />
                      </Pressable>
                    </View>

                    <View style={styles.fontAwesome}>
                      <Pressable onPress={share}>
                      <FontAwesome name="share" size={17} style={styles.fontAwesome}/>
                      </Pressable>
                    </View>

                    <View style={styles.fontAwesome}>
                      <Pressable onPress={info}>
                      <FontAwesome name="info" size={17} style={styles.fontAwesome}/>
                      </Pressable>
                    </View>

                    <View style={styles.fontAwesome}>
                      <Pressable onPress={trash}>
                      <FontAwesome name="trash" size={17} style={styles.fontAwesome}/>
                      </Pressable>
                    </View>
                </View>

              </View>

              <View style={styles.wrapperRight}>
                <View style={[styles.gameImageContainer, fullscreen && styles.fsImg]}>
                  <Image 
                  style={[styles.gameImage, fullscreen && styles.fsImage]} 
                    source={typeof image === 'string' ? { uri: image } : image}
                  />
                </View>

                  <View style={[styles.priceWrapper, fullscreen && styles.fsPrice]}>
                    <Text style={styles.gameInfoText}>
                      <Text style={styles.gameTextTitle}>£ </Text>
                      {price}
                    </Text>
                  </View>
              </View>

          </View>
        
      </Card>
      
  );
}


