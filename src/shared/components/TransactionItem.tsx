import { StyleSheet, Text, View } from 'react-native';
import { Transaction } from '@/features/transactions/domain/types';

export const TransactionItem = ({ tx }: { tx: Transaction }) => {
  const isIncome = tx.type === 'income';
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{tx.title}</Text>
        <Text style={styles.meta}>
          {tx.category} • {tx.date} {tx.time}
        </Text>
      </View>
      <Text style={[styles.amount, { color: isIncome ? '#16A34A' : '#DC2626' }]}>
        {isIncome ? '+' : '-'}{tx.currency} {tx.amount.toFixed(2)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#CBD5E1'
  },
  title: { fontSize: 15, fontWeight: '600' },
  meta: { color: '#64748B', marginTop: 3 },
  amount: { fontSize: 15, fontWeight: '700' }
});
