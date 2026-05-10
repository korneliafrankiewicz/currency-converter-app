import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

interface Props {
  amount: string;
  onChange: (value: string) => void;
}

export const AmountInput = ({ amount, onChange }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Amount</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={onChange}
        keyboardType='numeric'
        placeholder='100'
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    fontSize: 24,
    fontWeight: '600',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
});
