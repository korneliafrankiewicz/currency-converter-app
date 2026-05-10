import { API_CONFIG } from '../config';

export const convertCurrency = async (from: string, to: string, amount: number) => {
  const response = await fetch(
    `${API_CONFIG.BASE_URL}/convert?api_key=${API_CONFIG.API_KEY}&from=${from}&to=${to}&amount=${amount}`
  );

  if (!response.ok) {
    throw new Error(`Failed to convert: ${response.status}`);
  }

  return response.json();
};