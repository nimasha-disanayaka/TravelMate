import { spacing, radius, sizes } from '@/theme/spacing';
import { typography } from '@/theme/typography';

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

import { SafeAreaView } from 'react-native-safe-area-context';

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

import CountryNotes from '@/features/notes/CountryNotes';


// Information Row Component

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


// Country Details Screen

export default function CountryDetailsScreen() {

  const router = useRouter();

  const dispatch = useAppDispatch();

  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const countryId =
    typeof id === 'string' ? id : '';


  // Fetch country details

  const {
    data: country,
    isLoading,
    isError,
    refetch,
  } = useGetCountryByCodeQuery(countryId, {
    skip: !countryId,
  });


  // Check favourite status

  const isFavourite = useAppSelector(
    state =>
      state.favourites.countryIds.includes(
        countryId
      )
  );


  // Back navigation

  const handleBack = () => {

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/home');
    }

  };


  // Add or remove favourite

  const handleFavourite = () => {

    if (countryId) {
      dispatch(toggleFavourite(countryId));
    }

  };


  // Format languages

  const languages = country?.languages
    ? Object.values(country.languages).join(', ')
    : '';


  // Format currencies

  const currencies = country?.currencies
    ? Object.values(country.currencies)
        .map(currency =>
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
          accessibilityRole="button"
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
          accessibilityRole="button"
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


      {/* Loading State */}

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


      /* Error State */

      ) : isError ? (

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
            accessibilityRole="button"
          >

            <Text style={styles.buttonText}>
              Retry
            </Text>

          </TouchableOpacity>

        </View>


      /* Empty State */

      ) : !country ? (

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


      /* Country Details */

      ) : (

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >

          {/* Country Flag */}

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


          {/* Country Name */}

          <Text style={styles.countryName}>
            {country.name.common}
          </Text>

          <Text style={styles.officialName}>
            {country.name.official}
          </Text>


          {/* Country Information */}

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
              country.region ||
              'Not available'
            }
          />

          <InfoRow
            icon="map"
            label="Subregion"
            value={
              country.subregion ||
              'Not available'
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
                ? `${country.area.toLocaleString()} kmÃƒâ€šÃ‚Â²`
                : 'Not available'
            }
          />

          <InfoRow
            icon="message-circle"
            label="Languages"
            value={
              languages ||
              'Not available'
            }
          />

          <InfoRow
            icon="credit-card"
            label="Currencies"
            value={
              currencies ||
              'Not available'
            }
          />


          {/* Favourite Button */}

          <TouchableOpacity
            style={[
              styles.favouriteButton,
              isFavourite && styles.removeButton,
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


          {/* Personal Notes and Photos */}

          {isFavourite && (

            <CountryNotes
              key={countryId}
              countryId={countryId}
            />

          )}

        </ScrollView>

      )}

    </SafeAreaView>
  );
}


// Styles

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.small,
  },

  headerButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: typography.fontSize.header,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },

  content: {
    padding: spacing.xl,
    paddingBottom: spacing.spacious,
  },

  flagContainer: {
    height: 200,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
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
    fontSize: typography.fontSize.largeTitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    marginTop: spacing.xl,
  },

  officialName: {
    fontSize: typography.fontSize.bodyMedium,
    color: colors.textSecondary,
    marginTop: spacing.compact,
  },

  sectionTitle: {
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    marginTop: spacing.section,
    marginBottom: spacing.comfortable,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.medium,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  iconBox: {
    width: 45,
    height: 45,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },

  infoText: {
    flex: 1,
    marginLeft: spacing.medium,
  },

  label: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
    marginBottom: spacing.tiny,
  },

  value: {
    fontSize: typography.fontSize.regular,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
  },

  favouriteButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    minHeight: 52,
    padding: spacing.medium,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.small,
    marginTop: spacing.comfortable,
  },

  removeButton: {
    backgroundColor: colors.error,
  },

  buttonText: {
    color: colors.white,
    fontSize: typography.fontSize.regular,
    fontWeight: typography.fontWeight.bold,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },

  statusText: {
    fontSize: typography.fontSize.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.comfortable,
  },

  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.spacious,
    justifyContent: 'center',
    marginTop: spacing.xl,
  },

});
