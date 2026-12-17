import { useCallback, useEffect, useState } from 'react';
import { WardMapContext } from './useWardMap';

export function WardMapProvider({ children }) {
  const [selectedPin, setSelectedPin] = useState(null);
  const [activeWard, setActiveWard] = useState(null);

  const openPinPopup = useCallback((wardNumber, memberIndex) => {
    setActiveWard(wardNumber);
    setSelectedPin({ wardNumber, memberIndex });
  }, []);

  const selectWardChip = useCallback((wardNumber) => {
    setActiveWard((prev) => (prev === wardNumber ? null : wardNumber));
    setSelectedPin({ wardNumber, memberIndex: 0 });
  }, []);

  const closePopup = useCallback(() => {
    setSelectedPin(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPin(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <WardMapContext.Provider
      value={{
        selectedPin,
        activeWard,
        openPinPopup,
        selectWardChip,
        closePopup,
      }}
    >
      {children}
    </WardMapContext.Provider>
  );
}
