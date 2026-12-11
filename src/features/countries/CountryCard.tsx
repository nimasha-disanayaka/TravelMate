
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import { colors } from '../../theme/colors';
import type { Country } from '../../types/country';

import {
  useAppDispatch,
  useAppSelector,
} from '../../store/hooks';

import {
  toggleFavourite,
} from '../favourites/favouritesSlice';

interface Props {
  country: Country;
}

export default function CountryCard({
  country,
}: Props) {

  const dispatch = useAppDispatch();

  const isFavourite = useAppSelector(
    (state) =>
      state.favourites.countryIds.includes(
        country.cca3
      )
  );

  return (
    <View style={styles.card}>

      {/* Country flag */}
      {country.flags?.png ? (
        <Image
          source={{ uri: country.flags.png }}
          style={styles.flag}
          resizeMode="contain"
          accessibilityLabel={`${country.name.common} flag`}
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

      {/* Country information */}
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

      {/* Favourite button */}
      <TouchableOpacity
        style={styles.heartButton}
        onPress={() =>
          dispatch(
            toggleFavourite(country.cca3)
          )
        }
        accessibilityLabel={
          isFavourite
            ? 'Remove from favourites'
            : 'Add to favourites'
        }
        accessibilityRole="button"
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
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },

  flag: {
    width: 85,
    height: 60,
    borderRadius: 6,
  },

  flagPlaceholder: {
    width: 85,
    height: 60,
    borderRadius: 6,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },

  description: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 3,
  },

  heartButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },

});
