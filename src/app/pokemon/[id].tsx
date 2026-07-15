import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PokemonType } from '@/domain/pokemon/models/pokemon';
import { StatusState } from '@/presentation/components/status-state';
import { usePokemonDetail } from '@/presentation/hooks/use-pokemon-detail';

const typeColors: Record<PokemonType, string> = {
  [PokemonType.Bug]: '#88a943',
  [PokemonType.Dark]: '#5b5267',
  [PokemonType.Dragon]: '#6b68b6',
  [PokemonType.Electric]: '#d29a27',
  [PokemonType.Fairy]: '#ca759b',
  [PokemonType.Fighting]: '#c96355',
  [PokemonType.Fire]: '#e46e4b',
  [PokemonType.Flying]: '#788ed0',
  [PokemonType.Ghost]: '#756a9b',
  [PokemonType.Grass]: '#65a66c',
  [PokemonType.Ground]: '#b38b5a',
  [PokemonType.Ice]: '#72b8c2',
  [PokemonType.Normal]: '#9099a3',
  [PokemonType.Poison]: '#a16ca0',
  [PokemonType.Psychic]: '#db718b',
  [PokemonType.Rock]: '#a08b5b',
  [PokemonType.Steel]: '#7890a1',
  [PokemonType.Water]: '#558bc5',
  [PokemonType.Unknown]: '#8b95a5',
};

const typeLabels: Record<PokemonType, string> = {
  [PokemonType.Bug]: 'Bicho',
  [PokemonType.Dark]: 'Siniestro',
  [PokemonType.Dragon]: 'Dragón',
  [PokemonType.Electric]: 'Eléctrico',
  [PokemonType.Fairy]: 'Hada',
  [PokemonType.Fighting]: 'Lucha',
  [PokemonType.Fire]: 'Fuego',
  [PokemonType.Flying]: 'Volador',
  [PokemonType.Ghost]: 'Fantasma',
  [PokemonType.Grass]: 'Planta',
  [PokemonType.Ground]: 'Tierra',
  [PokemonType.Ice]: 'Hielo',
  [PokemonType.Normal]: 'Normal',
  [PokemonType.Poison]: 'Veneno',
  [PokemonType.Psychic]: 'Psíquico',
  [PokemonType.Rock]: 'Roca',
  [PokemonType.Steel]: 'Acero',
  [PokemonType.Water]: 'Agua',
  [PokemonType.Unknown]: 'Desconocido',
};

const statLabels: Record<string, string> = {
  'Hp': 'PS',
  Attack: 'Ataque',
  Defense: 'Defensa',
  'Special Attack': 'At. especial',
  'Special Defense': 'Def. especial',
  Speed: 'Velocidad',
};

export default function PokemonDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const pokemonId = Number(id);
  const { pokemon, status, errorMessage, reload } = usePokemonDetail(pokemonId);

  if (status === 'loading') {
    return (
      <View style={styles.screen}>
        <Stack.Screen options={{ headerShown: false }} />
        <StatusBar style="dark" />
        <SafeAreaView style={styles.centered}>
          <StatusState kind="loading" />
        </SafeAreaView>
      </View>
    );
  }

  if (status === 'error' || !pokemon) {
    return (
      <View style={styles.screen}>
        <Stack.Screen options={{ headerShown: false }} />
        <StatusBar style="dark" />
        <SafeAreaView style={styles.centered}>
          <StatusState kind="error" message={errorMessage ?? undefined} onRetry={reload} />
        </SafeAreaView>
      </View>
    );
  }

  const primaryType = pokemon.types[0] ?? PokemonType.Unknown;

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.navBar}>
            <Pressable
              accessibilityLabel="Volver a la lista"
              accessibilityRole="button"
              hitSlop={10}
              onPress={() => router.back()}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Text style={styles.backArrow}>‹</Text>
              <Text style={styles.backText}>Pokédex</Text>
            </Pressable>
            <Text style={styles.navNumber}>#{String(pokemon.id).padStart(3, '0')}</Text>
          </View>

          <View style={[styles.hero, { backgroundColor: `${typeColors[primaryType]}20` }]}>
            <View style={styles.heroTopLine}>
              <Text style={styles.heroKicker}>REGISTRO DE ESPECIE</Text>
              <Text style={styles.heroId}>N.º {String(pokemon.id).padStart(3, '0')}</Text>
            </View>
            <Image accessibilityLabel={`Imagen de ${pokemon.name}`} source={{ uri: pokemon.imageUrl }} style={styles.image} />
            <View style={styles.nameBlock}>
              <Text style={styles.name}>{pokemon.name}</Text>
              <View style={styles.typesRow}>
                {pokemon.types.map((type) => (
                  <View key={type} style={[styles.typePill, { backgroundColor: typeColors[type] }]}>
                    <Text style={styles.typeText}>{typeLabels[type]}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.infoGrid}>
            <InfoCard label="Altura" value={`${(pokemon.height / 10).toFixed(1)} m`} />
            <InfoCard label="Peso" value={`${(pokemon.weight / 10).toFixed(1)} kg`} />
            <InfoCard label="Experiencia base" value={String(pokemon.baseExperience)} />
          </View>

          <SectionTitle eyebrow="CAPACIDADES" title="Habilidades" />
          <View style={styles.abilitiesCard}>
            {pokemon.abilities.map((ability) => (
              <View key={ability.name} style={styles.abilityRow}>
                <View style={styles.abilityDot} />
                <Text style={styles.abilityName}>{ability.name}</Text>
                {ability.isHidden && <Text style={styles.hiddenLabel}>OCULTA</Text>}
              </View>
            ))}
          </View>

          <SectionTitle eyebrow="PERFIL DE COMBATE" title="Estadísticas base" />
          <View style={styles.statsCard}>
            {pokemon.stats.map((stat) => (
              <View key={stat.name} style={styles.statRow}>
                <Text style={styles.statName}>{statLabels[stat.name] ?? stat.name}</Text>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressValue,
                      {
                        backgroundColor: typeColors[primaryType],
                        width: `${Math.min((stat.value / 150) * 100, 100)}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionEyebrow}>{eyebrow}</Text>
      <Text style={styles.sectionHeading}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#f7f8f6',
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  centered: {
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    maxWidth: 760,
    paddingBottom: 44,
    paddingHorizontal: 18,
    width: '100%',
  },
  navBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 20,
    paddingTop: 13,
  },
  backButton: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  backArrow: {
    color: '#f05b58',
    fontSize: 36,
    fontWeight: '300',
    lineHeight: 29,
    marginRight: 5,
  },
  backText: {
    color: '#14253d',
    fontSize: 14,
    fontWeight: '800',
  },
  navNumber: {
    color: '#9aa6b7',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  pressed: {
    opacity: 0.65,
  },
  hero: {
    borderRadius: 28,
    minHeight: 335,
    overflow: 'hidden',
    padding: 22,
    position: 'relative',
  },
  heroTopLine: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroKicker: {
    color: '#7a8495',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.6,
  },
  heroId: {
    color: '#7a8495',
    fontSize: 11,
    fontWeight: '800',
  },
  image: {
    alignSelf: 'center',
    height: 225,
    marginTop: -3,
    width: '75%',
  },
  nameBlock: {
    alignItems: 'center',
    marginTop: -5,
  },
  name: {
    color: '#14253d',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -1,
  },
  typesRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 11,
  },
  typePill: {
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  typeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderColor: '#e7ebf0',
    borderRadius: 17,
    borderWidth: 1,
    flex: 1,
    minHeight: 75,
    paddingHorizontal: 13,
    paddingVertical: 13,
  },
  infoLabel: {
    color: '#8a95a5',
    fontSize: 10,
    fontWeight: '800',
  },
  infoValue: {
    color: '#14253d',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 9,
  },
  sectionTitle: {
    marginTop: 29,
  },
  sectionEyebrow: {
    color: '#f05b58',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.7,
  },
  sectionHeading: {
    color: '#14253d',
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: -0.4,
    marginTop: 3,
  },
  abilitiesCard: {
    backgroundColor: '#ffffff',
    borderColor: '#e7ebf0',
    borderRadius: 18,
    borderWidth: 1,
    marginTop: 13,
    paddingHorizontal: 17,
  },
  abilityRow: {
    alignItems: 'center',
    borderBottomColor: '#edf0f3',
    borderBottomWidth: 1,
    flexDirection: 'row',
    minHeight: 52,
  },
  abilityRowLast: {
    borderBottomWidth: 0,
  },
  abilityDot: {
    backgroundColor: '#f2c866',
    borderRadius: 5,
    height: 9,
    marginRight: 12,
    width: 9,
  },
  abilityName: {
    color: '#26364e',
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  hiddenLabel: {
    color: '#9aa6b7',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderColor: '#e7ebf0',
    borderRadius: 18,
    borderWidth: 1,
    gap: 17,
    marginTop: 13,
    padding: 18,
  },
  statRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  statName: {
    color: '#65728a',
    fontSize: 11,
    fontWeight: '800',
    width: 76,
  },
  progressTrack: {
    backgroundColor: '#edf0f3',
    borderRadius: 4,
    flex: 1,
    height: 7,
    overflow: 'hidden',
  },
  progressValue: {
    borderRadius: 4,
    height: '100%',
  },
  statValue: {
    color: '#14253d',
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'right',
    width: 27,
  },
});
