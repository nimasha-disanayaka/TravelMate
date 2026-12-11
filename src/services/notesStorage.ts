
import AsyncStorage from '@react-native-async-storage/async-storage';

import type {
  CountryMemory,
} from '../features/notes/notesSlice';

const NOTES_KEY = 'travelmate_notes';

export async function saveMemories(
  memories: Record<string, CountryMemory>
): Promise<void> {

  await AsyncStorage.setItem(
    NOTES_KEY,
    JSON.stringify(memories)
  );
}

export async function loadMemories():
  Promise<Record<string, CountryMemory>> {

  const data = await AsyncStorage.getItem(
    NOTES_KEY
  );

  if (!data) {
    return {};
  }

  const parsed: unknown = JSON.parse(data);

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    Array.isArray(parsed)
  ) {
    throw new Error('Invalid memories data');
  }

  for (const memory of Object.values(parsed)) {
    if (
      !memory ||
      typeof memory !== 'object' ||
      typeof memory.note !== 'string' ||
      (
        memory.photoUri !== null &&
        typeof memory.photoUri !== 'string'
      )
    ) {
      throw new Error('Invalid country memory');
    }
  }

  return parsed as Record<string, CountryMemory>;
}
