import { FlatList, Text, View } from 'react-native';
import { ListItem } from './ListItem';
import { useEffect, useState } from 'react';
import { useCurrencyConverter } from '../hooks/useCurrencyConverter';

export const LatestCurrenciesList = () => {
  const { amount, fromCurrency, toCurrency, result } = useCurrencyConverter();

  const [currenciesData, setCurrenciesData] = useState([]);
  const [lastCurrenciesData, setLastCurrenciesData] = useState([]);

  useEffect(() => {
    setCurrenciesData([
      ...currenciesData,
      { amount, fromCurrency, toCurrency, result: result.value },
    ]);
    lastCurrenciesData.push(currenciesData);
  }, [result]);

  console.log('currenciesData', currenciesData);

  useEffect(() => {
    setLastCurrenciesData([currenciesData]);
  }, [currenciesData]);

  console.log('lastCurrenciesData', lastCurrenciesData);

  console.log(lastCurrenciesData.slice());

  const CurrencyItem = ({ amount, fromCurrency, toCurrency, result }) => {
    return (
      <View>
        <Text> {amount}</Text>
        <Text> {fromCurrency}</Text>
        <Text> {toCurrency}</Text>
        <Text> {result}</Text>
      </View>
    );
  };

  return (
    <FlatList
      data={currenciesData}
      renderItem={(item) => (
        <CurrencyItem
          amount={item.amount}
          fromCurrency={item.fromCurrency}
          toCurrency={item.toCurrency}
          result={item.result}
        />
      )}
      //   keyExtractor={(item) => Date.now()}
    />
  );
};
