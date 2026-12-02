import { Text, TextInput, View, StyleSheet, Image, Button, ImageBackground, ScrollView, Pressable, Alert, Easing, Animated, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';
import { Card } from 'react-native-paper';
import {data} from './GameData';
import styles from './Style';

export default function Post({ route, navigation }){

  
  const { games, setGames } = route.params;
  
  const [newTitle, setNewTitle] = useState("")
  const [newSeller, setNewSeller] = useState("")
  const [newPlatform, setNewPlatform] = useState("")
  const [newRating, setNewRating] = useState("")
  const [newPrice, setNewPrice] = useState("")
  const [newImage, setNewImage] = useState("")
  const [newDescription, setNewDescription] = useState("")

  async function addNewGame() {
    const newGame = {
      game: newTitle,
      seller: newSeller,
      platform: newPlatform,
      rating: parseFloat(newRating),
      price: parseFloat(newPrice),
      description: newDescription,
      image: newImage,
      isLiked: false,
    };

    try {
      // Update the games list in the parent component
      setGames([...games, newGame]);

      // Optionally persist the game list in AsyncStorage
      const updatedGames = [...games, newGame];
      await AsyncStorage.setItem('games', JSON.stringify(updatedGames));

      // Navigate to the "Deals" screen after adding
      navigation.navigate('Deals');
    } catch (error) {
      console.log('Error adding game:', error);
    }
  }

  return(
   <ScrollView> 
    <Card style={styles.formContainer}>
          <View>
                <View style={styles.form}>    

                  <TextInput
                    style={styles.formText}
                    placeholder="Enter name of the Game"
                    value={newTitle}
                    onChangeText={setNewTitle}
                  />

                  <TextInput
                    style={styles.formText}
                    placeholder="Enter Your Nickname"
                    value={newSeller}
                    onChangeText={setNewSeller}
                  />

                  <TextInput
                    style={styles.formText}
                    placeholder="Enter the Platform"
                    value={newPlatform}
                    onChangeText={setNewPlatform}
                  />

                  <TextInput
                    style={styles.formText}
                    placeholder="Rating?"
                    value={newRating}
                    onChangeText={setNewRating}
                    keyboardType="numeric"
                  />

                  <TextInput
                    style={styles.formText}
                    placeholder="Price?"
                    value={newPrice}
                    onChangeText={setNewPrice}
                    keyboardType="numeric"
                  />

                  
                  <TextInput
                    style={styles.formText}
                    placeholder="image URL"
                    value={newImage}
                    onChangeText={setNewImage}
                  />

                  <TextInput
                    style={styles.formText}
                    placeholder="Description"
                    value={newDescription}
                    onChangeText={setNewDescription}
                  />
                  
                  <View style= {styles.button}>
                    <Button 
                    title="Post the Game"
                    onPress= {addNewGame}
                    />
                  </View>  
                </View>  
            
          </View>      
        </Card>
      </ScrollView> 
  );
};