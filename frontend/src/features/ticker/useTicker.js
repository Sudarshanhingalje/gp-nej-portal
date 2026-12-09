import { useQuery } from '@tanstack/react-query';
import { fetchTickerItems } from './ticker.api';

export function useTicker() {
  return useQuery({
    queryKey: ['ticker'],
    queryFn: fetchTickerItems,
    staleTime: 5 * 60 * 1000,
  });
}
