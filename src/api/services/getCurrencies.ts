import { API_CONFIG } from '../config';
import { CurrenciesResponse } from '../models';

export const getCurrencies = async (): Promise<CurrenciesResponse> => {
  const response = await fetch(
    `${API_CONFIG.BASE_URL}${API_CONFIG.CURRENCIES_ENDPOINT}?api_key=${API_CONFIG.API_KEY}`
  );


  if (!response.ok) {
    throw new Error(`Failed to fetch currencies: ${response.status}`);
  }

  return response.json();
};