import React from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';

import { useCurrencyConverter } from '../hooks/useCurrencyConverter';

import { AmountInput } from '../components/AmountInput';

import { SwapButton } from '../components/SwapButton';
import { ConversionResult } from '../components/ConversionResult';
import { CurrencySelect } from '../components/CurrencySelect';
import { LatestCurrenciesList } from '../components/LatestCurrenciesList';

const CurrencyConverterScreen = () => {
  const {
    amount,
    fromCurrency,
    toCurrency,
    currencies,
    result,
    currenciesLoading,
    conversionLoading,
    setAmount,
    setFromCurrency,
    setToCurrency,
    handleSwap,
  } = useCurrencyConverter();

  console.log('amount:', amount, fromCurrency, toCurrency);
  console.log(result);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Currency Converter</Text>
          <Text style={styles.subtitle}>Live exchange rates</Text>
        </View>
        <AmountInput amount={amount} onChange={setAmount} />
        <CurrencySelect
          label='From'
          selectedCode={fromCurrency}
          currencies={currencies}
          onSelect={setFromCurrency}
        />
        <SwapButton
          onSwap={handleSwap}
          disabled={fromCurrency === toCurrency}
        />
        <CurrencySelect
          label='To'
          selectedCode={toCurrency}
          currencies={currencies}
          onSelect={setToCurrency}
        />
        <ConversionResult result={result} loading={conversionLoading} />
        {currenciesLoading && (
          <Text style={styles.loading}>Loading currencies...</Text>
        )}
        <LatestCurrenciesList />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 36,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 15,
    color: '#6b7280',
    marginTop: 8,
  },
  loading: {
    textAlign: 'center',
    marginTop: 30,
    color: '#6b7280',
    fontSize: 16,
  },
});

export default CurrencyConverterScreen;
