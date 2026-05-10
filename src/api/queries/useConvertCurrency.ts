import { useQuery } from '@tanstack/react-query';
import { convertCurrency } from '../services/convertCurrency';

export const useConvertCurrency = (from: string | null, to: string | null, amount: number) => {
  return useQuery({
    queryKey: ['convert', from, to, amount],
    queryFn: () => convertCurrency(from!, to!, amount),
    enabled: !!from && !!to && amount > 0,
  });
};