import { useQuery } from '@tanstack/react-query';
import { fetchSchemes } from './schemes.api';

export function useSchemes() {
  return useQuery({
    queryKey: ['schemes'],
    queryFn: fetchSchemes,
    staleTime: 10 * 60 * 1000,
  });
}
