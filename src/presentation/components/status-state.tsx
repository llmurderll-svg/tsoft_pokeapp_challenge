import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

interface StatusStateProps {
  kind: 'loading' | 'error' | 'empty';
  message?: string;
  onRetry?: () => void;
}

export function StatusState({ kind, message, onRetry }: StatusStateProps) {
  if (kind === 'loading') {
    return (
      <View style={styles.container} accessibilityLiveRegion="polite">
        <ActivityIndicator color="#f05b58" size="large" />
        <Text style={styles.title}>Explorando la región...</Text>
        <Text style={styles.message}>Estamos preparando tu Pokédex.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <View style={styles.icon}>
        <Text style={styles.iconText}>{kind === 'empty' ? '—' : '!'}</Text>
      </View>
      <Text style={styles.title}>{kind === 'empty' ? 'No hay resultados' : 'Algo salió mal'}</Text>
      <Text style={styles.message}>
        {message ?? 'No encontramos Pokémon para mostrar en este momento.'}
      </Text>
      {onRetry && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Reintentar carga"
          onPress={onRetry}
          style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}>
          <Text style={styles.retryText}>Intentar de nuevo</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 72,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: '#ffe4df',
    borderRadius: 28,
    height: 56,
    justifyContent: 'center',
    marginBottom: 18,
    width: 56,
  },
  iconText: {
    color: '#dc4c4c',
    fontSize: 25,
    fontWeight: '800',
  },
  title: {
    color: '#14253d',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 16,
    textAlign: 'center',
  },
  message: {
    color: '#65728a',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    maxWidth: 300,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#14253d',
    borderRadius: 14,
    marginTop: 24,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  retryText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.75,
  },
});
