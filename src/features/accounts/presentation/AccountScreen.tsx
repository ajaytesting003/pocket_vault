import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useMemo } from 'react';
import { useAccountStore } from '../application/accountStore';
import { useTransactionStore } from '@/features/transactions/application/transactionStore';
import { calculateIncomeExpenseTotals } from '../domain/balance';
import { TransactionItem } from '@/shared/components/TransactionItem';

export const AccountScreen = () => {
  const { accounts, selectedAccountId } = useAccountStore();
  const { transactions } = useTransactionStore();

  const account = accounts.find((item) => item.id === selectedAccountId) ?? accounts[0];
  const accountTxs = useMemo(
    () => transactions.filter((tx) => tx.accountId === account?.id),
    [transactions, account?.id]
  );
  const totals = calculateIncomeExpenseTotals(accountTxs);

  if (!account) return <Text style={styles.empty}>Create an account to get started.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.balance}>{account.currency} {account.currentBalance.toFixed(2)}</Text>
      <View style={styles.summary}>
        <Text style={styles.income}>Income: {totals.income.toFixed(2)}</Text>
        <Text style={styles.expense}>Expense: {totals.expense.toFixed(2)}</Text>
      </View>
      {accountTxs.map((tx) => (
        <TransactionItem key={tx.id} tx={tx} />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  empty: { padding: 16 },
  balance: { fontSize: 30, fontWeight: '700' },
  summary: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
  income: { color: '#16A34A', fontWeight: '600' },
  expense: { color: '#DC2626', fontWeight: '600' }
});
