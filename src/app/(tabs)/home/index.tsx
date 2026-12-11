import { spacing, radius, sizes } from '@/theme/spacing';
import { typography } from '@/theme/typography';

import { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  FlatList,
  ActivityIndicator,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';

import {
  getUserName,
  clearSession,
} from '@/services/storageService';

import {
  useGetCountriesQuery,
} from '@/services/countriesApi';

import CountryCard from '@/features/countries/CountryCard';

export default function HomeScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [search, setSearch] = useState('');

  const {
    data: countries = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetCountriesQuery();

  useEffect(() => {
    getUserName()
      .then((savedName) =>
        setName(savedName || 'Traveller')
      )
      .catch(() => setName('Traveller'));
  }, []);

  const searchText = search.trim().toLowerCase();

  const filteredCountries = countries.filter(
    (country) =>
      country.name.common
        .toLowerCase()
        .includes(searchText) ||
      country.region
        .toLowerCase()
        .includes(searchText) ||
      country.capital?.some((capital) =>
        capital.toLowerCase().includes(searchText)
      )
  );

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearSession();
              router.replace('/');
            } catch {
              Alert.alert(
                'Error',
                'Unable to logout. Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>
            TravelMate
          </Text>

          <Text style={styles.subtitle}>
            Welcome, {name}!
          </Text>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          accessibilityLabel="Logout"
        >
          <Feather
            name="log-out"
            size={24}
            color={colors.primary}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>
        Explore the World
      </Text>

      <Text style={styles.description}>
        Discover your next destination.
      </Text>

      <View style={styles.searchContainer}>
        <Feather
          name="search"
          size={22}
          color={colors.textSecondary}
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search countries..."
          placeholderTextColor={colors.textSecondary}
          value={search}
          onChangeText={setSearch}
          accessibilityLabel="Search countries"
        />

        {search.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => setSearch('')}
            accessibilityLabel="Clear search"
          >
            <Feather
              name="x"
              size={20}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text style={styles.statusText}>
            Loading countries...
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
            Unable to load countries.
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
      ) : (
        <>
          <Text style={styles.resultCount}>
            {filteredCountries.length} countries found
          </Text>

          <FlatList
            data={filteredCountries}
            keyExtractor={(item) => item.cca3}
            renderItem={({ item }) => (
              <CountryCard country={item} />
            )}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            refreshing={isFetching}
            onRefresh={() => refetch()}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Feather
                  name="search"
                  size={45}
                  color={colors.textSecondary}
                />

                <Text style={styles.statusText}>
                  No countries found.
                </Text>
              </View>
            }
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
    marginTop: spacing.small,
    marginBottom: spacing.section,
  },

  headerText: {
    flex: 1,
  },

  title: {
    fontSize: typography.fontSize.largeTitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },

  subtitle: {
    fontSize: typography.fontSize.bodyMedium,
    color: colors.textSecondary,
    marginTop: spacing.tiny,
  },

  logoutButton: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heading: {
    fontSize: typography.fontSize.screenHeading,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },

  description: {
    fontSize: typography.fontSize.body,
    color: colors.textSecondary,
    marginTop: spacing.compact,
    marginBottom: spacing.large,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.medium,
    minHeight: 52,
    marginBottom: spacing.comfortable,
  },

  searchInput: {
    flex: 1,
    marginLeft: spacing.small,
    fontSize: typography.fontSize.regular,
    color: colors.text,
    paddingVertical: spacing.md,
  },

  clearButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },

  resultCount: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },

  list: {
    paddingBottom: spacing.xl,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.emptyState,
  },

  statusText: {
    fontSize: typography.fontSize.regular,
    color: colors.textSecondary,
    marginTop: spacing.comfortable,
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.spacious,
    minHeight: sizes.touchTarget,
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
