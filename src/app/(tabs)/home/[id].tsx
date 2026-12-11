
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';

import {
  useGetCountryByCodeQuery,
} from '@/services/countriesApi';

import {
  useAppDispatch,
  useAppSelector,
} from '@/store/hooks';

import {
  toggleFavourite,
} from '@/features/favourites/favouritesSlice';

interface InfoRowProps {
  icon: React.ComponentProps<typeof Feather>['name'];
  label: string;
  value: string;
}

function InfoRow({
  icon,
  label,
  value,
}: InfoRowProps) {
  return (
    <View style={styles.infoRow}>

      <View style={styles.iconBox}>
        <Feather
          name={icon}
          size={22}
          color={colors.primary}
        />
      </View>

      <View style={styles.infoText}>
        <Text style={styles.label}>
          {label}
        </Text>

        <Text style={styles.value}>
          {value}
        </Text>
      </View>

    </View>
  );
}

export default function CountryDetailsScreen() {

  const router = useRouter();
  const dispatch = useAppDispatch();

  const { id } =
    useLocalSearchParams<{ id: string }>();

  const countryId =
    typeof id === 'string' ? id : '';

  const {
    data: country,
    isLoading,
    isError,
    refetch,
  } = useGetCountryByCodeQuery(
    countryId,
    {
      skip: !countryId,
    }
  );

  const isFavourite = useAppSelector(
    (state) =>
      state.favourites.countryIds.includes(
        countryId
      )
  );

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/home');
    }
  };

  const handleFavourite = () => {
    if (countryId) {
      dispatch(toggleFavourite(countryId));
    }
  };

  const languages = country?.languages
    ? Object.values(country.languages).join(', ')
    : '';

  const currencies = country?.currencies
    ? Object.values(country.currencies)
        .map((currency) =>
          currency.symbol
            ? `${currency.name} (${currency.symbol})`
            : currency.name
        )
        .join(', ')
    : '';

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={handleBack}
          accessibilityLabel="Go back"
        >
          <Feather
            name="arrow-left"
            size={25}
            color={colors.primary}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Country Details
        </Text>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={handleFavourite}
          disabled={!country}
          accessibilityLabel={
            isFavourite
              ? 'Remove from favourites'
              : 'Add to favourites'
          }
          accessibilityState={{
            selected: isFavourite,
            disabled: !country,
          }}
        >
          <Feather
            name="heart"
            size={25}
            color={
              isFavourite
                ? colors.error
                : colors.textSecondary
            }
          />
        </TouchableOpacity>

      </View>

      {/* Loading state */}
      {isLoading ? (
        <View style={styles.center}>

          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text style={styles.statusText}>
            Loading country details...
          </Text>

        </View>
      ) : isError ? (

        /* Error state */
        <View style={styles.center}>

          <Feather
            name="alert-circle"
            size={50}
            color={colors.error}
          />

          <Text style={styles.statusText}>
            Unable to load country details.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => refetch()}
          >
            <Text style={styles.buttonText}>
              Retry
            </Text>
          </TouchableOpacity>

        </View>

      ) : !country ? (

        /* Empty state */
        <View style={styles.center}>
          <Feather
            name="globe"
            size={50}
            color={colors.textSecondary}
          />

          <Text style={styles.statusText}>
            Country not found.
          </Text>
        </View>

      ) : (

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >

          {/* Country flag */}
          <View style={styles.flagContainer}>

            {country.flags?.png ? (
              <Image
                source={{
                  uri: country.flags.png,
                }}
                style={styles.flag}
                resizeMode="contain"
                accessibilityLabel={
                  `${country.name.common} flag`
                }
              />
            ) : (
              <Feather
                name="globe"
                size={80}
                color={colors.primary}
              />
            )}

          </View>

          <Text style={styles.countryName}>
            {country.name.common}
          </Text>

          <Text style={styles.officialName}>
            {country.name.official}
          </Text>

          <Text style={styles.sectionTitle}>
            Country Information
          </Text>

          <InfoRow
            icon="map-pin"
            label="Capital"
            value={
              country.capital?.join(', ') ||
              'Not available'
            }
          />

          <InfoRow
            icon="globe"
            label="Region"
            value={
              country.region || 'Not available'
            }
          />

          <InfoRow
            icon="map"
            label="Subregion"
            value={
              country.subregion || 'Not available'
            }
          />

          <InfoRow
            icon="users"
            label="Population"
            value={
              country.population
                ? country.population.toLocaleString()
                : 'Not available'
            }
          />

          <InfoRow
            icon="maximize"
            label="Area"
            value={
              country.area
                ? `${country.area.toLocaleString()} km²`
                : 'Not available'
            }
          />

          <InfoRow
            icon="message-circle"
            label="Languages"
            value={
              languages || 'Not available'
            }
          />

          <InfoRow
            icon="credit-card"
            label="Currencies"
            value={
              currencies || 'Not available'
            }
          />

          {/* Favourite button */}
          <TouchableOpacity
            style={[
              styles.favouriteButton,
              isFavourite &&
                styles.removeButton,
            ]}
            onPress={handleFavourite}
            accessibilityRole="button"
          >

            <Feather
              name="heart"
              size={22}
              color={colors.white}
            />

            <Text style={styles.buttonText}>
              {isFavourite
                ? 'Remove from Favourites'
                : 'Add to Favourites'}
            </Text>

          </TouchableOpacity>

        </ScrollView>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  headerButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.white,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.text,
  },

  content: {
    padding: 20,
    paddingBottom: 30,
  },

  flagContainer: {
    height: 200,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },

  flag: {
    width: '100%',
    height: '100%',
  },

  countryName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 20,
  },

  officialName: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 6,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 25,
    marginBottom: 15,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },

  iconBox: {
    width: 45,
    height: 45,
    backgroundColor: colors.background,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoText: {
    flex: 1,
    marginLeft: 14,
  },

  label: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 5,
  },

  value: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  favouriteButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: 12,
    minHeight: 52,
    padding: 14,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 15,
  },

  removeButton: {
    backgroundColor: colors.error,
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  statusText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 15,
  },

  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    minHeight: 48,
    paddingHorizontal: 30,
    justifyContent: 'center',
    marginTop: 20,
  },

});
