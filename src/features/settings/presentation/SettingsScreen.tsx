import { Button, StyleSheet, Text, View } from 'react-native';
import { useThemeStore } from '@/core/theme/themeStore';

export const SettingsScreen = () => {
  const { mode, setMode } = useThemeStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Theme: {mode}</Text>
      <Button title="Light" onPress={() => setMode('light')} />
      <Button title="Dark" onPress={() => setMode('dark')} />
      <Button title="System" onPress={() => setMode('system')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  title: { fontSize: 22, fontWeight: '700' }
});
