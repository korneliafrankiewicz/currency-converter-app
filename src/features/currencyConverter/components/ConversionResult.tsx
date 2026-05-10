import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

interface Props {
  result: any;
  loading: boolean;
}

export const ConversionResult = ({ result, loading }: Props) => {
  if (loading) {
    return (
      <View style={styles.card}>
        <ActivityIndicator size='large' color='#0066ff' />
      </View>
    );
  }

  if (!result) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.value}>{result.value.toFixed(4)}</Text>
      <Text style={styles.currency}>{result.to}</Text>
      <Text style={styles.rate}>
        1 {result.from} = {(result.value / result.amount).toFixed(4)}{' '}
        {result.to}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  value: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#0066ff',
  },
  currency: {
    fontSize: 22,
    color: '#333',
    marginTop: 4,
  },
  rate: {
    fontSize: 15,
    color: '#888',
    marginTop: 12,
  },
});
