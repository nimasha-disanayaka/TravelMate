
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';

export default function FavouritesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Favourites</Text>

      <View style={styles.content}>
        <Feather
          name="heart"
          size={60}
          color={colors.primary}
        />

        <Text style={styles.message}>
          No favourites yet
        </Text>

        <Text style={styles.subtitle}>
          Save your favourite countries here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: colors.background,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  message: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 20,
  },

  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
});
