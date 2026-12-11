
import { spacing, radius, sizes } from '@/theme/spacing';
import { typography } from '@/theme/typography';

import { useState } from 'react';

import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  View,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { loginUser } from '../../services/authService';

import {
  saveToken,
  saveUserName,
} from '../../services/storageService';

import { colors } from '../../theme/colors';

export default function LoginScreen() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Login function
  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    try {
      const user = await loginUser(
        username.trim(),
        password
      );

      await saveToken(user.accessToken);
      await saveUserName(user.firstName);

      router.replace('/home');

    } catch (error) {
      Alert.alert(
        'Login Failed',
        error instanceof Error
          ? error.message
          : 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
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

          {/* App Logo */}
          <View style={styles.logoContainer}>
            <Feather
              name="globe"
              size={40}
              color={colors.white}
            />
          </View>

          <Text style={styles.logo}>
            TravelMate
          </Text>

          <Text style={styles.subtitle}>
            Explore the world with us
          </Text>

          <Text style={styles.heading}>
            Welcome Back!
          </Text>

          <Text style={styles.description}>
            Sign in to continue your journey.
          </Text>

          {/* Username */}
          <Text style={styles.label}>
            Username
          </Text>

          <View style={styles.inputContainer}>
            <Feather
              name="user"
              size={20}
              color={colors.textSecondary}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              placeholderTextColor={colors.textSecondary}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Username"
            />
          </View>

          {/* Password */}
          <Text style={styles.label}>
            Password
          </Text>

          <View style={styles.inputContainer}>
            <Feather
              name="lock"
              size={20}
              color={colors.textSecondary}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor={colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Password"
            />

            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword(!showPassword)}
              accessibilityRole="button"
              accessibilityLabel={
                showPassword
                  ? 'Hide password'
                  : 'Show password'
              }
            >
              <Feather
                name={showPassword ? 'eye-off' : 'eye'}
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity
            style={[
              styles.button,
              loading && styles.disabledButton,
            ]}
            onPress={handleLogin}
            disabled={loading}
            accessibilityRole="button"
          >
            {loading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={styles.buttonText}>
                Sign In
              </Text>
            )}
          </TouchableOpacity>

          {/* Registration Navigation */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?
            </Text>

            <TouchableOpacity
              style={styles.registerButton}
              onPress={() => {
                Keyboard.dismiss();
                router.push('/register');
              }}
              disabled={loading}
              accessibilityRole="button"
            >
              <Text style={styles.register}>
                Register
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
    justifyContent: 'center',
    padding: spacing.section,
    backgroundColor: colors.background,
  },

  logoContainer: {
    width: 75,
    height: 75,
    borderRadius: radius.logo,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: spacing.comfortable,
  },

  logo: {
    fontSize: typography.fontSize.brand,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: typography.fontSize.bodyMedium,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.hero,
  },

  heading: {
    fontSize: typography.fontSize.screenTitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },

  description: {
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.spacious,
  },

  label: {
    fontSize: typography.fontSize.bodyMedium,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
    marginBottom: spacing.sm,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.comfortable,
    marginBottom: spacing.xl,
    minHeight: 55,
  },

  input: {
    flex: 1,
    paddingVertical: spacing.comfortable,
    marginLeft: spacing.small,
    fontSize: typography.fontSize.regular,
    color: colors.text,
  },

  eyeButton: {
    minWidth: sizes.touchTarget,
    minHeight: sizes.touchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    backgroundColor: colors.primary,
    padding: spacing.lg,
    borderRadius: radius.lg,
    alignItems: 'center',
    marginTop: spacing.small,
    minHeight: 55,
    justifyContent: 'center',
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
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.comfortable,
  },

  footerText: {
    color: colors.textSecondary,
  },

  registerButton: {
    minHeight: sizes.touchTarget,
    minWidth: sizes.touchTarget,
    paddingHorizontal: spacing.sm,
    justifyContent: 'center',
  },

  register: {
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },

});
