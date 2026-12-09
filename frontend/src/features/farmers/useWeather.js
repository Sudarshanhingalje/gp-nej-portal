import { useQuery } from '@tanstack/react-query';
import { fetchNejWeather } from './weather.api';

export function useWeather() {
  return useQuery({
    queryKey: ['nej-weather'],
    queryFn: fetchNejWeather,
    staleTime: 30 * 60 * 1000,
    retry: 0,
  });
}
