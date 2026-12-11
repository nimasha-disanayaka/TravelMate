import { spacing, radius, sizes } from '@/theme/spacing';
import { typography } from '@/theme/typography';

import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { Provider } from 'react-redux';

import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { store } from '@/store/store';
import { colors } from '@/theme/colors';

import {
  setFavourites,
} from '@/features/favourites/favouritesSlice';

import {
  setMemories,
} from '@/features/notes/notesSlice';

import {
  saveFavourites,
  loadFavourites,
} from '@/services/favouritesStorage';

import {
  saveMemories,
  loadMemories,
} from '@/services/notesStorage';

import {
  deletePhoto,
} from '@/services/photoService';

export default function RootLayout() {

  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {

    let active = true;

    let unsubscribe: (() => void) | undefined;

    const initializeApp = async () => {

      try {

        // Restore saved data
        const [savedIds, savedMemories] =
          await Promise.all([
            loadFavourites(),
            loadMemories(),
          ]);

        if (!active) return;

        store.dispatch(setFavourites(savedIds));
        store.dispatch(setMemories(savedMemories));

        let previousIds =
          store.getState().favourites.countryIds;

        let previousMemories =
          store.getState().notes.memories;

        let persistedMemories = savedMemories;

        let writeQueue = Promise.resolve();

        // Listen for Redux state changes
        unsubscribe = store.subscribe(() => {

          const state = store.getState();

          const currentIds =
            state.favourites.countryIds;

          const currentMemories =
            state.notes.memories;

          // Save favourites
          if (currentIds !== previousIds) {

            previousIds = currentIds;

            writeQueue = writeQueue
              .then(() => saveFavourites(currentIds))
              .catch((err) => {
                console.error(
                  'Failed to save favourites:',
                  err
                );
              });
          }

          // Save memories and clean up old photos
          if (currentMemories !== previousMemories) {

            previousMemories = currentMemories;

            writeQueue = writeQueue
              .then(async () => {

                const oldMemories = persistedMemories;

                // Save new data before deleting photos
                await saveMemories(currentMemories);

                persistedMemories = currentMemories;

                const savedPhotoUris = new Set(
                  Object.values(currentMemories)
                    .map(memory => memory.photoUri)
                );

                const activePhotoUris = new Set(
                  Object.values(
                    store.getState().notes.memories
                  ).map(memory => memory.photoUri)
                );

                // Remove unused old photos
                for (
                  const oldMemory of
                  Object.values(oldMemories)
                ) {

                  const oldPhoto = oldMemory.photoUri;

                  if (
                    oldPhoto &&
                    !savedPhotoUris.has(oldPhoto) &&
                    !activePhotoUris.has(oldPhoto)
                  ) {

                    try {

                      deletePhoto(oldPhoto);

                    } catch (err) {

                      console.error(
                        'Failed to delete old photo:',
                        err
                      );

                    }
                  }
                }
              })
              .catch((err) => {

                console.error(
                  'Failed to save memories:',
                  err
                );

              });
          }
        });

        setReady(true);

      } catch (err) {

        console.error(
          'Failed to restore app data:',
          err
        );

        if (active) {
          setError(true);
        }
      }
    };

    initializeApp();

    return () => {
      active = false;
      unsubscribe?.();
    };

  }, [attempt]);

  // Error screen
  if (error) {

    return (
      <View style={styles.container}>

        <Text style={styles.text}>
          Unable to restore saved data.
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            setError(false);
            setAttempt(value => value + 1);
          }}
        >

          <Text style={styles.retryText}>
            Retry
          </Text>

        </TouchableOpacity>

      </View>
    );
  }

  // Loading screen
  if (!ready) {

    return (
      <View style={styles.container}>

        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text style={styles.text}>
          Loading TravelMate...
        </Text>

      </View>
    );
  }

  // Main application
  return (
    <Provider store={store}>

      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />

    </Provider>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },

  text: {
    fontSize: typography.fontSize.regular,
    color: colors.textSecondary,
    marginTop: spacing.comfortable,
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: colors.primary,
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.spacious,
    borderRadius: radius.md,
    justifyContent: 'center',
    marginTop: spacing.xl,
  },

  retryText: {
    color: colors.white,
    fontSize: typography.fontSize.regular,
    fontWeight: typography.fontWeight.bold,
  },

});
