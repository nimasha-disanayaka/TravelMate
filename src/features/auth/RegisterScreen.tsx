
import { spacing, radius, sizes } from '@/theme/spacing';
import { typography } from '@/theme/typography';

import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../../theme/colors';
import { registerUser } from '../../services/authService';

export default function RegisterScreen() {
  const router = useRouter();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Registration function
  const handleRegister = async () => {
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !username.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    if (username.trim().length < 3) {
      Alert.alert(
        'Error',
        'Username must have at least 3 characters.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Error', 'Please enter a valid email.');
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Error',
        'Password must have at least 6 characters.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    try {
      await registerUser({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
      });

      Alert.alert(
        'Registration Successful',
        'Demo account created. Please sign in using a DummyJSON test account.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/'),
          },
        ]
      );

    } catch (error) {
      Alert.alert(
        'Registration Failed',
        error instanceof Error
          ? error.message
          : 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    Keyboard.dismiss();
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="none"
          showsVerticalScrollIndicator={true}
        >

          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            accessibilityLabel="Back to login"
            accessibilityRole="button"
          >
            <Feather
              name="arrow-left"
              size={26}
              color={colors.primary}
            />
          </TouchableOpacity>

          {/* App Logo */}
          <View style={styles.logoContainer}>
            <Feather
              name="user-plus"
              size={32}
              color={colors.white}
            />
          </View>

          <Text style={styles.logo}>
            TravelMate
          </Text>

          <Text style={styles.heading}>
            Create Account
          </Text>

          <Text style={styles.subtitle}>
            Start your journey with TravelMate.
          </Text>

          {/* First Name */}
          <Text style={styles.label}>
            First Name
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your first name"
            placeholderTextColor={colors.textSecondary}
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
            accessibilityLabel="First name"
          />

          {/* Last Name */}
          <Text style={styles.label}>
            Last Name
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your last name"
            placeholderTextColor={colors.textSecondary}
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
            accessibilityLabel="Last name"
          />

          {/* Username */}
          <Text style={styles.label}>
            Username
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Choose a username"
            placeholderTextColor={colors.textSecondary}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Username"
          />

          {/* Email */}
          <Text style={styles.label}>
            Email
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor={colors.textSecondary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Email"
          />

          {/* Password */}
          <Text style={styles.label}>
            Password
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Create a password"
            placeholderTextColor={colors.textSecondary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Password"
          />

          {/* Confirm Password */}
          <Text style={styles.label}>
            Confirm Password
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Confirm your password"
            placeholderTextColor={colors.textSecondary}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Confirm password"
          />

          {/* Create Account Button */}
          <TouchableOpacity
            style={[
              styles.button,
              loading && styles.disabledButton,
            ]}
            onPress={handleRegister}
            disabled={loading}
            accessibilityRole="button"
          >
            {loading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={styles.buttonText}>
                Create Account
              </Text>
            )}
          </TouchableOpacity>

          {/* Login Navigation */}
          <View style={styles.footer}>

            <Text style={styles.footerText}>
              Already have an account?
            </Text>

            <TouchableOpacity
              style={styles.signInButton}
              onPress={handleBack}
              accessibilityRole="button"
            >
              <Text style={styles.signIn}>
                Sign In
              </Text>
            </TouchableOpacity>

          </View>

        </ScrollView>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollView: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    padding: spacing.section,
    backgroundColor: colors.background,
  },

  backButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    justifyContent: 'center',
  },

  logoContainer: {
    width: 65,
    height: 65,
    borderRadius: radius.large,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },

  logo: {
    fontSize: typography.fontSize.screenTitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.section,
  },

  heading: {
    fontSize: typography.fontSize.screenTitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },

  subtitle: {
    fontSize: typography.fontSize.bodyMedium,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.section,
  },

  label: {
    fontSize: typography.fontSize.bodyMedium,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
    marginBottom: spacing.sm,
  },

  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.comfortable,
    marginBottom: spacing.lg,
    fontSize: typography.fontSize.regular,
    color: colors.text,
    minHeight: 52,
  },

  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    minHeight: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.small,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: colors.white,
    fontSize: typography.fontSize.cardTitle,
    fontWeight: typography.fontWeight.bold,
  },

  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.comfortable,
  },

  footerText: {
    color: colors.textSecondary,
  },

  signInButton: {
    minHeight: sizes.touchTarget,
    minWidth: sizes.touchTarget,
    paddingHorizontal: spacing.sm,
    justifyContent: 'center',
  },

  signIn: {
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },

});
