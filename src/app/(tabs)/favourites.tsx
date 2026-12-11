
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';
import { useAppSelector } from '@/store/hooks';
import { useGetCountriesQuery } from '@/services/countriesApi';
import CountryCard from '@/features/countries/CountryCard';

export default function FavouritesScreen() {

  const favouriteIds = useAppSelector(
    (state) => state.favourites.countryIds
  );

  const {
    data: countries = [],
    isLoading,
    isError,
    refetch,
  } = useGetCountriesQuery();

  const favouriteCountries = countries.filter(
    (country) =>
      favouriteIds.includes(country.cca3)
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>
          My Favourites
        </Text>

        <Feather
          name="heart"
          size={28}
          color={colors.primary}
        />
      </View>

      <Text style={styles.subtitle}>
        Your favourite travel destinations
      </Text>

      {isLoading ? (

        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text style={styles.statusText}>
            Loading favourites...
          </Text>
        </View>

      ) : isError ? (

        <View style={styles.center}>
          <Feather
            name="alert-circle"
            size={50}
            color={colors.error}
          />

          <Text style={styles.statusText}>
            Unable to load favourites.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => refetch()}
          >
            <Text style={styles.retryText}>
              Retry
            </Text>
          </TouchableOpacity>
        </View>

      ) : favouriteCountries.length === 0 ? (

        <View style={styles.center}>

          <View style={styles.emptyIcon}>
            <Feather
              name="heart"
              size={55}
              color={colors.primary}
            />
          </View>

          <Text style={styles.emptyTitle}>
            No favourites yet
          </Text>

          <Text style={styles.statusText}>
            Save your favourite countries
            and explore them later.
          </Text>

        </View>

      ) : (

        <>
          <Text style={styles.count}>
            {favouriteCountries.length} saved countries
          </Text>

          <FlatList
            data={favouriteCountries}
            keyExtractor={(item) => item.cca3}
            renderItem={({ item }) => (
              <CountryCard country={item} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.list}
          />
        </>

      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 25,
  },

  count: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 15,
  },

  list: {
    paddingBottom: 20,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  emptyIcon: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },

  statusText: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 23,
  },

  retryButton: {
    backgroundColor: colors.primary,
    minHeight: 48,
    paddingHorizontal: 30,
    justifyContent: 'center',
    borderRadius: 10,
    marginTop: 20,
  },

  retryText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },

});
