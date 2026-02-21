import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

const PIN_KEY = 'app_pin';

export const savePin = async (pin: string) => {
  await SecureStore.setItemAsync(PIN_KEY, pin);
};

export const hasPin = async () => {
  const pin = await SecureStore.getItemAsync(PIN_KEY);
  return Boolean(pin);
};

export const authenticateWithBiometrics = async () => {
  const available = await LocalAuthentication.hasHardwareAsync();
  if (!available) return false;
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: 'Unlock Pocket Ledger'
  });
  return result.success;
};
