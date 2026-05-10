import { useState } from 'react';
import { useCurrencies } from '../../../api/queries/useCurrencies';
import { useConvertCurrency } from '../../../api/queries/useConvertCurrency';

export const useCurrencyConverter = () => {
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('PLN');
  const [toCurrency, setToCurrency] = useState('EUR');

  const { data: currenciesData, isLoading: currenciesLoading } = useCurrencies();
  const currencies = currenciesData?.response || [];

  const amountNum = parseFloat(amount) || 0;

  const { data: conversionData, isLoading: conversionLoading } = useConvertCurrency(
    fromCurrency,
    toCurrency,
    amountNum
  );

  const result = conversionData?.response || null;

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return {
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
  };
};