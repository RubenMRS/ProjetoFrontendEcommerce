import { useState, useCallback, useEffect } from 'react';

export const usePriceFilter = (items) => {
  const [priceRange, setPriceRange] = useState([0, 1000]);

  const filteredItems = items.filter(
    item => item.price >= priceRange[0] && item.price <= priceRange[1]
  );

  const updatePriceRange = useCallback((min, max) => {
    setPriceRange([min, max]);
  }, []);

  const resetPrice = useCallback(() => {
    const prices = items.map(item => item.price);
    const min = Math.floor(Math.min(...prices));
    const max = Math.ceil(Math.max(...prices));
    setPriceRange([min, max]);
  }, [items]);

  useEffect(() => {
    resetPrice();
  }, [items, resetPrice]);

  return {
    priceRange,
    filteredItems,
    updatePriceRange,
    resetPrice,
    minPrice: Math.floor(Math.min(...items.map(item => item.price))),
    maxPrice: Math.ceil(Math.max(...items.map(item => item.price))),
  };
};
