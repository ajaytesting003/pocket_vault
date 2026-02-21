import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Account } from '@/features/accounts/domain/types';

interface Props {
  account: Account;
  selected: boolean;
  onPress: () => void;
}

export const BankCard = ({ account, selected, onPress }: Props) => (
  <Pressable
    onPress={onPress}
    style={[styles.card, { backgroundColor: account.color }, selected && styles.selected]}
  >
    <Text style={styles.name}>{account.name}</Text>
    <Text style={styles.balance}>
      {account.currency} {account.currentBalance.toFixed(2)}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    width: 200,
    padding: 16,
    borderRadius: 18,
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 }
  },
  selected: {
    transform: [{ scale: 1.02 }]
  },
  name: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600'
  },
  balance: {
    marginTop: 16,
    fontSize: 22,
    color: '#fff',
    fontWeight: '700'
  }
});
