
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
  saveFavourites,
  loadFavourites,
} from '@/services/favouritesStorage';

export default function RootLayout() {

  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {

    let active = true;
    let unsubscribe: (() => void) | undefined;

    const initializeFavourites = async () => {

      try {

        // Restore saved favourites
        const savedIds = await loadFavourites();

        if (!active) return;

        store.dispatch(setFavourites(savedIds));

        let previousIds =
          store.getState().favourites.countryIds;

        let writeQueue = Promise.resolve();

        // Save whenever favourites change
        unsubscribe = store.subscribe(() => {

          const currentIds =
            store.getState().favourites.countryIds;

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
        });

        setReady(true);

      } catch (err) {

        console.error(
          'Failed to load favourites:',
          err
        );

        if (active) {
          setError(true);
        }
      }
    };

    initializeFavourites();

    return () => {
      active = false;
      unsubscribe?.();
    };

  }, [attempt]);

  if (error) {
    return (
      <View style={styles.container}>

        <Text style={styles.text}>
          Unable to restore favourites.
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            setError(false);
            setAttempt((value) => value + 1);
          }}
        >
          <Text style={styles.retryText}>
            Retry
          </Text>
        </TouchableOpacity>

      </View>
    );
  }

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
    padding: 20,
  },

  text: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 15,
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: colors.primary,
    minHeight: 48,
    paddingHorizontal: 30,
    borderRadius: 10,
    justifyContent: 'center',
    marginTop: 20,
  },

  retryText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },

});
