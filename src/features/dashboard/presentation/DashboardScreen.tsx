import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useMemo } from 'react';
import { BankCard } from '@/shared/components/BankCard';
import { TransactionItem } from '@/shared/components/TransactionItem';
import { useAccountStore } from '@/features/accounts/application/accountStore';
import { useTransactionStore } from '@/features/transactions/application/transactionStore';

export const DashboardScreen = ({ navigation }: any) => {
  const { accounts, selectedAccountId, selectAccount } = useAccountStore();
  const { transactions } = useTransactionStore();

  const selected = accounts.find((a) => a.id === selectedAccountId) ?? accounts[0];
  const recent = useMemo(
    () =>
      transactions
        .filter((tx) => tx.accountId === selected?.id && !tx.isArchived)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 6),
    [transactions, selected?.id]
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Pocket Ledger</Text>
      <FlatList
        horizontal
        data={accounts.filter((a) => !a.isArchived && !a.isDeleted)}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BankCard
            account={item}
            selected={item.id === selected?.id}
            onPress={() => selectAccount(item.id)}
          />
        )}
      />
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        <Pressable onPress={() => navigation.navigate('Account')}>
          <Text style={styles.link}>View All</Text>
        </Pressable>
      </View>
      {recent.map((tx) => (
        <TransactionItem key={tx.id} tx={tx} />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 32, gap: 14 },
  heading: { fontSize: 28, fontWeight: '700' },
  sectionHeader: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  sectionTitle: { fontSize: 18, fontWeight: '600' },
  link: { color: '#2563EB', fontWeight: '600' }
});
