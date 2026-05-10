import { useState, useMemo } from 'react';
import { Currency } from '../../../api/models/Currency';

export const useCurrencySelect = (currencies: Currency[]) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredCurrencies = useMemo(() => {
    if (!searchText.trim()) {
      return currencies;
    }

    const term = searchText.toLowerCase().trim();

    return currencies.filter((currency) =>
      currency.name.toLowerCase().includes(term) ||
      currency.short_code.toLowerCase().includes(term)
    );
  }, [currencies, searchText]);

  const openModal = () => setModalVisible(true);

  const closeModal = () => {
    setModalVisible(false);
    setSearchText('');
  };

  return {
    modalVisible,
    searchText,
    setSearchText,
    filteredCurrencies,
    openModal,
    closeModal,
  };
};