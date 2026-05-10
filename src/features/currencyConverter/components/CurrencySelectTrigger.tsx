import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Currency } from '../../../api/models/Currency';

interface Props {
  selectedCurrency: Currency | undefined;
  onPress: () => void;
}

export const CurrencySelectTrigger = ({ selectedCurrency, onPress }: Props) => {
  return (
    <TouchableOpacity style={styles.select} onPress={onPress}>
      <Text style={styles.selectedText}>
        {selectedCurrency 
          ? `${selectedCurrency.short_code} - ${selectedCurrency.name}` 
          : 'Select currency...'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  select: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectedText: { 
    fontSize: 18 
  },
});