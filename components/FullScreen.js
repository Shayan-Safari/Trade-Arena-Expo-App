import { Text, View, StyleSheet, Image, Pressable } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import styles from './Style';
import GameCard from './Gamecard';

export default function FullScreen({ route, navigation }) {
  const { idx, game, seller, platform, rating, price, description, image } = route.params;

  return (
    <View style={styles.fullscreen}>
      <GameCard
        key= {idx}
        idx={idx}
        game={game}
        seller={seller}
        platform={platform}
        rating={rating}
        price={price}
        description={description}
        image={image}
        fullscreen={true}
      />
    </View>
  );
}

