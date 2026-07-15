import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { PokemonSummary } from '@/domain/pokemon/models/pokemon';

interface PokemonCardProps {
  pokemon: PokemonSummary;
  onPress: () => void;
}

export function PokemonCard({ pokemon, onPress }: PokemonCardProps) {
  return (
    <Pressable
      accessibilityLabel={`Ver detalles de ${pokemon.name}`}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.imageWrap}>
        <Text style={styles.number}>#{String(pokemon.id).padStart(3, '0')}</Text>
        <Image
          accessibilityLabel={`Imagen de ${pokemon.name}`}
          resizeMode="contain"
          source={{ uri: pokemon.imageUrl }}
          style={styles.image}
        />
      </View>
      <View style={styles.cardFooter}>
        <Text numberOfLines={1} style={styles.name}>
          {pokemon.name}
        </Text>
        <Text style={styles.arrow}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderColor: '#e7ebf0',
    borderRadius: 22,
    borderWidth: 1,
    flex: 1,
    marginBottom: 14,
    minWidth: 0,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  imageWrap: {
    alignItems: 'center',
    backgroundColor: '#f4f7f4',
    height: 150,
    justifyContent: 'center',
    position: 'relative',
  },
  image: {
    height: 125,
    width: '86%',
  },
  number: {
    color: '#9aa6b7',
    fontSize: 11,
    fontWeight: '800',
    left: 13,
    position: 'absolute',
    top: 12,
  },
  cardFooter: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  name: {
    color: '#14253d',
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
  },
  arrow: {
    color: '#f05b58',
    fontSize: 25,
    fontWeight: '300',
    lineHeight: 20,
    marginLeft: 8,
  },
});
