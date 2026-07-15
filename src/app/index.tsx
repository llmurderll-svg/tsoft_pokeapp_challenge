import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

import { PokemonCard } from '@/presentation/components/pokemon-card';
import { StatusState } from '@/presentation/components/status-state';
import { usePokemonList } from '@/presentation/hooks/use-pokemon-list';
import { PokemonSummary } from '@/domain/pokemon/models/pokemon';

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { pokemon, status, isRefreshing, errorMessage, reload } = usePokemonList();
  const [query, setQuery] = useState('');
  const columns = width >= 620 ? 3 : 2;
  const normalizedQuery = query.trim().toLowerCase();
  const visiblePokemon = normalizedQuery
    ? pokemon.filter((item) => item.name.toLowerCase().includes(normalizedQuery))
    : pokemon;

  const openDetail = (item: PokemonSummary) => {
    router.push({ pathname: '/pokemon/[id]', params: { id: String(item.id) } });
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <FlatList
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          data={status === 'success' ? visiblePokemon : []}
          key={columns}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={
            status === 'loading' ? (
              <StatusState kind="loading" />
            ) : status === 'error' ? (
              <StatusState kind="error" message={errorMessage ?? undefined} onRetry={reload} />
            ) : (
              <StatusState kind="empty" message={query ? 'Prueba con otro nombre.' : undefined} />
            )
          }
          ListHeaderComponent={
            <View>
              <View style={styles.topBar}>
                <View style={styles.brandRow}>
                  <View>
                    <Text style={styles.overline}>POKÉMON</Text>
                    <Text style={styles.brandName}>Pokedex</Text>
                  </View>
                </View>
                <View style={styles.countBadge}>
                  <Text style={styles.countValue}>{pokemon.length || 20}</Text>
                  <Text style={styles.countLabel}>ENTRADAS</Text>
                </View>
              </View>
              <View style={styles.sectionHeading}>
                <View>
                  <Text style={styles.sectionTitle}>Primeras 20 especies</Text>
                  <Text style={styles.sectionSubtitle}>Una selección para comenzar tu viaje</Text>
                </View>
              </View>
              <View style={styles.searchBox}>
                <Text style={styles.searchIcon}>⌕</Text>
                <TextInput
                  accessibilityLabel="Buscar Pokémon"
                  autoCapitalize="none"
                  onChangeText={setQuery}
                  placeholder="Buscar por nombre..."
                  placeholderTextColor="#9aa6b7"
                  style={styles.searchInput}
                  value={query}
                />
                {query.length > 0 && (
                  <Pressable accessibilityLabel="Limpiar búsqueda" onPress={() => setQuery('')}>
                    <Text style={styles.clearSearch}>×</Text>
                  </Pressable>
                )}
              </View>
            </View>
          }
          numColumns={columns}
          refreshControl={
            <RefreshControl
              colors={['#f05b58']}
              onRefresh={() => void reload()}
              refreshing={isRefreshing}
              tintColor="#f05b58"
            />
          }
          renderItem={({ item }) => <PokemonCard onPress={() => openDetail(item)} pokemon={item} />}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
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
  listContent: {
    alignSelf: 'center',
    maxWidth: 980,
    paddingBottom: 30,
    paddingHorizontal: 18,
    width: '100%',
  },
  columnWrapper: {
    gap: 14,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 22,
    paddingHorizontal: 2,
    paddingTop: 17,
  },
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 11,
  },
  overline: {
    color: '#f05b58',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },
  brandName: {
    color: '#14253d',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: -0.3,
    marginTop: 1,
  },
  countBadge: {
    alignItems: 'flex-end',
  },
  countValue: {
    color: '#14253d',
    fontSize: 19,
    fontWeight: '900',
  },
  countLabel: {
    color: '#9aa6b7',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.4,
  },

  sectionHeading: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 16,
    paddingTop: 4,
  },
  sectionTitle: {
    color: '#14253d',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  sectionSubtitle: {
    color: '#8792a3',
    fontSize: 12,
    marginTop: 4,
  },
  sectionCount: {
    color: '#f05b58',
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 2,
  },
  searchBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e7ebf0',
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 18,
    paddingHorizontal: 14,
  },
  searchIcon: {
    color: '#f05b58',
    fontSize: 25,
    fontWeight: '700',
    marginRight: 8,
    transform: [{ rotate: '-20deg' }],
  },
  searchInput: {
    color: '#14253d',
    flex: 1,
    fontSize: 14,
    height: 48,
  },
  clearSearch: {
    color: '#8792a3',
    fontSize: 24,
    paddingLeft: 10,
  },
});
