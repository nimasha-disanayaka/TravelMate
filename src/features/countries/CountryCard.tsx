import { spacing, radius } from '@/theme/spacing';
import { typography } from '@/theme/typography';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { colors } from '@/theme/colors';
import type { Country } from '@/types/country';

import {
  useAppDispatch,
  useAppSelector,
} from '@/store/hooks';

import {
  toggleFavourite,
} from '@/features/favourites/favouritesSlice';

interface Props {
  country: Country;
}

export default function CountryCard({
  country,
}: Props) {

  const router = useRouter();
  const dispatch = useAppDispatch();

  const isFavourite = useAppSelector(
    (state) =>
      state.favourites.countryIds.includes(
        country.cca3
      )
  );

  const openDetails = () => {
    router.push({
      pathname: '/home/[id]',
      params: {
        id: country.cca3,
      },
    });
  };

  return (
    <View style={styles.card}>

      <TouchableOpacity
        style={styles.cardContent}
        onPress={openDetails}
        accessibilityRole="button"
        accessibilityLabel={
          `View ${country.name.common} details`
        }
      >

        {country.flags?.png ? (
          <Image
            source={{ uri: country.flags.png }}
            style={styles.flag}
            resizeMode="contain"
            accessibilityLabel={
              `${country.name.common} flag`
            }
          />
        ) : (
          <View style={styles.flagPlaceholder}>
            <Feather
              name="globe"
              size={30}
              color={colors.primary}
            />
          </View>
        )}

        <View style={styles.info}>
          <Text style={styles.name}>
            {country.name.common}
          </Text>

          <Text style={styles.description}>
            {country.region}
          </Text>

          <Text style={styles.description}>
            {country.capital?.join(', ') ||
              'No capital'}
          </Text>
        </View>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.heartButton}
        onPress={() =>
          dispatch(
            toggleFavourite(country.cca3)
          )
        }
        accessibilityRole="button"
        accessibilityLabel={
          isFavourite
            ? 'Remove from favourites'
            : 'Add to favourites'
        }
        accessibilityState={{
          selected: isFavourite,
        }}
      >
        <Feather
          name="heart"
          size={24}
          color={
            isFavourite
              ? colors.error
              : colors.textSecondary
          }
        />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: spacing.medium,
    borderRadius: radius.card,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  cardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
  },

  flag: {
    width: 85,
    height: 60,
    borderRadius: radius.sm,
  },

  flagPlaceholder: {
    width: 85,
    height: 60,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  info: {
    flex: 1,
    marginLeft: spacing.medium,
  },

  name: {
    fontSize: typography.fontSize.cardTitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.tiny,
  },

  description: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
    marginBottom: spacing.xxs,
  },

  heartButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },

});
