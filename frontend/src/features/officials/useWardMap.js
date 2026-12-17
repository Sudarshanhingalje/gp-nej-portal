import { createContext, useContext } from 'react';

export const WardMapContext = createContext(null);

export function useWardMap() {
  const ctx = useContext(WardMapContext);
  if (!ctx) {
    throw new Error('useWardMap must be used inside WardMapProvider');
  }
  return ctx;
}
