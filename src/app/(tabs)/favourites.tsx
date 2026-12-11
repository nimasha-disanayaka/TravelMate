import { spacing, radius, sizes } from '@/theme/spacing';
import { typography } from '@/theme/typography';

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
    paddingHorizontal: spacing.xl,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.comfortable,
  },

  title: {
    fontSize: typography.fontSize.screenTitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },

  subtitle: {
    fontSize: typography.fontSize.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.section,
  },

  count: {
    fontSize: typography.fontSize.body,
    color: colors.textSecondary,
    marginBottom: spacing.comfortable,
  },

  list: {
    paddingBottom: spacing.xl,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },

  emptyIcon: {
    width: 110,
    height: 110,
    borderRadius: radius.circle,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },

  emptyTitle: {
    fontSize: typography.fontSize.sectionHeading,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },

  statusText: {
    fontSize: typography.fontSize.bodyMedium,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 23,
  },

  retryButton: {
    backgroundColor: colors.primary,
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.spacious,
    justifyContent: 'center',
    borderRadius: radius.md,
    marginTop: spacing.xl,
  },

  retryText: {
    color: colors.white,
    fontSize: typography.fontSize.regular,
    fontWeight: typography.fontWeight.bold,
  },

});
