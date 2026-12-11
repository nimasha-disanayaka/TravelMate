
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVOURITES_KEY = 'travelmate_favourites';

export async function saveFavourites(
  countryIds: string[]
): Promise<void> {

  await AsyncStorage.setItem(
    FAVOURITES_KEY,
    JSON.stringify(countryIds)
  );
}

export async function loadFavourites(): Promise<string[]> {

  const data = await AsyncStorage.getItem(
    FAVOURITES_KEY
  );

  if (!data) {
    return [];
  }

  const parsed: unknown = JSON.parse(data);

  if (
    Array.isArray(parsed) &&
    parsed.every((id) => typeof id === 'string')
  ) {
    return parsed;
  }

  throw new Error('Invalid favourites data');
}
