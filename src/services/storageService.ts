import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'travelmate_token';
const USER_KEY = 'travelmate_user';

// Save token
export async function saveToken(token: string) {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

// Get token
export async function getToken() {
  return await SecureStore.getItemAsync(TOKEN_KEY);
}

// Remove token
export async function removeToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

// Save user name
export async function saveUserName(name: string) {
  await SecureStore.setItemAsync(USER_KEY, name);
}

// Get user name
export async function getUserName() {
  return await SecureStore.getItemAsync(USER_KEY);
}

// Clear session
export async function clearSession() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
  await SecureStore.deleteItemAsync(USER_KEY);
}