import { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput, View } from 'react-native';
import { useAccountStore } from '@/features/accounts/application/accountStore';
import { useTransactionStore } from '../application/transactionStore';

export const AddTransactionScreen = ({ navigation }: any) => {
  const selectedAccountId = useAccountStore((s) => s.selectedAccountId ?? s.accounts[0]?.id);
  const upsert = useTransactionStore((s) => s.upsertTransaction);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const submit = () => {
    const parsed = Number(amount);
    if (!title || !category || !selectedAccountId || Number.isNaN(parsed) || parsed <= 0) {
      Alert.alert('Validation', 'Please complete required fields with a positive amount.');
      return;
    }

    const now = new Date();
    upsert({
      id: crypto.randomUUID(),
      accountId: selectedAccountId,
      type: 'expense',
      amount: parsed,
      currency: '$',
      category,
      title,
      notes: '',
      date: now.toISOString(),
      time: now.toLocaleTimeString(),
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      isArchived: false
    });

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Title" style={styles.input} value={title} onChangeText={setTitle} />
      <TextInput
        placeholder="Amount"
        keyboardType="decimal-pad"
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
      />
      <TextInput placeholder="Category" style={styles.input} value={category} onChangeText={setCategory} />
      <Button title="Save Transaction" onPress={submit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 12, padding: 12 }
});
