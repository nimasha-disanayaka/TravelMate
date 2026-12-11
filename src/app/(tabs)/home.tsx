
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

import { colors } from '../../theme/colors';

import {
  getUserName,
  clearSession,
} from '../../services/storageService';

import {
  useGetCountriesQuery,
} from '../../services/countriesApi';

import CountryCard from
  '../../features/countries/CountryCard';

export default function HomeScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [search, setSearch] = useState('');

  // Get countries from REST Countries API
  const {
    data: countries = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetCountriesQuery();

  // Get saved user name
  useEffect(() => {
    getUserName()
      .then((savedName) => {
        setName(savedName || 'Traveller');
      })
      .catch(() => {
        setName('Traveller');
      });
  }, []);

  // Search countries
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

  // Logout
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

      {/* Header */}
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

      {/* Explore heading */}
      <Text style={styles.heading}>
        Explore the World
      </Text>

      <Text style={styles.description}>
        Discover your next destination.
      </Text>

      {/* Search Bar */}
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

      {/* Loading State */}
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

      /* Error State */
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

          {/* Countries List */}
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
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 25,
  },

  headerText: {
    flex: 1,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.primary,
  },

  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 5,
  },

  logoutButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: colors.text,
  },

  description: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
    marginBottom: 18,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    minHeight: 52,
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: colors.text,
    paddingVertical: 12,
  },

  clearButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  resultCount: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 12,
  },

  list: {
    paddingBottom: 20,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 50,
  },

  statusText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 15,
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 30,
    minHeight: 48,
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
