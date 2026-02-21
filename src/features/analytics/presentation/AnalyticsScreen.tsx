import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PieChart, BarChart } from 'react-native-chart-kit';
import { useTransactionStore } from '@/features/transactions/application/transactionStore';

export const AnalyticsScreen = () => {
  const txs = useTransactionStore((s) => s.transactions.filter((tx) => !tx.isArchived));
  const expenseByCategory = txs
    .filter((tx) => tx.type === 'expense')
    .reduce<Record<string, number>>((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

  const incomeTotal = txs.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
  const expenseTotal = txs.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Monthly Summary</Text>
      <PieChart
        data={Object.entries(expenseByCategory).map(([name, population], idx) => ({
          name,
          population,
          color: ['#6366F1', '#22C55E', '#F97316', '#EF4444', '#06B6D4'][idx % 5],
          legendFontColor: '#0F172A',
          legendFontSize: 12
        }))}
        width={360}
        height={200}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="8"
        chartConfig={{ color: () => '#334155' }}
      />
      <View style={styles.chartWrap}>
        <BarChart
          data={{ labels: ['Income', 'Expense'], datasets: [{ data: [incomeTotal, expenseTotal] }] }}
          width={360}
          height={220}
          yAxisLabel="$"
          chartConfig={{
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`
          }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  chartWrap: { marginTop: 16 }
});
