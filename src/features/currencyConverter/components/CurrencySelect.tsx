import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Currency } from '../../../api/models/Currency';

import { CurrencySelectTrigger } from './CurrencySelectTrigger';
import { CurrencySearchModal } from './CurrencySearchModal';
import { useCurrencySelect } from '../hooks/useCurrencySelect';

interface Props {
  label: string;
  selectedCode: string;
  currencies: Currency[];
  onSelect: (code: string) => void;
}

export const CurrencySelect = ({
  label,
  selectedCode,
  currencies,
  onSelect,
}: Props) => {
  const {
    modalVisible,
    searchText,
    setSearchText,
    filteredCurrencies,
    openModal,
    closeModal,
  } = useCurrencySelect(currencies);

  const selectedCurrency = currencies.find(
    (c) => c.short_code === selectedCode,
  );

  const handleSelect = (currency: Currency) => {
    onSelect(currency.short_code);
    closeModal();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <CurrencySelectTrigger
        selectedCurrency={selectedCurrency}
        onPress={openModal}
      />

      <CurrencySearchModal
        visible={modalVisible}
        searchText={searchText}
        onSearchChange={setSearchText}
        currencies={filteredCurrencies}
        onSelect={handleSelect}
        onClose={closeModal}
        label={label}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
});
