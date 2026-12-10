import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../../theme/colors';

import {
  getUserName,
  clearSession,
} from '../../services/storageService';

export default function HomeScreen() {
  const router = useRouter();
  const [name, setName] = useState('');

  useEffect(() => {
    getUserName()
      .then((savedName) => {
        setName(savedName || 'Traveller');
      })
      .catch(() => {
        setName('Traveller');
      });
  }, []);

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
          <Text style={styles.title}>TravelMate</Text>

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

      <View style={styles.content}>
        <Feather
          name="globe"
          size={65}
          color={colors.primary}
        />

        <Text style={styles.message}>
          Discover beautiful countries!
        </Text>

        <Text style={styles.description}>
          Your next adventure starts here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    fontSize: 16,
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

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  message: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 20,
    textAlign: 'center',
  },

  description: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 10,
    textAlign: 'center',
  },
});